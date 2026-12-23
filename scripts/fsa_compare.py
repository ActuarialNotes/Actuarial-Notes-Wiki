#!/usr/bin/env python3
"""
fsa_compare.py — the FSA banks against the SOA's PDFs, both ways.

`fsa_extract.py` reads a curated set with PyMuPDF and its own layout rules. This
reads the same files again with **poppler's `pdftotext`** and none of those
rules, so a fault of the converter's isn't repeated here, and compares every
question with what is printed. It is a check of the *conversion*, not a fact
check: it says nothing about whether an answer is right, and it never touches a
`verification:` block.

  python3 scripts/fsa_compare.py                     # all 23 banks
  python3 scripts/fsa_compare.py --course GI-301 --show
  python3 scripts/fsa_compare.py --id gi301-giadv-2022f-q4 --show

What it looks for, each a lead to read against the page and not a finding:

  region    the question isn't in the PDF under its own sitting and number
  missing   words the PDF prints that the file doesn't hold
  dropped?  the same in a question with parts left out: usually those parts' own set-up
  extra     words the file holds that neither the PDF nor the workbook prints
  number    a number the file prints that neither the PDF nor the workbook does
  part      text filed under another part than the one it is printed under
  order     a part's text in another order than it is printed
  repeat    an answer that opens with the question it answers
  empty     a part with no answer and no picture
  left-out  a part said to be off the exam where the PDF doesn't say so
  unwritten a question both PDFs print that has no file

A picture's words are read with Tesseract (cached by the picture's own bytes),
so a table kept as a picture isn't reported as missing. Where a run is missing
from a question that has pictures and OCR can't settle it, the lead is
`picture?` instead of `missing`.

Results go to `--out` (default `/tmp/verify-sources/fsa-compare/`):
`<COURSE>.json`, `<COURSE>.md` and `summary.md`.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import subprocess
import sys
import unicodedata
import zipfile
from bisect import bisect_right
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from html import unescape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "scripts" / "question_sources.json"
PICTURES = ROOT / "Media" / "Attachments"
CACHE = Path("/tmp/verify-sources/fsa-compare")

COURSES = ["CFE-101", "CFE-201", "CP-311", "CP-312", "CP-321", "CP-341", "CP-351", "GH-101", "GH-201C", "GH-201U",
           "GH-301", "GI-101", "GI-201", "GI-301", "GI-302", "ILA-101", "ILA-201I", "ILA-201U", "INV-101", "INV-201",
           "RET-101", "RET-201", "RET-301"]

# ── words ───────────────────────────────────────────────────────────────────

NUMBER = r"\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?|\.\d+"
TOKEN = re.compile(NUMBER + r"|[a-z]+(?:'[a-z]+)?")


def flat(text: str) -> str:
    text = unicodedata.normalize("NFKC", text).replace("’", "'").replace("‐", "-").replace("\u00ad", "")
    return unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode().lower()


def tokens(text: str) -> list[str]:
    out = []
    for t in TOKEN.findall(flat(text)):
        t = t.replace(",", "")
        if t[0].isdigit() or t[0] == ".":
            t = canon(t)
        out.append(t.replace("'", ""))
    return out


def canon(n: str) -> str:
    n = ("0" + n if n.startswith(".") else n).lstrip("0") or "0"
    n = "0" + n if n.startswith(".") else n
    return n.rstrip("0").rstrip(".") if "." in n else n


def is_num(t: str) -> bool:
    return t[0].isdigit()


# A font some of the sets use for mathematics comes out of the text layer with every letter twice.
DOUBLED = re.compile(r"^(?:([a-z])\1)+$")


def content(toks: list[str]) -> list[int]:
    """The tokens worth comparing: a word of four letters or a number of two digits."""
    return [i for i, t in enumerate(toks) if (len(t) >= 4 if not is_num(t) else len(t) >= 2)]


# ── the PDF, read by poppler ────────────────────────────────────────────────

SIT = r"(?P<season>Fall|Spring) ?(?P<year>20\d\d)"
HEADS = [
    re.compile(r"^(?:\d+\. *)?(?P<exam>[A-Z][A-Za-z/&\- ]{1,16}?),? +" + SIT + r",? *(?:Q|Question ?|#) ?#?(?P<num>\d+)"),
    re.compile(r"^(?:\d+\. *)?" + SIT + r" +(?P<exam>[A-Z][A-Z\- ]{1,8}?),? *#(?P<num>\d+)"),
    re.compile(r"^(?P<num>\d+)\.? *" + SIT + r" +(?:(?P<exam>[A-Z][A-Za-z\- ]{1,14}?) Exam\b|Exam (?P<exam2>[A-Z]{2,6})\b)"),
]
CHAPTER = re.compile(r"^" + SIT + r" +(?P<exam>[A-Z][A-Z\- ]+?) Exam$")
IN_CHAPTER = re.compile(r"^(?P<num>\d{1,2})\. *(?:\(LO.*|(?:Learning Objectives|Relevant Sources):?)?$")
BREAK = re.compile(r"\.{12,}|^Exam +Q |^Spring 2025 Exam(?: Mapping)?$|^Applicable SOA Questions|^Comment on Source|^Source New|Curated Past Exam|^Table of Contents$"
                   r"|^Learning Objective #?\d ?: .{4,60}$|^LEARNING OBJECTIVES? \d|^(?:Topic|Learning Objective) \d ?:|^Course [A-Z]{2,3} \d{3}\b")
BOILER = re.compile(r"^(?:Provide (?:the|your) response .*|(?:ANS)?WER ?:?|ANSWER ?:?|The responses? (?:for|to) .{0,80}(?:Excel|spreadsheet|Word|document|paper).{0,30}"
                    r"|(?:Please )?(?:provide|enter|show) (?:the|your) .{0,60}(?:Excel|spreadsheet|Word).{0,30}|.*\bcontinued\b.{0,3}"
                    r"|.{0,30}(?:Sample|Practice) (?:Questions|Solutions).{0,20})$", re.I)
FURNITURE = re.compile(r"^(?:Page \d+.*|\d{1,3}|Version 20.*|Copyright ©.*|.*Society of Actuaries.*|.{0,40}\bPage \d+"
                       r"|.*Curated Past Exam (?:Questions|Items|Solutions|Model Solutions).*)$", re.I)


def pdf_lines(path: str) -> list[str]:
    """The document line by line as it lies on the page (`-layout`): in poppler's reading order a
    part's letter, hung in the margin, comes out before the end of the part above it."""
    text = subprocess.run(["pdftotext", "-layout", path, "-"], capture_output=True, text=True, check=True).stdout
    pages = [[re.sub(r"\s+", " ", ln).strip() for ln in page.split("\n")] for page in text.split("\f")]
    # A running head or foot: the first or last lines of a page, on many pages.
    edge = Counter(k for pg in pages for k in {re.sub(r"\d+", "#", ln) for ln in ([x for x in pg if x][:3] + [x for x in pg if x][-3:])})
    often = {k for k, n in edge.items() if n >= 8 and len(k) > 1 and not re.match(r"(?:\d+\. *|#\. *)?(?:Learning (?:Objectives?|Outcomes?)|Relevant Sources?|Sources?) ?:?$", k) and "candidate" not in k}
    out = []
    for pg in pages:
        full = [i for i, x in enumerate(pg) if x]
        ends = set(full[:3] + full[-3:])
        out += [ln for i, ln in enumerate(pg) if not (i in ends and re.sub(r"\d+", "#", ln) in often and not is_mark(ln))]
    return out


