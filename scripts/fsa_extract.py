#!/usr/bin/env python3
"""
fsa_extract.py — the SOA's *Curated Past Exam Items* → question records.

Each FSA course page publishes one set: a Questions PDF, a Solutions PDF and,
usually, a workbook. The SOA sorted its old fellowship questions under the new
learning objectives itself, so which objective a question belongs to is read,
not judged. This pairs each question with its model solution, and writes one
record a question (`records.jsonl`), the pictures it needs, and a report.

  python3 scripts/fsa_extract.py --course GI-101 --out <dir>
  python3 scripts/fsa_extract.py --all --out <dir>

Rules (`docs/pdf-question-pipeline.md`): nothing the SOA prints is retyped.
Equations and charts the text layer can't give are cut out of the page. A
question listed under several objectives is one record. A question with no model
solution is reported and not written.

The reading of a page is `fsa_layout.py`; the files are named by
`scripts/question_sources.json` and held to their sha256.
"""

from __future__ import annotations

import argparse
import difflib
import json
import re
import sys
from collections import Counter
from dataclasses import dataclass, field
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fsa_layout as L  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "scripts" / "question_sources.json"

# course id on the exam page → the manifest's slug
COURSES = {
    "CFE-101": "cfe-101", "CFE-201": "cfe-201", "CP-311": "cp-311", "CP-312": "cp-312",
    "CP-321": "cp-321", "CP-341": "cp-341", "CP-351": "cp-351", "GH-101": "gh-101",
    "GH-201C": "gh-201-c", "GH-201U": "gh-201-u", "GH-301": "gh-301", "GI-101": "gi-101",
    "GI-201": "gi-201", "GI-301": "gi-301", "GI-302": "gi-302", "ILA-101": "ila-101",
    "ILA-201I": "ila-201-i", "ILA-201U": "ila-201-u", "INV-101": "inv-101", "INV-201": "inv-201",
    "RET-101": "ret-101", "RET-201": "ret-201", "RET-301": "ret-301",
}

SITTING = r"(?P<season>Fall|Spring) (?P<year>(?:20)?\d\d)"
HEADINGS = [
    # GIRR Fall 2020 Question 15 (LOs 1d) · GIADV, Fall 2020, Q3 · QFI PM Fall 2020, Question 2
    re.compile(r"^(?:\d+\. ?)?(?P<exam>[A-Z][A-Za-z/&\- ]{1,16}?),? " + SITTING + r",? ?(?:Q|Question ?)#? ?(?P<num>\d+)(?P<parts>[a-z](?:[-,]? ?[a-z])*)?\b(?P<rest>.*)$"),
    # GH FVA Fall 2020 #1.
    re.compile(r"^(?:\d+\. ?)?(?P<exam>GH [A-Z]{2,4}) " + SITTING + r",? #(?P<num>\d+)(?P<parts>[a-z](?:[-,] ?[a-z])*)?\.?(?P<rest>.*)$"),
    # 1. Fall 2020 DP-C #4a-b
    re.compile(r"^\d+\. ?" + SITTING + r" (?P<exam>[A-Z][A-Z\-]{1,5}),? #(?P<num>\d+)(?P<parts>[a-z](?:[-,]? ?[a-z])*)?(?P<rest>.*)$"),
    # 2. Fall 2024 ERM Exam (LOs 2.1a, 3.2c)
    re.compile(r"^(?P<num>\d+)\.? *" + SITTING + r" (?P<exam>[A-Z][A-Za-z\- ]{1,14}?) Exam\b(?P<rest>.*)$"),
    # 1. Fall 2022 Exam ERM (LOs 2.2b, 2.2c)
    re.compile(r"^(?P<num>\d+)\.? *" + SITTING + r" Exam (?P<exam>[A-Z]{2,5})\b(?P<rest>.*)$"),
]
CHAPTER = re.compile(r"^" + SITTING + r" (?P<exam>[A-Z][A-Z\- ]+?) Exam$")

# The old exam's label as the vault files it, from the sets' own spellings.
OLD_EXAMS = {
    "ERM": "ERM", "CFE FD": "CFEFD", "CFEFD": "CFEFD", "SDM": "CFESDM", "CFESDM": "CFESDM", "CFE SDM": "CFESDM",
    "ILA LAM": "ILALAM", "LAM": "ILALAM", "ILALAM": "ILALAM", "LPM": "ILALPM", "ILA LPM": "ILALPM", "ILALPM": "ILALPM",
    "LFMC": "ILALFMC", "ILA-LFMU": "ILALFMU", "ILA LFMU": "ILALFMU", "LFMU": "ILALFMU",
    "QFI PM": "QFIPM", "QFIPM": "QFIPM", "QFI IRM": "QFIIRM", "QFIIRM": "QFIIRM", "QFI QF": "QFIQF", "QF PM": "QFIPM",
    "GIRR": "GIRR", "GIADV": "GIADV", "GIFREU": "GIFREU",
    "RETDAC/U": "RETDA", "RETDAC": "RETDAC", "RETDAU": "RETDAU", "RETFRC": "RETFRC", "RETRPIRM": "RETRPIRM",
    "DP": "GHDP", "DP-A": "GHDPA", "DP-C": "GHDPC", "DP-U": "GHDPU", "RM": "GHRM", "VR": "GHVRU", "FV-A": "GHFVA",
    "FV-C": "GHFVC", "FV-U": "GHFVU", "SPC": "GHSPC", "GH FVA": "GHFVA", "GH FVC": "GHFVC", "GH FVCC": "GHFVC", "FV": "GHFV", "ALM LAM": "ILALAM", "GH VRC": "GHVRC",
    "GH VRU": "GHVRU",
}

PREAMBLE = re.compile(
    r"^(?:Learning (?:Objectives?|Outcomes?)(?: ?\(s\))?|Sources?(?: ?\(s\))?|Source (?:References?|Materials?)"
    r"|Relevant Sources?|References?|Syllabus References?|Key (?:Topics?|Concepts?))\b ?(?:\(s\))? ?:?", re.I)
COMMENTARY = re.compile(r"^(?:SOA )?Commentary (?:on|for) (?:the )?Questions?\b ?(?:\([a-z]+\))? ?:? ?", re.I)
SOLUTION = re.compile(r"^(?:Model )?Solutions? ?:? ?$|^SOA Answer ?:? ?", re.I)
# "(8 4 points)": the paper's total, struck through, and what is left of it
POINTS = re.compile(r"^\(?(?:\d+(?:\.\d+)? )?(\d+(?:\.\d+)?) ?points?\)? ?", re.I)
LO_TAG = re.compile(r"^\((?:LOs?|LOS)\.? ?([^)]*)\) ?", re.I)
ANSWER_LINE = re.compile(
    r"^(?:(?:ANS)?WER ?:|ANSWER|The responses? (?:for|to) (?:this|these|parts?|sub|question|both|\().{0,60}(?:Excel|spreadsheet|Word|document|paper).{0,30}"
    r"|(?:Please )?(?:provide|enter|show) (?:the|your) (?:response|answer|work)s? .{0,40}(?:Excel|spreadsheet).{0,20})$", re.I)
# "Parts (d), (g) and (h) are not on GI 301" · "Parts (d) to (f) are not on GI 301"
NOT_ON = re.compile(r"\bParts? (\([a-h]\)(?:(?:, ?| ?and |, and | to | through |[-–])\([a-h]\))*) (?:"
                    r"(?:(?:is|are) )?not (?:on|in) (?:G[HI]|RET|ILA|INV|CP|CFE) ?\d{3}(?:-?[CU]\b)?\.?|(?:(?:is|are) not on\b|covers\b[^.]{0,90}(?:\.\d[^.]{0,60}){0,3}\bnot on\b)[^.]*\.?) ?", re.I)
# "Not in GI 201", inside the part it is about
NOT_HERE = re.compile(r"(?:^|(?<=[.?!:] ))\W{0,3}Not (?:in|on) G[HI] ?\d{3}(?:-?[CU]\b)?\W*$", re.I)
# What follows the last question of a file: the next one's contents, or the SOA's map of old papers to new courses.
TAIL = re.compile(r"^(?:Exam Q\b|Source New|Comment on Source|Applicable SOA Questions|(?:Learning Objective #?\d ?: .{4,60})$|.{0,60}Curated Past Exam (?:Questions|(?:Model )?Solutions)$|(?:Group and Health (?:Course )?\d{3}(?:-?[CU])?)$|Table of Contents$)|\.{14,}|^Course [A-Z]{2,3} \d{3}\b", re.I)
IRRELEVANT = re.compile(r"^\W{0,3}\(?(?:NOT|NO LONGER) RELEVANT\b\)?", re.I)
ALONE = re.compile(r"^\W*(?:NOT|NO LONGER) RELEVANT\W*$", re.I)
# The next section's title page, printed at the foot of a question's last page.
DIVIDER = re.compile(r"^(?:[A-Z]{2,3} ?\d{3}[A-Z]?(?:-?[A-Z])? ?[–-] ?)?LEARNING OBJECTIVES? \d\b|^GH 201-?[CU] (?:Model|Sample)|^(?:Topic|Learning Objective) \d ?:", re.I)
IN_WORKBOOK = re.compile(r"(?:solution|answer|response|calculation)s?[^.]{0,80}\b(?:Excel|spreadsheet|workbook)|\b(?:see|refer to)\b[^.]{0,40}\b(?:Excel|spreadsheet|workbook)", re.I)
CODE = re.compile(r"\b(\d\.\d[a-z]|\d ?\(?[a-z]\)?)(?![a-z])")
FOOTER = re.compile(
    r"^(?:Page \d+|\d{1,3}|Version 20.*|Copyright ©.*|.*(?:Sample|Curated Past Exam) (?:Questions?|Solutions?)(?: and Solutions)?.*"
    r"|Course [A-Z]{2,3} .*|Learning Objective \d:.*|.*Society of Actuaries.*|.*\bPage \d+$)$", re.I)


