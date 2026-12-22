#!/usr/bin/env python3
"""
verify_paper.py — one past paper as a VERIFY work packet.

`docs/verification-plan.md` §3–4: every remaining past-paper question is checked
against the paper it was sat on, so the paper is the unit of work. This builds
the packet a validate agent works through, with everything that can be done
without a model already done:

  * The packet's members are every vault question that cites the paper, across
    banks: Exam 9's bank holds questions CAS set on Exam 7 and Exam 8 papers
    (`originally_exam`), and they belong with that paper.
  * The paper comes from the shared source cache (`verify_sources.py`), OCR'd
    once. The report side — points, parts, sample answers, the examiner's
    report, a multiple-choice key — comes from `pdf_extract.py`, as the
    converter reads it.
  * Each question's stem is **located** in the booklet by its own tokens and
    diffed against the pages it lands on. A clean diff needs no page image; a
    diverging one says which pages to render. (`pdf_extract.py`'s booklet
    alignment is good enough to write a first draft, but on an OCR'd scan it
    misplaces prompts, so the check locates them independently.)
  * The **blind stem** (no key, no explanation, no sample answer) is written
    apart from the source side, so a pass recomputes before it reads the answer
    (P5).

Usage:
  python3 scripts/verify_paper.py list [--all]
  python3 scripts/verify_paper.py build --exam "Exam 5" --year 2019 --session Fall
  python3 scripts/verify_paper.py build --soa fm --questions <url> --solutions <url> --ids 351-462

`build` writes into a folder named for the paper (`exam-6u-2018s`, `soa-fm-351-462`),
under `--out` (default: `packets/` in the source cache), so parallel builds of two
papers never share one:
  packet.md         read first — the paper, its citation, one row per question
  blind/<n>.md      the stem only: recompute from this before reading anything else
  source/<n>.md     the stem diff, the mechanical checks, the paper's own prompt and
                    the examiner's report or solution for that question
  packet.json       the same, machine-readable
"""

from __future__ import annotations

import argparse
import contextlib
import io
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import verify_lib as V  # noqa: E402
import verify_sources as S  # noqa: E402

REPO_ROOT = V.REPO_ROOT
PDF_LINKS = REPO_ROOT / "quiz" / "src" / "data" / "examPdfLinks.ts"

# Exams sat once a year: pdf_extract leaves the session out of the id.
SINGLE_SITTING = {"Exam 7", "Exam 8", "Exam 9"}

# Section headings whose content is the answer side of a question file.
ANSWER_HEADING_RE = re.compile(
    r"(?i)^(explanation|examiner'?s?\s+report|sample\s+answers?|solution|answer)\b"
)
HEADING_RE = re.compile(r"^(#{1,6})\s+(.*?)\s*$")
# `-q3`, a lettered half `-q3ace`, a second question the publisher gave one number `-q3-2`
QNUM_RE = re.compile(r"-q(\d+)(?:[a-h]+)?(?:-\d)?$|-(\d+)$")
PAGE_PENALTY = 3.5


# ─── Frontmatter ──────────────────────────────────────────────────────────────

def fm_value(fm: str, key: str) -> str:
    m = re.search(r"^" + re.escape(key) + r":\s*(.*)$", fm, re.M)
    return m.group(1).strip().strip('"').strip("'") if m else ""