def is_mark(ln: str) -> bool:
    return any(x.match(ln) for x in (MARK, PREAMBLE_END, CHAPTER, IN_CHAPTER, *HEADS))


def slug(exam: str) -> str:
    return re.sub(r"[^a-z]", "", exam.lower())


def regions(lines: list[str]) -> list[dict]:
    """Every heading that names a sitting and a number, and the lines down to the next one."""
    out, chapter = [], None
    for i, ln in enumerate(lines):
        if "...." in ln or not ln:
            continue
        if m := CHAPTER.match(ln):
            chapter = m
            if out:
                out[-1].setdefault("end", i)
            continue
        m = next((m for h in HEADS if (m := h.match(ln))), None)
        if m and re.search(r"continued", ln, re.I):
            continue
        if m:
            out.append({"exam": slug(m["exam"] or m["exam2"]), "sit": m["year"] + m["season"][0].lower(), "num": int(m["num"]), "at": i})
        elif chapter and (m := IN_CHAPTER.match(ln)):
            n = int(m["num"])
            last = out[-1]["num"] if out and out[-1].get("chapter") == chapter.start and out[-1]["sit"] == chapter["year"] + chapter["season"][0].lower() else 0
            ahead = " ".join([x for x in lines[i:i + 40] if x][:16])
            if n > last and ("(LO" in ln or "Learning Objective" in ahead or "Relevant Source" in ahead or re.search(r"\(\d+(?:\.\d+)? points?\)", ahead)):
                out.append({"exam": slug(chapter["exam"]), "sit": chapter["year"] + chapter["season"][0].lower(), "num": n,
                            "at": i, "chapter": chapter.start})
    # The next objective's title page and contents, or the SOA's map of papers to courses, end a question too.
    for r, nxt in zip(out, out[1:] + [{"at": len(lines)}]):
        stop = next((i for i in range(r["at"] + 1, nxt["at"]) if BREAK.search(lines[i])), None)
        if stop and stop < r.get("end", len(lines) + 1):
            r["end"] = stop
        r.pop("chapter", None)
        body = [ln for ln in lines[r["at"] + 1:min(nxt["at"], r.get("end", len(lines)) if r.get("end", 0) > r["at"] else len(lines))]
                if ln and "....." not in ln and not FURNITURE.match(ln) and not BOILER.match(ln)]
        r["lines"] = body
    return out