# ── the document as one stream of blocks ────────────────────────────────────


def drop_furniture(words, height):
    rows = L.build_rows(words)
    gone = set()
    for r in rows:
        if r.y0 > height - 100 or r.y1 < 50:
            text = L.plain(r.words)
            if FOOTER.match(text) or (r.y0 > height - 62):
                gone |= {id(w) for w in r.words}
    return [w for w in words if id(w) not in gone]


def _pages(args):
    path, start, stop = args
    import pymupdf
    pymupdf.TOOLS.mupdf_display_errors(False)
    doc = pymupdf.open(path)
    out = []
    for i in range(start, stop):
        blocks = L.page_blocks(doc[i], i, drop_furniture)
        lost = lost_words(doc[i], blocks)
        if lost:
            print(f"{Path(path).parent.name} page {i + 1}: lost {lost[:12]}", file=sys.stderr)
        out.append(blocks)
    return out


def lost_words(page, blocks: list[L.Block]) -> list[str]:
    """Words printed on the page that no block carries: none, or the reader has a fault."""
    words = drop_furniture(L.page_words(page), page.rect.height)
    boxes = [b.boxes[0][1:] for b in blocks if b.kind == "image"]
    kept = Counter(re.findall(r"[a-z]{3,}|\d{2,}", " ".join(b.marker + " " + b.md for b in blocks if b.kind != "image").lower()))
    printed = Counter(re.findall(r"[a-z]{3,}|\d{2,}", " ".join(
        w.text for w in words if not any(L._inside(w, box, 6) for box in boxes)).lower()))
    return list((printed - kept).elements())


# The course's name or the file's own, at the head of a page.
RUNNING = re.compile(r"^(?:Exam [A-Z]+: (?:Fall|Spring) \d{4} .{0,20}Curated Past Exam (?:Questions|(?:Model )?Solutions)\.docx|(?:INV|CP) ?\d{3}|[\\*_ ]*END OF EXAMINATION[\\*_ ]*)$")


def running(b: L.Block) -> bool:
    """A page's number, or the line at its head, that the page's margins didn't give away."""
    if b.kind != "text" or b.marker:
        return False
    text = " ".join(b.md.split()).strip("* ")
    if re.fullmatch(r"\d{1,3}", text):
        return b.x0 > 480 and abs(int(text) - (b.page + 1)) <= 4
    return bool(RUNNING.match(text))


def whole_document(pages: list[list[L.Block]]) -> list[L.Block]:
    # looked for twice: a line at a page's head can be two pieces until they are joined
    return unfused([b for b in L.reflow([b for p in pages for b in p if not running(b)]) if not running(b)])


def unfused(blocks: list[L.Block]) -> list[L.Block]:
    """Two things the reader joined on one line, apart again: a question's heading
    after the objective above it, and "Commentary on Question:" after the question."""
    out: list[L.Block] = []
    for b in blocks:
        m = b.kind == "text" and "...." not in b.md and re.match(
            r"^(.{12,}?[.?:)]) ((?:GIRR|GIADV|GIFREU) (?:Fall|Spring) \d{4} Question \d+ \(LOs? .{1,60}\))$", b.md)
        n = b.kind == "text" and re.match(r"^(.{12,}?[.?:)]) (Commentary on Question ?:)$", b.md, re.S)
        if m or n:
            first, second = (m or n).groups()
            out.append(L.Block(**{**b.__dict__, "md": first}))
            out.append(L.Block(**{**b.__dict__, "marker": "", "md": second, "bold": True, "y0": b.y1 - 1}))
        else:
            out.append(b)
    return out