def question_meta(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    fm, _body = V.split_frontmatter(text)
    fm = fm or ""
    block = V.parse_verification(text) or {}
    qid = fm_value(fm, "id")
    m = QNUM_RE.search(qid)
    return {
        "path": V.rel_path(path),
        "id": qid,
        "num": int(m.group(1) or m.group(2)) if m else None,
        "exam": fm_value(fm, "exam"),
        "paper_exam": fm_value(fm, "originally_exam") or fm_value(fm, "exam"),
        "year": fm_value(fm, "year"),
        "session": fm_value(fm, "session"),
        "type": fm_value(fm, "type"),
        "points": fm_value(fm, "points"),
        "answer": fm_value(fm, "answer"),
        "off_syllabus": fm_value(fm, "off_syllabus") == "true",
        "status": str(block.get("status") or "unverified"),
    }


# ─── The paper table ──────────────────────────────────────────────────────────

def paper_links(text: str | None = None) -> dict[tuple[str, str, str], str]:
    """`('Exam 5', '2019', 'fall')` → the paper's URL, from the app's table.

    Read from the vault (no `text`), a CIA paper the app's table can't hold, a
    zip of the paper, its workbooks and the sample solutions, comes from the
    source manifest instead (`manifest_papers`), and an old FSA exam's questions
    from the curated set of the course they are now on (`curated_papers`)."""
    out: dict[tuple[str, str, str], str] = {}
    if text is None:
        text = PDF_LINKS.read_text(encoding="utf-8") if PDF_LINKS.is_file() else ""
        out.update(manifest_papers())
        out.update(curated_papers())
    for m in re.finditer(r"'(Exam [^|']+)\|(\d{4})\|(\w+)':\s*\{\s*url:\s*'([^']+)'", text):
        out[(m.group(1), m.group(2), m.group(3).lower())] = m.group(4)
    return out


MONTHS = ("january february march april may june july august september october "
          "november december").split()


def cia_exam_label(exam: str) -> str:
    """The manifest's exam name as the bank files it: `ACIA Capstone` is `Exam ACIA-CAPSTONE`."""
    return "Exam ACIA-CAPSTONE" if exam == "ACIA Capstone" else f"Exam {exam}"


def manifest_papers(path: Path | None = None) -> dict[tuple[str, str, str], str]:
    """The CIA's papers in scripts/question_sources.json, keyed as the bank files
    them: `June 2025` → ('Exam F1PC', '2025', 'spring'), a sitting from August on
    `fall` (scripts/cia_extract.py's `--session`)."""
    path = path or REPO_ROOT / "scripts" / "question_sources.json"
    if not path.is_file():
        return {}
    data = json.loads(path.read_text(encoding="utf-8"))
    docs = data["documents"] if isinstance(data, dict) else data
    out: dict[tuple[str, str, str], str] = {}
    for d in docs:
        if d.get("body") != "CIA" or not re.search(r"-paper$|^cia-acia-capstone-.*-questions-common-part$", d.get("id", "")):
            continue
        m = re.fullmatch(r"(\w+) (\d{4})", d.get("sitting", "").strip())
        when = m.group(1).lower() if m else ""
        if when in ("spring", "fall"):
            # F1FIE has two 2025 papers: June's, with no solutions, and the one the CIA
            # calls Spring 2025, which has them and is the bank's.
            out[(cia_exam_label(d["exam"]), m.group(2), when)] = d["url"]
            continue
        if when not in MONTHS:
            continue
        session = "spring" if MONTHS.index(when) < 7 else "fall"
        out.setdefault((cia_exam_label(d["exam"]), m.group(2), session), d["url"])
    return out


# An old FSA exam's question in its new course's bank: `cfe101-erm-2024s-q3`.
CURATED_ID_RE = re.compile(r"^[a-z]+\d{3}[a-z]?-[a-z]+-\d{4}[sf]-q\d")


def curated_papers() -> dict[tuple[str, str, str], str]:
    """Each old paper a curated set draws on → that set's solutions, which print
    the question, its answer and the commentary. The key names both exams, since
    one old paper's questions went to several courses, each with its own set."""
    path = REPO_ROOT / "scripts" / "question_sources.json"
    if not path.is_file():
        return {}
    data = json.loads(path.read_text(encoding="utf-8"))
    sets = {re.sub(r"\W", "", m.group(1)): d["url"] for d in (data["documents"] if isinstance(data, dict) else data)
            if (m := re.fullmatch(r"soa-(.+)-curated-solutions", d.get("id", "")))}
    out = {}
    for course, url in sets.items():
        folder = re.sub(r"^([a-z]+)(\d.*)$", r"exam-\1-\2", course)
        for f in (REPO_ROOT / "questions" / folder).glob("*.md"):
            meta = question_meta(f)
            if CURATED_ID_RE.match(meta["id"]):
                out[paper_key(meta)] = url
    return out


def paper_key(meta: dict) -> tuple[str, str, str] | None:
    if not meta["year"]:
        return None
    if CURATED_ID_RE.match(meta.get("id", "")):
        old = meta["paper_exam"].replace("Exam ", "")
        return (f"{meta['exam']} ({old})", meta["year"], meta["session"].lower())
    return (meta["paper_exam"], meta["year"], meta["session"].lower())


def all_questions() -> list[dict]:
    return [question_meta(p) for p in sorted((REPO_ROOT / "questions").glob("*/*.md"))
            if V.is_content_file(p)]


def extract_code(exam: str) -> str:
    """`Exam 6C` → `6c`, `Exam MAS-II` → `mas-ii`: pdf_extract's `--exam`."""
    return exam.replace("Exam", "").strip().lower()


# ─── Blind stem and token diff ────────────────────────────────────────────────

def blind_stem(body: str) -> str:
    """A question body with every answer-side section removed.

    A heading that names an explanation, examiner's report, sample answer or
    solution starts a cut that runs to the next heading of the same or higher
    level — so `## Part b` survives its part a's `### Examiner Report`, and the
    prompt of each part stays.
    """
    out: list[str] = []
    cut_level: int | None = None
    for line in body.split("\n"):
        h = HEADING_RE.match(line)
        if h:
            level = len(h.group(1))
            if cut_level is not None and level <= cut_level:
                cut_level = None
            if cut_level is None and ANSWER_HEADING_RE.match(h.group(2)):
                cut_level = level
                continue
        if cut_level is None:
            out.append(line)
    return re.sub(r"\n{3,}", "\n\n", "\n".join(out)).strip() + "\n"


def diffable(stem: str) -> str:
    """The stem as the booklet prints it: no options (checked against the key's
    record instead) and no headings — `## Part a (0.25 points)` is the vault's
    furniture, and its points are checked mechanically."""
    return "\n".join(
        l for l in stem.split("\n")
        if not re.match(r"^\s*-\s+[A-E]\)", l) and not HEADING_RE.match(l)
    )


def _delatex(text: str) -> str:
    # An environment's name (`\begin{cases}`) is markup, not a word the page prints.
    text = re.sub(r"\\(?:begin|end)\{[^}]*\}", " ", text)
    text = text.replace("{,}", ",").replace("\\,", "").replace("\\%", "%").replace("\\$", "$")
    return re.sub(r"\\[A-Za-z]+", " ", text)


def numbers(text: str) -> list[str]:
    """Every number as printed, thousands separators dropped: `4,200,000` → `4200000`."""
    text = re.sub(r"(?<=\d),(?=\d{3}\b)", "", _delatex(text))
    out = []
    for m in re.finditer(r"\d+(?:\.\d+)?", text):
        n = m.group(0)
        if "." in n:
            n = n.rstrip("0").rstrip(".") or "0"
        out.append(n)
    return out


def words(text: str) -> list[str]:
    return re.findall(r"[a-z]{4,}", _delatex(text).lower())


# How close a run carrying the question's printed number has to score to the
# best run overall to be preferred. Below this the number is more likely a
# stray line (a table row starting "12.") than the question's own heading.
MARKED_RUN_SHARE = 0.8
# A CAS booklet starts every question on a page of its own, its number in the
# page's first lines under the running header. A number placed there is the
# question's heading, not a stray table row, so it is trusted further: OCR'd
# exhibits score badly on their own page, and the old share let Exam 6U Spring
# 2018 Q11–Q19 drift onto their neighbours' pages.
HEADED_RUN_SHARE = 0.4
PAGE_HEAD_LINES = 4
# A question heading as the booklet prints it: `13.` or `13)` opening a line.
ANY_MARKER_RE = re.compile(r"^\s*(\d{1,3})\s*[.)](?=\s|$)")


def question_marker(num: int) -> re.Pattern:
    """The question's own heading in a booklet: its number alone at the start
    of a line, as `432.` or `432)` — never `432.50` or a number mid-sentence."""
    return re.compile(rf"(?m)^\s*{num}\s*[.)](?=\s|$)")


def page_heading(text: str) -> int | None:
    """The question number a booklet page opens on, when it opens on one.

    Only the first few non-empty lines are read, past a running header and the
    previous question's `CONTINUED ON NEXT PAGE` and page number."""
    seen = 0
    for line in text.splitlines():
        if not line.strip():
            continue
        m = ANY_MARKER_RE.match(line)
        if m and re.search(r"\S", line[m.end():]):
            return int(m.group(1))
        seen += 1
        if seen >= PAGE_HEAD_LINES:
            return None
    return None


def locate(stem: str, pages: dict[int, str], max_span: int = 3, num: int | None = None) -> dict:
    """Find the run of consecutive pages that best holds `stem`, and diff it.

    Scored on the stem's numbers and words found in the run, less a little per
    page so a question is not padded with its neighbours' pages. When the
    question's number is given, a run whose pages print it as a heading wins
    over a better-scoring one that doesn't, unless it scores far worse — a
    booklet can hold two near-identical questions (SOA FM prints Q437 again as
    Q453), and only the number tells them apart. Returns the
    pages, the stem numbers the run lacks (counted as a multiset, so a number
    printed twice has to be there twice), word recall and a verdict:

      clean     every number found, ≥95% of the words
      check     at most two numbers missing, or ≥85% of the words
      diverges  anything worse — read the page image
    """
    s_nums, s_words = Counter(numbers(stem)), Counter(words(stem))
    total_n, total_w = sum(s_nums.values()), sum(s_words.values())
    order = sorted(pages)
    marker = question_marker(num) if num is not None else None
    heads = {p: page_heading(pages[p]) for p in order}
    best: tuple[float, list[int], Counter, Counter] | None = None
    best_marked: tuple[float, list[int], Counter, Counter] | None = None
    best_headed: tuple[float, list[int], Counter, Counter] | None = None
    for i in range(len(order)):
        for span in range(1, max_span + 1):
            run = order[i:i + span]
            if len(run) < span or run[-1] - run[0] != span - 1:
                break
            # A page that opens on another question's heading ends this one.
            if any(heads[p] is not None and heads[p] != num for p in run[1:]):
                break
            joined = "\n".join(pages[p] for p in run)
            p_nums, p_words = Counter(numbers(joined)), Counter(words(joined))
            got_n = sum(min(c, p_nums[k]) for k, c in s_nums.items())
            got_w = sum(min(c, p_words[k]) for k, c in s_words.items())
            # A page beyond the first has to earn its place: two more numbers
            # or three more words, or the run is a neighbour's padding.
            score = got_n * 2 + got_w - PAGE_PENALTY * (span - 1)
            if best is None or score > best[0]:
                best = (score, run, p_nums, p_words)
            if marker and marker.search(joined) and (best_marked is None or score > best_marked[0]):
                best_marked = (score, run, p_nums, p_words)
            if num is not None and heads[run[0]] == num and (
                    best_headed is None or score > best_headed[0]):
                best_headed = (score, run, p_nums, p_words)
    if best is not None and best_headed is not None and best_headed[0] >= HEADED_RUN_SHARE * best[0]:
        best = best_headed
    elif best is not None and best_marked is not None and best_marked[0] >= MARKED_RUN_SHARE * best[0]:
        best = best_marked
    if best is None:
        return {"pages": [], "missing_numbers": sorted(s_nums.elements()), "word_recall": 0.0,
                "missing_words": [], "verdict": "diverges"}
    _score, run, p_nums, p_words = best
    missing_n = sorted((s_nums - p_nums).elements())
    missing_w = sorted((s_words - p_words).elements())
    recall = 1.0 if not total_w else (total_w - len(missing_w)) / total_w
    if not missing_n and recall >= 0.95:
        verdict = "clean"
    elif len(missing_n) <= 2 and recall >= 0.85:
        verdict = "check"
    else:
        verdict = "diverges"
    return {"pages": run, "missing_numbers": missing_n, "word_recall": round(recall, 3),
            "missing_words": missing_w[:25], "verdict": verdict, "stem_numbers": total_n,
            "stem_words": total_w, "all_missing_words": missing_w}


# ─── The reverse diff: every booklet line in some stem ────────────────────────
#
# `locate` asks whether the file's words are on the page. That misses a line
# the file *dropped*: Exam 6U Spring 2017 Q11 lost "The net investment gain
# ratio for all lines in 2015 is 3.5%." and was graded clean, since every word
# it kept was still on its page. So the booklet is also read line by line
# against the stems. A line is checked against the union of the paper's stems
# rather than its own question's, because a page locator can be a page off and
# a page can hold the end of one question and the start of the next.

# How much of a booklet line has to be found, in order, in some stem.
LINE_PRESENT_SHARE = 0.85
# A line with fewer normalised tokens than this says too little to check.
MIN_LINE_TOKENS = 3
# Page furniture and question scaffolding: a running header, the page number,
# `CONTINUED ON NEXT PAGE`, a question's or a part's points line, a lone list
# label, the closing line.
BOOKLET_FURNITURE_RE = re.compile(
    r"(?i)^(?:EXAM\b.*\b(?:SPRING|FALL|MAY|NOVEMBER|OCTOBER)\b.*\d{4}"
    r"|.*CONTINUED.{0,8}NEXT\s*PAGE.*"
    r"|\d+"
    r"|\d{1,3}\s*[.)]?\s*\(?\s*[\d.G]+\s*points?\s*\)?"
    r"|[a-h]\s*[.)]?\s*\(?\s*[\d.]+\s*points?\s*\)?"
    r"|\(?[ivx]+[.)]"
    r"|[\u2022o\-*]"
    r"|END\s+OF\s+EXAMINATION)\s*$"
)
POINTS_TAIL_RE = re.compile(r"(?i)points?\W*\)?\s*\S{0,6}$")
# A part's lead as a paper prints it, "(a) (2 points) Outline four…": the vault
# writes it as a "## Part a (2 points)" heading, so only the words after it compare.
PART_LEAD_RE = re.compile(r"^\(?[a-z]{1,4}\)\s*\(\d+(?:\.\d+)?\s*points?\)\s*", re.I)
LINE_TOKEN_RE = re.compile(r"[A-Za-z0-9%$.,'()=+/-]+")


def line_tokens(text: str) -> list[str]:
    r"""A line's words and numbers, lower-cased, as both sides can be compared:
    LaTeX commands and markdown dropped, `\$` and `{,}` read as printed,
    typographic quotes and dashes folded, edge punctuation stripped."""
    text = text.replace("\\$", "$").replace("{,}", ",")
    text = re.sub(r"\\(?:begin|end)\{[^}]*\}", " ", text)
    text = re.sub(r"\\[A-Za-z]+", " ", text)
    text = re.sub(r"[*_`>#|{}\\\[\]^&~]", " ", text)
    for a, b in (("\u2013", "-"), ("\u2014", "-"), ("\u2019", "'"), ("\u2018", "'"),
                 ("\u201c", '"'), ("\u201d", '"'), ("\u2022", " ")):
        text = text.replace(a, b)
    out = []
    for tok in LINE_TOKEN_RE.findall(text):
        tok = tok.lower().replace("$", "").strip(".,;:()\"'-")
        if tok and not set(tok) <= set("-=+/"):
            out.append(tok)
    return out


def _in_order(a: list[str], b: list[str]) -> int:
    """Length of the longest common subsequence of `a` and `b`."""
    prev = [0] * (len(b) + 1)
    for x in a:
        cur = [0]
        for j, y in enumerate(b):
            cur.append(prev[j] + 1 if x == y else max(prev[j + 1], cur[j]))
        prev = cur
    return prev[-1]


class StemIndex:
    """The paper's stems as one token sequence, indexed for line lookups."""

    def __init__(self, stems: list[str]):
        self.seq: list[str] = []
        for stem in stems:
            self.seq += line_tokens(stem) + ["\x00"]  # no match runs across two stems
        self.positions: dict[str, list[int]] = defaultdict(list)
        for i, tok in enumerate(self.seq):
            self.positions[tok].append(i)
        self.joined = " " + " ".join(self.seq) + " "
        # The same text with every gap closed: OCR runs words together
        # ("whya financially strong insurer participating ina").
        self.compact = "".join(re.findall(r"[a-z0-9%]", " ".join(self.seq)))

    def share(self, toks: list[str]) -> float:
        """The share of `toks` found in order inside one window of some stem."""
        n = len(toks)
        if not n:
            return 1.0
        if f" {' '.join(toks)} " in self.joined:
            return 1.0
        compact = "".join(re.findall(r"[a-z0-9%]", " ".join(toks)))
        if len(compact) >= 12 and compact in self.compact:
            return 1.0
        slack = max(2, n // 4)
        best = 0
        # Anchor on the line's rarest tokens that the stems hold at all.
        anchors = sorted({t for t in toks if t in self.positions},
                         key=lambda t: len(self.positions[t]))[:3]
        for tok in anchors:
            offsets = [i for i, t in enumerate(toks) if t == tok]
            for pos in self.positions[tok][:200]:
                for off in offsets:
                    start = max(0, pos - off - slack)
                    best = max(best, _in_order(toks, self.seq[start:start + n + 2 * slack]))
                    if best == n:
                        return 1.0
        return best / n


def furniture_skeletons(pages: dict[int, str], share: float = 0.5) -> set[str]:
    """Lines whose letters repeat on at least `share` of the pages: running
    headers the patterns above don't name."""
    counts: Counter = Counter()
    for text in pages.values():
        counts.update({re.sub(r"[^a-z]", "", l.lower()) for l in text.splitlines()})
    floor = max(3, share * len(pages))
    return {k for k, c in counts.items() if len(k) >= 5 and c >= floor}


def missing_booklet_lines(pages: dict[int, str], stems: list[str], check: list[int] | None = None,
                          threshold: float = LINE_PRESENT_SHARE) -> list[dict]:
    """Every booklet line on the `check` pages that no stem holds.

    Each comes back as `{page, line, share}`: the page it is on, the line as
    the booklet prints it, and the best in-order share any stem reached. OCR
    noise in a table is the usual false lead; a line of prose or a data line
    is a dropped sentence until the page says otherwise.
    """
    index = StemIndex(stems)
    repeated = furniture_skeletons(pages)
    out = []
    for page in sorted(check if check is not None else pages):
        for raw in (pages.get(page) or "").splitlines():
            line = raw.strip()
            if not line or BOOKLET_FURNITURE_RE.match(line) or POINTS_TAIL_RE.search(line):
                continue
            if re.sub(r"[^a-z]", "", line.lower()) in repeated:
                continue
            toks = line_tokens(PART_LEAD_RE.sub("", re.sub(r"^\s*[o\u2022]\s+", "", line)))
            if len(toks) < MIN_LINE_TOKENS:
                continue
            share = index.share(toks)
            if share < threshold:
                out.append({"page": page, "line": line, "share": round(share, 2)})
    return out


def owner_of(page: int, located: dict[int, list[int]]) -> list[int]:
    """The questions located on `page`, or failing that the nearest one before it."""
    here = sorted(n for n, pages in located.items() if page in pages)
    if here:
        return here
    before = [(max(pages), n) for n, pages in located.items() if pages and max(pages) < page]
    return [max(before)[1]] if before else []


# ─── Mechanical checks against the extracted record ───────────────────────────

PART_HEADING_RE = re.compile(r"(?im)^##\s+Part\s+([a-z])\b[^\n]*?\(([\d.]+)\s*points?\)")


def _num(value) -> float | None:
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def _clip(text: str, width: int = 80) -> str:
    text = re.sub(r"\s+", " ", text).strip()
    return text if len(text) <= width else text[: width - 1] + "…"


def mechanical_checks(meta: dict, body: str, record: dict | None) -> list[str]:
    """What the paper's own record says that the vault file contradicts.

    Points, part labels and points, and for multiple choice the key and the
    options. Each line is a lead for the pass to confirm on the page, not a
    finding on its own: the extractor can misread too.
    """
    if record is None:
        return ["the paper's report has no record for this question number"]
    issues: list[str] = []
    vp, rp = _num(meta["points"]), _num(record.get("points"))
    if vp is not None and rp is not None and abs(vp - rp) > 1e-9:
        issues.append(f"points: vault {meta['points']}, report {record.get('points')}")
    v_parts = {m.group(1): float(m.group(2)) for m in PART_HEADING_RE.finditer(body)}
    r_parts = {str(p.get("label")): _num(p.get("points")) for p in record.get("parts") or []}
    if v_parts and r_parts:
        if sorted(v_parts) != sorted(r_parts):
            issues.append(f"parts: vault {','.join(sorted(v_parts))}, report {','.join(sorted(r_parts))}")
        for label in sorted(set(v_parts) & set(r_parts)):
            if r_parts[label] is not None and abs(v_parts[label] - r_parts[label]) > 1e-9:
                issues.append(f"part {label} points: vault {v_parts[label]:g}, report {r_parts[label]:g}")
    key = record.get("answer")
    if key and meta["answer"] and key.strip().upper() != meta["answer"].strip().upper():
        issues.append(f"key: vault {meta['answer']}, publisher {key}")
    r_opts = record.get("options") or {}
    if r_opts:
        v_opts = dict(re.findall(r"(?m)^\s*-\s+([A-E])\)\s*(.*)$", body))
        for letter in sorted(set(v_opts) | set(r_opts)):
            if letter not in v_opts or letter not in r_opts:
                issues.append(f"option {letter}: missing on one side")
            else:
                # A formula option comes out of a PDF's text layer scrambled — its
                # tokens in another order — so compare what numbers each holds,
                # and flag only the direction that is a transcription error: a
                # number the vault prints that the publisher's option does not.
                extra = Counter(numbers(v_opts[letter])) - Counter(numbers(r_opts[letter]))
                if extra:
                    issues.append(f"option {letter}: vault has {', '.join(sorted(extra.elements()))} "
                                  f"not in the publisher's {_clip(r_opts[letter])!r}")
    return issues


# ─── Extraction ───────────────────────────────────────────────────────────────

def _run_extract(argv: list[str]) -> None:
    import pdf_extract  # noqa: PLC0415

    sink = io.StringIO()
    with contextlib.redirect_stdout(sink), contextlib.redirect_stderr(sink):
        code = pdf_extract.main(argv)
    if code:
        raise SystemExit(f"pdf_extract failed:\n{sink.getvalue()[-2000:]}")


def cas_records(exam: str, year: str, session: str, url: str) -> list[dict]:
    """The report side of a CAS paper, read by the converter's own extractor.

    Run without OCR: the report has a text layer, and the booklet is located
    from the source cache's OCR instead. Cached beside the source.
    """
    pdf = S.source_file(url)
    out = S.source_dir(url) / "extract"
    records = out / "records.jsonl"
    if not records.is_file():
        argv = ["--exam", extract_code(exam), "--year", year, "--session", session.title(),
                "--pdf", str(pdf), "--out", str(out), "--no-render"]
        if exam in SINGLE_SITTING:
            argv.append("--single-sitting")
        _run_extract(argv)
    return [json.loads(l) for l in records.read_text(encoding="utf-8").splitlines() if l.strip()]


def cia_records(exam: str, year: str, session: str, zip_url: str) -> list[dict]:
    """A CIA sitting's questions and printed solutions, read by `cia_extract.py`.

    The paper and its sample solutions are two files of one zip; the converter's
    own records are turned into this script's shape, each part's solution its
    one sample answer. Cached beside the zip.
    """
    import cia_extract  # noqa: PLC0415
    import question_sources  # noqa: PLC0415

    entry = question_sources.by_url(zip_url)
    if entry is None:
        raise SystemExit(f"{zip_url}: not in scripts/question_sources.json")
    out = S.source_dir(zip_url) / "extract"
    path = out / "cia-records.json"
    if not path.is_file():
        out.mkdir(parents=True, exist_ok=True)
        code = exam.replace("Exam", "").strip()
        sink = io.StringIO()
        with contextlib.redirect_stdout(sink), contextlib.redirect_stderr(sink):
            cia_extract.main(["--source", entry["id"], "--code", code, "--exam", exam,
                              "--prefix", "x", "--year", year, "--session", session.title(),
                              "--records", str(path), "--dry-run"])
    data = json.loads(path.read_text(encoding="utf-8"))
    sols = data["solutions"]
    return [{"num": q["num"], "body": q["stem"], "points": q["points"],
             "parts": [{"label": p["label"], "points": p["points"], "prompt": p["prompt"],
                        "samples": [sols.get(str(q["num"]), {}).get(p["label"], "")]}
                       for p in q["parts"]]}
            for q in data["paper"]]


WORKBOOK_PAGE = 1000


def with_extra(loc: dict, extra_pages: dict[int, str]) -> dict:
    """`loc` with the figures and words found on the extra pages taken out of
    its missing lists, the pages that held them named, and the verdict redone."""
    if not extra_pages or not (loc.get("missing_numbers") or loc.get("all_missing_words")):
        return loc
    nums = {n: Counter(numbers(t)) for n, t in extra_pages.items()}
    wds = {n: Counter(words(t)) for n, t in extra_pages.items()}
    left_n, left_w, used = [], [], set()
    for kind, missing, pool in (("n", loc["missing_numbers"], nums), ("w", loc["all_missing_words"], wds)):
        for tok in missing:
            page = next((n for n, c in pool.items() if c[tok] > 0), None)
            if page is None:
                (left_n if kind == "n" else left_w).append(tok)
            else:
                pool[page][tok] -= 1
                used.add(page)
    total_w = loc.get("stem_words") or 0
    recall = 1.0 if not total_w else (total_w - len(left_w)) / total_w
    verdict = ("clean" if not left_n and recall >= 0.95
               else "check" if len(left_n) <= 2 and recall >= 0.85 else "diverges")
    return {**loc, "missing_numbers": left_n, "missing_words": left_w[:25], "all_missing_words": left_w,
            "word_recall": round(recall, 3), "verdict": verdict, "extra_pages": sorted(used)}


def cia_workbook_pages(workbook_url: str) -> dict[int, str]:
    """The answer workbook's sheets as pages `WORKBOOK_PAGE`+1…, each as Excel shows it."""
    return {WORKBOOK_PAGE + n: text for n, text in S.read_pages(workbook_url)}


SHEET_QUESTION_RE = re.compile(r"^##\s.*?\bQ(\d+)", re.M)


def workbook_gaps(extra_pages: dict[int, str], texts: dict[int, str]) -> dict[int, list[dict]]:
    """The workbook's data lines no question holds, by the question its sheet is for.

    The reverse diff of the booklet's, for what the paper leaves to its
    workbook: a sheet's line carrying a figure (a table row, "Expenses (as a %
    of the premium) | 15%") that the question it belongs to doesn't print was
    dropped in conversion. `texts` is each question's whole text (stem and
    parts), by number. A part's own prompt and a line the sheets repeat are
    skipped; spacing round a dash ("12 - Ult") is read as the vault writes it.
    """
    out: dict[int, list[dict]] = defaultdict(list)
    seen: set[tuple[int, str]] = set()
    for page, text in sorted(extra_pages.items()):
        m = SHEET_QUESTION_RE.search(text)
        if not m or int(m.group(1)) not in texts:
            continue
        num = int(m.group(1))
        index = StemIndex([diffable(texts[num])])
        for raw in text.splitlines():
            line = re.sub(r"\s+-\s+(?=[A-Za-z])", "-", raw.strip(" |"))
            if (not re.search(r"\d", line) or PART_LEAD_RE.match(line) or line.startswith("##")
                    or re.match(r"\S+ Question \d+ \(\d+(?:\.\d+)? points?\)$", line)
                    or (num, line) in seen):
                continue
            toks = line_tokens(line.replace("|", " "))
            if len(toks) < MIN_LINE_TOKENS:
                continue
            seen.add((num, line))
            share = index.share(toks)
            if share < LINE_PRESENT_SHARE:
                out[num].append({"page": page, "line": line, "share": round(share, 2)})
    return out


def cia_paper_pages(paper_url: str) -> list[int]:
    """The English questions of a CIA paper: after the cover, before the French half."""
    import cia_extract  # noqa: PLC0415

    pages = []
    for n, text in S.read_pages(paper_url):
        if cia_extract.FRENCH_COVER_RE.search(text):
            break
        if n > 1 and not cia_extract.BACK_COVER_RE.search(text):
            pages.append(n)
    return pages


def soa_records(code: str, q_url: str, s_url: str) -> list[dict]:
    q_pdf, s_pdf = S.source_file(q_url), S.source_file(s_url)
    out = S.source_dir(q_url) / f"extract-{S.cache_key(s_url)}"
    records = out / "records.jsonl"
    if not records.is_file():
        _run_extract(["--exam", code, "--questions", str(q_pdf), "--solutions", str(s_pdf),
                      "--out", str(out), "--no-render"])
    return [json.loads(l) for l in records.read_text(encoding="utf-8").splitlines() if l.strip()]


# ─── Packet ───────────────────────────────────────────────────────────────────

def _source_text(record: dict | None) -> str:
    if record is None:
        return "_No record for this question in the extracted paper._\n"
    out: list[str] = []
    if record.get("body"):
        source = record.get("prompt_source") or ""
        note = " (OCR; spot-check against the page)" if record.get("ocr") else ""
        out.append(f"### The paper's prompt, as extracted{note}\n\n{record['body'].strip()}\n")
        if source == "aligned" or record.get("ocr"):
            out.append("_The extractor aligned this prompt on an OCR'd scan; the stem diff above "
                       "is the better guide to which pages hold the question._\n")
    for letter, text in sorted((record.get("options") or {}).items()):
        out.append(f"- {letter}) {text}")
    if record.get("options"):
        out.append("")
    if record.get("answer"):
        out.append(f"**Publisher's key:** {record['answer']}\n")
    for part in record.get("parts") or []:
        out.append(f"### Part {part.get('label')} ({part.get('points')} points)\n")
        if part.get("prompt"):
            out.append(f"{part['prompt'].strip()}\n")
        for i, sample in enumerate(part.get("samples") or [], 1):
            out.append(f"**Sample answer {i}**\n\n{sample.strip()}\n")
        if part.get("report"):
            out.append(f"**Examiner's report**\n\n{part['report'].strip()}\n")
    if record.get("solution"):
        out.append(f"### Publisher's solution\n\n{record['solution'].strip()}\n")
    if record.get("examiner_report") and not record.get("parts"):
        out.append(f"### Examiner's report\n\n{record['examiner_report'].strip()}\n")
    for alt in record.get("alternatives") or []:
        out.append(f"### Alternative\n\n{str(alt).strip()}\n")
    return "\n".join(out).strip() + "\n"


def _stem_of(meta: dict) -> tuple[str, str]:
    text = (REPO_ROOT / meta["path"]).read_text(encoding="utf-8")
    _fm, body = V.split_frontmatter(text)
    return body, blind_stem(body)


def reverse_diff(members: list[dict], paper: list[dict], booklet: dict[int, str],
                 located: dict[int, list[int]], stems: dict[str, str]) -> dict[int, list[dict]]:
    """The booklet lines no stem on the paper holds, by the question they fall to.

    Read over the members' located pages and one page either side (a locator
    can be a page off), against every question on the paper, verified or not.
    """
    wanted = {p for m in members for page in located.get(m["num"], []) for p in (page - 1, page, page + 1)}
    # …but never past the paper's own questions: not the instructions page
    # before the first, nor the point-value chart after the last.
    held = [p for pages in located.values() for p in pages]
    wanted = {p for p in wanted & set(booklet) if held and min(held) <= p <= max(held)}
    lines = missing_booklet_lines(booklet, [stems[q["path"]] for q in paper], sorted(wanted))
    out: dict[int, list[dict]] = defaultdict(list)
    for item in lines:
        for n in owner_of(item["page"], located) or [0]:
            out[n].append(item)
    return out


def build_packet(members: list[dict], records: list[dict], urls: list[str], label: str,
                 booklet_url: str, booklet_pages: list[int], out: Path,
                 titles: list[str] | None = None, paper: list[dict] | None = None,
                 extra_pages: dict[int, str] | None = None) -> dict:
    """`extra_pages`: where the paper puts what its pages don't print (a CIA
    answer workbook's sheets, numbered `WORKBOOK_PAGE`+1…). A stem's figures and
    words missing from its booklet pages are looked for there (`with_extra`)."""
    by_num = {r["num"]: r for r in records}
    meta = S.fetch(booklet_url)
    texts = dict(S.read_pages(booklet_url))
    booklet = {p: texts[p] for p in booklet_pages if p in texts}
    (out / "blind").mkdir(parents=True, exist_ok=True)
    (out / "source").mkdir(parents=True, exist_ok=True)

    # Every question on the paper is located, verified or not, so a booklet
    # line can be matched to whichever stem holds it.
    paper = list({q["path"]: q for q in [*(paper or []), *members]}.values())
    bodies = {q["path"]: _stem_of(q) for q in paper}
    stems = {k: diffable(v[1]) for k, v in bodies.items()}
    located = {q["num"]: locate(stems[q["path"]], booklet, num=q["num"])
               for q in paper if q["num"] is not None}
    dropped = reverse_diff(members, paper, booklet,
                           {n: loc["pages"] for n, loc in located.items()}, stems)

    gaps = workbook_gaps(extra_pages or {}, {q["num"]: bodies[q["path"]][1] for q in paper
                                             if q["num"] is not None})

    rows = []
    for m in sorted(members, key=lambda m: (m["num"] or 0, m["path"])):
        body, stem = bodies[m["path"]]
        record = by_num.get(m["num"])
        loc = with_extra(dict(located.get(m["num"]) or locate(stems[m["path"]], booklet, num=m["num"])),
                         extra_pages or {})
        missing_lines = dropped.get(m["num"], []) + gaps.get(m["num"], [])
        if missing_lines and loc["verdict"] == "clean":
            loc["verdict"] = "check"
        checks = mechanical_checks(m, body, record)
        ocr_hit = sorted(set(loc["pages"]) & set(meta.get("ocr_pages") or []))
        n = m["num"]

        head = (f"# {m['id']} — blind stem\n\n`{m['path']}` · {m['type']} · "
                f"{m['points'] or '?'} points{' · off-syllabus' if m['off_syllabus'] else ''}\n\n"
                "Recompute from this before opening the source file.\n\n---\n\n")
        (out / "blind" / f"{n}.md").write_text(head + stem, encoding="utf-8")

        pages = S.ranges(loc["pages"]) if loc["pages"] else "?"
        diff_lines = [f"- booklet page(s): {pages}"
                      + (f" (OCR'd: {S.ranges(ocr_hit)})" if ocr_hit else "")
                      + (f"; the rest on page(s) {S.ranges(loc['extra_pages'])}" if loc.get("extra_pages") else ""),
                      f"- verdict: **{loc['verdict']}** — word recall {loc['word_recall']:.0%}"]
        if loc["missing_numbers"]:
            diff_lines.append("- stem numbers not on those pages: " + ", ".join(loc["missing_numbers"]))
        if loc["missing_words"]:
            diff_lines.append("- stem words not on those pages: " + ", ".join(loc["missing_words"]))
        for item in missing_lines:
            where = "workbook line not in the question" if item["page"] > WORKBOOK_PAGE else "booklet line not in any stem"
            diff_lines.append(f"- {where} (p.{item['page']}, "
                              f"{item['share']:.0%} found): {_clip(item['line'], 120)}")
        if loc["verdict"] != "clean" and loc["pages"]:
            diff_lines.append(f"- read it: `python3 scripts/verify_sources.py render "
                              f"\"{booklet_url}\" --pages {pages}`")
        report_pages = (record or {}).get("pages", {}).get("solution") or []
        body_lines = [f"# {m['id']} — source side\n", "## Stem diff against the booklet\n",
                      *diff_lines, "", "## Mechanical checks\n",
                      *([f"- {c}" for c in checks] or ["- none: points, parts and key agree"]), "",
                      f"## The paper (report pages {S.ranges(report_pages) or '?'})\n",
                      _source_text(record)]
        (out / "source" / f"{n}.md").write_text("\n".join(body_lines), encoding="utf-8")
        rows.append({**m, "booklet_pages": loc["pages"], "verdict": loc["verdict"],
                     "missing_numbers": loc["missing_numbers"], "word_recall": loc["word_recall"],
                     "missing_lines": missing_lines,
                     "report_pages": report_pages, "checks": checks})

    titles = titles or [""] * len(urls)
    citations = [S.citation(S.fetch(u), title=t) for u, t in zip(urls, titles)]
    verdicts = Counter(r["verdict"] for r in rows)
    lines = [
        f"# Packet: {label}\n",
        f"{len(rows)} question(s) · stems {verdicts['clean']} clean, {verdicts['check']} to check, "
        f"{verdicts['diverges']} diverging · "
        f"{sum(1 for r in rows if r['checks'])} with mechanical leads · "
        f"{sum(len(r['missing_lines']) for r in rows)} booklet line(s) in no stem\n",
        "## Source\n",
        *[f"- {c}" for c in citations],
        *([f"- pages {WORKBOOK_PAGE + 1}+ are the answer workbook's sheets, in its order "
             "(the tables the paper leaves to it)"] if extra_pages else []),
        f"- booklet pages {S.ranges(booklet_pages)}"
        + (f"; OCR'd {S.ranges(meta.get('ocr_pages') or [])}" if meta.get("ocr_pages") else "")
        + (f"; image-only {S.ranges(meta.get('image_pages') or [])}" if meta.get("image_pages") else ""),
        "",
        "Cite a question as the line above with its locator, e.g. "
        f"`python3 scripts/verify_sources.py cite \"{urls[0]}\" --locator \"Q12, pp.6-7, 58-59\"`.\n",
        "## For each question\n",
        "1. Read `blind/<n>.md` and recompute (P5) — before anything else.",
        "2. Read `source/<n>.md`: key or sample answers, then the stem diff and the mechanical leads.",
        "3. `clean` needs no image. `check` and `diverges` do: render the pages it names and read them.",
        "4. Record the pass (or the finding) in this packet's batch file for `verify_record.py batch`.\n",
        "## Questions\n",
        "| # | File | Status | Stem | Booklet | Report | Leads | Lines |",
        "|---:|---|---|---|---|---|---:|---:|",
    ]
    for r in rows:
        lines.append(f"| {r['num']} | `{r['path']}` | {r['status']} | {r['verdict']} | "
                     f"{S.ranges(r['booklet_pages']) or '?'} | {S.ranges(r['report_pages']) or '?'} | "
                     f"{len(r['checks'])} | {len(r['missing_lines'])} |")
    if dropped.get(0):
        lines += ["", "## Booklet lines on no located question's page", "",
                  *[f"- p.{i['page']}: {_clip(i['line'], 120)}" for i in dropped[0]]]
    (out / "packet.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    packet = {"label": label, "sources": citations, "booklet_pages": booklet_pages, "questions": rows}
    (out / "packet.json").write_text(json.dumps(packet, indent=1, ensure_ascii=False), encoding="utf-8")
    return packet


# ─── CLI ──────────────────────────────────────────────────────────────────────

def cmd_list(args: argparse.Namespace) -> int:
    links = paper_links()
    groups: dict[tuple, list[dict]] = defaultdict(list)
    for q in all_questions():
        key = paper_key(q) or ("SOA sample set", q["path"].split("/")[1], "")
        groups[key].append(q)
    print("| Paper | Questions | Not verified | Off-syllabus | Banks | Source |")
    print("|---|---:|---:|---:|---|---|")
    for key in sorted(groups):
        qs = groups[key]
        todo = [q for q in qs if q["status"] != "verified"]
        if not todo and not args.all:
            continue
        banks = ",".join(sorted({q["path"].split("/")[1] for q in qs}))
        url = links.get(key, "") if key[0] != "SOA sample set" else ""
        print(f"| {' '.join(k for k in key if k).strip()} | {len(qs)} | {len(todo)} | "
              f"{sum(q['off_syllabus'] for q in todo)} | {banks} | "
              f"{url or ('—' if key[0] != 'SOA sample set' else 'pass --questions/--solutions')} |")
    return 0


def _select(qs: list[dict], include_verified: bool) -> list[dict]:
    return [q for q in qs if include_verified or q["status"] != "verified"]


def packet_slug(exam: str = "", year: str = "", session: str = "", soa: str = "",
                ids: str | None = None) -> str:
    """The packet's own folder name: `exam-6u-2018s`, or `soa-fm-351-462`."""
    if soa:
        return re.sub(r"[^a-z0-9]+", "-", f"soa-{soa}-{ids or 'all'}".lower()).strip("-")
    code = re.sub(r"[^a-z0-9]+", "-", exam.lower()).strip("-")
    return f"{code}-{year}{session.strip().lower()[:1]}"


def packet_dir(out: str | None, slug: str) -> Path:
    """Where a packet is written: always a folder named for its paper.

    `--out` is the folder that holds packets, not the packet itself, so two
    agents building two papers in parallel with the same `--out` never write
    into one folder (two Exam 6U builds into `packet/` overwrote each other).
    An `--out` already named for this paper is used as it is."""
    base = Path(out) if out else S.cache_root() / "packets"
    return base if base.name == slug else base / slug


def cmd_build(args: argparse.Namespace) -> int:
    if args.soa:
        if not (args.questions and args.solutions):
            raise SystemExit("--soa needs --questions and --solutions URLs")
        bank = f"exam-{args.soa}"
        wanted = set(S.page_spec(args.ids, 10_000)) if args.ids else None
        paper = [q for q in all_questions() if q["path"].split("/")[1] == bank
                 and q["num"] is not None]
        members = _select([q for q in paper if wanted is None or q["num"] in wanted], args.all)
        records = soa_records(args.soa, args.questions, args.solutions)
        meta = S.fetch(args.questions)
        booklet_pages = list(range(1, meta["pages"] + 1))
        urls, booklet_url = [args.questions, args.solutions], args.questions
        label = f"SOA {args.soa.upper()} sample questions" + (f" {args.ids}" if args.ids else "")
        titles = [f"SOA Exam {args.soa.upper()} Sample Questions",
                  f"SOA Exam {args.soa.upper()} Sample Solutions"]
        slug = packet_slug(soa=args.soa, ids=args.ids)
    else:
        if not (args.exam and args.year and args.session):
            raise SystemExit("give --exam, --year and --session (or --soa)")
        key = (args.exam, str(args.year), args.session.lower())
        url = args.url or paper_links().get(key)
        if not url:
            raise SystemExit(f"no paper for {key} in {V.rel_path(PDF_LINKS)}; pass --url")
        paper = [q for q in all_questions() if paper_key(q) == key]
        members = _select(paper, args.all)
        zipped = S.zip_members(url)
        if zipped:
            # A CIA sitting: the paper and its sample solutions are files of one zip.
            pick = lambda pat, bad=None: next(  # noqa: E731
                m for m in zipped if re.search(pat, m, re.I) and not (bad and re.search(bad, m, re.I)))
            paper_url = pick(r"\.pdf$", r"solution")
            solutions_url = pick(r"solution.*\.pdf$")
            workbook_url = next((m for m in zipped if re.search(r"(answer|memberid).*\.xlsx$", m, re.I)), None)
            if not members:
                print("nothing to check: every question on this paper is verified (pass --all to include them)")
                return 0
            records = cia_records(args.exam, str(args.year), args.session, url)
            label = f"{args.exam} {args.session.title()} {args.year}"
            out = packet_dir(args.out, packet_slug(exam=args.exam, year=str(args.year), session=args.session))
            packet = build_packet(members, records, [paper_url, solutions_url], label, paper_url,
                                  cia_paper_pages(paper_url), out,
                                  [f"CIA {label} paper", f"CIA {label} sample solutions"], paper=paper,
                                  extra_pages=cia_workbook_pages(workbook_url) if workbook_url else None)
            print(f"{out / 'packet.md'} — {len(packet['questions'])} question(s)")
            return 0
        records = cas_records(args.exam, str(args.year), args.session, url)
        report_start = min((p for r in records for p in r.get("pages", {}).get("solution") or []),
                           default=S.fetch(url)["pages"] + 1)
        booklet_pages = list(range(1, report_start))
        urls, booklet_url = [url], url
        label = f"{args.exam} {args.session.title()} {args.year}"
        titles = [f"CAS {label} — exam and examiner's report"]
        slug = packet_slug(exam=args.exam, year=str(args.year), session=args.session)
    if not members:
        print("nothing to check: every question on this paper is verified (pass --all to include them)")
        return 0
    out = packet_dir(args.out, slug)
    packet = build_packet(members, records, urls, label, booklet_url, booklet_pages, out, titles,
                          paper=paper)
    print(f"{out / 'packet.md'} — {len(packet['questions'])} question(s)")
    return 0


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="command", required=True)
    p = sub.add_parser("list", help="every past paper, with what is left to check on it")
    p.add_argument("--all", action="store_true", help="include fully verified papers")
    p = sub.add_parser("build", help="build one paper's packet")
    p.add_argument("--exam", help='the paper\'s exam label, e.g. "Exam 5"')
    p.add_argument("--year")
    p.add_argument("--session", help="Spring | Fall")
    p.add_argument("--url", help="override the paper URL from examPdfLinks.ts")
    p.add_argument("--soa", help="an SOA sample set instead: fm | p")
    p.add_argument("--questions", help="SOA questions PDF URL")
    p.add_argument("--solutions", help="SOA solutions PDF URL")
    p.add_argument("--ids", help="SOA question numbers, e.g. 351-462")
    p.add_argument("--all", action="store_true", help="include already verified questions")
    p.add_argument("--out", help="the folder to write the packet's own folder into "
                                 "(default: packets/ in the source cache); the packet lands "
                                 "in <out>/<exam>-<year><s|f>/")
    args = ap.parse_args(argv)
    return cmd_list(args) if args.command == "list" else cmd_build(args)


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except BrokenPipeError:  # `list | head`
        sys.stderr.close()