PREAMBLE_END = re.compile(r"^(?:Model )?Solutions?:?$", re.I)
COMMENT = re.compile(r"\b[Cc]andidates?[’']? (?!will)|\b(?:[Tt]his|[Tt]he) question\b")
COMMENTARY = re.compile(r"^(?:SOA )?Commentary (?:on|for)", re.I)


POINTS = re.compile(r"^(?:\d+\. *)?\(?\d+(?:\.\d+)? ?points?\)?", re.I)
HEADED = re.compile(r"^(?:Relevant Sources?|Sources?|Learning (?:Objectives?|Outcomes?)|References?|LOs?)\b", re.I)


SOURCE_LIKE = re.compile(r"\b[A-Z]{2,3} ?\d{3}[CU]?-\d+(?:-\d+)?|\bLOs?\b|\b[Cc]h(?:apters?|\.)? ?\d|(?:19|20)\d\d\W*$|\bed(?:ition|\.)|^Relevant|Learning O|Sources?\b|\b\d\.\d ?\(?[a-z]\)?")
NOT_TEXT = re.compile(r"https?://\S+|\(?\bLO(?:s|S)?\b:? ?(?:\d\.?\d?[a-z]?(?:, ?| and )?)+\)?|\b\d\.\d ?\(?[a-z]\)?(?=[\s,;)]|$)|Commentary listed underneath question component\.?")


def opening(lines: list[str], held: dict) -> list[str]:
    """A question from its first words: what is above them is the set's list of outcomes and
    sources, unless a line there isn't a source's, which is kept so that it's looked at."""
    first = next((i for i, ln in enumerate(lines) if (t := tokens(ln)) and len(t) >= 5
                  and sum(tuple(t[k:k + 3]) in held for k in range(len(t) - 2)) >= 0.6 * (len(t) - 2)), None)
    if not first or not any(HEADED.search(ln) for ln in lines[:first]):
        return lines
    last = max((i for i, ln in enumerate(lines[:first]) if SOURCE_LIKE.search(ln)), default=-1)
    kept = lines[last + 1:first]
    return (kept if sum(len(content(tokens(ln))) for ln in kept) >= 8 else []) + lines[first:]


def asked_side(lines: list[str]) -> list[str]:
    """A question without the objectives and sources some sets print above it."""
    at = next((i for i, ln in enumerate(lines[:70]) if POINTS.match(ln)), None)
    return lines[at:] if at and any(HEADED.match(ln) or SOURCE_LIKE.search(ln) for ln in lines[:at]) else lines


def answer_side(lines: list[str]) -> tuple[list[str], list[str]]:
    """What is above the solution (objectives, outcomes, sources) and what is from the commentary down."""
    for i, ln in enumerate(lines[:80]):
        if COMMENTARY.match(ln) or PREAMBLE_END.match(ln):
            return lines[:i], lines[i:]
    return [], lines


# ── the workbook ────────────────────────────────────────────────────────────


def workbook_tokens(path: str) -> set[str]:
    """Every value the workbook stores, and each number as a reader may see it rounded."""
    out: set[str] = set()

    def book(z: zipfile.ZipFile):
        for name in z.namelist():
            if name.endswith(".xlsx") or name.endswith(".xlsm"):
                import io
                book(zipfile.ZipFile(io.BytesIO(z.read(name))))
            elif name.startswith("xl/") and name.endswith(".xml") and ("sharedStrings" in name or "worksheets/" in name or "drawings/" in name):
                raw = z.read(name).decode("utf8", "ignore")
                for m in re.finditer(r"<(?:\w+:)?(?:v|t|f)(?: [^>]*)?>([^<]*)</", raw):
                    s = unescape(m.group(1))
                    try:
                        v = float(s)
                    except ValueError:
                        out.update(tokens(s))
                        continue
                    a = abs(v)
                    for x in (a, a * 100, a / 1000, a / 1e6):
                        for d in range(0, 11):
                            out.add(canon(f"{x:.{d}f}"))
                    if 20000 < a < 60000:        # a date, as its serial number
                        import datetime
                        day = datetime.date(1899, 12, 30) + datetime.timedelta(days=int(a))
                        out.update((str(day.year), str(day.month), str(day.day)))
    if zipfile.is_zipfile(path):
        book(zipfile.ZipFile(path))
    return out