def read_document(path: str, workers: int = 2) -> list[L.Block]:
    """The document's blocks. Finding tables is slow, so the pages are kept
    beside the source, under the hash of the reader that read them."""
    import hashlib
    import pickle
    import pymupdf
    from concurrent.futures import ProcessPoolExecutor
    code = Path(L.__file__).read_bytes() + FOOTER.pattern.encode()
    kept = Path(path).with_suffix(f".blocks-{hashlib.sha256(code).hexdigest()[:12]}.pickle")
    if kept.exists():
        return whole_document(pickle.loads(kept.read_bytes()))
    n = len(pymupdf.open(path))
    step = max(8, n // (workers * 3) + 1)
    jobs = [(path, i, min(n, i + step)) for i in range(0, n, step)]
    with ProcessPoolExecutor(workers) as pool:
        pages = [p for chunk in pool.map(_pages, jobs) for p in chunk]
    kept.write_bytes(pickle.dumps(pages))
    return whole_document(pages)


PAGE_NO = re.compile(r"^(?:Page \d{1,3}|.{0,90}\bPage \d{1,3})$")


@dataclass
class Heading:
    index: int            # of the block it is
    exam: str
    season: str
    year: int
    num: int
    parts: str
    codes: list[str]
    objective: int | None
    title: str
    preface: list = field(default_factory=list)


def codes_in(text: str) -> list[str]:
    text = re.sub(r"(\d)\.? ?([a-z]) ?[-–] ?(?:\d)?([a-z])\b",
                  lambda m: ", ".join(m.group(1) + chr(c) for c in range(ord(m.group(2)), ord(m.group(3)) + 1)), text)
    return list(dict.fromkeys(re.sub(r"[ ()]", "", m) for m in CODE.findall(text)))


def find_headings(blocks: list[L.Block], toc: list) -> list[Heading]:
    """Where each question starts. Its line is set larger or bolder than the text."""
    chapters = []        # (page, sitting) for a set filed by sitting alone
    objectives = []      # (page, n)
    for _, title, page in toc:
        m = CHAPTER.match(title.strip())
        if m:
            chapters.append((page - 1, m))
        m = re.search(r"(?:\bLO ?|Learning Objective |LEARNING OBJECTIVE )(\d)", title)
        if m and "(LOs" not in title and "(LO " not in title:
            objectives.append((page - 1, int(m.group(1))))
    out: list[Heading] = []
    for i, b in enumerate(blocks):
        if b.kind != "text" or len(b.md) > 170:
            continue
        text = re.sub(r"\\([*_$~])", r"\1", (b.marker + " " + b.md).strip())
        text = re.sub(r"\s+", " ", text)
        if re.search(r"continued", text, re.I):
            continue
        page_no = b.page
        objective = next((n for p, n in reversed(objectives) if p <= page_no), None)
        loud = b.bold or b.size >= 13.5
        hit = next((m for m in (h.match(text) for h in HEADINGS) if m), None) if loud else None
        if hit and hit["exam"].strip() in OLD_EXAMS:
            out.append(Heading(i, hit["exam"].strip(), hit["season"], 2000 + int(hit["year"]) % 100, int(hit["num"]),
                               re.sub(r"[ ,]", "", hit.groupdict().get("parts") or ""), codes_in(hit["rest"]), objective, text))
            continue
        if chapters and b.size >= 15.5:
            m = re.match(r"^(\d{1,2})\. ?(\(LO.*|Learning Objectives:)?$", text)
            if not m and re.fullmatch(r"\d{1,2}\.", b.marker or "") and b.size >= 17:
                m = re.match(r"^(\d{1,2})\.()", text)
            here = next((c for p, c in reversed(chapters) if p <= page_no), None)
            if m and here and out and (out[-1].num, out[-1].season, out[-1].year) == (int(m.group(1)), here["season"], int(here["year"])) and i - out[-1].index < 60:
                continue             # its number again, above the question itself
            if m and here:
                out.append(Heading(i, here["exam"].strip(), here["season"], 2000 + int(here["year"]) % 100, int(m.group(1)), "",
                                   codes_in(m.group(2) or ""), objective, f"{here.group(0)} {text}"))
    return out


# ── a question ──────────────────────────────────────────────────────────────


def md_of(b: L.Block) -> str:
    """A block as markdown, a picture as the slot its file will fill."""
    if b.kind == "image":
        body = "{{image:%s}}" % json.dumps({"boxes": b.boxes, "alt": b.alt}, separators=(",", ":"))
        return (f"{b.marker} " if b.marker and not b.marker[0] in "•o" else "") + body if not b.marker else f"{b.marker}\n\n{body}"
    if b.kind == "table":
        return b.md
    if b.marker in ("•", "o"):
        return ("- " if b.marker == "•" else "  - ") + b.md
    text = f"{b.marker} {b.md}".strip() if b.marker else b.md
    if b.bold and b.md and not b.marker and len(b.md) < 90:
        return f"**{text}**"
    return text


def join(blocks: list[L.Block]) -> str:
    out: list[str] = []
    prev = None
    for b in blocks:
        t = md_of(b)
        if not t:
            continue
        item = b.marker in ("•", "o") and b.kind == "text"
        if out:
            out.append("\n" if item and prev else "\n\n")
        out.append(t)
        prev = item
    return "".join(out).strip()


def norm(text: str) -> str:
    return re.sub(r"[^a-z0-9]", "", text.lower())


CITES = re.compile(r"\b(?:Ch(?:apter)?s?\.? ?\d|pp?\. ?\d|Edition|\d(?:st|nd|rd|th) ed|Section \d|[A-Z]{2,4}\d{3}-\d{3}-\d{2}|\b[A-Z]{1,5}-\d{3}-\d{2}|SOA:$|SOA (?:Research|Note|Monograph)|ASOP)|^\W*(?:LO ?\d|\d[a-z]\)|\([\da-z]{1,2}\) (?:Describe|Explain|Demonstrate|Understand|Apply|Evaluate|Identify|Recommend))", re.I)
SAYS = re.compile(r"^\W*(?:You |Your |The following|Assume|Consider|Given|Suppose|Let |Define|Describe|Explain|Calculate|Identify|Compare|Evaluate|List|Recommend|With respect|For (?:this|the|each|parts)|Critique)", re.I)


def is_prose(b: L.Block) -> bool:
    """A sentence of the question, where a source or an outcome is a title."""
    if b.kind != "text" or b.marker in ("•", "o") or PREAMBLE.match(b.md):
        return False
    text = re.sub(LO_TAG, "", re.sub(r"\*", "", b.md)).strip()
    if POINTS.match(text) or SAYS.match(text):
        return True
    return len(text) > 45 and bool(re.search(r"[.:?,]\)?$|\. [A-Z]", text)) and not CITES.search(text[:220]) and not b.marker and not b.italic


def split_preamble(blocks: list[L.Block]) -> tuple[list[L.Block], list[L.Block]]:
    """What stands between the heading and the question: outcomes and sources."""
    first, pointed = len(blocks), False     # where the question has begun at the latest
    for i, b in enumerate(blocks):
        text = (b.marker + " " + b.md).strip()
        if re.match(r"^Question ?:?$", b.md):
            return blocks[:i], blocks[i + 1:]
        if b.kind == "text" and POINTS.match(re.sub(LO_TAG, "", text)) and b.marker == "" or \
                b.marker == "(a)" and not re.match(r"^(?:Learning Outcome)", blocks[i - 1].md if i else ""):
            if any(x.bold and re.fullmatch(PREAMBLE.pattern, x.md.strip("* "), re.I) for x in blocks[i + 1:i + 14]):
                continue             # an outcome lettered (a), with its sources still to come
            first, pointed = i, b.marker != "(a)"
            break
    heads = [j for j, b in enumerate(blocks[:first]) if PREAMBLE.match(b.md)]
    if not heads:
        return (blocks[:first], blocks[first:]) if pointed else ([], blocks)
    at = heads[-1]
    if re.fullmatch(PREAMBLE.pattern, blocks[at].md.strip("* "), re.I):
        at += 1                      # what the label is a label of
    at += 1
    while at < first and not is_prose(blocks[at]) and (blocks[at].kind == "text" or not any(is_prose(b) for b in blocks[at:first])):
        at += 1
    return blocks[:at], blocks[at:]


def outcome_codes(pre: list[L.Block], objective: int | None) -> list[str]:
    out: list[str] = []
    on = False
    for b in pre:
        text = (b.marker + " " + b.md).strip()
        if re.match(r"^Learning Outcome", b.md, re.I):
            on = True
            out += codes_in(b.md)
            m = re.match(r"^Learning Outcomes? ?(?:\(s\))? ?: ?\(?([a-z])\)", b.md, re.I)
            if m and objective:
                out.append(f"{objective}{m.group(1)}")
            continue
        if PREAMBLE.match(b.md):
            on = False
            continue
        if not on:
            continue
        if b.kind == "table":
            out += [c for line in b.md.split("\n")[2:] for c in codes_in(line.split("|")[1])]
            continue
        m = re.match(r"^\(?(\d(?:\.\d)?[a-z])\)?(?: |$)", text)
        if m:
            out.append(m.group(1))
            continue
        m = re.match(r"^\(?([a-z])\)", text)
        if m and objective:
            out.append(f"{objective}{m.group(1)}")
    return list(dict.fromkeys(out))


@dataclass
class Part:
    label: str
    points: float | None = None
    codes: list[str] = field(default_factory=list)
    blocks: list = field(default_factory=list)
    lead: list = field(default_factory=list)
    dropped: bool = False      # the SOA marks it NOT RELEVANT
    margin: float | None = None   # where its "(a)" stands on the page


def next_label(label: str) -> str:
    return chr(ord(label) + 1) if label else "a"


def take_head(b: L.Block, part: Part) -> None:
    """The LO tag and the points printed before a part's words."""
    for _ in range(3):
        m = LO_TAG.match(b.md)
        if m:
            part.codes += codes_in(m.group(1))
            b.md = b.md[m.end():]
            continue
        m = POINTS.match(b.md)
        if m:
            part.points = float(m.group(1))
            b.md = b.md[m.end():]
            continue
        break


def at_margin(part: Part) -> list[L.Block]:
    """The end of a part's text that stands at the page's margin, not under the
    part: it leads into the next one. Taken off the part and handed back."""
    if part.margin is None:
        return []
    whole: list[L.Block] = []        # a wrapped line set at the margin goes back on the line it ends
    for b in part.blocks:
        before = whole[-1] if whole else None
        if before is not None and before.kind == b.kind == "text" and not b.marker and re.match(r"[a-z]", b.md) and not re.search(r"[.:?;]\W*$", before.md):
            whole[-1] = L.Block(**{**before.__dict__, "md": f"{before.md} {b.md}"})
        else:
            whole.append(b)
    part.blocks = whole
    for i, b in enumerate(part.blocks):
        if i and b.kind == "text" and not b.marker and b.x0 < part.margin + 12:
            if any(re.fullmatch(r"\([ivx]+\)", x.marker or "") for x in part.blocks[i:]):
                continue
            tail, part.blocks = part.blocks[i:], part.blocks[:i]
            return tail
    return []


def unglued(b: L.Block) -> L.Block:
    """"(iii)Shareholders", the label printed against its words, as a labelled line."""
    m = re.match(r"^\((i{1,3}|iv|vi{0,3}|ix|x)\) ?(?=\S)", b.md) if b.kind == "text" and not b.marker else None
    return L.Block(**{**b.__dict__, "marker": f"({m.group(1)})", "md": b.md[m.end():]}) if m else b


def first_of_two(blocks: list[L.Block], i: int) -> bool:
    """Whether "(i)" opens (i), (ii)… under a part, where a part (i) could stand too."""
    after = (x.marker for x in blocks[i + 1:] if re.fullmatch(r"\((?:[a-h]|[ivx]+)\)", x.marker or ""))
    return blocks[i].marker == "(i)" and next(after, "") == "(ii)"


def split_question(blocks: list[L.Block], first: str = "a") -> tuple[list[L.Block], list[Part], float | None]:
    stem: list[L.Block] = []
    parts: list[Part] = []
    total = None
    held: list[L.Block] = []     # text after an answer space: it leads into what comes next
    after_answer = False
    want = first
    drop_next = False
    if not any(b.marker == f"({want})" for b in blocks):
        # a set that keeps only parts (c) and (d) prints them so
        lettered = [b.marker[1] for b in blocks if re.fullmatch(r"\([b-h]\)", b.marker or "")]
        if lettered and not any(b.marker == f"{want})" for b in blocks):
            want = lettered[0]
    top = next((b.x0 for b in blocks if b.marker == f"({want})"), None)
    bare_letters = None              # where "a)" stands, in a set that letters its parts so
    for i, b in enumerate(blocks):
        here = re.fullmatch(r"\(([a-h])\)", b.marker or "")
        if parts and here and here.group(1) > want and top is not None and abs(b.x0 - top) < 14 and \
                not any(x.marker == f"({want})" for x in blocks[i:]):
            want = here.group(1)         # the parts between are not on this course, and not printed
        if b.kind == "text":
            bare = re.sub(r"\*\*", "", b.md).strip()
            if re.search(r"\bANSWER ?:$", b.md) and not ANSWER_LINE.match(bare):
                b = L.Block(**{**b.__dict__, "md": re.sub(r"\s*\bANSWER ?:$", "", b.md)})
            if ANSWER_LINE.match(bare):
                after_answer = True
                continue
            if re.fullmatch(r"\d+\.", b.marker) and re.match(r"^Continued", bare, re.I):
                continue
            if ALONE.match(bare) and not b.marker:
                # stands above what it means: the next part, or this one if it has no words yet
                if parts and not parts[-1].blocks:
                    parts[-1].dropped = True
                else:
                    drop_next = True
                continue
            if re.fullmatch(r"(?:\d+\. ?)?Continued ?(?:on next page)?|\*+ ?END.*", bare, re.I):
                continue
        if want == "i" and first_of_two(blocks, i):
            pass                     # the first of (h)'s sub-parts, not a part (i)
        elif b.marker == f"({want})" or (b.marker == f"{want})" and (not parts or bare_letters is not None and abs(b.x0 - bare_letters) < 6)):
            if not parts and b.marker == f"{want})":
                bare_letters = b.x0
            p = Part(want)
            nb = L.Block(**{**b.__dict__, "marker": ""})
            take_head(nb, p)
            p.margin = float(b.alt) if re.fullmatch(r"[\d.]+", b.alt or "") else None
            p.lead = held or (at_margin(parts[-1]) if parts else [])
            held, after_answer = [], False
            if nb.md or nb.kind == "image":
                p.blocks.append(nb)
            p.dropped, drop_next = drop_next, False
            parts.append(p)
            want = next_label(want)
            continue
        if not parts:
            if total is None and b.kind == "text":
                m = POINTS.match(b.md)
                if m:
                    total = float(m.group(1))
                    b = L.Block(**{**b.__dict__, "md": b.md[m.end():]})
                    if not b.md:
                        continue
            stem.append(b)
            continue
        part = parts[-1]
        if part.points is None and len(part.blocks) == 0 and b.kind == "text":
            b = L.Block(**{**b.__dict__})
            take_head(b, part)
        b = unglued(b)
        if re.fullmatch(r"\(?[ivx]+(?:\)\.?|\.)|i", b.marker or ""):
            part.blocks += held
            held, after_answer = [], False
            if drop_next:            # it was the sub-part that went
                b, drop_next = L.Block(**{**b.__dict__, "md": "NOT RELEVANT " + b.md}), False
            part.blocks.append(b)
            continue
        if after_answer and (re.fullmatch(r"[A-Z]\.|\d+[.)]", b.marker or "") or re.match(r"^[A-Z]\. ", b.md)):
            part.blocks += held      # each lettered statement has an answer space of its own
            held, after_answer = [], False
        if after_answer:
            held.append(b)
        else:
            part.blocks.append(b)
    if parts:
        parts[-1].blocks += held
    else:
        stem += held
    if parts and not any(b.md or b.kind != "text" for p in parts for b in p.blocks):
        parts = []                       # an answer space with letters of its own
    for p in parts:
        if any(NOT_HERE.search(b.md) for b in p.blocks if b.kind == "text"):
            p.dropped = True
        text = " ".join(b.md for b in p.blocks[:2])
        if p.blocks and re.fullmatch(r"\([ivx]+\)", p.blocks[0].marker or "") and not p.dropped:
            # "(i) (NOT RELEVANT) …": that sub-part goes, and the part only when nothing else is left
            p.dropped = not any(b.md or b.kind != "text" for b in without_irrelevant(p.blocks))
            continue
        p.dropped = p.dropped or bool(re.match(r"^\W*(?:NOT RELEVANT|NO LONGER RELEVANT|DELETED|NOT APPLICABLE)", text, re.I)) or \
            bool(re.search(r"^\W*\((?:NOT|NO LONGER) RELEVANT\)", text, re.I))
    return [b for b in stem if b.md or b.kind == "image" or b.marker], parts, total


# ── a solution ──────────────────────────────────────────────────────────────


@dataclass
class Answer:
    commentary: list = field(default_factory=list)
    blocks: list = field(default_factory=list)


def asked_text(blocks: list[L.Block]) -> str:
    """The question's words, a bar between its lines, to tell what a solution repeats."""
    lines = [norm(POINTS.sub("", LO_TAG.sub("", b.md))) for b in blocks if b.kind == "text"]
    return "|" + "|".join(x for x in lines if x) + "|"


def repeats(b: L.Block, asked: str) -> bool:
    """Whether a solution's block only repeats the question's own words."""
    if b.kind != "text":
        return False
    text = re.sub(LO_TAG, "", b.md)
    text = POINTS.sub("", text)
    n = norm(re.sub(r"^Question ?:", "", text))
    if not n:
        return True
    if len(n) < 30:
        # a short line repeats only a line of its own, or the end of one that wrapped
        return f"|{n}|" in asked or bool(re.match(r"[a-z]", b.md)) and f"{n}|" in asked
    asked = asked.replace("|", "")
    if n in asked:
        return True
    m = difflib.SequenceMatcher(None, n, asked, autojunk=False)
    hit = sum(x.size for x in m.get_matching_blocks() if x.size >= 8)
    return len(n) > 25 and hit / len(n) > 0.86


def only_asked(blocks: list[L.Block], asked: str) -> bool:
    """Whether what stands between a part's label and the commentary on it is the
    question printed again: nearly every word of it is the question's."""
    def words(b):                    # "Question: | Calculate the …" ruled into a table
        return L.Block(**{**b.__dict__, "kind": "text", "md": re.sub(r"[|\n]|-{3,}", " ", b.md).strip()})
    text = [words(b) if b.kind == "table" and re.match(r"^[|\s-]*Question ?:", b.md) else b for b in blocks]
    text = [b for b in text if b.kind == "text" and norm(b.md)]
    size = sum(len(norm(b.md)) for b in text)
    return bool(size) and sum(len(norm(b.md)) for b in text if repeats(b, asked)) > 0.7 * size


ABOUT = re.compile(r"\b[Cc]andidates?\b(?! will be able)|\b[Tt]his question\b")


def past_prompt(md: str, asked: str) -> str:
    """What follows a part's own prompt when its answer runs on from it on one line."""
    text = POINTS.sub("", LO_TAG.sub("", md)).strip()
    for line in sorted(asked.split("|"), key=len, reverse=True):
        if len(line) < 25:
            break
        seen = 0
        for i, ch in enumerate(text):
            if not re.match(r"[a-z0-9]", ch.lower()):
                continue
            if seen >= len(line) or ch.lower() != line[seen]:
                break
            seen += 1
            if seen == len(line):
                m = re.match(r"[^\w\s(\[]*\s+(?=[(\[\w])", text[i + 1:])
                rest = text[i + 1 + m.end():] if m and re.search(r"[.?:]", m.group(0)) else ""
                return past_prompt(rest, asked) or rest if rest and norm(rest) not in line else rest and ""
    return ""


def subparts_off(blocks: list[L.Block]) -> set[str]:
    """(i), (ii) … a part's set marks NOT RELEVANT."""
    return {b.marker for b in blocks if b.kind == "text" and re.fullmatch(r"\([ivx]+\)", b.marker or "") and IRRELEVANT.match(b.md)}


def without_subparts(blocks: list[L.Block], off: set[str]) -> list[L.Block]:
    """An answer less what it says to the sub-parts left out of the question."""
    out, skip = [], False
    for b in blocks:
        if re.fullmatch(r"\([ivx]+\)", b.marker or ""):
            skip = b.marker in off
        if not skip:
            out.append(b)
    return out if any(b.md or b.kind != "text" for b in out) else blocks


def part_heads(blocks: list[L.Block], labels: list[str]) -> dict[int, str]:
    """The lettered lines of a solution, in order, where a set letters its parts
    otherwise than its questions do: from (a) again, "a)" for "(a)", or one
    letter wrong. Only when there are as many of them as the question has parts."""
    start = next((i for i, b in enumerate(blocks) if b.kind == "text" and SOLUTION.match(b.md)), -1)
    at = [i for i, b in enumerate(blocks) if i > start and re.fullmatch(r"\(?[a-h]\)", b.marker or "")]
    letters_ = [blocks[i].marker.strip("()") for i in at]
    if len(at) != len(labels) or len(at) < 2 or letters_ == labels and all(blocks[i].marker[0] == "(" for i in at):
        return {}
    if sum(a < b for a, b in zip(letters_, letters_[1:])) < len(at) - 2:
        return {}
    return dict(zip(at, labels))


def split_solution(blocks: list[L.Block], labels: list[str], asked: dict[str, str], stem: str, bare: bool = False) -> tuple[Answer, dict[str, Answer]]:
    """A solution region → the overall commentary, and each part's."""
    overall = Answer()
    answers: dict[str, Answer] = {}
    cur = overall
    asked_now = stem
    mode = "pre"          # pre | commentary | answer
    solving = bare        # past "Solution:", or in a solution with no such line
    opened = False        # an answer has started: from here nothing is a repeat
    want = labels[0] if labels else None
    seen_italic = False
    heads = part_heads(blocks, labels)       # which part each lettered line is, where its letter isn't the question's
    skipped = None        # the last line passed over as the question's own
    passed: dict[int, list[str]] = {}
    tables = 0            # tables seen since "Question:"
    chosen: set[int] = set()         # parts answered in words picked out of the question
    whole = "".join(asked.values()) + stem
    starts = [i for i, b in enumerate(blocks) if b.kind == "text" and SOLUTION.match(b.md) and (b.bold or b.md.endswith(":"))]
    for place, b in enumerate(blocks):
        b = unglued(L.Block(**b.__dict__))
        if b.kind == "image" and want and b.marker == f"({want})":
            solving = True
            cur = answers.setdefault(want, Answer())
            asked_now = asked.get(want, "") + stem
            mode, opened, seen_italic = "answer", False, False
            later = [x for x in labels if x > want]
            want = later[0] if later else None
            continue             # the question's own words, with a symbol in them
        if b.kind == "text":
            bare = b.md.strip()
            if re.match(r"^Continued", bare, re.I) and (re.fullmatch(r"\d+\.", b.marker) or not b.marker):
                continue
            if re.fullmatch(r"(?:\d+\. ?)?(?:(?:Spring|Fall) \d{4} )?Continued", bare, re.I):
                continue
            # GH: "Part a:"
            m = re.match(r"^Parts? \(?([a-h])\)?(?: ?(?:and|&|,|-) ?\(?[a-h]\)?)* ?(?:\([^)]*\))? ?:? ?(.*)$", bare)
            head = m.group(1) if m and b.bold and (m.group(1) in labels) else None
            head = head or heads.get(place)
            if heads and not head and re.fullmatch(r"\(?[a-i]\)", b.marker):
                want = None
            if not head and solving and re.fullmatch(r"\([a-h]\)", b.marker) and len(norm(b.md)) > 25:
                # the set re-letters what it keeps: the words say which part it is
                same = [x for x in labels if x not in answers and repeats(b, asked.get(x, ""))]
                said = norm(b.md)
                exact = [x for x in same if said in asked[x].replace("|", "")]
                if same:
                    head = (exact or same)[0]
            # an outcome lettered (a), among the sources: "Solution:" and the part itself are still to come
            early = mode == "pre" and not solving and any(i > place and any(
                x.marker == f"({want})" for x in blocks[i + 1:]) for i in starts)
            if not head and solving and want and re.fullmatch(r"\([b-h]\)", b.marker) and not b.md and want < b.marker[1] and b.marker[1] in labels \
                    and not any(x.marker == f"({want})" for x in blocks[place + 1:]):
                head = b.marker[1]   # the part before it was printed with no letter
            if not head and want and not (want == "i" and first_of_two(blocks, place)) and b.marker in (f"({want})", f"{want})") and (solving or b.marker.startswith("(")) and not early:
                head = want
            if head:
                solving = True
                cur = answers.setdefault(head, Answer())
                asked_now = asked.get(head, "") + stem
                mode, opened, seen_italic = "answer", False, False
                later = [x for x in labels if x > head]
                want = later[0] if later and not heads else None
                if m and b.marker == "":
                    b.md = m.group(2)
                b.marker = ""
                b.md = LO_TAG.sub("", b.md)
                if not b.md:
                    continue
                if PREAMBLE.match(b.md):
                    mode = "pre"
                    continue
                if repeats(b, asked_now):
                    skipped = b
                    continue
                b.md = past_prompt(b.md, asked.get(head, "")) or b.md
            elif COMMENTARY.match(bare):
                rest = bare[COMMENTARY.match(bare).end():]
                mode, seen_italic = "commentary", False
                if not cur.commentary and cur is not overall and only_asked(cur.blocks, whole):
                    cur.blocks, opened = [], False
                if rest:
                    b.md = rest
                    cur.commentary.append(b)
                    seen_italic = True
                continue
            elif SOLUTION.match(bare) and (b.bold or bare.endswith(":")):
                rest = bare[SOLUTION.match(bare).end():]
                mode, solving = "answer", True
                opened = bare.upper().startswith("SOA ANSWER")
                if rest:
                    b.md, b.bold = rest, False
                    cur.blocks.append(b)
                continue
            elif re.match(r"^Sources?(?: ?\(s\))? ?:", bare) and not opened:
                continue
            elif PREAMBLE.match(bare) and not opened and (b.bold or mode == "pre"):
                mode = "pre"
                continue
            elif re.match(r"^Question ?:", bare) and not opened:
                mode, tables = "pre", 0
                continue
        if mode == "pre" and b.kind == "table" and cur is not overall:
            # "completing the table below": the blank table, then the same one filled in, with no "SOA Answer:"
            tables += 1
            rest = [x.md.strip() for x in blocks[place + 1:] if x.kind == "text" and x.bold]
            if tables > 1 and not (rest and SOLUTION.match(rest[0])) and len(norm(b.md)) > 200:
                cur.blocks.append(b)
                mode, opened = "answer", True
                continue
        if mode == "pre":
            # INV-101 prints its comment on the question under the sources, in italics, with no heading
            if cur is overall and b.kind == "text" and b.italic and not solving and ABOUT.search(b.md):
                overall.commentary.append(b)
            continue
        if not opened and b.kind == "text" and re.fullmatch(r"[A-H]\.|\([ivx]+\)", b.marker or "") and IRRELEVANT.match(b.md):
            passed.setdefault(id(cur), []).append(b.marker)
            continue                 # a statement off the course, among the ones repeated
        if mode == "commentary":
            if b.italic or b.kind == "table" and not seen_italic or not seen_italic:
                seen_italic = True
                cur.commentary.append(b)
                continue
            if b.marker in ("•", "o") and cur.commentary and cur.commentary[-1].italic and b.italic:
                cur.commentary.append(b)
                continue
            mode = "answer"
        if not opened and b.kind == "text" and b.marker == "(i)" and len(norm(b.md)) < 30:
            # a second (i): the first was the question's, and words chosen out of it answer it
            opened = "(i)" in passed.get(id(cur), [])
            if opened:
                chosen.add(id(cur))
        if not opened and b.kind == "text" and (repeats(b, asked_now) or (
                skipped is not None and not b.marker and len(b.md) < 60 and not re.search(r"[.:?]\W*$", skipped.md)
                and norm(b.md) and f"{norm(b.md)}|" in asked_now)):
            skipped = b
            passed.setdefault(id(cur), []).append(b.marker)
            continue
        if not opened and skipped is not None and b.kind == "text" and not b.marker and skipped.marker in ("A.", "(i)", "i."):
            # "A. <the statement>", its answer, then "B. <the statement>": A keeps its label
            after = {"A.": "B.", "(i)": "(ii)", "i.": "ii."}[skipped.marker]
            rest = [x.marker for x in blocks[place + 1:]]
            if after in rest and skipped.marker not in rest[:rest.index(after)]:
                cur.blocks.append(L.Block(**{**skipped.__dict__, "md": "" if after == "(ii)" else skipped.md}))
        skipped = None
        if b.kind == "text" and re.fullmatch(r"\([ivx]+\)", b.marker) and len(b.md) > 12 and not (id(cur) in chosen and len(b.md) < 60) and repeats(b, asked_now):
            b.md = ""      # "(ii) <the question again>": the label is what's needed
            cur.blocks.append(b)
            opened = True
            continue
        opened = True
        cur.blocks.append(b)
    return overall, answers


# ── a course ────────────────────────────────────────────────────────────────


def source(course: str) -> dict[str, dict]:
    docs = json.loads(MANIFEST.read_text())["documents"]
    pre = f"soa-{COURSES[course]}-curated-"
    return {d["id"][len(pre):]: d for d in docs if d["id"].startswith(pre)}


def fetch(source_id: str) -> str:
    import subprocess
    r = subprocess.run([sys.executable, str(ROOT / "scripts" / "question_sources.py"), "path", source_id],
                       capture_output=True, text=True)
    if r.returncode:
        raise SystemExit(r.stderr or r.stdout)
    return r.stdout.strip().split("\n")[-1]


def parts_not_on(blocks: list[L.Block]) -> set[str]:
    """The parts a set says its course no longer tests."""
    out: set[str] = set()
    for b in blocks:
        for m in NOT_ON.finditer(b.md if b.kind == "text" else ""):
            out |= letters(m.group(1))
    return out


def without_notes(b: L.Block) -> L.Block:
    """A block less the SOA's note on which parts a course tests."""
    if b.kind != "text" or not NOT_ON.search(b.md):
        return b
    return L.Block(**{**b.__dict__, "md": NOT_ON.sub("", b.md).strip()})


def lettered(blocks: list[L.Block]) -> list[L.Block]:
    """Parts the reader took for paragraphs: "(a)(2 points)", or a run of
    "(2 points) …" that adds up to the question's own points."""
    blocks = [L.Block(**{**b.__dict__, "marker": m.group(1), "md": m.group(2)})
              if b.kind == "text" and not b.marker and (m := re.match(r"^(\([a-h]\)) ?(\(\d.*)$", b.md, re.S)) else b for b in blocks]
    marks = [i for i, b in enumerate(blocks) if re.fullmatch(r"\([a-h]\)", b.marker or "")]
    if len(marks) > 2 and [blocks[i].marker for i in marks[:3]] == ["(a)", "(b)", "(b)"] and marks[1] == marks[0] + 1 and \
            not re.sub(LO_TAG, "", blocks[marks[0]].md + " ").strip():
        first = L.Block(**{**blocks[marks[1]].__dict__, "marker": "(a)"})
        return blocks[:marks[0]] + [first] + blocks[marks[1] + 1:]
    if marks:
        return blocks
    worth = [(i, float(m.group(1))) for i, b in enumerate(blocks) if b.kind == "text" and not b.marker and (m := POINTS.match(b.md))]
    if len(worth) < 3 or abs(sum(w for _, w in worth[1:]) - worth[0][1]) > 0.01:
        return blocks
    names = {i: f"({chr(97 + n)})" for n, (i, _) in enumerate(worth[1:])}
    return [L.Block(**{**b.__dict__, "marker": names[i]}) if i in names else b for i, b in enumerate(blocks)]


def relettered(blocks: list[L.Block]) -> list[L.Block]:
    """Word numbered some questions' parts on from the one before: (o), (p) for (a), (b)."""
    tops = [b for b in blocks if b.kind == "text" and re.fullmatch(r"\([a-z]\)", b.marker or "")]
    margin = min((b.x0 for b in tops), default=0)
    tops = [b for b in tops if b.x0 < margin + 14]
    names = [b.marker[1] for b in tops]
    if not names or names[0] not in "jklmnopqrstu" or any(ord(y) != ord(x) + 1 for x, y in zip(names, names[1:])):
        return blocks
    new = {id(b): f"({chr(97 + i)})" for i, b in enumerate(tops)}
    return [L.Block(**{**b.__dict__, "marker": new[id(b)]}) if id(b) in new else b for b in blocks]


def is_map(b: L.Block) -> bool:
    """The table at the end of a set: which old question went to which new course."""
    if b.kind != "table":
        return False
    rows = [re.split(r" ?\| ?", r.strip("| ")) for r in b.md.split("\n") if not re.match(r"^\|[-|]+\|?$", r)]
    old = sum(any(cell.replace(" ", "").replace("-", "") in {k.replace(" ", "").replace("-", "") for k in OLD_EXAMS} for cell in r[:2]) for r in rows)
    return old >= 3 or bool(re.search(r"New (?:Exam|LO)\b", rows[0][0] + " ".join(rows[0])))


def letters(text: str) -> set[str]:
    """`(d), (g) and (h)` → {d, g, h}; `(d) to (f)` → {d, e, f}."""
    got = re.findall(r"\(([a-h])\)", text)
    if re.search(r"\) ?(?:to|through|[-–]) ?\(", text):
        return {chr(c) for c in range(ord(got[0]), ord(got[-1]) + 1)}
    return set(got)


def without_irrelevant(blocks: list[L.Block]) -> list[L.Block]:
    """Sub-parts the set marks NOT RELEVANT, left out whole."""
    out, skip, edge = [], False, 0.0
    for b in blocks:
        head = re.fullmatch(r"\([ivx]+\)|[A-H]\.", b.marker or "")
        if head:
            skip = b.kind == "text" and bool(IRRELEVANT.match(b.md))
            edge = b.x0
        elif skip and b.x0 < edge - 20 and b.kind == "text":
            skip = False             # back at the part's own margin: "Justify your answer."
        if not skip:
            out.append(b)
    return out


def asks_more(blocks: list[L.Block], whole: list[L.Block]) -> bool:
    """Whether a second printing of a question opens on what the fuller one never asks:
    CP-351 files a question's parts under two outcomes, each with its own."""
    have = norm(" ".join(b.md for b in whole))
    text = [b for b in blocks if b.kind == "text" and not LO_TAG.search(b.md)]
    said = [norm(POINTS.sub("", b.md)) for b in text if POINTS.match(b.md)]
    lettered_ = [n for b in text if re.fullmatch(r"\((?:[a-h]|[ivx]+)\)", b.marker or "") and len(n := norm(POINTS.sub("", b.md))) > 30]
    return any(len(t) > 30 and t not in have for t in said) or len(lettered_) > 1 and not any(t in have for t in lettered_)


def regions(blocks: list[L.Block], heads: list[Heading]) -> dict[tuple, list[tuple[Heading, list[L.Block]]]]:
    out: dict[tuple, list] = {}
    for k, h in enumerate(heads):
        end = heads[k + 1].index if k + 1 < len(heads) else len(blocks)
        body = blocks[h.index + 1:end]
        body = [b for b in body if not (b.kind == "text" and not b.marker and re.fullmatch(r"Page \d{1,3}", b.md))
                and not (b.kind == "text" and CHAPTER.match(b.md))]
        # "Question 3 pertains to the Case Study." stands above the next heading
        cut = next((j for j, b in enumerate(body) if b.kind == "text" and re.match(
            r"^(?:Questions? \d+.{0,40}pertains? to|Learning Objective \d ?:|[A-Z]{2,3} ?\d{3}[A-Z]?.{0,60}Learning Objective)", b.md)
            and j > 2 and j >= len(body) - 7 and not any(is_part(x) for x in body[j:])), None)
        if cut is not None:
            if k + 1 < len(heads) and "pertain" in body[cut].md:
                heads[k + 1].preface = body[cut:]
            body = body[:cut]
        cut = next((j for j, b in enumerate(body) if j > 2 and (is_map(b) or b.kind == "text" and not b.marker and TAIL.search(b.md))), None)
        if cut is not None:
            body = body[:cut]
        cut = next((j for j, b in enumerate(body) if j > 1 and b.kind == "text" and DIVIDER.match(b.md)
                    and (b.bold or b.size >= 13.5)), None)
        if cut is not None:
            body = body[:cut]
        key = (OLD_EXAMS[h.exam], h.year, h.season, h.num, h.parts)
        out.setdefault(key, []).append((h, body))
    return out


def plain_words(blocks: list[L.Block]) -> set[str]:
    return set(re.findall(r"[a-z]{5,}|\d[\d,.]{2,}", " ".join(b.md for b in blocks).lower()))


def renumbered(qblocks, sblocks, qreg: dict, sblocks_heads: list[Heading]) -> dict[tuple, tuple]:
    """A sitting whose solutions carry other numbers than its questions: as many of
    each, so they go together in the order they are printed."""
    out: dict[tuple, tuple] = {}
    ends = [h.index for h in sblocks_heads[1:]] + [len(sblocks)]
    by_sitting: dict[tuple, list] = {}
    for h, end in zip(sblocks_heads, ends):
        if end - h.index > 6:        # not a line of the contents
            by_sitting.setdefault((OLD_EXAMS[h.exam], h.year, h.season), []).append((h, sblocks[h.index + 1:end]))
    for sitting, sols in by_sitting.items():
        asked = sorted((k for k in qreg if k[:3] == sitting), key=lambda k: qreg[k][0][0].index)
        if len(asked) == len(sols) > 2 and {k[3] for k in asked} != {h.num for h, _ in sols}:
            words = [plain_words(qreg[k][0][1]) for k in asked]
            shared = [[len(w & plain_words(body)) / max(1, len(w)) for _, body in sols] for w in words]
            by_order = sum(shared[i][i] for i in range(len(asked)))
            by_number = sum(max((shared[i][j] for j, (h, _) in enumerate(sols) if h.num == k[3]), default=0) for i, k in enumerate(asked))
            if by_order > by_number and by_order > 0.35 * len(asked):
                out.update({k: sol for k, sol in zip(asked, sols)})
    return out


def is_part(b: L.Block) -> bool:
    return bool(re.fullmatch(r"\([a-h]\)", b.marker or "")) and b.kind == "text"


def asked_of(body: list[L.Block]) -> list[L.Block]:
    """The question alone, out of a set that prints each question with its answer.
    Either the whole question comes first and "Solution:" repeats it, or each part
    is printed once, its answer under the commentary on it."""
    start = next((j + 1 for j, b in enumerate(body) if re.match(r"^Exam Question\b", b.md)), None)
    if start is None:
        start = len(split_preamble(body)[0])
    body = body[start:]
    marks = [j for j, b in enumerate(body) if b.kind == "text" and b.bold and (COMMENTARY.match(b.md) or SOLUTION.match(b.md))]
    first = next((j for j, b in enumerate(body) if is_part(b)), 0)
    if not marks:
        return body
    if first < marks[0] and sum(is_part(b) for b in body[marks[0]:]) and body[first].marker in [b.marker for b in body[marks[0]:] if is_part(b)]:
        return body[:marks[0]]
    out, keep, bare = [], True, False
    for j, b in enumerate(body):
        if is_part(b):
            # a part with no comment on it: its answer starts right under its own words
            ends = next((k for k in range(j + 1, len(body)) if is_part(body[k])), len(body))
            bare = j > marks[0] and not any(k in marks for k in range(j, ends))
            keep = True
        elif bare and not re.fullmatch(r"\([ivx]+\)", b.marker or ""):
            keep = False
        elif b.kind == "text" and b.bold and COMMENTARY.match(b.md):
            keep = False
        elif b.kind == "text" and b.bold and SOLUTION.match(b.md):
            continue
        if keep:
            out.append(b)
    return out


# ── a question that is mostly equations ─────────────────────────────────────
#
# The investment courses set prose and mathematics in one line of an equation
# editor, which the page keeps as loose glyphs. Such a stretch is shown as the
# SOA printed it, part by part: the labels are read off the page itself, since
# one can stand inside what the reader took for an equation.


def margin_labels(doc, blocks: list[L.Block], known: list[str] | None = None, loose: bool = False) -> list[tuple[str, int, float]]:
    """(a), (b)… at the margin between a region's first and last block: label, page, y."""
    first, last = blocks[0], blocks[-1]
    found: list[tuple[str, int, float]] = []
    x = None
    for page in range(first.page, last.page + 1):
        words = doc[page].get_text("words")
        for w in sorted(words, key=lambda w: (round(w[1]), w[0])):
            m = re.fullmatch(r"\(?([a-h])\)", w[4])
            if not m or w[0] > 175 or (page == first.page and w[1] < first.y0 - 4) or (page == last.page and w[1] > last.y1):
                continue
            if any(v[0] < w[0] - 1 and abs((v[1] + v[3]) / 2 - (w[1] + w[3]) / 2) < 5 and v[4].strip() for v in words):
                continue
            if (known and m.group(1) not in known) or (not loose and found and m.group(1) <= found[-1][0]) or (x is not None and abs(w[0] - x) > (40 if loose else 14)):
                continue
            x = w[0] if x is None else x
            found.append((m.group(1), page, w[1]))
    return found


def between_lines(page, y: float) -> float:
    """The nearest blank row to a height, so that a cut never runs through a
    fraction that stands taller than the label beside it."""
    import pymupdf
    key = "_rows"
    rows = getattr(page.parent, key, None) or {}
    if page.number not in rows:
        pix = page.get_pixmap(dpi=144, colorspace=pymupdf.csGRAY)
        rows[page.number] = [min(pix.samples[i * pix.stride:i * pix.stride + pix.width]) > 200 for i in range(pix.height)]
        setattr(page.parent, key, rows)
    blank = rows[page.number]
    at = min(max(int(y * 2), 1), len(blank) - 2)
    for d in range(0, 56):
        for k in ((at - d, at + d) if d < 14 else (at - d,)):
            if 1 <= k < len(blank) - 1 and blank[k - 1] and blank[k] and blank[k + 1]:
                return k / 2
    return y


def bands(blocks: list[L.Block], start: tuple[int, float], end: tuple[int, float]) -> list[list]:
    """The page strips between two points, each as tall as what stands on it."""
    out = []
    for page in range(start[0], end[0] + 1):
        here = [b for b in blocks if b.page == page]
        if not here:
            continue
        lo = max(min(b.y0 for b in here), start[1] if page == start[0] else 0)
        hi = min(max(b.y1 for b in here), end[1] if page == end[0] else 1e9)
        if hi - lo > 4:
            out.append([page, min(b.x0 for b in here) - 30, lo, 560, hi])
    return out


def garbled(b: L.Block) -> bool:
    return b.kind == "image" and b.alt == "equation" or b.kind == "text" and bool(re.search(r"[A-Za-z]{23,}", re.sub(r"\$[^$]*\$", "", b.md)))


def piece(doc, blocks: list[L.Block], start: tuple[int, float], end: tuple[int, float], label: str) -> str:
    """One stretch as text where it is text, and as printed from the first line that isn't."""
    inside = [b for b in blocks if start <= (b.page, b.y0 + 3) and (b.page, b.y0 + 3) < end and not ANSWER_LINE.match(b.md)]
    torn = any((b.page == start[0] and b.y0 + 3 < start[1] < b.y1 - 3) for b in blocks if garbled(b))
    lead: list[L.Block] = []
    if not torn:
        for b in inside:
            if garbled(b) or "$" in b.md and b.kind == "text":
                break
            lead.append(b)
        if len(lead) == len(inside) or not any(garbled(b) for b in inside):
            lead = inside
    if lead and label and lead[0].marker in (f"({label})", f"{label})"):
        lead = [L.Block(**{**lead[0].__dict__, "marker": "", "md": POINTS.sub("", lead[0].md)})] + lead[1:]
    text = join(lead)
    if len(lead) == len(inside) and not torn:
        return text
    at = (lead[-1].page, between_lines(doc[lead[-1].page], lead[-1].y1 + 1)) if lead else start
    slots = ["{{image:%s}}" % json.dumps({"boxes": [box], "alt": "printed"}, separators=(",", ":")) for box in bands(blocks, at, end)]
    return "\n\n".join([text] * bool(text) + slots)


def as_printed(doc, body: list[L.Block], known: list[str] | None = None, asked: dict[str, str] | None = None) -> tuple[str, dict[str, str], str, dict[str, str]]:
    """A region's stem and parts, and the commentary on each."""
    labels = margin_labels(doc, body)
    if known and [n for n, _, _ in labels] != known:
        loose = margin_labels(doc, body, loose=True)       # one letter wrong, out of order
        labels = loose if len(loose) == len(known) else labels
        if len(labels) == len(known):      # lettered one way in the questions, another in the solutions
            labels = [(k, pg, y) for k, (_, pg, y) in zip(known, labels)]
        else:
            labels = margin_labels(doc, body, known)
    last = (body[-1].page, body[-1].y1 + 2)
    edges = [("", body[0].page, between_lines(doc[body[0].page], body[0].y0 - 2))] + \
        [(n, pg, between_lines(doc[pg], y - 1)) for n, pg, y in labels]
    texts, notes = {}, {}
    for i, (name, pg, y) in enumerate(edges):
        end = (edges[i + 1][1], edges[i + 1][2]) if i + 1 < len(edges) else last
        start = (pg, y)
        inside = [b for b in body if start <= (b.page, b.y0 + 3) < end]
        for j, b in enumerate(inside):
            if b.kind == "text" and COMMENTARY.match(b.md):
                k = j + 1
                while k < len(inside) and inside[k].kind == "text" and inside[k].italic and not inside[k].marker.startswith("("):
                    k += 1
                notes[name] = join([L.Block(**{**b.__dict__, "md": b.md[COMMENTARY.match(b.md).end():]})] * bool(b.md[COMMENTARY.match(b.md).end():].strip()) + inside[j + 1:k])
                start = (inside[k - 1].page, between_lines(doc[inside[k - 1].page], inside[k - 1].y1 + 1))
                break
        if asked and name and name not in notes:
            k = 0                    # the question again, above its answer
            while k < len(inside) and inside[k].kind == "text" and repeats(inside[k], asked.get(name, "")):
                k += 1
            if 0 < k < len(inside):
                start = (inside[k].page, between_lines(doc[inside[k].page], inside[k].y0 - 1))
        if name in notes and start >= end:
            texts[name] = ""
            continue
        texts[name] = piece(doc, body, start, end, name)
    return texts.pop(""), texts, notes.pop("", ""), notes


def case_study(doc, body: list[L.Block], above: float) -> str | None:
    """The case study a question's own pages link, by the address behind the link."""
    if not body:
        return None
    first, last = body[0], body[-1]
    for page in range(first.page, last.page + 1):
        for a in doc[page].get_links():
            uri, y = a.get("uri") or "", a["from"].y0
            if re.search(r"case|gifreu|cfefd|cfesdm|retda", uri, re.I) and uri.startswith("https://www.soa.org/") and uri.endswith(".pdf") \
                    and (page > first.page or y >= min(first.y0, above) - 40) and (page < last.page or y <= last.y1 + 4):
                return uri
    return None


def convert(course: str, out: Path) -> dict:
    import pymupdf
    src = source(course)
    qid = next(k for k in src if k.startswith("questions"))
    sid = next(k for k in src if k.startswith("solutions"))
    qpath, spath = fetch(src[qid]["id"]), fetch(src[sid]["id"])
    qdoc, sdoc = pymupdf.open(qpath), pymupdf.open(spath)
    qtoc, stoc = qdoc.get_toc(), sdoc.get_toc()
    qblocks, sblocks = read_document(qpath), read_document(spath)
    qheads, sheads = find_headings(qblocks, qtoc), find_headings(sblocks, stoc)
    qreg, sreg = regions(qblocks, qheads), regions(sblocks, sheads)
    sreg = {k: kept for k, v in sreg.items() if (kept := [p for p in v if not re.search(r"\.{6,}", p[0].title)])}   # not the contents
    loose = {k[:4]: v for k, v in sreg.items()}
    borrowed: list[str] = []
    moved = renumbered(qblocks, sblocks, qreg, sheads)
    records, notes = [], []
    together = sum(bool(b.kind == "text" and b.bold and COMMENTARY.match(b.md)) for b in qblocks) > len(qheads)
    asked_twice = []                 # two questions the SOA prints under one title
    for key, places in qreg.items():
        whole = max(places, key=lambda p: len(p[1]))
        a = plain_words(whole[1])
        other = [p for p in places if p is not whole and len(p[1]) > 4 and (len(plain_words(p[1]) & a) < 0.3 * len(plain_words(p[1])) or asks_more(p[1], whole[1]))]
        asked_twice.append((key, [p for p in places if p not in other], bool(other), ""))
        if other:
            asked_twice.append((key, other, True, "-2"))
    for key, places, twice, suffix in asked_twice:
        old, year, season, num, only = key
        head, body = max(places, key=lambda p: len(p[1]))
        gone = parts_not_on(body)
        body = [without_notes(b) for b in body if not (b.kind == "text" and re.search(
            r"remaining parts of this question are no longer on", b.md))]
        body = lettered([b for b in body if b.md or b.marker or b.kind != "text"])
        body = relettered(body)
        pre, rest = split_preamble(body)
        if together:
            rest = asked_of(body)
        stem, parts, total = split_question(rest, first=only[0] if only else "a")
        if not parts and only:
            stem, parts, total = split_question(rest)
        while stem and not stem[0].md and re.fullmatch(r"\d{1,2}\.", stem[0].marker or "") or \
                stem and stem[0].kind == "text" and re.fullmatch(r"\d{1,2}\.", stem[0].md):
            stem = stem[1:]          # the question's own number
        if stem and re.fullmatch(r"\d{1,2}\.", stem[0].marker or ""):
            stem[0].marker = ""
        stem = [b for b in stem if not (b.kind == "text" and not b.marker and IRRELEVANT.match(b.md))]     # a part that lost its letter
        off: dict[str, set[str]] = {}
        for p in parts:
            p.dropped = p.dropped or p.label in gone
            if not p.dropped:
                off[p.label] = subparts_off(p.blocks)
                worth = {b.marker: float(m.group(1)) for b in p.blocks if re.fullmatch(r"\([ivx]+\)", b.marker or "")
                         and (m := POINTS.match(LO_TAG.sub("", IRRELEVANT.sub("", b.md)).strip()))}
                if off[p.label] and p.points and abs(sum(worth.values()) - p.points) < 0.01:
                    p.points -= sum(worth.get(x, 0) for x in off[p.label])
                p.blocks = without_irrelevant(p.blocks)
        codes: list[str] = []
        for h, bb in places:
            codes += h.codes or outcome_codes(split_preamble(bb)[0], h.objective) or ([str(h.objective)] if h.objective else [])
        for p in parts:
            codes += p.codes
        codes = list(dict.fromkeys(codes))
        rid = f"{course.lower().replace('-', '')}-{old.lower()}-{year}{season[0].lower()}-q{num}{only.replace('-', '')}{suffix}"
        sol = [moved[key]] if key in moved else sreg.get(key) or loose.get(key[:4])
        if not sol:
            # numbered one way in the questions and another in the solutions
            words = [norm(b.md) for p in parts for b in p.blocks if len(norm(b.md)) > 40] or \
                [norm(b.md) for b in stem if len(norm(b.md)) > 60]
            for k2, v in sreg.items():
                if k2 not in qreg and k2[:3] == key[:3]:
                    text = norm(" ".join(b.md for b in v[0][1]))
                    if len(words) > 1 and sum(w in text for w in words) >= 0.5 * len(words):
                        sol = v
            asked_words = plain_words(body)
            for k2, v in sreg.items():
                # filed under another paper's name in one of the two documents
                if not sol and k2 not in qreg and k2[1:4] == key[1:4] and \
                        len(asked_words & plain_words(max(v, key=lambda p: len(p[1]))[1])) > 0.6 * len(asked_words):
                    sol = v
        rec = {"id": rid, "course": course, "originally": old, "year": year, "session": season, "num": num,
               "only": only, "codes": codes, "title": head.title, "page": qblocks[head.index].page + 1,
               "places": [[h.objective, int(m.group(1))] for h, _ in places if (m := re.match(r"^(\d{1,2})\. ?(?:Fall|Spring)", h.title))],
               "points": total, "stem": join(head.preface + stem), "parts": [], "warnings": []}
        printed = re.search(r"https://www\.soa\.org/\S+?\.pdf", re.sub(r"(?<=[-/])[* \n]+", "", " ".join(b.md for b in head.preface + pre)))
        rec["case"] = case_study(qdoc, body, qblocks[head.index].y0) or (printed and "case" in printed.group(0) and printed.group(0)) or None
        if sol and key not in moved and sol is not sreg.get(key) and sol is not loose.get(key[:4]):
            borrowed.append(f"{rid} takes the solution headed {sol[0][0].title}")
        if not rec["stem"] and not parts:
            rec["warnings"].append("the question isn't printed in the set")
        if not sol:
            rec["warnings"].append("no solution in the set")
            notes.append(f"{rid}: no solution")
            records.append(rec)
            continue
        near = plain_words(body)
        shead, sbody = max(sol, key=lambda p: (len(near & plain_words(p[1])) if twice else 0, len(p[1])))
        rec["solution_page"] = sblocks[shead.index].page + 1
        if not codes:
            rec["codes"] = codes = shead.codes or outcome_codes(sbody[:20], shead.objective)
        labels = [p.label for p in parts]
        gone = parts_not_on(sbody)
        for p in parts:
            p.dropped = p.dropped or p.label in gone
        asked = {p.label: asked_text(p.lead + p.blocks) for p in parts}
        overall, answers = split_solution(sbody, labels, asked, asked_text(stem))
        if parts and overall.blocks and not answers and not any(SOLUTION.match(b.md) for b in sbody):
            begun = next((i for i, b in enumerate(sbody) if b.kind == "text" and COMMENTARY.match(b.md)), None)
            if begun is None:
                begun = max((i + 1 for i, b in enumerate(sbody) if PREAMBLE.match(b.md)), default=0)
            overall, answers = split_solution(sbody[begun:], labels, asked, asked_text(stem), bare=True)
        for p in parts:
            a = answers.get(p.label)
            if a:
                a.blocks = without_subparts([b for b in a.blocks if not ALONE.match(b.md)], off.get(p.label, set()))
        rec["commentary"] = join(overall.commentary)
        if labels[:1] == ["a"] and not parts[0].dropped and not answers.get(parts[0].label, Answer()).blocks and any(a.blocks for a in answers.values()):
            # the first part's answer, printed with no letter before the lettered ones
            said = [b for b in overall.blocks if not repeats(b, asked_text(stem) + asked[parts[0].label])]
            if sum(len(norm(b.md)) for b in said) > 60 or any(b.kind == "image" for b in said):
                answers.setdefault(parts[0].label, Answer()).blocks = said
        if parts:
            for p in parts:
                a = answers.get(p.label, Answer())
                rec["parts"].append({
                    "label": p.label, "points": p.points, "codes": p.codes, "stem": join(p.lead + p.blocks),
                    "dropped": p.dropped, "answer": join(without_irrelevant(a.blocks)), "commentary": join(a.commentary)})
            away = [b for b in sbody if b.kind == "text" and IN_WORKBOOK.search(b.md)]
            if away and len(join(overall.blocks)) < 260 and not any(x["answer"] for x in rec["parts"]):
                overall.blocks = []
                for x in rec["parts"]:
                    x["answer"] = join(away[:1])
            live = [x for x in rec["parts"] if not x["dropped"]]
            if overall.blocks and len(live) == 1 and not live[0]["answer"]:
                live[0]["answer"], overall.blocks = join(overall.blocks), []      # the one part there is
            if overall.blocks and not any(x["answer"] for x in rec["parts"]):
                rec["warnings"].append("the solution isn't split into parts")
                rec["answer"] = join(overall.blocks)
        else:
            rec["answer"] = join(overall.blocks) or "\n\n".join(join(a.blocks) for a in answers.values())
        text = rec["stem"] + "".join(p["stem"] for p in rec["parts"])
        reply = rec.get("answer", "") + "".join(p["answer"] for p in rec["parts"])
        if course.startswith("INV") and rest and (text.count('"equation"') >= 3 or reply.count('"equation"') >= 4):
            stem_md, asked_md, _, _ = as_printed(qdoc, rest)
            pre, sol_rest = split_preamble(sbody)
            at = next((i for i, b in enumerate(pre) if b.kind == "text" and SOLUTION.match(b.md)), None)
            if at is not None and any(re.fullmatch(r"\(?a\)", b.marker or "") for b in pre[at:]):
                sol_rest = sbody[at + 1:]        # "a)" was taken for an outcome
            overall_md, reply_md, note, notes_md = as_printed(sdoc, sol_rest or sbody, list(asked_md) or None, asked)
            rec.update(stem=join(head.preface) + ("\n\n" if head.preface else "") + stem_md, commentary=note or rec["commentary"], warnings=[], parts=[
                {"label": n, "points": next((p.points for p in parts if p.label == n), None), "codes": [], "stem": t, "dropped": n in gone,
                 "answer": reply_md.get(n, ""), "commentary": notes_md.get(n, "")} for n, t in asked_md.items()])
            rec.pop("answer", None)
            if not any(p["answer"] for p in rec["parts"]):
                rec["answer"] = overall_md
            rec["printed"] = True        # and its text, for whoever tags it: half of it is glyphs
            rec["raw"] = " ".join(w[4] for pg in range(rest[0].page, rest[-1].page + 1) for w in qdoc[pg].get_text("words")
                                  if (pg > rest[0].page or w[1] >= rest[0].y0 - 3) and (pg < rest[-1].page or w[1] <= rest[-1].y1))
        records.append(rec)
    missing = [k for k in sreg if k not in qreg and k[:4] not in {q[:4] for q in qreg}]
    out.mkdir(parents=True, exist_ok=True)
    (out / f"{course}.jsonl").write_text("".join(json.dumps(r, ensure_ascii=False) + "\n" for r in records))
    return {"course": course, "placements": len(qheads), "questions": len(records), "solutions": len(sreg), "borrowed": borrowed,
            "toc": sum(1 for t in qtoc if re.search(r"(?:Fall|Spring),? 20\d\d", t[1]) and not CHAPTER.match(t[1].strip())),
            "unmatched solutions": missing, "notes": notes}


def report(records: list[dict]) -> Counter:
    c: Counter = Counter()
    for r in records:
        texts = [r["stem"]] + [p["stem"] for p in r["parts"]]
        c["questions"] += 1
        c["no solution"] += "no solution in the set" in r["warnings"]
        c["unsplit"] += any("split" in w for w in r["warnings"])
        c["no parts"] += not r["parts"]
        c["no codes"] += not r["codes"]
        live = [p for p in r["parts"] if not p["dropped"]]
        c["parts"] += len(live)
        c["parts, no answer"] += sum(not p["answer"] for p in live)
        c["parts, no stem"] += sum(not p["stem"] for p in live)
        c["pictures"] += sum(t.count("{{image:") for t in texts + [p["answer"] for p in r["parts"]] + [r.get("answer", "")])
        c["dropped parts"] += len(r["parts"]) - len(live)
        c["no points"] += not (r["points"] or all(p["points"] for p in live) and live)
    return c


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--course", action="append", choices=sorted(COURSES))
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--out", type=Path, required=True)
    args = ap.parse_args(argv)
    for course in (sorted(COURSES) if args.all else args.course or []):
        info = convert(course, args.out)
        recs = [json.loads(line) for line in (args.out / f"{course}.jsonl").read_text().splitlines()]
        print(json.dumps({**info, **report(recs)}))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