# ── the vault's file ────────────────────────────────────────────────────────

IMAGE = re.compile(r"!\[[^\]]*\]\(([^)]+)\)")
PART = re.compile(r"^## Part ([a-z])\b.*$", re.M)
LEFT_OUT = re.compile(r"^\*Parts? (.+?) (?:(?:is|are) no longer on this exam and left out"
                      r"|(?:is|are) left out: (we) didn't find (?:it|them) in this exam's learning outcomes)\.\*$", re.M)


# What the vault says itself: its headings, and where a solution is.
OURS = re.compile(r"(?m)^#{2,3} (?:Part [a-z]\b.*|Explanation|Examiner Report|Answer)\s*$|^\*?\(?The model solution answers .*$|^.{0,3}The SOA's published set has no .*$|^The SOA's model solution for this part is in an Excel file .*$"
                  r"|^.*From the SOA's solutions? workbook.*$|^.*[Mm]odel solution is in its workbook.*$|^\[The SOA's case study.*$|^The SOA's (?:workbook for|model solution) .*$|^.*in the SOA's (?:solutions? )?workbook.*$")


def plain(md: str) -> str:
    md = re.sub(r"(?<=\d),\$(\d{3})\^", r",\1$^", md)        # 8,$804^{2}$ is one number, 8,804, squared
    md = IMAGE.sub(" ", md)
    md = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", md)
    md = re.sub(r"<br ?/?>|<[^>]+>|&nbsp;", " ", md)
    md = md.replace("{,}", ",").replace("\\,", "").replace("\\%", "%").replace("\\$", "$")
    md = re.sub(r"\\(?:text|mathrm|textbf|mathbf|operatorname)\{([^{}]*)\}", r"\1", md)
    md = re.sub(r"\\begin\{[^}]*\}(?:\{[^}]*\})?|\\end\{[^}]*\}", " ", md)
    md = re.sub(r"\\[A-Za-z]+", " ", md)
    md = re.sub(r"\*\*|__|(?<!\w)\*|\*(?!\w)", "", md)
    return re.sub(r"(?m)^[#>\-|: ]+", "", md)


def pictures(md: str) -> list[str]:
    return [m.rsplit("/", 1)[-1] for m in IMAGE.findall(md)]


def read_question(path: Path) -> dict:
    raw = path.read_text()
    _, fm, body = raw.split("---\n", 2)
    get = lambda k: (re.search(rf"(?m)^{k}: *\"?([^\"\n]*)", fm) or [None, ""])[1]
    out = {"id": get("id"), "path": str(path.relative_to(ROOT)), "sha": hashlib.sha256(raw.encode()).hexdigest()[:16]}
    m = re.match(r"^[a-z0-9]+-([a-z]+)-(\d{4}[sf])-q(\d+)", out["id"])
    out["exam"], out["sit"], out["num"] = m.group(1), m.group(2), int(m.group(3))
    notes = list(LEFT_OUT.finditer(body))
    out["left_out"] = [x for m in notes for x in re.findall(r"\(([a-z])\)", m.group(1))]
    out["our_choice"] = [x for m in notes if m.group(2) for x in re.findall(r"\(([a-z])\)", m.group(1))]
    body = LEFT_OUT.sub("", body)
    cuts = [(m.group(1), m.start(), m.end()) for m in PART.finditer(body)]
    stem_end = cuts[0][1] if cuts else len(body)
    sections = lambda text: re.split(r"(?m)^### (Explanation|Examiner Report|Answer)\s*$", text)
    out["stem"], out["parts"] = body[:stem_end], []
    if not cuts:                                    # a question with no lettered parts
        s = sections(body)
        out["stem"] = s[0]
        got = dict(zip(s[1::2], s[2::2]))
        out["parts"] = [{"label": "", "prompt": "", "answer": got.get("Answer", "") + got.get("Explanation", ""),
                         "report": got.get("Examiner Report", "")}]
    for (label, _, a), nxt in zip(cuts, cuts[1:] + [("", len(body), 0)]):
        s = sections(body[a:nxt[1]])
        got = defaultdict(str)
        for k, v in zip(s[1::2], s[2::2]):
            got[k] += v
        out["parts"].append({"label": label, "prompt": s[0], "answer": got["Answer"] + got["Explanation"],
                             "report": got["Examiner Report"]})
    out["raw"] = body
    out["pictures"] = pictures(body)
    out["text"] = plain(OURS.sub("", body))
    return out


# ── pictures ────────────────────────────────────────────────────────────────


def ocr(name: str) -> list[str]:
    p = PICTURES / name
    if not p.exists():
        return []
    keep = CACHE / "ocr" / (hashlib.sha256(p.read_bytes()).hexdigest()[:20] + ".txt")
    if not keep.exists():
        keep.parent.mkdir(parents=True, exist_ok=True)
        r = subprocess.run(["tesseract", str(p), "-", "--psm", "6"], capture_output=True, text=True,
                           env={"OMP_THREAD_LIMIT": "1", "PATH": "/usr/bin:/bin:/usr/local/bin"})
        keep.write_text(r.stdout)
    return tokens(keep.read_text())


# ── the comparison ──────────────────────────────────────────────────────────


def uncovered(toks: list[str], other: list[str], loose: set[str], least: int = 4) -> list[tuple[int, int, float]]:
    """Runs of `toks` the other side doesn't hold: (from, to, share of words it has nowhere)."""
    idx = content(toks)
    seq = [toks[i] for i in idx]
    oseq = [other[i] for i in content(other)]
    have = set(oseq)
    threes = set(zip(oseq, oseq[1:], oseq[2:]))
    ends = set(zip(oseq[:1], oseq[1:2])) | set(zip(oseq[-2:-1], oseq[-1:]))
    held = [False] * len(seq)
    for k in range(len(seq) - 2):
        if (seq[k], seq[k + 1], seq[k + 2]) in threes:
            held[k] = held[k + 1] = held[k + 2] = True
    for k in range(len(seq) - 1):
        if (seq[k], seq[k + 1]) in ends:
            held[k] = held[k + 1] = True
    ok = [held[k] or t in loose or (is_num(t) and t in have) for k, t in enumerate(seq)]
    runs, k = [], 0
    while k < len(seq):
        if ok[k]:
            k += 1
            continue
        end, j, bad = k, k + 1, 1
        while j < len(seq) and j - end <= 2:
            if not ok[j]:
                end, bad = j, bad + 1
            j += 1
        if bad >= least:
            absent = sum(1 for x in range(k, end + 1) if not ok[x] and seq[x] not in have) / bad
            runs.append((idx[k], idx[end] + 1, absent))
        k = end + 1
    return runs


MARK = re.compile(r"^(?:\(([a-z])\)(?:\s|$)|Part \(?([a-z])\)? ?:)")


def spans(lines: list[str], labels: list[str]) -> dict[str, tuple[int, int]]:
    """Each lettered part's lines, by the letters at the start of a line taken in order."""
    out, at, want = {}, [], list(labels)
    for i, ln in enumerate(lines):
        m = MARK.match(ln)
        if m and want and (m[1] or m[2]) == want[0]:
            at.append((want.pop(0), i))
    # `i` is a roman numeral as often as a letter: only trusted where every label was found
    if want:
        return {}
    for (lab, i), nxt in zip(at, at[1:] + [("", len(lines))]):
        out[lab] = (i, nxt[1])
    return out


def grams(toks: list[str], n: int) -> dict[tuple, list[int]]:
    out = defaultdict(list)
    for i in range(len(toks) - n + 1):
        out[tuple(toks[i:i + n])].append(i)
    return out


def line_tokens(lines: list[str]) -> tuple[list[str], list[int]]:
    toks, starts = [], []
    for ln in lines:
        starts.append(len(toks))
        toks += tokens(ln)
    return toks, starts


def longest_rising(xs: list[int]) -> int:
    from bisect import bisect_left
    tails: list[int] = []
    for x in xs:
        k = bisect_left(tails, x)
        tails[k:k + 1] = [x]
    return len(tails)


A_SOURCE = re.compile(r"\b\d{3} \d{2,3} 25\b|\bsource s\b|\bsources\b|\brelevant source|\bcandidate will\b|\bch \d|\bchapters? \d|\bpages? \d|\b(?:asop|edition|osfi guideline|skwire|duncan|dickson|hull|saunders)\b"
                      r"|\b\d [a-z] (?:evaluate|describe|explain|calculate|apply|understand|identify|assess|recommend|analyze|compare|demonstrate|define|construct)\b|\blearning o|\btopic\b|\bstudy note\b")


# A pointer to a workbook or a case study, which the file gives in its own words.
SMALL = set("a an the of to in is are and or for on by with that this be as it at from not than".split())
A_POINTER = re.compile(r"\b(?:spreadsheet|excel|case study|accompanying)\b|additional data and information applicable|^exam question \d+|references the following$|^commentary on question(?: solution)?$")
NOTE_ON = re.compile(r"\b(?:parts? .{0,20}(?:not (?:on|in)|no longer)|also (?:applies|includes))\b")


def clip(toks: list[str], a: int, b: int) -> str:
    s = " ".join(toks[a:b])
    return s if len(s) < 260 else s[:180] + " … " + s[-70:]


def compare(q: dict, qreg: list[dict], sreg: list[dict], extra: set[str], everything: set[str]) -> list[dict]:
    leads: list[dict] = []
    add = lambda kind, where, text, **k: leads.append({"kind": kind, "where": where, "text": text, **k})
    mine = tokens(q["text"])
    held = grams(mine, 3)
    theirs = mine + [w for t in q.get("siblings", []) for w in tokens(t)]
    seen_in_pictures = set(t for p in q["pictures"] for t in ocr(p))
    for side, regs in (("question", qreg), ("solution", sreg)):
        if not regs:
            add("region", side, "no heading in the PDF names this sitting and number")
    src_all: list[str] = []
    reported: set[str] = set()
    aside: list[str] = []             # reads like a list of sources or outcomes: counted, not shown
    left_text = " ".join(" ".join(r["lines"]) for r in qreg + sreg)
    # A part the SOA marks as off this course is left out of the file, so its text is excused.
    gone = q["left_out"]
    for side, regs in (("question", qreg), ("solution", sreg)):
        for r in regs:
            above, lines = answer_side(r["lines"])
            if side == "solution" and above:          # a comment is sometimes printed among the sources
                first = next((i for i, ln in enumerate(above) if COMMENT.search(ln)), len(above))
                lines = above[first:] + lines
            if side == "question":
                above, lines = [], opening(asked_side(r["lines"]), held)
            src_all += tokens(" ".join(r["lines"]))
            labels = sorted(set([p["label"] for p in q["parts"] if p["label"]] + gone))
            found = spans(lines, labels)
            skip = [found[g] for g in gone if g in found]
            keep = [ln for i, ln in enumerate(lines) if not any(a <= i < b for a, b in skip)]
            toks = [t for t in tokens(NOT_TEXT.sub(" ", " ".join(keep))) if not DOUBLED.match(t)]
            for a, b, absent in uncovered(toks, theirs, seen_in_pictures):
                text = clip(toks, a, b)
                if text in reported:
                    continue
                reported.add(text)
                wordy = sum(1 for t in toks[a:b] if not is_num(t) and len(t) >= 3) / (b - a)
                joined = sum(t in SMALL for t in toks[a:b]) / (b - a)      # a sentence has its small words; a table's heading hasn't
                if absent < 0.34 and (wordy < 0.7 or b - a < 9 or joined < 0.2):
                    continue                    # the same words in another order: a table or an equation
                if A_SOURCE.search(" ".join(toks[max(a - 4, 0):b + 3])) and b - a < 160:
                    aside.append(text)
                    continue
                if b - a < 25 and (A_POINTER.search(text) or NOTE_ON.search(text)):
                    aside.append(text)
                    continue
                kind = "dropped?" if gone else "picture?" if q["pictures"] else "missing"
                add(kind, side, text, size=b - a, absent=round(absent, 2))
            if found:
                place(q, side, lines, found, add)
    q["aside"] = aside
    if not src_all:
        return leads
    have = Counter(src_all)
    glued = "".join(src_all)
    for a, b, absent in uncovered(mine, src_all, extra):
        if absent >= 0.34:
            add("extra", "", clip(mine, a, b), size=b - a, absent=round(absent, 2))
    books = extra if "workbook" in q["raw"] else set()
    odd = []
    for t in dict.fromkeys(x for x in mine if is_num(x) and len(x) >= 2):
        if t not in have and t not in books and not (len(t.replace(".", "")) >= 6 and t in glued):
            odd.append(t)
    # A number the PDF prints elsewhere but not here: its neighbours meet around another one there.
    around = defaultdict(set)
    for p, n, x in zip(src_all, src_all[1:], src_all[2:]):
        if is_num(n):
            around[(p, x)].add(n)
    for p, n, x in zip(mine, mine[1:], mine[2:]):
        if is_num(n) and len(n) >= 2 and (p, x) in around and n not in around[(p, x)] and n not in odd \
                and not (is_num(p) or is_num(x)) and len(p) + len(x) > 5:
            odd.append(f"{n} (printed: {p} {'/'.join(sorted(around[(p, x)])[:3])} {x})")
    if odd:
        add("number", "", ", ".join(odd[:25]) + (f" … {len(odd)} in all" if len(odd) > 25 else ""), size=len(odd))
    for p in q["parts"]:
        ans, ask = tokens(plain(p["answer"])), tokens(plain(p["prompt"]))
        if not ans and not pictures(p["answer"]):
            add("empty", p["label"], "no answer and no picture")
        if len(ask) >= 8 and len(ans) >= 8:
            asked = grams(ask, 4)
            head = [tuple(ans[i:i + 4]) for i in range(0, min(len(ask), len(ans), 16) - 3)]
            told = sum(not is_num(t) and len(t) > 1 for t in ans[:16]) >= 11    # not a table given back to be filled in
            if head and told and sum(g in asked for g in head) >= 0.75 * len(head):
                add("repeat", p["label"], clip(ans, 0, 25))
    for g in gone:
        if g in q.get("our_choice", ()):
            continue                 # said to be ours, not the SOA's
        if not re.search(r"not (?:on|in|relevant|covered)|no longer|removed|excluded|omitted", left_text, re.I):
            add("left-out", g, "the PDF doesn't say this part is off the exam")
            break
    return leads


def place(q: dict, side: str, lines: list[str], found: dict, add) -> None:
    """Whether each part's words sit where the PDF prints that part, and in its order."""
    toks, starts = line_tokens(lines)
    g5 = grams(toks, 5)
    lab_of = {}
    for lab, (a, b) in found.items():
        lab_of[lab] = (starts[a], starts[b] if b < len(starts) else len(toks))
    fields = ("prompt",) if side == "question" else ("answer",)
    for p in q["parts"]:
        if p["label"] not in lab_of:
            continue
        lo, hi = lab_of[p["label"]]
        before = max([a for a, _ in lab_of.values() if a < lo], default=0)
        for f in fields:
            prose = "\n".join(ln for ln in p[f].split("\n") if not ln.lstrip().startswith("|"))
            mine = tokens(plain(prose))
            away, hits, pos = Counter(), 0, []
            sample = {}
            for i in range(len(mine) - 4):
                at = g5.get(tuple(mine[i:i + 5]))
                if not at:
                    continue
                hits += 1
                # a sentence that leads into (b) is printed above its letter, under (a)
                if side == "question" and any(before <= x < hi for x in at):
                    continue
                if any(lo <= x < hi for x in at):
                    if len(at) == 1:
                        pos.append(at[0])
                    continue
                other = next((l for l, (a, b) in lab_of.items() if a <= at[0] < b), "above the parts")
                away[other] += 1
                sample.setdefault(other, i)
            for other, n in away.items():
                if n >= 6:
                    i = sample[other]
                    add("part", p["label"], f"{side} text printed under {other}: " + clip(mine, i, i + min(n + 4, 40)), size=n)
            if len(pos) >= 25:
                share = longest_rising(pos) / len(pos)
                if share < 0.85:
                    add("order", p["label"], f"{side}: {round(100 * (1 - share))}% of its text is out of the printed order", size=len(pos))


# ── a course ────────────────────────────────────────────────────────────────


def documents(course: str) -> dict[str, str]:
    m = re.fullmatch(r"([A-Z]+)-(\d+)([A-Z]?)", course)
    pre = f"soa-{m[1].lower()}-{m[2]}{'-' + m[3].lower() if m[3] else ''}-curated-"
    docs = [d["id"] for d in json.loads(MANIFEST.read_text())["documents"] if d["id"].startswith(pre)]
    out = {}
    for i in docs:
        r = subprocess.run([sys.executable, str(ROOT / "scripts" / "question_sources.py"), "path", i], capture_output=True, text=True)
        if r.returncode:
            raise SystemExit(r.stderr or r.stdout)
        out[i[len(pre):]] = r.stdout.strip().split("\n")[-1]
    return out


# A set's name for an old exam → the vault's, where taking the spaces out isn't enough.
def same_exam(theirs: str, ours: str) -> bool:
    strip = lambda s: re.sub(r"^(?:gh|ila|alm|cfe|qfi|qf|ret)+", "", s)
    a, b = strip(theirs), strip(ours)
    return theirs == ours or a == b or (len(min(a, b, key=len)) >= 2 and (a.startswith(b) or b.startswith(a)))


def match(q: dict, regs: list[dict]) -> list[dict]:
    here = [r for r in regs if r["sit"] == q["sit"] and r["num"] == q["num"]]
    exact = [r for r in here if r["exam"] == q["exam"]]
    return exact or [r for r in here if same_exam(r["exam"], q["exam"])]


def likeness(q: dict, r: dict) -> float:
    a = grams(tokens(plain(q["stem"] + " " + " ".join(p["prompt"] for p in q["parts"]))), 3)
    b = r.setdefault("g3", grams(tokens(" ".join(r["lines"])), 3))
    return sum(g in b for g in a) / max(len(a), 1)


def course_report(course: str, only: set[str] | None = None) -> dict:
    docs = documents(course)
    qregs, sregs = regions(pdf_lines(docs["questions"])), regions(pdf_lines(docs["solutions"]))
    extra: set[str] = set()
    for k, p in docs.items():
        if k.startswith("excel"):
            extra |= workbook_tokens(p)
    bank = ROOT / "questions" / f"exam-{course.lower()}"
    qs = [read_question(p) for p in sorted(bank.glob("*.md"))]
    used, rows = set(), []
    stemkey = lambda q: (q["exam"], q["sit"], q["num"])
    for q in qs:
        q["siblings"] = [o["text"] for o in qs if o is not q and stemkey(o) == stemkey(q)]
    for q in qs:
        pair = []
        note = []
        for side, regs in (("question", qregs), ("solution", sregs)):
            got = match(q, regs)
            # The number can differ between the two files, so the words decide where the label is wrong.
            best = max(regs, key=lambda r: likeness(q, r), default=None)
            top = max((likeness(q, r) for r in got), default=0)
            if best and likeness(q, best) > max(top + 0.3, 0.5):
                note.append({"kind": "region", "where": side,
                             "text": f"reads like {best['exam']} {best['sit']} #{best['num']} ({likeness(q, best):.0%}), not its own number ({top:.0%})"})
                got = [r for r in regs if (r["exam"], r["sit"], r["num"]) == (best["exam"], best["sit"], best["num"])]
            used |= {(side, r["at"]) for r in got}
            # One number can be printed for two questions, or for some of its parts here and others there.
            if q["siblings"] and len(got) > 1:
                near = {r["at"]: likeness(q, r) for r in got}
                got = [r for r in got if near[r["at"]] > max(near.values()) - 0.3]
            pair.append(got)
        if only and q["id"] not in only:
            continue
        rows.append({"id": q["id"], "path": q["path"], "sha": q["sha"], "pictures": len(q["pictures"]),
                     "aside": q.setdefault("aside", []), "leads": note + compare(q, *pair, extra, set())})
    key = lambda r: (r["exam"], r["sit"], r["num"])
    done = {s: {key(r) for r in regs if (s, r["at"]) in used} for s, regs in (("question", qregs), ("solution", sregs))}
    unwritten = [] if only else sorted({key(r) for r in qregs} - done["question"])
    return {"course": course, "questions": rows, "unwritten": [f"{e} {s} #{n}" for e, s, n in unwritten]}


KINDS = ["region", "empty", "missing", "picture?", "dropped?", "extra", "number", "part", "order", "repeat", "left-out"]


def as_md(rep: dict) -> str:
    out = [f"# {rep['course']}: conversion compared with the SOA's PDFs", ""]
    clean = [r for r in rep["questions"] if not r["leads"]]
    out.append(f"{len(rep['questions'])} questions, {len(clean)} with nothing to look at.")
    if rep["unwritten"]:
        out += ["", "Printed, with no file: " + ", ".join(rep["unwritten"])]
    for r in rep["questions"]:
        if r["leads"]:
            out += ["", f"## {r['id']}" + (f" ({r['pictures']} pictures)" if r["pictures"] else ""), ""]
            out += [f"- **{l['kind']}** {l['where']}{' [' + str(l['size']) + ']' if 'size' in l else ''}: {l['text']}" for l in r["leads"]]
    return "\n".join(out) + "\n"


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--course", action="append", choices=COURSES)
    ap.add_argument("--id", action="append")
    ap.add_argument("--out", type=Path, default=CACHE / "report")
    ap.add_argument("--show", action="store_true")
    a = ap.parse_args(argv)
    courses = a.course or COURSES
    if a.id:
        courses = [c for c in COURSES if any(i.split("-")[0] == c.lower().replace("-", "") for i in a.id)]
    names = {n for c in courses for p in (ROOT / "questions" / f"exam-{c.lower()}").glob("*.md") for n in pictures(p.read_text())}
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(ocr, sorted(names)))
    with ProcessPoolExecutor(min(4, len(courses))) as pool:
        reps = list(pool.map(course_report, courses, [set(a.id) if a.id else None] * len(courses)))
    a.out.mkdir(parents=True, exist_ok=True)
    table = ["| Course | Questions | Nothing to look at | " + " | ".join(KINDS) + " | unwritten |", "|---" * (len(KINDS) + 4) + "|"]
    for rep in reps:
        if not a.id:
            (a.out / f"{rep['course']}.json").write_text(json.dumps(rep, indent=1))
            (a.out / f"{rep['course']}.md").write_text(as_md(rep))
        n = Counter(k for r in rep["questions"] for k in {l["kind"] for l in r["leads"]})
        table.append(f"| {rep['course']} | {len(rep['questions'])} | {sum(not r['leads'] for r in rep['questions'])} | "
                     + " | ".join(str(n[k] or "") for k in KINDS) + f" | {len(rep['unwritten']) or ''} |")
        if a.show:
            print(as_md(rep))
    if not a.id:
        (a.out / "summary.md").write_text("\n".join(table) + "\n")
    print("\n".join(table))
    return 0


if __name__ == "__main__":
    sys.exit(main())
