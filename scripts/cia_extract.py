#!/usr/bin/env python3
"""
cia_extract.py — a CIA past paper and its sample solutions → question files.

The CIA's FCIA exams and Capstone (docs/question-sources.md, Step 4) are
published as a zip per sitting: the paper (English then French in one PDF), the
sample solutions (a PDF of participants' passing answers, "unedited and in their
original language"), the candidate's Excel answer sheet and the solutions
workbook. This reads all four and writes `questions/<bank>/<id>.md`, with no
model retyping anything (docs/pdf-question-pipeline.md):

- **The paper**: the English half, read through `pdf_extract.read_pages`, so an
  exhibit is a GFM table. A question starts at `F1PC Question N (P points)`; a
  part at `(a) (P points)`; a sub-part at `i. (P points)`, kept inside its part
  (the parser reads parts a-h only). Text between two parts sets up the second.
- **The answer sheet**: a tab repeats its question and sometimes holds data the
  PDF does not print (F1PC Q7's claims). A block of rows whose figures the PDF
  does not print goes into the question, as a table.
- **The sample solutions**: each part's text as printed. "Please see the … tab"
  becomes that tab of the solutions workbook — the cells the participant added
  to the answer sheet, as Excel displays them. "No solutions deemed sufficient
  were available." stays as the CIA wrote it.

- **A paper published without solutions** (`UNSOLVED`: the 2024 sittings and
  F3FIE May 2025) is read by its own path, `open_blocks`, because those papers
  set their headings, lists and formulas in other ways. Every part says "No
  answer yet." and the file carries `no_solution: true`. So does a question of a
  solved paper for which the CIA had no sufficient answer to any part; it is
  read the same way and keeps the CIA's own sentence.

What is a judgment — the topic, learning objective, difficulty and concepts —
comes from a decisions file (`--decisions`, JSON keyed by question number):

    {"1": {"topic": "...", "learning_objective": "...", "difficulty": "medium",
           "wiki_link": ["Concepts/Ratemaking"]}}

Usage
-----
    python3 scripts/cia_extract.py --source cia-f1pc-june-2025-paper \\
        --code F1PC --exam "Exam F1PC" --prefix cia-f1pc --year 2025 \\
        --session Spring --decisions decisions.json --out questions/exam-f1pc

`--only 4,5` writes those questions alone. `--dry-run` prints the files instead of writing them; `--records` writes the
parsed records as JSON for inspection.
"""

from __future__ import annotations

import argparse
import io
import json
import re
import sys
import tempfile
import zipfile
from dataclasses import dataclass, field
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

# ─── The paper ────────────────────────────────────────────────────────────────

# The French half opens on its own cover: `EXAMEN FICA-1`, `EXAMEN AICA-C`.
FRENCH_COVER_RE = re.compile(r"^\s*EXAMEN\s+(?:FICA|AICA)\b", re.M)
# The CIA's back cover, the last page of each half.
BACK_COVER_RE = re.compile(r"Canadian Institute of Actuaries\s*\n.*360 Albert Street", re.S)
QUESTION_RE = re.compile(r"(?m)^[ \t]*(?:[A-Z0-9]+ )?Question (\d+)(?:[ \t]*[-–][ \t]*\w+)?[ \t]*\((\d+(?:\.\d+)?) points?\)[ \t]*$")
PART_RE = re.compile(r"(?m)^[ \t]*\(([a-h])\)[ \t]*\((\d+(?:\.\d+)?) points?\)[ \t]*")
SUBPART_RE = re.compile(r"(?m)^[ \t]*(i{1,3}|iv|v|vi{0,3})\.[ \t]*(?:\n[ \t]*)?(?=\(\d+(?:\.\d+)?\s*points?\))")
PAGE_NUMBER_RE = re.compile(r"(?m)^[ \t]*\d{1,3}[ \t]*$\n?")
# `◦` sets a second-level bullet alone on its line; the shared reader takes any
# lone bullet glyph as a first-level one, so mark it as the `o` it nests.
SUB_GLYPH_RE = re.compile(r"(?m)^[ \t]*◦[ \t]*\n[ \t]*")
TAB_RE = re.compile(r"[“\"]([^”\"]*?Q\s*\d+[^”\"]*?)[”\"]\s*tab", re.I)


def _pe():
    import pdf_extract  # noqa: PLC0415 — PyMuPDF is imported lazily there

    return pdf_extract


def read_pages(path: Path, **kw) -> list:
    """`pdf_extract.read_pages`, kept beside the source cache: reading a paper's
    tables takes a minute or two, and a re-run changes only what is done with them.
    Keyed on the PDF's bytes and the reader's own code, so neither can go stale."""
    import hashlib  # noqa: PLC0415
    import pickle  # noqa: PLC0415

    import verify_sources as vs  # noqa: PLC0415

    key = hashlib.sha256(Path(path).read_bytes() + (HERE / "pdf_extract.py").read_bytes()
                         + (HERE / "mdmath.py").read_bytes() + repr(sorted(kw.items())).encode()).hexdigest()
    kept = vs.cache_root() / "cia-pages" / f"{key}.pickle"
    if kept.is_file():
        return pickle.loads(kept.read_bytes())
    pages = _pe().read_pages(str(path), **kw)
    kept.parent.mkdir(parents=True, exist_ok=True)
    kept.write_bytes(pickle.dumps(pages))
    return pages


def english_pages(pages: list) -> list:
    """The paper's English half, without its covers."""
    out = []
    for page in pages:
        if FRENCH_COVER_RE.search(page.text):
            break
        out.append(page)
    return [p for p in out[1:] if not BACK_COVER_RE.search(p.text)]


def running_header(pages: list) -> set[str]:
    """Lines on most pages that are not a question heading: the header."""
    from collections import Counter

    counts: Counter[str] = Counter()
    for p in pages:
        counts.update({ln.strip() for ln in p.text.splitlines() if ln.strip()})
    return {
        ln for ln, n in counts.items()
        if n >= max(2, 0.8 * len(pages)) and not QUESTION_RE.match(ln)
    }


def joined_markdown(pages: list, drop: set[str]) -> str:
    """Every page as markdown, a sentence broken across pages or blocks joined."""
    pe = _pe()
    for p in pages:
        p.blocks = [(y, x, raw if raw.startswith("\x00TABLE\x00") else SUB_GLYPH_RE.sub("o ", raw))
                    for y, x, raw in p.blocks]
    chunks: list[str] = []
    for p in pages:
        md = PAGE_NUMBER_RE.sub("", pe.page_markdown(p, drop))
        first = True
        for chunk in re.split(r"\n{2,}", md):
            if not chunk.strip():
                continue
            if chunks and _runs_on(chunks[-1], chunk, across_page=first):
                first = False
                chunks[-1] = f"{chunks[-1].rstrip()} {chunk.lstrip()}"
            else:
                first = False
                chunks.append(chunk.rstrip())
    return merge_wrapped_rows("\n\n".join(chunks))


def _row_cells(row: str) -> list[str]:
    return [c.strip() for c in row.strip().strip("|").split("|")]


def merge_wrapped_rows(md: str) -> str:
    """A table row holding only a first cell, under a full row whose first cell stops
    mid-phrase, is that cell's text wrapped onto a second line: join it back."""
    out: list[str] = []
    for line in md.split("\n"):
        prev = out[-1] if out else ""
        if (line.startswith("|") and prev.startswith("|") and not re.match(r"\|[-| ]+\|$", prev)):
            cells, above = _row_cells(line), _row_cells(prev)
            if (len(cells) == len(above) > 1 and cells[0] and not any(cells[1:])
                    and sum(bool(c) for c in above) > 1 and re.search(r"[A-Za-z0-9,]$", above[0])
                    and re.match(r"[a-z0-9]", cells[0])):
                above[0] = f"{above[0]} {cells[0]}"
                out[-1] = "| " + " | ".join(above) + " |"
                continue
        out.append(line)
    return "\n".join(out)


def _runs_on(prev: str, nxt: str, across_page: bool = False) -> bool:
    """A paragraph that stops mid-sentence and one that carries on: in lower case, or,
    at the top of the next page, any word that isn't a heading, a part or a list item."""
    last = prev.rstrip().rsplit("\n", 1)[-1]
    if last.startswith("|") or nxt.lstrip().startswith(("|", "-")):
        return False
    if not re.search(r"[A-Za-z,]$", last):
        return False
    if re.match(r"\s*[a-z]", nxt):
        return True
    return (across_page and bool(re.match(r"\s*[A-Z$]", nxt))
            and not re.match(r"\s*(?:[A-Z0-9]+ )?Question \d", nxt))


@dataclass
class Part:
    label: str
    points: float
    prompt: str
    answer: str = ""


@dataclass
class Question:
    num: int
    points: float
    stem: str
    parts: list[Part] = field(default_factory=list)


def _subparts(text: str) -> str:
    """`i.` / `(2 points) …` on two lines → `**i.** (2 points) …`, one paragraph each."""
    text = SUBPART_RE.sub(lambda m: f"\n**{m.group(1)}.** ", text)
    return re.sub(r"\n{3,}", "\n\n", text).strip()


def split_paper(md: str) -> list[Question]:
    heads = list(QUESTION_RE.finditer(md))
    questions = []
    for i, h in enumerate(heads):
        body = md[h.end(): heads[i + 1].start() if i + 1 < len(heads) else len(md)]
        marks = list(PART_RE.finditer(body))
        stem = body[: marks[0].start() if marks else len(body)].strip()
        q = Question(int(h.group(1)), float(h.group(2)), stem)
        carry = ""
        for j, m in enumerate(marks):
            text = body[m.end(): marks[j + 1].start() if j + 1 < len(marks) else len(body)].strip()
            # The prompt is the part's own paragraphs: its first, and each
            # sub-part's. A paragraph after them sets up the next part.
            paras: list[str] = []
            for p in re.split(r"\n{2,}", _subparts(text)):
                if not p.strip():
                    continue
                # A sentence the reader broke at a line starting with a capital
                # ("… in location / A and built …") is still one paragraph.
                if paras and re.search(r"[A-Za-z,]$", paras[-1]) and not p.startswith(("|", "-", "**")):
                    paras[-1] = f"{paras[-1]} {p}"
                else:
                    paras.append(p)
            own, rest = [], []
            for k, para in enumerate(paras):
                if k == 0 or (not rest and para.startswith("**")):
                    own.append(para)
                else:
                    rest.append(para)
            if j + 1 == len(marks):
                own, rest = own + rest, []
            prompt = "\n\n".join(([carry] if carry else []) + own)
            q.parts.append(Part(m.group(1), float(m.group(2)), prompt))
            carry = "\n\n".join(rest)
        questions.append(q)
    return questions


# ─── The sample solutions ─────────────────────────────────────────────────────

SOL_QUESTION_RE = re.compile(r"(?m)^[ \t]*(?:\w+(?:[ -]\w+)* – )?Question (\d+)\b[^\n]*$")
SOL_PART_RE = re.compile(r"(?m)^[ \t]*\(([a-h])\)[ \t]*")
SOL_SUBPART_RE = re.compile(r"(?m)^[ \t]*\((i{1,3}|iv|v|vi{0,3})\)[ \t]*")
REMINDER_RE = re.compile(r"Reminder:.*?langue originale\.", re.S)
SEE_TAB_RE = re.compile(
    r"Please see the [“\"]([^”\"]+)[”\"] tab in the Excel answer sheet\.?"
    r"(?:\s*/\s*Veuillez consulter l[’']onglet «[^»]+»\s*dans la\s+feuille de\s+réponse Excel\.)?"
)
NONE_RE = re.compile(r"No solutions deemed sufficient were available\.\s*/\s*Aucune solution jugée suffisante n[’']était disponible\.?")
NO_SOLUTION = "No solutions deemed sufficient were available."


def split_solutions(md: str) -> dict[int, dict[str, str]]:
    """Question → part label → the participant's answer, as printed."""
    out: dict[int, dict[str, str]] = {}
    heads = list(SOL_QUESTION_RE.finditer(md))
    for i, h in enumerate(heads):
        body = md[h.end(): heads[i + 1].start() if i + 1 < len(heads) else len(md)]
        body = REMINDER_RE.sub("", body)
        marks = list(SOL_PART_RE.finditer(body))
        parts: dict[str, str] = {}
        for j, m in enumerate(marks):
            text = body[m.end(): marks[j + 1].start() if j + 1 < len(marks) else len(body)]
            text = NONE_RE.sub(NO_SOLUTION, text)
            text = SOL_SUBPART_RE.sub(lambda s: f"\n\n**({s.group(1)})**\n\n", text)
            # `1.` alone on its line over the item's text would render as an empty item.
            text = re.sub(r"(?m)^([ \t]*\d{1,2}\.)[ \t]*\n[ \t]*(?=\S)", r"\1 ", text)
            parts[m.group(1)] = re.sub(r"\n{3,}", "\n\n", text).strip()
        out[int(h.group(1))] = parts
    return out


# ─── The layout reader ────────────────────────────────────────────────────────
#
# Every paper after F1PC June 2025 is read by the SOA converter's page reader
# (`fsa_layout.py`): it keeps charts and typeset mathematics as pictures of the
# page, which `pdf_extract.read_pages` drops or garbles, and it is far quicker.
# F1PC keeps the reader its fact-checked files were written with (`--reader pages`).

FRENCH_PAGE_RE = re.compile(r"^\s*EXAMEN\s+(?:FICA|AICA)\b|Questions d.examen", re.M | re.I)
FURNITURE_LINE_RE = re.compile(r"^(?:\d{1,3}|(?:ACIA|FCIA)(?: Capstone)? Exam(?: \d)?(?:-[A-Z]+)?(?: \(.*\))?)$", re.I)
SEPARATOR_RE = re.compile(r"^(?:=+|-{5,})$")
LAYOUT_QUESTION_RE = re.compile(
    r"^(?:[A-Z]\d[A-Z]* |Common |Specialized (?:Long|Short)-Term )?(?:Exam )?Question (\d+)\s*\((\d+(?:\.\d+)?) points?\)$", re.I)
SHARED_RE = re.compile(r"^Use the following (?:additional )?information for questions? (\d+)\s*(?:,|and|to|-|–)\s*(\d+)(?:\s*(?:,|and)\s*(\d+))?\.?$", re.I)
STEM_OF_RE = re.compile(r"^The stem of question (\d+) also applies to question (\d+)\.$", re.I)
ROMAN_RE = re.compile(r"^\(?(i{1,3}|iv|v|vi{0,3})[.)]$", re.I)
PART_LETTER_RE = re.compile(r"^\(?([a-h])[.)]$")
POINTS_RE = re.compile(r"^\((\d+(?:[.,]\d+)?) points?\)\s*", re.I)
# What still belongs to a part's prompt after its first paragraph: where and how to answer it.


def layout_blocks(path: Path, english_only: bool) -> list:
    """The document's blocks in reading order, without page numbers and headers."""
    import fsa_layout as L  # noqa: PLC0415
    import pymupdf  # noqa: PLC0415

    doc = pymupdf.open(str(path))
    blocks = []
    for i in range(len(doc)):
        text = doc[i].get_text()
        if english_only and i > 1 and FRENCH_PAGE_RE.search(text):
            break
        if BACK_COVER_RE.search(text):
            continue
        for b in L.page_blocks(doc[i], i):
            if b.kind != "image" and FURNITURE_LINE_RE.match(f"{b.marker} {b.md}".strip()):
                continue
            blocks += _set_apart(b, doc[i])
    return _rejoined([b for b in L.reflow(blocks) if not SEPARATOR_RE.match(b.md.strip())])


GLUED_MARK_RE = re.compile(r"^(\((?:[a-h]|i{1,3}|iv|v|vi{0,3})\))(?=\(\d)")


def _set_apart(b, page) -> list:
    """A part's letter where the page reader leaves it inside something else: against
    its points (`(ii)(0.5 points)`), in a formula's picture, or in a table's first column."""
    import fsa_layout as L  # noqa: PLC0415

    if b.kind in ("line", "text") and not b.marker and (m := GLUED_MARK_RE.match(b.md)):
        b.marker, b.md = m.group(1), b.md[m.end():]
        return [b]
    if b.kind == "image" and b.alt == "equation":
        text = f"{b.marker} " + " ".join(page.get_text(clip=tuple(b.boxes[0][1:])).split())
        if m := re.match(r"\s*(\([a-h]\))\s*(\(\d+(?:\.\d+)? points?\))", text):
            letter = L.Block(**{**b.__dict__, "kind": "text", "marker": m.group(1), "md": m.group(2), "boxes": [], "alt": ""})
            return [letter, L.Block(**{**b.__dict__, "marker": ""})]
    if b.kind == "table":
        rows = [_row_cells(r) for r in b.md.split("\n") if not re.match(r"\|[-| ]+\|$", r)]
        if all(PART_LETTER_RE.match(r[0]) and any(r[1:]) for r in rows) and any(_points(" ".join(r[1:])) for r in rows):
            return [L.Block(**{**b.__dict__, "kind": "text", "marker": r[0], "md": " ".join(c for c in r[1:] if c)}) for r in rows]
        b.md = _bulleted_table(_first_row_out(b.md, rows), rows)
        if b.md.startswith("- "):
            return [L.Block(**{**b.__dict__, "kind": "text", "marker": "•", "md": ln[2:]}) for ln in b.md.split("\n")]
    return [b]


def _first_row_out(md: str, rows: list[list[str]]) -> str:
    """A numbered table whose first row the reader ran into its headings
    (`Time (months) 1 | Stock index price 579.16` over row 2): set back on its own line."""
    heads = [re.match(r"^(.*[^\d\s].*?) (\S*\d\S*)$", c) for c in rows[0]]
    if len(rows) < 3 or not all(heads) or not rows[1][0].isdigit() or heads[0].group(2) != str(int(rows[1][0]) - 1):
        return md
    lines = md.split("\n")
    return "\n".join(["| " + " | ".join(h.group(1) for h in heads) + " |", lines[1],
                      "| " + " | ".join(h.group(2) for h in heads) + " |", *lines[2:]])


def _bulleted_table(md: str, rows: list[list[str]]) -> str:
    """A list the page rules like a table: its bullets' own column folded into the text beside it."""
    cols = len(rows[0])
    marks = [c for c in range(cols - 1) if (vals := {r[c] for r in rows if len(r) == cols}) <= {"-", "•", "–", ""} and vals != {""}]
    if not marks or any(len(r) != cols for r in rows):
        return md
    folded = []
    for r in rows:
        r = list(r)
        for c in marks:
            if r[c]:
                r[c + 1] = f"• {r[c + 1]}"
        folded.append([v for c, v in enumerate(r) if c not in marks])
    if len(folded[0]) == 1:
        out: list[str] = []
        for (v,) in folded:
            if v.startswith("• ") or not out:
                out.append("- " + v.removeprefix("• "))
            else:
                out[-1] += f" {v}"
        return "\n".join(out)
    head, *rest = ["| " + " | ".join(r) + " |" for r in ([[""] * len(folded[0])] if folded[0][0].startswith("• ") else []) + folded]
    return "\n".join([head, "|" + "---|" * len(folded[0]), *rest])


def _rejoined(blocks: list) -> list:
    """A paragraph the reader stopped mid-sentence, joined to the lower-case line that carries it on."""
    out: list = []
    for b in blocks:
        prev = out[-1] if out else None
        if (prev and b.kind == prev.kind == "text" and not b.marker and re.match(r"[a-z]", b.md)
                and re.search(r"[A-Za-z,]$", prev.md)):
            prev.md = f"{prev.md} {b.md}"
        elif (prev and b.kind == prev.kind == "text" and not b.marker and abs(b.y0 - prev.y1) < 14
                and re.search(r"\b(?:the|a|an|in|of|and|to)$", prev.md)):
            prev.md = f"{prev.md} {b.md}"
        elif prev and b.kind == prev.kind == "text" and not b.md and re.search(r" [A-Z][a-z]+$", prev.md) and re.fullmatch(r"\d+\.", b.marker or ""):
            prev.md = f"{prev.md} {b.marker}"     # "…for Plan 1 and Plan / 2."
        else:
            out.append(b)
    return out


def _bare(b) -> str:
    return re.sub(r"\s+", " ", re.sub(r"\*\*", "", f"{b.marker} {b.md}")).strip()


def _md(blocks: list) -> str:
    """Blocks as markdown: a roman label bold on its line, the rest as the SOA converter writes it."""
    import fsa_extract as X  # noqa: PLC0415
    import fsa_layout as L  # noqa: PLC0415

    out = []
    for b in blocks:
        m = ROMAN_RE.match(b.marker or "")
        if m:
            out.append(L.Block(**{**b.__dict__, "marker": "", "bold": False, "md": f"**({m.group(1).lower()})** {b.md}".strip()}))
            if b.kind == "image":
                out[-1:] = [L.Block("text", f"**({m.group(1).lower()})**", b.page, b.x0, b.y0), L.Block(**{**b.__dict__, "marker": ""})]
        else:
            out.append(b)
    return re.sub(r"\n{3,}", "\n\n", X.join(out)).strip()


def _points(text: str) -> float | None:
    m = POINTS_RE.match(text)
    return float(m.group(1).replace(",", ".")) if m else None


PROVIDE_RE = re.compile(r"\bto (?:provide|answer|enter) (?:your|the) answers?\b", re.I)


def _own_and_rest(blocks: list, margin: float) -> tuple[list, list]:
    """A part's prompt, and what follows it that sets up the next part. The CIA sets a
    part's own words in from the page's margin and what several parts share at it, so
    the next part's set-up starts at the first line back at the margin once this part
    has asked its question. A part "to provide your answer" further down hasn't asked yet."""
    pointed = max((i for i, b in enumerate(blocks) if b.marker and _points(b.md) is not None), default=0)
    asked = next((i for i, b in enumerate(blocks) if PROVIDE_RE.search(_bare(b)) and not NEXT_PARTS_RE.search(_bare(b))), None)
    if asked is None:
        asked = next((i for i, b in enumerate(blocks) if ASKS_RE.search(_bare(b))), 0)
    cut = max(pointed, asked) + 1
    while cut < len(blocks):
        b, before = blocks[cut], blocks[cut - 1]
        runs_on = not re.search(r"[.?!:]\W*$", before.md) and re.match(r"[a-z(“]", _bare(b))
        if b.kind == "text" and not b.marker and b.x0 <= margin + 8 and not runs_on and b.alt != "own":
            break
        cut += 1
    cut = min([cut, *(i for i, b in enumerate(blocks) if b.alt == "setup")])
    return blocks[:cut], blocks[cut:]


ASKS_RE = re.compile(
    r"\?|(?:^|[.:)] |^\(\w+\) |, |\band |\bto )(?:[Pp]lease |[Bb]riefly |[Cc]learly )?(?:[A-Z][a-z]+ly )?(?i:adapt|apply|analy[sz]e|appraise|assess|build|calculate|choose|comment|compare|"
    r"complete|compute|consider|construct|contrast|create|critique|deduce|define|demonstrate|derive|describe|design|detail|"
    r"determine|develop|discuss|draft|estimate|evaluate|explain|express|find|fit|formulate|give|identify|illustrate|indicate|interpret|"
    r"justify|list|modify|name|outline|perform|prepare|produce|project|propose|provide|prove|quantify|rank|recalculate|recommend|"
    r"rewrite|select|show|sketch|specify|state|suggest|summari[sz]e|use|verify|write)\b|equation|\bdraw\b")


# "…to provide your answers to the following questions:" leads into the parts after it.
NEXT_PARTS_RE = re.compile(r"following(?: questions)?:$|^Use the following", re.I)


def split_layout_paper(blocks: list, warnings: list[str], carries: dict[int, list[int]] | None = None) -> list[Question]:
    """The paper's questions. A part's letter must be the next one due, so a list
    lettered inside a part can't open another; its points are its own or its sub-parts' sum.
    `carries` names the questions whose stems another question borrows, or the line that
    opens what it borrows of a part."""
    heads = [(i, m) for i, b in enumerate(blocks) if b.kind == "text" and (m := LAYOUT_QUESTION_RE.match(_bare(b)))]
    shared: list[tuple[int, int, list]] = []
    bodies = []
    edges = [0, *[i for i, _ in heads], len(blocks)]
    for k in range(len(edges) - 1):
        body = blocks[edges[k] + (1 if k else 0): edges[k + 1]]
        at = next((i for i, b in enumerate(body) if SHARED_RE.match(_bare(b))), None)
        if at is not None:
            m = SHARED_RE.match(_bare(body[at]))
            last = max(int(g) for g in m.groups() if g)
            shared.append((int(m.group(1)), last, body[at + 1:]))
            body = body[:at]
        if k:
            bodies.append(body)
    questions: list[Question] = []
    lines = {t for ts in (carries or {}).values() for t in ts if isinstance(t, str)}
    stems: dict = {t: blocks[i:i + 2] for t in lines for i, b in enumerate(blocks) if b.md.startswith(t)}
    for (_, h), body in zip(heads, bodies):
        num = int(h.group(1))
        starts, want = [], "a"
        for i, b in enumerate(body):
            m = PART_LETTER_RE.match(b.marker or "")
            if m and m.group(1) == want and b.kind == "text":
                nxt = next((j for j in range(i + 1, len(body)) if PART_LETTER_RE.match(body[j].marker or "")), len(body))
                if _points(b.md) is not None or any(_points(x.md) is not None for x in body[i:nxt]):
                    starts.append(i)
                    want = chr(ord(want) + 1)
        margin = min((b.x0 for b in body if b.kind == "text" and not b.marker), default=0)
        stem = body[: starts[0] if starts else len(body)]
        borrowed = next((int(m.group(1)) for b in stem if (m := STEM_OF_RE.match(_bare(b)))), None)
        stems[num] = [b for b in stem if not STEM_OF_RE.match(_bare(b)) and not re.match(r"^The stem of this question is also used", _bare(b))]
        lead = [b for lo, hi, bl in shared if lo <= num <= hi for b in bl]
        q = Question(num, float(h.group(2)), _md(lead + (stems.get(borrowed, []) if borrowed else [])
                                               + [b for n in (carries or {}).get(num, []) for b in stems.get(n, [])] + stems[num]))
        carry: list = []
        for j, i in enumerate(starts):
            part = body[i: starts[j + 1] if j + 1 < len(starts) else len(body)]
            pts = _points(part[0].md)
            subs = [p for b in part[0 if pts is None else 1:] if ROMAN_RE.match(b.marker or "") and (p := _points(b.md)) is not None]
            if pts is None:
                pts = sum(subs)
            elif subs and abs(sum(subs) - pts) > 1e-9:
                warnings.append(f"Q{num}({chr(97 + j)}): sub-parts add to {sum(subs):g}, the part says {pts:g}")
            head = part[0]
            head.md, head.marker = POINTS_RE.sub("", head.md), ""
            own, rest = (part, []) if j + 1 == len(starts) or head.alt == "part" else _own_and_rest(part, margin)
            q.parts.append(Part(chr(97 + j), pts, _md(carry + own)))
            carry = rest
        questions.append(q)
    return questions


SOL_HEAD_RE = re.compile(r"^(?:Best Regards, )?(?:(?:F\d ?[A-Z]+(?:/[A-Z]+)?|Common|Specialized (?:Long|Short)-term –) )?Question (\d+)(?: / .*)?$", re.I)


def split_layout_solutions(blocks: list, questions: list[Question], warnings: list[str],
                           section: str | None = None) -> dict[int, dict[str, str]]:
    """Question → part → the participant's answer. Only a letter the paper asks, in order, opens a part.
    `section` is the Capstone's: its one solutions file numbers each section's questions from 1."""
    heads = [(i, int(m.group(1))) for i, b in enumerate(blocks) if b.kind == "text" and (m := SOL_HEAD_RE.match(_bare(b)))]
    out: dict[int, dict[str, str]] = {}
    for k, (i, num) in enumerate(heads):
        if section and not _bare(blocks[i]).lower().startswith(section):
            continue
        body = blocks[i + 1: heads[k + 1][0] if k + 1 < len(heads) else len(blocks)]
        labels = [p.label for q in questions if q.num == num for p in q.parts]
        parts: dict[str, list] = {}
        first = next((b.x0 for b in body if b.marker == "(a)"), 0)
        for j, b in enumerate(body):
            m = PART_LETTER_RE.match(b.marker or "")
            # "(b)" set far in is an item of the answer to (a), when the real one is still to come
            inner = m and abs(b.x0 - first) > 30 and any(x.marker == b.marker and abs(x.x0 - first) < 30 for x in body[j + 1:])
            if m and not inner and len(parts) < len(labels) and m.group(1) == labels[len(parts)] and b.marker.startswith("("):
                b.marker = ""
                parts[m.group(1)] = [b]
            elif parts:
                parts[next(reversed(parts))].append(b)
        if not parts and any(NONE_RE.search(_bare(b)) for b in body):
            out[num] = {lab: NO_SOLUTION for lab in labels}  # said once, for the whole question
            continue
        if list(parts) != labels:
            warnings.append(f"Q{num}: the paper asks {labels}, the solutions answer {list(parts)}")
        out[num] = {lab: NONE_RE.sub(NO_SOLUTION, _md([b for b in bl if b.md or b.kind == "image" or b.marker]))
                    for lab, bl in parts.items()}
    return out


# ─── The workbooks ────────────────────────────────────────────────────────────

TAB_NAME_RE = re.compile(
    r"^(?:(?:F\d\s?[A-Z]*|CQ|QC|LTQ|QLT|STQ|QCT)\s*)?(?:(?<=CQ)|(?<=QC)|(?<=LTQ)|(?<=QLT)|(?<=STQ)|(?<=QCT)|Q)?\s*(\d+)"
    r"(?!\d)(?:[.(\s]*([a-h])(?![A-Za-z]{3})(?:[.()\s]*(i{1,3}|iv|v|vi{0,3})(?![A-Za-z]))?[.)]*(?![A-Za-z]))?\s*(.*)$", re.I)


def tab_key(name: str) -> str | None:
    """`F1PC Q5a`, `F1IARD Q5a`, `F1Q5d` → `Q5a`; `F3GB Q1.b.i.`, `F3AIR 1.a`, `F3PC Q5(a)(ii)`
    likewise; `F1PC Q7 data` → `Q7 data`, `Q8 20.00` as it is. A tab for a run of
    questions (`Q1-Q6 data`) is kept under the run."""
    name = re.sub(r"\s+", " ", name.strip())
    run = re.search(r"Q\s*(\d+)\s*-\s*Q\s*(\d+)\s*(\w.*)?$", name, re.I)
    if run:
        return f"Q{run.group(1)}-Q{run.group(2)}{' ' + run.group(3).lower() if run.group(3) else ''}"
    name = re.sub(r"(\d) ([a-h])(i{1,3}|iv|v)$", r"\1\2.\3", name)
    m = TAB_NAME_RE.match(name)
    if not m or not re.search(r"Q|^F\d", name, re.I):
        return None
    rest = m.group(4).strip(" .").lower()
    return f"Q{int(m.group(1))}{(m.group(2) or '').lower()}{(m.group(3) or '').lower()}{' ' + rest if rest else ''}"


def key_covers(key: str, num: int) -> bool:
    """Whether a tab belongs to question `num`: its own, or one a run of questions shares."""
    run = re.match(r"Q(\d+)-Q(\d+)", key)
    if run:
        return int(run.group(1)) <= num <= int(run.group(2))
    return bool(re.match(rf"Q{num}(?!\d)", key))


def shown_as_dash(value, fmt: str) -> bool:
    """A zero whose number format shows it as a dash: a triangle's periods still to come."""
    sections = (fmt or "").split(";")
    return isinstance(value, (int, float)) and value == 0 and len(sections) > 2 and re.sub(r'_.|\*.|[?" ]', "", sections[2]) == "-"


def excel_display(value, fmt: str = "General") -> str:
    """A cell's value as Excel shows it, near enough: its number format, or General."""
    import datetime
    from decimal import ROUND_HALF_UP, Context, Decimal

    if value is None:
        return ""
    if isinstance(value, bool):
        return "TRUE" if value else "FALSE"
    if isinstance(value, datetime.datetime):
        return value.date().isoformat() if value.time() == datetime.time() else value.isoformat(sep=" ")
    if isinstance(value, datetime.date):
        return value.isoformat()
    if isinstance(value, (int, float)):
        fmt = fmt or "General"
        # `_$` is a blank as wide as a dollar sign: the character after `_` is never shown.
        section = re.sub(r"_.", "", fmt.split(";")[0])
        decimals = len(re.search(r"\.(0+)", section).group(1)) if re.search(r"\.(0+)", section) else 0
        # Excel rounds a half away from zero (7,731,790.5 shows as 7,731,791), on 15 digits.
        def rounded(x: Decimal) -> Decimal:
            return x.quantize(Decimal(1).scaleb(-decimals), ROUND_HALF_UP, Context(prec=400))

        exact = Decimal(f"{value:.15g}")
        if "%" in section:
            return f"{rounded(exact * 100):.{decimals}f}%"
        if re.search(r"[#0]", section) and section != "General":
            exact = rounded(exact)
            text = f"{exact:,.{decimals}f}" if "," in section else f"{exact:.{decimals}f}"
            return ("$" + text.lstrip("-") if "$" in section else text) if value >= 0 or "$" not in section else "-$" + text.lstrip("-")
        if float(value).is_integer():
            return str(int(value))
        return f"{value:.10g}"
    text = str(value).replace("\r", "")
    return re.sub(r"[ \t]*\n[ \t]*", " ", text).strip()


def _cells(ws, dashes: bool = False) -> dict[tuple[int, int], str]:
    out = {}
    # the cells the file holds: a tab formatted to its last row has 17 billion places
    for _, c in sorted(ws._cells.items()):
        shown = "-" if dashes and shown_as_dash(c.value, c.number_format) else excel_display(c.value, c.number_format)
        if shown:
            out[(c.row, c.column)] = shown
    return out


def _escape(text: str) -> str:
    return text.replace("|", "\\|")


def _components(cells: dict[tuple[int, int], str]) -> list[dict]:
    """Cells grouped into blocks: neighbours within one row and two columns.

    A tab often sets several tables side by side (Q3ai's rate history and the
    drawing beside it); one table across all their columns would be unreadable.
    """
    seen: set = set()
    blocks = []
    for start in sorted(cells):
        if start in seen:
            continue
        stack, block = [start], {}
        seen.add(start)
        while stack:
            r, c = stack.pop()
            block[(r, c)] = cells[(r, c)]
            if _note_at(cells, (r, c)):
                continue
            for dr in (-1, 0, 1):
                for dc in (-2, -1, 0, 1, 2):
                    n = (r + dr, c + dc)
                    if n in cells and n not in seen and not _note_at(cells, n):
                        seen.add(n)
                        stack.append(n)
        blocks.append(block)
    blocks = [part for b in blocks for part in _side_by_side(b)]
    return sorted(_pair_values(blocks), key=lambda b: (min(r for r, _ in b), min(c for _, c in b)))


def _side_by_side(block: dict) -> list[dict]:
    """Triangles set beside each other with a blank column between them: one table each."""
    held = {c for _, c in block}
    if len(held) <= 12:
        return [block]
    parts: list[dict] = []
    for c in range(min(held), max(held) + 1):
        if c in held:
            if not parts or c - 1 not in held:
                parts.append({})
            parts[-1] |= {k: v for k, v in block.items() if k[1] == c}
    return parts if all(len({r for r, _ in p}) > 1 for p in parts) else [block]


FIGURE_CELL_RE = re.compile(r"[-−(\s$]*\d[\d,. ]*%?\)?")


def _pair_values(blocks: list[dict]) -> list[dict]:
    """A column of figures set well to the right of its labels ("Expenses (as a %
    of the premium) … 15%") joins the labels: one column of words, a label on
    every row the figures are on, the labels' own blocks (a long label reads as
    a lone note) gathered with them."""
    out = list(blocks)
    for vals in blocks:
        cols = {c for _, c in vals}
        if len(vals) < 2 or len(cols) != 1 or not all(FIGURE_CELL_RE.fullmatch(v) for v in vals.values()):
            continue
        rows, col = {r for r, _ in vals}, min(cols)
        labels = [b for b in out if b is not vals and len({c for _, c in b}) == 1
                  and min(c for _, c in b) < col
                  and not any(FIGURE_CELL_RE.fullmatch(v) for v in b.values())]
        for c0 in sorted({min(c for _, c in b) for b in labels}, reverse=True):
            mine = [b for b in labels if min(c for _, c in b) == c0]
            held = {r for b in mine for r, _ in b}
            if not rows <= held:
                continue
            group = [b for b in mine if {r for r, _ in b} & rows]
            span = range(min(min(r for r, _ in b) for b in group), max(rows) + 1)
            group = [b for b in mine if all(r in span for r, _ in b)]
            merged = {k: v for b in group for k, v in b.items()} | vals
            out = [b for b in out if b is not vals and not any(b is g for g in group)] + [merged]
            break
    return out


def _prose(text: str) -> bool:
    """A note typed into a cell: a sentence, not a label or a figure."""
    return len(text) > 50 and len(re.findall(r"[A-Za-zÀ-ÿ]", text)) > 0.6 * len(text)


def _note_at(cells: dict[tuple[int, int], str], pos: tuple[int, int]) -> bool:
    """A note set apart from the tables: prose in a cell, unless a figure sits
    right under it, which makes it a long column heading ("Reported claims +
    loss adjustment expenses (LAE)") that stays with its column."""
    if not _prose(cells[pos]):
        return False
    below = cells.get((pos[0] + 1, pos[1]), "")
    return not FIGURE_CELL_RE.fullmatch(below)


def _table(block: dict) -> str:
    rows = sorted({r for r, _ in block})
    cols = sorted({c for _, c in block})
    if len(cols) == 1:
        return "\n\n".join(block[(r, cols[0])] for r in rows)
    if len(rows) == 1:
        values = [block[(rows[0], c)] for c in cols]
        return values[0] if len(values) == 1 else (
            f"{values[0]}: {values[1]}" if len(values) == 2 else " · ".join(values))
    lines = []
    for k, r in enumerate(range(rows[0], rows[-1] + 1)):
        if r not in rows:
            continue
        lines.append("| " + " | ".join(_escape(block.get((r, c), "")) for c in cols) + " |")
        if len(lines) == 1:
            lines.append("|" + "---|" * len(cols))
    return "\n".join(lines)


def render_cells(cells: dict[tuple[int, int], str]) -> str:
    """Cells as markdown: each block of neighbouring cells a table, a lone cell a line."""
    return "\n\n".join(cut_long(_table(b)) for b in _components(cells))


ANSWER_MARK_RE = re.compile(r"Provide your answers? in this yellow section|(?:Fournissez|fournir) vos réponses dans cette section jaune", re.I)


BANNER_RE = re.compile(
    r"(?:ACIA Capstone Exam|Examen synthèse de niveau AICA)(?: 2025)?|Common section Q\d|Partie commune Q\d"
    r"|Long[- ]term Question \d|Question \d[a-d]? (?:long terme|volet court terme)"
    r"|To be completed by the participant|À (?:être )?complété?e?r? par (?:le|la) .*", re.I)


def sheet_split(ws, dashes: bool = False) -> tuple[dict, int | None]:
    """A tab's cells without the exam's own banner, and the row of its answer marker (or None)."""
    cells = {k: v for k, v in _cells(ws, dashes).items() if not BANNER_RE.fullmatch(v)}
    mark = next((r for (r, _c), v in sorted(cells.items()) if ANSWER_MARK_RE.search(v)), None)
    return cells, mark


def _numbers(text: str) -> set[str]:
    return {re.sub(r"[,$]", "", n).rstrip("0").rstrip(".") for n in re.findall(r"\d[\d,]*(?:\.\d+)?", text)}


def _words(text: str) -> set[str]:
    return {w.lower() for w in re.findall(r"[A-Za-zÀ-ÿ]{4,}", text)}


LONG_TABLE = 150


def cut_long(md: str) -> str:
    """A table too long to read on a page (a thousand simulated scenarios): its first rows, and how many follow."""
    lines = md.split("\n")
    if len(lines) <= LONG_TABLE or not lines[0].startswith("|"):
        return md
    kept = lines[:12]
    return "\n".join(kept) + f"\n\n*The first {len(kept) - 2} of the {len(lines) - 2:,} rows on the CIA's worksheet.*"


# F2ILA's workbook has no blank sheet beside it, and on these tabs the participant
# worked above the answer marker: the whole tab is the answer, and none of it is given.
WORKED_ABOVE = {("cia-f2ila-fall-2025-paper", k) for k in ("Q2bii", "Q3ai", "Q3aii")}
# A participant's scratch figures beside a table the question gives.
SCRATCH = {("cia-f2ila-fall-2025-paper", "Q4a"): {(8, 6), (8, 7), (8, 8)}}


# Tabs where the participant filled in the question's own table, above the answer marker:
# their figures in its empty cells are part of the answer.
FILLED_ABOVE = {"cia-f3ila-april-2025-paper": {"Q1a"}, "cia-f1ila-june-2025-paper": {"Q7b"},
                "cia-f1ret-june-2025-paper": {"Q4e"}, "cia-f1pc-june-2025-paper": {"Q8c"}}


def filled_above(answer_ws, solution_ws, own_labels: bool = False) -> dict:
    """The question's table as the participant filled it in: the rows with a cell the blank
    sheet leaves empty, and the rows heading them, labelled in the blank (English) sheet's
    words, or (`own_labels`) in the words of the sheet the participant used."""
    blank = _cells(answer_ws)
    filled, mark = sheet_split(solution_ws)
    new = {k: v for k, v in filled.items() if mark and k[0] < mark and k not in blank}
    if not new:
        return {}
    rows = {r for r, _ in new}
    top, last = min(rows), max(rows)
    while any((top - 1, c) in blank for c in range(1, 40)) and any(r == top - 1 and c > 2 for r, c in blank):
        top -= 1
    labels = filled if own_labels else blank
    return {k: v for k, v in labels.items() if top <= k[0] <= last} | new


def _past_marker(cells: dict, above: dict, mark: int) -> dict:
    """The rest of a data table the answer marker sits beside: a thousand scenarios in
    their columns, with the marker in another column partway down. Only a table that goes on
    for a long way (past what a page shows) is the paper's own data rather than an answer."""
    last = {c for r, c in above if r == mark - 1}
    out: dict = {}
    for col in last:
        r = mark
        run = {}
        while (r, col) in cells:
            run[(r, col)] = cells[(r, col)]
            r += 1
        if len(run) >= LONG_TABLE:
            out |= run
    return out


# Of an unsolved paper's blank workbook: tabs that only repeat what the paper prints, in
# other words or without its labels (`None`), or whose first rows do, with the rest left on
# the worksheet (`rows`); and cells that are a note under a table, not part of it.
REPEATS = {
    "cia-f2gb-november-2024-paper": {"Q2a": None, "Q2cii": None},
    "cia-f2pc-november-2024-paper": {"Q9ai data": None},
    "cia-f3fie-may-2025-paper": {"Q4a": "rows", "Q4b": None, "Q5a": None, "Q5b": None, "Q5c": None, "Q8a": "rows", "Q8c": None}}
SHEET_NOTES = {"cia-f3gb-april-2025-paper": {"Q6 termination rates": "*The disability month"},
               "cia-f3fie-may-2025-paper": {"Q1b": "The positive numbers are losses."}}
# Questions whose worksheets show a zero as a dash.
DASHES = {"cia-f2pc-november-2024-paper": {1, 2, 4, 5, 7, 8}}


def sheet_blocks(ws, key: str, num: int, source: str, paper_text: str) -> list[str]:
    """What a tab of an unsolved paper's workbook adds to question `num`."""
    how = REPEATS.get(source, {}).get(key, "")
    if how is None:
        return []
    opens = SHEET_NOTES.get(source, {}).get(key)
    note = next((v for _, v in sorted(_cells(ws).items()) if opens and v.startswith(opens)), None)
    out = open_exhibits(ws, paper_text, num in DASHES.get(source, ()), note)
    if how == "rows":
        found = [re.search(r"\*The first \d+ of the ([\d,]+) rows", md) for md in out]
        out = [f"*All {m.group(1)} rows are on the CIA's worksheet.*" for m in found if m]
    return out + ([note.replace("*", r"\*")] if note else [])


def open_exhibits(ws, paper_text: str, dashes: bool = False, note: str | None = None) -> list[str]:
    """`exhibit_blocks` for an unsolved paper's blank workbook, which repeats most of what
    the paper prints with other words or decimals (12.10% for 12.1%): a table is new only
    when more than a tenth of its figures are. A data tab's title stands up to three rows
    over its table, two side by side each over their own; an OSFI form is one table."""
    cells, mark = sheet_split(ws, dashes)
    given = {k: v for k, v in cells.items() if (mark is None or k[0] < mark) and v != note}
    if mark is not None:
        given |= _past_marker(cells, given, mark)
    cells = {k: v for k, v in given.items() if not re.search(r"={5}|^F\d[A-Z]+ Question \d", v)}
    if re.search(r"OSFI Form", ws.title):
        top = next(r for (r, c), v in sorted(cells.items()) if v == "Reference Page")
        figures = [c for (r, c), v in cells.items() if r == top and c > 2]
        rows = {r: [cells.get((r, 1), ""), " ".join(v for (y, c), v in sorted(cells.items()) if y == r and 2 < c < min(figures) - 1),
                    *(cells.get((r, c), "") for c in range(min(figures) - 1, max(figures) + 1))]
                for r in sorted({r for r, _ in cells if r >= top})}
        rows = [r for y, r in rows.items() if y == top or r[1]]
        heads = [v for (r, c), v in sorted(cells.items()) if r < top and c == 1 and v != "Canadian/Foreign Insurer"]
        lines = ["| " + " | ".join(r) + " |" for r in rows]
        return ["\n\n".join([", ".join(heads), "\n".join([lines[0], "|" + "---|" * len(rows[0]), *lines[1:]])])]

    def values(text: str) -> set[float]:
        return {round(float(n.replace(",", "")), 6) for n in re.findall(r"\d[\d,]*(?:\.\d+)?", text)}

    def words(text: str) -> set[str]:
        return {w.rstrip("s") for w in _words(text)}

    printed, paper_words = values(paper_text), words(paper_text)
    blocks = _components(cells)
    out = []
    for block in blocks:
        text = " ".join(block.values())
        figures = values(text)
        said = len(figures & printed) >= (0.9 if len(figures) > 5 else 1) * len(figures)
        if len({r for r, _ in block}) < 2 or not figures or said and (len(figures) > 5 or words(text) <= paper_words):
            continue
        if any(re.match(r"= *\d", v) for v in block.values()):
            continue        # a value whose symbol is a picture on the sheet: the paper prints both
        top, left = min(r for r, _ in block), min(c for _, c in block)
        over = [(abs(c - left), top - r, v) for b in blocks if len(b) == 1 for (r, c), v in b.items() if 1 <= top - r <= 3 and abs(c - left) < 9]
        title = min(over)[2] if over else None
        if title and mark is not None and len(_words(title)) > 6 and words(title) <= paper_words:
            title = None
        md = cut_long(_table(block))
        out.append(f"{title}\n\n{md}" if title else md)
    return out


def exhibit_blocks(ws, paper_text: str) -> list[str]:
    """Tables on the answer sheet, above its marker, whose figures the paper does not print."""
    cells, mark = sheet_split(ws)
    above = {k: v for k, v in cells.items() if mark is None or k[0] < mark}
    if mark is not None:
        above |= _past_marker(cells, above, mark)
    printed = _numbers(paper_text)
    paper_words = _words(paper_text)
    blocks = _components(above)
    out = []
    for i, block in enumerate(blocks):
        rows = {r for r, _ in block}
        figures = _numbers(" ".join(block.values()))
        # Printed already: its figures and its words both in the paper. A label
        # beside small figures (15%, 5%) can't lean on the figures alone.
        words = _words(" ".join(block.values()))
        if len(rows) < 2 or not figures or (figures <= printed and words <= paper_words):
            continue
        # A lone line just above the table is its title, as on the sheet.
        top = min(rows)
        title = next((b for b in blocks if len(b) == 1 and min(r for r, _ in b) == top - 1), None)
        # The question's own heading, or a sentence the paper prints, is no title.
        if title and (LAYOUT_QUESTION_RE.match(t := next(iter(title.values())).strip())
                      or len(_words(t)) > 6 and _words(t) <= paper_words):
            title = None
        md = cut_long(_table(block))
        out.append(f"{next(iter(title.values()))}\n\n{md}" if title else md)
    return out


def added_cells(answer_ws, solution_ws) -> dict:
    """What the participant put on the tab: cells the blank answer sheet does not hold."""
    blank = _cells(answer_ws) if answer_ws is not None else {}
    filled, mark = sheet_split(solution_ws)
    below = {k: v for k, v in filled.items() if mark is None or k[0] > mark}
    # F1FIE's "blank" sheet was published with the answers already on it.
    return {k: v for k, v in below.items() if blank.get(k) != v} or (below if mark is not None else {})


def picture_folder(out: Path | None) -> Path:
    """Where a run's pictures go: the vault's own folder only when its questions go into the
    vault's bank, else beside the questions it writes, so a comparison run leaves the vault alone."""
    import fsa_write  # noqa: PLC0415

    bank = (HERE.parent / "questions").resolve()
    if out is None or bank in out.resolve().parents:
        return fsa_write.MEDIA
    return out / "pictures"


def load_book(path: Path):
    import openpyxl

    return openpyxl.load_workbook(path, data_only=True)


def tabs(book) -> dict[str, object]:
    return {k: ws for ws in book.worksheets if (k := tab_key(ws.title))}


# ─── Writing ──────────────────────────────────────────────────────────────────

CIA_NOTE = ("*Answers are provided as submitted by participants, unedited and in their "
            "original language. Some answers may contain inaccurate calculations or content.* "
            "(CIA, sample solutions)")


MISSING_TAB_RE = re.compile(r"\*The CIA's answer is on a worksheet tab, “[^”]*”, that the workbook it published doesn't have\.\*")


def fill_tabs(text: str, solution_tabs: dict, answer_tabs: dict, warnings: list[str],
              escape: bool = False, above: frozenset | set = frozenset(), asked: str = "") -> str:
    """`asked` is the part's own prompt: the solutions PDF sometimes names a tab the workbook
    doesn't have, where the answer is on the tab the question named (F1ILA Q2(c): "Q2b" for
    Q2c), or on its part's one tab (F2RET Q2(b)(ii): "Q2bii" for Q2b)."""
    named = [k for t in TAB_RE.findall(asked) if (k := tab_key(t))]

    def swap(m: re.Match[str]) -> str:
        key = tab_key(m.group(1))
        if key not in solution_tabs:
            whole_part = re.sub(r"(?<=\d[a-h])(?:i{1,3}|iv|v)$", "", key or "")
            found = next((k for k in [*named, whole_part] if k in solution_tabs), None)
            if found:
                warnings.append(f"no tab {m.group(1)!r}; read {found!r}, the tab the question names")
                key = found
        sol = solution_tabs.get(key)
        if sol is None:
            warnings.append(f"no tab {m.group(1)!r} in the solutions workbook")
            return f"*The CIA's answer is on a worksheet tab, “{m.group(1)}”, that the workbook it published doesn't have.*"
        md = render_cells(added_cells(answer_tabs.get(key), sol))
        if key in above and key in answer_tabs:
            md = f"{_table(filled_above(answer_tabs[key], sol, has_french(md)))}\n\n{md}".strip()
        return (money(md) if escape else md) or m.group(0)

    return SEE_TAB_RE.sub(swap, text)


# ─── Translations ─────────────────────────────────────────────────────────────
#
# The CIA publishes each participant's answer in the language it was written
# in, and many are in French. The bank shows an English translation first and
# keeps the published French below it, folded. A translation is written by
# hand (or drafted by a model and marked unchecked) into a sidecar,
# `scripts/cia_translations/<manifest id>.json`, keyed `q<n><part>`, carrying
# the sha256 of the French it translates: a re-run that reads different French
# drops the stale translation rather than pairing it with the wrong answer, and
# a translation that loses or changes a figure is refused.

FR_WORDS = set("le la les des du de un une est sont pour que qui dans avec sur au aux nous "
               "il elle ce cette ces leur leurs pas plus mais ou donc car sera être avoir "
               "fait faire peut aussi entre très".split())
EN_WORDS = set("the a an of to and is are for that which in with on we it this these their "
               "not more but or so be have has can also between very would should".split())
NUMBER_RE = re.compile(r"\d+(?:[.,]\d+)*")


def is_french(text: str) -> bool:
    """More French function words than English ones, and a few of them."""
    words = re.findall(r"[a-zàâçéèêëîïôûùüÿœ']+", text.lower())
    fr = sum(w in FR_WORDS for w in words)
    en = sum(w in EN_WORDS for w in words)
    return fr >= 3 and fr > en


def has_french(text: str) -> bool:
    """French overall, or a paragraph of it inside an answer otherwise in English."""
    return is_french(text) or any(is_french(p) for p in re.split(r"\n\s*\n|\n(?=[-|])", text))


def text_hash(text: str) -> str:
    import hashlib
    return hashlib.sha256(text.strip().encode("utf-8")).hexdigest()


def same_figures(original: str, translation: str) -> bool:
    """Every figure of the original, as many times, and no other."""
    from collections import Counter
    return Counter(NUMBER_RE.findall(original)) == Counter(NUMBER_RE.findall(translation))


def english_decimals(original: str, entry: dict) -> str:
    """The original with the figures its entry lists under `decimals` in English form.

    A French answer may write 0,48. Its English may say 0.48 only where the entry
    says so (`"decimals": {"0,48": "0.48"}`), and only the mark may differ, so
    `same_figures` still refuses every change nobody recorded.
    """
    pairs = {fr: en for fr, en in entry.get("decimals", {}).items()
             if fr != en and fr.count(",") == 1 and fr.replace(",", ".") == en}
    return NUMBER_RE.sub(lambda m: pairs.get(m[0], m[0]), original)


def translated_note(reviewed: bool, partly: bool = False) -> str:
    who = "checked by a person" if reviewed else "not yet checked by a person"
    return (f"*English translation by Actuarial Notes ({who}). The participant wrote {'partly ' if partly else ''}in "
            "French; their answer as the CIA published it is below.*")


# ─── Errors in an answer ──────────────────────────────────────────────────────
#
# The CIA prints its participants' answers unedited and warns that some hold
# inaccurate calculations or content, without saying which. What a reviewer
# finds wrong is kept in a second sidecar, `scripts/cia_notes/<manifest id>.json`,
# keyed `q<n><part>` like the translations and bound the same way to the sha256
# of the answer as published: `{"source_sha256", "reviewed", "errors": [...]}`.
# The note is drawn under the answer (under its English, for a French one) as a
# warning callout, so a student reads it before relying on the answer.

def errors_note(entry: dict | None, published: str, key: str, warnings: list[str]) -> str | None:
    """The callout listing what is wrong with an answer; None when nothing is recorded or the answer changed."""
    if entry is None:
        return None
    if entry.get("source_sha256") != text_hash(published):
        warnings.append(f"{key}: the error note is about a different answer; left out")
        return None
    errors = [e.strip() for e in entry.get("errors", []) if e.strip()]
    if not errors:
        return None
    who = "checked by a person" if entry.get("reviewed") else "not yet checked by a person"
    lines = ["> [!warning] Errors in this answer", ">",
             f"> *Found by Actuarial Notes ({who}). The answer above is printed as the CIA published it.*", ">"]
    lines += [f"> - {e}" for e in errors]
    return "\n".join(lines)


def with_translation(answer: str, entry: dict | None, key: str, warnings: list[str],
                     note: str | None = None) -> str:
    """A French answer with its English translation first, or as published when there is none.

    `note`, a callout about the answer's errors, goes after the answer a
    student reads: after the English, before the folded French.
    """
    plain = answer if note is None else f"{answer.rstrip()}\n\n{note}"
    if entry is None and not is_french(answer):
        return plain
    if entry is None:
        warnings.append(f"{key}: French answer with no translation")
        return plain
    if entry.get("source_sha256") != text_hash(answer):
        warnings.append(f"{key}: the translation is of different French; left out")
        return plain
    english = entry.get("en", "").strip()
    if not english or not same_figures(english_decimals(answer, entry), english):
        warnings.append(f"{key}: the translation changes a figure; left out")
        return plain
    original = "\n".join(f"> {line}".rstrip() for line in answer.strip().split("\n"))
    middle = "" if note is None else f"{note}\n\n"
    return (f"{translated_note(bool(entry.get('reviewed')), not is_french(answer))}\n\n{english}\n\n{middle}"
            f"> [!quote]- Original answer (French)\n>\n{original}")


# ─── A paper published without solutions ──────────────────────────────────────
#
# The CIA's 2024 papers and F3FIE's of May 2025 have a paper and at most a blank
# answer workbook. They are read with the layout reader's options for them
# (`foot`, `tex`; fsa_layout.page_blocks), which the solved papers' files were
# written without, then put in the solved papers' shape: a heading on its line, a
# part opened by its letter and points.

NO_ANSWER = "No answer yet. The CIA published this paper without solutions."
OPEN_HEAD = r"(?:[A-Z]\d[A-Z]+ (?:[-–] )?Question (\d+) \((\d+(?:\.\d+)?) points?\))"
OPEN_HEAD_RE = re.compile(rf"^(.*?)\s*\b{OPEN_HEAD}$", re.I | re.S)
CAPSTONE_HEAD_RE = re.compile(r"^Question (\d+) [-–] (Common|SLT|SST)$")
PART_HEAD_RE = re.compile(r"^(.*?)\s*\bPa(?:rt|ge) ([A-H])$", re.S)
OPEN_FURNITURE_RE = re.compile(r"^(?:ACIA Capstone Exam.*|EXAM ACIA-C|(?:COMMON|LONG TERM|SHORT TERM) SECTION.*|Question Context)$")
STEM_NOTE_RE = re.compile(r"^Note: The stem (?:for|from) Question \d+ also applies to Questions? .*\.$")
# The questions whose context the CIA says others go on using, by the question that borrows it.
# A line of text is the block that opens with it, and the table after it.
RATE_CHANGES = "The pricing team also provided you with the following rate-change information"
CARRIES = {
    "cia-f1pc-october-2024-paper": {2: [1], 3: [1]},
    "cia-f2pc-november-2024-paper": {2: [1], 3: [1, 2, RATE_CHANGES], 4: [1, 2, RATE_CHANGES], 5: [1, 2, RATE_CHANGES, 4], 9: [8], 10: [8]},
}
# Boxes of a page (from 0) kept whole as a picture: a figure whose labels the page
# sets as text round it, a formula over several lines, a statement ruled by eye.
# With more after its corners a box is a paragraph or a table read by its columns' edges
# (fsa_layout.page_blocks).
WHOLE: dict[str, dict[int, list[tuple]]] = {
    "cia-acia-capstone-september-2024-paper": {18: [(252, 190, 362, 248)]},
    "cia-f1fie-october-2024-paper": {
        1: [(175, 160, 445, 336)],
        12: [(70, 622, 545, 650, "prose")],
        13: [(70, 72, 545, 155, "prose"), (70, 206, 545, 248, "prose")],
        15: [(148, 283, 541, 314)]},
    "cia-f1ila-september-2024-paper": {
        3: [(66, 430, 545, 594)],
        4: [(66, 90, 545, 182), (66, 205, 545, 298)],
        19: [(66, 134, 550, 700, [66, 375, 440, 490, 550], 2)],
        20: [(66, 72, 550, 248, [66, 375, 440, 490, 550], 1)]},
    "cia-f1pc-october-2024-paper": {
        6: [(78, 192, 445, 326, [78, 137, 200, 270, 350, 445], 1), (78, 338, 445, 470, [78, 137, 200, 270, 350, 445], 1)]},
    "cia-f2gb-november-2024-paper": {9: [(262, 650, 350, 710)]},
    "cia-f2fie-december-2024-paper": {22: [(140, 198, 480, 228), (70, 234, 542, 264), (70, 541, 542, 567)]},
    "cia-f3fie-may-2025-paper": {6: [(92, 114, 545, 154)]},
}
# Lines that open what the next part is about, by how they start, where the page sets
# them as a lone bullet or inside the part before.
SETS_UP = {
    "cia-f1gb-september-2024-paper": ["ZYX has offered the OOC plan"],
    "cia-f1pc-october-2024-paper": ["After receiving the data, you build"],
    "cia-f1ret-september-2024-paper": [
        "Assume the formula for the benefit", "You are the actuary advising the Board", "Marcus has chosen the RRIF.",
        "Also assume the following:", "You are considering the following asset valuation methods:",
        "Regarding the proposed asset valuation techniques", "For the above participants:", "Table 5: Annual unadjusted LRB"],
}
# Lines the page sets at its margin that still belong to the part before them.
STILL_OWN = {"cia-f1ila-september-2024-paper": ["Please use the Brightspace textbox provided to submit"]}
# Lines that belong inside the list item before them, on a line of their own there.
INSIDE = {"cia-f1gb-september-2024-paper": [
    "a temporary or permanent individual contract", "an individual life insurance contract for one year",
    "“I believe both the UK", "“From what I’ve read"]}
# Two paragraphs the reader ran together: what the first ends with, and the second opens with.
BREAKS = {
    "cia-f2ila-november-2024-paper": [r"reinsurance premium\.(?= Based on the cash-flow projection)"],
    "cia-f2ret-december-2024-paper": [r"The asset price at time t(?= and$)"],
    "cia-f2fie-december-2024-paper": [r"^Vasicek model(?= dr)"]}
# What a formula's picture already shows, read as a line of text beside it.
STRAY = {"cia-f1fie-october-2024-paper": ["−(YTM )(T )"]}
# Tables by their first cell: `none` prints no heading row, `head` prints one that was read
# as data, `title` has its title in the heading row, `spans` has cells that hold for every
# column after them, `side` a label set sideways down its rows.
TABLES = {
    "cia-f1fie-october-2024-paper": {"Call price": "side", "Put price": "side"},
    "cia-f1ret-september-2024-paper": {"The investment strategy of the RRIF": "none", "Shareholder": "none",
                                       "Age (x)": "head", "Table 8: Pre-retirement death benefit": "title"},
    "cia-f2gb-november-2024-paper": {"Group specifications": "spans", "Year": "apart"},
    "cia-f2ret-december-2024-paper": {"wm": "none", "PV of relevant actuarial terms": "head"},
}
# A cell that holds a symbol as a picture: its row as read, the page (from 0) and the box.
CELL_PICTURES = {"cia-f1ret-september-2024-paper": [("| | 11.25 |", (21, 218, 243, 250, 263))]}
SUB_MARK = r"\(?(?:i{1,3}|iv|v|vi{0,3})\)?\.?"


def open_blocks(path: Path, source: str, tex: bool = True) -> list:
    """An unsolved paper's blocks in reading order, the English half. `tex` off keeps every
    formula a picture, for a paper that sets them in an older equation editor."""
    import fsa_extract as X  # noqa: PLC0415
    import fsa_layout as L  # noqa: PLC0415
    import pymupdf  # noqa: PLC0415

    doc = pymupdf.open(str(path))
    blocks = []
    for i in range(len(doc)):
        text = doc[i].get_text()
        if i > 1 and FRENCH_PAGE_RE.search(text):
            break
        if BACK_COVER_RE.search(text):
            continue
        for b in L.page_blocks(doc[i], i, foot=60, tex=tex, cuts=WHOLE.get(source, {}).get(i, [])):
            if b.kind != "image" and FURNITURE_LINE_RE.match(f"{b.marker} {b.md}".strip()):
                continue
            if b.kind == "image" and b.y1 < 180 and abs(b.x1 - b.x0 - 262) < 3 and abs(b.y1 - b.y0 - 60) < 3:
                continue        # the CIA's logo on a section's cover
            blocks += _set_apart(b, doc[i])
    blocks = [b for b in L.reflow(blocks) if not SEPARATOR_RE.match(b.md.strip()) and not OPEN_FURNITURE_RE.match(_bare(b))]
    blocks = _headings_apart(_carried_on(_rejoined(_lists_apart(_tables_joined(blocks)))))
    for b in blocks:
        if b.kind == "text":            # two formulas side by side: `$a$$b$` would open a display
            b.md = re.sub(r"(?<=[^\\$\s])\$\$(?=[^$\s])", " ", b.md)
        if b.kind == "text" and any(b.md.startswith(t) for t in SETS_UP.get(source, [])):
            b.marker, b.alt = "", "setup"
        if b.kind == "text" and any(b.md.startswith(t) for t in STILL_OWN.get(source, [])):
            b.alt = "own"
    blocks = [b for b in blocks if b.md not in STRAY.get(source, [])]
    blocks = _paragraphs_apart(_tables_set(blocks, TABLES.get(source, {}), doc), BREAKS.get(source, []), INSIDE.get(source, []))
    for row, (page, *box) in CELL_PICTURES.get(source, []):
        slot = L.Block("image", "", page, *box[:2], alt="equation", boxes=[(page, *box)])
        for b in blocks:
            if b.kind == "table" and b.page == page and row in b.md:
                b.md = b.md.replace(row, f"| {X.md_of(slot)} {row[2:]}")
    return blocks


def _paragraphs_apart(blocks: list, breaks: list[str], inside: list[str]) -> list:
    """Paragraphs run together, set apart (`BREAKS`), and those of a list item given back to it (`INSIDE`)."""
    out: list = []
    for b in blocks:
        prev = out[-1] if out else None
        m = next((m for p in breaks if b.kind == "text" and (m := re.search(p, b.md))), None)
        if prev and b.kind == "text" and any(b.md.startswith(t) for t in inside):
            prev.md += f"\n   {b.marker} {b.md}" if b.marker else f"\n\n  {b.md}"
        elif m:
            out += [_like(b, md=b.md[:m.end()]), _like(b, marker="", md=b.md[m.end():].strip())]
        else:
            out.append(b)
    return out


def _row(cells: list[str]) -> str:
    return "| " + " | ".join(cells) + " |"


def _tables_set(blocks: list, how: dict[str, str], doc) -> list:
    """Tables given the headings, labels and edges the paper prints (`TABLES`)."""
    out: list = []
    for b in blocks:
        out.append(b)
        if b.kind != "table":
            continue
        head, rule, *rows = b.md.split("\n")
        body = [_row_cells(r) for r in rows]
        first = next((c for r in [_row_cells(head), *body] for c in r if c), "")
        kind, blank = how.get(first), _row([""] * len(_row_cells(head)))
        if kind == "none":
            b.md = "\n".join([blank, rule, head, *rows])
        elif kind == "head" and not any(_row_cells(head)):
            b.md = "\n".join([rows[0], rule, *rows[1:]])
        elif kind == "title":
            out.insert(-1, _like(b, kind="text", md=f"**{first}**"))
            b.md = "\n".join([blank, rule, *rows])
        elif kind == "spans":
            for r in body:
                for i in range(2, len(r)):
                    r[i] = r[i] or r[i - 1]
            b.md = "\n".join([head, rule, *map(_row, body)])
        elif kind == "side":
            lines = [ln for x in doc[b.page].get_text("dict")["blocks"] for ln in x.get("lines", [])]
            words = [s["text"] for ln in lines if abs(ln["dir"][0]) < 0.1 and b.x0 - 2 <= ln["bbox"][0] <= b.x1
                     and b.y0 <= ln["bbox"][1] <= b.y1 for s in ln["spans"]]
            top, at = _row_cells(head), next(i for i, r in enumerate(body) if r[0])
            b.md = "\n".join([_row([top[0], "", *top[1:]]), rule + "---|",
                              *(_row([re.sub(r"\s+", " ", "".join(words)).strip() if i == at else "", *r]) for i, r in enumerate(body))])
        elif kind == "apart" and (again := next((i for i, r in enumerate(body) if r[0] == first), None)):
            b.md = "\n".join([head, rule, *rows[:again]])      # the next table's heading, under this one's last row
            out.append(_like(b, md="\n".join([rows[again], rule, *rows[again + 1:]])))
    return out


def _tables_joined(blocks: list) -> list:
    """A table's rows on the next page, given back to the table they carry on."""
    out: list = []
    for b in blocks:
        prev = out[-1] if out else None
        if prev and b.kind == prev.kind == "table" and b.page == prev.page + 1 and b.y0 < 100 and abs(b.x0 - prev.x0) < 5:
            mine, theirs = b.md.split("\n"), prev.md.split("\n")
            if mine[1] == theirs[1]:
                rows = [mine[0], *mine[2:]] if any(_row_cells(mine[0])) and mine[0] != theirs[0] else mine[2:]
                prev.md = "\n".join([*theirs, *rows])
                prev.page, prev.y1 = b.page, b.y1
                continue
        out.append(b)
    return out


def _lists_apart(blocks: list) -> list:
    """Lists the page reader took for tables or ran together: bullets in a column of
    their own, a part's letter and points opening a row, two dashed items on one line;
    and capital numerals, which number things and never the CIA's sub-parts."""
    out: list = []
    for b in blocks:
        rows = [_row_cells(r) for r in b.md.split("\n") if not re.match(r"\|[-| ]+\|$", r)] if b.kind == "table" else []
        rows = [r for r in rows if any(r)]
        text = _like(b, kind="text", alt=str(b.x0))
        if rows and all(r[0] in ("o", "•", "-") for r in rows):
            out += [_like(text, marker="o" if r[0] == "o" else "•", x0=b.x0 + 18, md=" ".join(c for c in r[1:] if c)) for r in rows]
        elif rows and all(re.fullmatch(r"[IVX]+\.", r[0]) for r in rows):
            out += [_like(text, md=" ".join(c for c in r if c)) for r in rows]
        elif rows and any(PART_LETTER_RE.match(r[0]) and _points(r[1]) is not None for r in rows):
            for r in rows:
                lettered = PART_LETTER_RE.match(r[0])
                out.append(_like(text, marker=r[0] if lettered else "", md=" ".join(c for c in (r[1:] if lettered else r) if c)))
        elif b.kind == "text" and b.md.startswith("− "):
            out += [_like(b, md=t) for t in re.split(r"(?<=[.)]) (?=− [A-Z])", b.md)]
        elif b.kind == "text" and re.fullmatch(r"[IVX]+\.", b.marker or "") and _points(b.md) is None:
            out.append(_like(b, marker="", md=f"{b.marker} {b.md}"))
        else:
            out.append(b)
        if b.kind in ("text", "table"):   # a word broken at its own hyphen
            out[-1].md = re.sub(r"\b(health|post)- (?=care|level)", r"\1-", out[-1].md)
    return out


def _like(b, **kw):
    return type(b)(**{**b.__dict__, **kw})


ENDED_RE = re.compile(r"[.?!:;][\"”’)*]*$")


def _carried_on(blocks: list) -> list:
    """A bullet's or part's second line, where the reader left it a paragraph of its own;
    and a bracket that opens a line inside a sentence, taken for a list's number."""
    out: list = []
    for b in blocks:
        prev = out[-1] if out else None
        if prev and b.kind == prev.kind == "text" and not b.marker and re.search(r"[a-z\d]-$", prev.md) and re.match(r"[a-z]", b.md):
            prev.md, prev.y1, prev.x1 = prev.md + b.md, b.y1, b.x1       # broken at its own hyphen
            continue
        if prev and b.kind == prev.kind == "text" and not prev.md.startswith("```") and prev.md and not ENDED_RE.search(prev.md):
            near = b.page == prev.page and b.y0 - prev.y1 < (5 if b.md else 20) or b.page == prev.page + 1
            hangs = b.x0 >= prev.x0 - 3 or b.y0 - prev.y1 < 2 and b.x0 >= prev.x0 - 40
            if near and not b.marker and (prev.marker or prev.md.startswith("- ")) and hangs and b.md and b.page == prev.page:
                prev.md, prev.y1, prev.x1 = f"{prev.md} {b.md}", b.y1, b.x1
                continue
            if near and re.fullmatch(r"\((?:\d|[A-Z])\)|\d+\." + ("" if b.md else r"|\([a-h]\)\."), b.marker or "") and _points(b.md) is None and len(prev.md) > 40:
                prev.md, prev.y1, prev.x1 = f"{prev.md} {b.marker} {b.md}".strip(), b.y1, b.x1
                continue
            if near and ROMAN_RE.match(b.marker or "") and _points(b.md) is None and re.search(r"(?:,| or| and)$", prev.md):
                prev.md, prev.y1, prev.x1 = f"{prev.md} {b.marker} {b.md}", b.y1, b.x1       # "based on (ii), / (iii) or another"
                continue
        out.append(b)
    return out


def _headings_apart(blocks: list) -> list:
    """Every heading a block of its own, in the solved papers' words: `Question 5 (7 points)`
    for a question, the letter as the marker for a part (`Part B`, `• (b) (2 points)`)."""
    out: list = []
    for b in blocks:
        if b.kind != "text" or b.md.startswith("```"):
            out.append(b)
            continue
        text = b.md.strip().strip("*").strip()
        if m := OPEN_HEAD_RE.match(f"{b.marker} {text}".strip()):
            if m.group(1):
                out.append(_like(b, md=re.sub(rf"\s*\b{OPEN_HEAD}\**$", "", b.md, flags=re.I)))
            out.append(_like(b, marker="", md=f"Question {m.group(2)} ({m.group(3)} points)", kind="text"))
        elif not b.marker.startswith("(") and (m := CAPSTONE_HEAD_RE.match(text)):
            out.append(_like(b, md=f"{m.group(2)} {m.group(1)}", kind="capstone"))
        elif (m := PART_HEAD_RE.match(text)) and (not m.group(1) or ENDED_RE.search(m.group(1))):
            if m.group(1):
                out.append(_like(b, md=m.group(1)))
            out.append(_like(b, marker=f"({m.group(2).lower()})", md="", alt="part"))
        elif b.marker in ("•", "o") and (m := re.match(r"^\*?(\([a-h]\)|\((?:i{1,3}|iv|v|vi{0,3})\)|(?:i{1,3}|iv|v|vi{0,3})\.)\*?\s*(?=\*?\(\d)", b.md)):
            out.append(_like(b, marker=m.group(1), md=b.md[m.end():]))
        elif b.md or b.marker not in ("•", "o"):
            out.append(b)
    for i in range(len(out) - 1, -1, -1):      # two marks on one line: `(a) (2 points) (i) (0.75 point)`
        b = out[i]
        if b.kind == "text" and (b.marker or "").startswith("(") and (m := re.search(rf"\s({SUB_MARK}) (?=\(\d+(?:\.\d+)? points?\))", b.md)):
            out[i:i + 1] = [_like(b, md=b.md[:m.start()]), _like(b, marker=f"({m.group(1).strip('(). ')})", md=b.md[m.end():])]
    return out


def split_open_paper(blocks: list, warnings: list[str], source: str = "") -> list[Question]:
    """An unsolved paper's questions. Where parts stand under `Part A` headings, all of
    what follows one is that part's, and its points are the first the part prints."""
    ready: list = []
    lettered = False
    for i, b in enumerate(blocks):
        if STEM_NOTE_RE.match(_bare(b)):
            continue
        if LAYOUT_QUESTION_RE.match(_bare(b)):
            ahead = blocks[i + 1:next((j for j in range(i + 1, len(blocks)) if LAYOUT_QUESTION_RE.match(_bare(blocks[j]))), len(blocks))]
            lettered = any(x.alt == "part" for x in ahead)
            ready.append(b)
            if lettered and next(x for x in ahead if x.alt == "part").marker == "(b)":
                # F2RET Q10-12 print no `Part A`: the first points open it
                first = next(x for x in ahead if _points(x.md) is not None)
                first.marker = "(a)"
            continue
        if b.alt == "part":
            mine = blocks[i + 1:next((j for j in range(i + 1, len(blocks)) if blocks[j].alt == "part" or LAYOUT_QUESTION_RE.match(_bare(blocks[j]))), len(blocks))]
            first = next((x for x in mine if x.kind == "text" and _points(x.md) is not None), None)
            if first is None or ROMAN_RE.match(first.marker or "") or re.match(r"\d\.", first.marker or ""):
                b.md = ""       # its sub-parts' points are its own
            else:
                b.md = POINTS_RE.match(first.md).group(0).strip()
                first.md = POINTS_RE.sub("", first.md)
        ready.append(b)
    return split_layout_paper(ready, warnings, carries=CARRIES.get(source, {}))


def open_sections(blocks: list) -> dict[str, list]:
    """The 2024 Capstone's one paper cut into its three sections, each heading in the
    solved papers' words; `(25 points)` opens the question's own text there."""
    names = {"Common": "Common", "SLT": "Specialized Long-term", "SST": "Specialized Short-term"}
    out: dict[str, list] = {n: [] for n in names.values()}
    here: list = []
    for i, b in enumerate(blocks):
        if b.kind == "capstone":
            section, num = b.md.split()
            here = out[names[section]]
            text = blocks[i + 1]
            pts = _points(text.md)
            text.md = POINTS_RE.sub("", text.md)
            here.append(_like(b, kind="text", md=f"Question {num} ({pts:g} points)"))
        else:
            here.append(b)
    return out


def open_workbooks(files: list[Path], code: str) -> dict[str, object]:
    """Every tab of an unsolved paper's blank workbooks, by `tab_key`. A data tab names no
    question ("Paid Losses - TPL-BI"): the workbook it is in does, by its file's name."""
    out: dict[str, object] = {}
    for f in files:
        m = re.search(r"(?:Question|Answer Sheet|Q)\s*(\d+)\s*([a-h])?\b", f.stem, re.I)
        for ws in load_book(f).worksheets:
            if re.search(r"table of contents|instructions|-->", ws.title, re.I):
                continue
            key = tab_key(ws.title)
            if key is None and m:
                key = f"Q{int(m.group(1))}{(m.group(2) or '').lower()} {ws.title.lower()}"
            if key:
                out[key] = ws
    return out


def yaml_str(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


def points_label(p: float) -> str:
    n = int(p) if float(p).is_integer() else p
    return f"{n} point" if n == 1 else f"{n} points"


def money(text: str) -> str:
    """The CIA's text carries no LaTeX, so every `$` is a dollar sign: escaped,
    or the app's markdown pairs `$1,000,000 … $2,000,000` into one span of math
    (pdf_extract.normalize_text_layer, for the other converters)."""
    from pdf_extract import UNESCAPED_DOLLAR_RE

    return UNESCAPED_DOLLAR_RE.sub(r"\\$", text)


def render_question(q: Question, meta: dict, args, solution_tabs, answer_tabs,
                    sols: dict[str, str], paper_text: str, warnings: list[str],
                    translations: dict | None = None, untranslated: dict | None = None,
                    notes: dict | None = None, hashes: dict | None = None,
                    written: dict | None = None, exhibit_tabs: dict | None = None, pictures=None,
                    offset: int = 0, no_solution: bool = False) -> str:
    translations = translations or {}
    notes = notes or {}
    written = written or {}
    qid = f"{args.prefix}-{args.year}{args.session[0].lower()}-q{q.num + offset}"
    stem = q.stem
    parts = [Part(p.label, p.points, p.prompt) for p in q.parts]
    # The layout reader escapes the dollar signs it reads and sets its own `$…$`
    # round a sub- or superscript; the first reader's text carries no LaTeX.
    dollars = (lambda t: t) if args.reader == "layout" else money
    if pictures:
        sols = dict(sols)
        stem = pictures.place(stem, "paper", qid)
        for p in parts:
            p.prompt = pictures.place(p.prompt, "paper", qid)
            if p.label in sols:
                sols[p.label] = pictures.place(sols[p.label], "solutions", qid)
    # Data the paper leaves to the answer sheet, placed where a tab is named.
    unsolved = no_solution
    given = (answer_tabs if exhibit_tabs is None else exhibit_tabs).items()
    for key, ws in given if unsolved else sorted(given):
        if not key_covers(key, q.num):
            continue
        # Held to this question's own words: another question's text says "profit and
        # contingencies" too.
        own = "\n".join([q.stem, *(p.prompt for p in q.parts)])
        for block in map(money, sheet_blocks(ws, key, q.num, args.source, own) if unsolved else exhibit_blocks(ws, own)):
            # Two tabs often carry one table: the question shows it once, where first named.
            if block in stem or any(block in p.prompt for p in parts):
                continue
            home = next((p for p in parts if any(tab_key(t) == key for t in TAB_RE.findall(p.prompt))), None)
            if home is None and unsolved and (m := re.match(r"Q\d+([a-h])(?!.*\b(?:tpl|coll|osfi)\b)", key)):
                home = next((p for p in parts if p.label == m.group(1)), None)   # its own part's tab
            if home is None or any(tab_key(t) == key for t in TAB_RE.findall(stem)):
                stem = f"{stem}\n\n{block}"
            else:
                home.prompt = f"{home.prompt}\n\n{block}"
    lines = [
        "---",
        f"id: {yaml_str(qid)}",
        f"exam: {yaml_str(args.exam)}",
        f"topic: {yaml_str(meta['topic'])}",
        f"learning_objective: {yaml_str(meta['learning_objective'])}",
        f"difficulty: {meta['difficulty']}",
        "type: multi-part",
        *(["no_solution: true"] if no_solution else []),
        f"year: {args.year}",
        f"session: {args.session}",
        "wiki_link:",
        *[f"  - {w.replace(' ', '+')}" for w in meta["wiki_link"]],
        f"points: {int(q.points) if q.points.is_integer() else q.points}",
        "---",
        "",
        dollars(stem.strip()),
        "",
    ]
    for p in parts:
        answer = sols.get(p.label)
        if answer is None:
            warnings.append(f"Q{q.num}({p.label}): no sample solution printed")
            answer = NO_SOLUTION
        answer = fill_tabs(answer, solution_tabs, answer_tabs, warnings, args.reader == "layout",
                           FILLED_ABOVE.get(args.source, set()), p.prompt)
        key = f"q{q.num + offset}{p.label}"
        if has_french(answer) and untranslated is not None and key not in translations:
            untranslated[key] = {"source_sha256": text_hash(answer), "fr": answer.strip()}
        if hashes is not None and answer not in (NO_SOLUTION, NO_ANSWER):
            hashes[key] = text_hash(answer)
        note = errors_note(notes.get(key), answer, key, warnings)
        answer = dollars(with_translation(answer, translations.get(key), key, warnings, note))
        if no_solution and NO_SOLUTION in answer:
            answer = NO_SOLUTION        # once for the part, not once for each of its sub-parts
        partial = bool(written.get(key, {}).get("partial"))
        if key in written and (partial or answer.strip() == NO_SOLUTION or MISSING_TAB_RE.fullmatch(answer.strip())):
            # Our own, under the CIA's line: the solver reads the question as it is
            # written here, its tables included (scripts/cia_solve.py).
            import cia_solve
            own = cia_solve.render(written[key], "\n\n".join([stem, *(x.prompt for x in parts)]), key, warnings)
            if own:
                answer = f"{answer.strip()}\n\n{own}"
        lines += [
            f"## Part {p.label} ({points_label(p.points)})",
            "",
            dollars(p.prompt.strip()),
            "",
            "### Explanation",
            "",
            answer if answer.startswith((NO_SOLUTION, NO_ANSWER)) else f"{CIA_NOTE}\n\n{answer}",
            "",
        ]
    total = sum(p.points for p in parts)
    if abs(total - q.points) > 1e-9:
        warnings.append(f"Q{q.num}: parts add to {total}, the heading says {q.points}")
    head, body = "\n".join(lines).split("\n---\n", 1)
    body = re.sub(r"^((?:> )?\*\*\([ivx]+\)\*\*) (?=\|)", lambda m: m.group(1) + ("\n>\n> " if m.group(1)[0] == ">" else "\n\n"), body, flags=re.M)
    import mdmath  # the converters' one normaliser: quotes, dashes and spaces as the bank writes them
    return f"{head}\n---\n{mdmath.normalize_markdown(body).rstrip()}\n"


def source_files(source_id: str) -> list[Path]:
    """The manifest's document, fetched into the shared cache, unzipped if a zip."""
    import question_sources as qs  # noqa: PLC0415
    import verify_sources as vs  # noqa: PLC0415

    entry = qs.find(qs.load(), source_id)
    if entry is None:
        raise SystemExit(f"{source_id}: not in scripts/question_sources.json")
    vs.fetch(entry["url"])
    path = vs.source_file(entry["url"])
    if zipfile.is_zipfile(path):
        out = Path(tempfile.mkdtemp(prefix="cia-"))
        with zipfile.ZipFile(path) as z:
            z.extractall(out)
        return sorted(p for p in out.rglob("*") if p.is_file())
    return [path]


# The Capstone is published as three question papers and one set of solutions. Its
# eight questions are one bank: the common part is 1–4, long-term 5–6, short-term 7–8.
CAPSTONE = [("Common", "questions-common-part", r"common", 0),
            ("Specialized Long-term", "questions-specialized-long-term", r"long-term", 4),
            ("Specialized Short-term", "questions-specialized-short-term", r"short-term", 6)]
# It has no blank answer sheet either; these tabs are what its paper says the workbook gives.
CAPSTONE_GIVEN = {("Common", k) for k in ("Q1 assumptions", "Q1 life table", "Q2 données et hypothèses")} | {
    ("Specialized Long-term", k) for k in ("Q1 setup", "Q1 service table", "Q1 valuation", "Q1 annuity factors",
                                           "Q2 hypothèses", "Q2 anton")}


def exam_sections(source: str) -> list[tuple]:
    """(paper, solutions PDF, solutions workbook, blank answer sheet, number offset, section name) for each part."""
    if source.endswith("-paper") and source in UNSOLVED:
        return open_exam(source)
    if "capstone" in source:
        solved = source_files(f"{source}-sample-solutions")
        return [(source_files(f"{source}-{doc}")[0], pick(solved, r"\.pdf$"), pick(solved, book, r"\.xlsx$"), None, offset, name)
                for name, doc, book, offset in CAPSTONE]
    files = source_files(source)
    paper = pick(files, r"\.pdf$", exclude=r"solution|fr-en")
    solutions_pdf = pick(files, r"solution", r"\.pdf$")
    if paper is None or solutions_pdf is None:
        raise SystemExit(f"{source}: needs the paper and its sample solutions; found {[f.name for f in files]}")
    return [(paper, solutions_pdf, pick(files, r"solution", r"\.xlsx$"), pick(files, r"answer|memberid", r"\.xlsx$"), 0, None)]


# What the CIA published with no solutions (docs/question-sources.md, Step 4).
UNSOLVED = {f"cia-{x}-paper" for x in (
    "acia-capstone-september-2024", "f1fie-october-2024", "f1gb-september-2024", "f1ila-september-2024", "f1pc-october-2024",
    "f1ret-september-2024", "f2fie-december-2024", "f2gb-november-2024", "f2ila-november-2024", "f2pc-november-2024",
    "f2ret-december-2024", "f3fie-may-2025")}


def open_exam(source: str) -> list[tuple]:
    """`exam_sections` for an unsolved paper: no solutions, and its workbooks a list."""
    files = source_files(source)
    paper = pick(files, r"\.pdf$", exclude="fr-en")
    import question_sources as qs  # noqa: PLC0415
    sheets = source.removesuffix("-paper") + "-excel-files"
    if qs.find(qs.load(), sheets):
        files += source_files(sheets)
    books = [f for f in files if f.suffix.lower() == ".xlsx" and not f.name.startswith("~")]
    if "capstone" in source:
        return [(paper, None, None, books, offset, name) for name, _, _, offset in CAPSTONE]
    return [(paper, None, None, books, 0, None)]


def pick(files: list[Path], *patterns: str, exclude: str | None = None) -> Path | None:
    for f in files:
        name = f.name.lower()
        if all(re.search(p, name) for p in patterns) and not (exclude and re.search(exclude, name)):
            return f
    return None


def read_with_pages(paper: Path, solutions_pdf: Path) -> tuple[list[Question], dict, str]:
    """The first reader (`pdf_extract`), which F1PC June 2025's files were written with."""
    pages = english_pages(read_pages(paper))
    paper_md = joined_markdown(pages, running_header(pages))
    # The solutions carry no running header — only page numbers — and their
    # `(a)`, `(b)` lines recur on every page, so nothing is dropped as one.
    sol_pages = read_pages(solutions_pdf, want_tables=False)
    first = next((i for i, p in enumerate(sol_pages) if SOL_QUESTION_RE.search(p.text)), len(sol_pages))
    sol_pages = [p for p in sol_pages[first:] if not BACK_COVER_RE.search(p.text)]
    sol_md = joined_markdown(sol_pages, set())
    solutions = split_solutions(sol_md)

    return split_paper(paper_md), solutions, paper_md


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--source", required=True, help="manifest id of the sitting's zip (cia-acia-capstone-may-2025 for the Capstone's four files)")
    ap.add_argument("--code", required=True, help="the paper's question prefix, e.g. F1PC")
    ap.add_argument("--exam", required=True, help='the bank\'s exam label, e.g. "Exam F1PC"')
    ap.add_argument("--prefix", required=True, help="id prefix, e.g. cia-f1pc")
    ap.add_argument("--year", type=int, required=True)
    ap.add_argument("--session", required=True, choices=["Spring", "Fall"])
    ap.add_argument("--decisions", type=Path)
    ap.add_argument("--out", type=Path)
    ap.add_argument("--records", type=Path, help="write the parsed paper and solutions as JSON")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--only", help="the questions to write, by the bank's numbers: 4,5,6")
    ap.add_argument("--reader", choices=["layout", "pages"], default="layout",
                    help="how the PDFs are read; `pages` only to re-run F1PC June 2025")
    ap.add_argument("--translations", type=Path,
                    help="the sidecar of English translations (default scripts/cia_translations/<source>.json)")
    ap.add_argument("--solutions", type=Path,
                    help="Actuarial Notes' own solutions to the parts the CIA has no answer for "
                         "(default scripts/cia_solutions/<source>.json; scripts/cia_solve.py)")
    ap.add_argument("--notes", type=Path,
                    help="the sidecar of errors found in the answers (default scripts/cia_notes/<source>.json)")
    ap.add_argument("--answer-hashes", action="store_true",
                    help="print each part's key and the sha256 of its answer as published, to key a note")
    ap.add_argument("--overwrite-pictures", action="store_true",
                    help="cut again the pictures already in the folder (some were corrected by hand); without it they are kept")
    ap.add_argument("--untranslated", type=Path,
                    help="write the French answers that have no translation yet, to translate")
    args = ap.parse_args(argv)

    decisions = json.loads(args.decisions.read_text()) if args.decisions else {}
    tr_path = args.translations or HERE / "cia_translations" / f"{args.source}.json"
    translations = json.loads(tr_path.read_text(encoding="utf-8")) if tr_path.is_file() else {}
    notes_path = args.notes or HERE / "cia_notes" / f"{args.source}.json"
    notes = json.loads(notes_path.read_text(encoding="utf-8")) if notes_path.is_file() else {}
    written_path = args.solutions or HERE / "cia_solutions" / f"{args.source}.json"
    own_solutions = json.loads(written_path.read_text(encoding="utf-8")) if written_path.is_file() else {}
    only = {int(n) for n in (args.only or "").split(",") if n.strip()}
    warnings: list[str] = []
    untranslated: dict = {}
    hashes: dict | None = {} if args.answer_hashes else None
    records: dict = {"paper": [], "solutions": {}}
    read = written = 0
    for part in exam_sections(args.source):
        paper, solutions_pdf, solutions_book, answer_book, offset, name = part
        unsolved = solutions_pdf is None
        if unsolved:
            blocks = open_blocks(paper, args.source)
            questions = split_open_paper(open_sections(blocks)[name] if name else blocks, warnings, args.source)
            paper_md = "\n".join([q.stem + "\n" + "\n".join(p.prompt for p in q.parts) for q in questions])
            solutions = {q.num: {p.label: NO_ANSWER for p in q.parts} for q in questions}
        elif args.reader == "layout":
            questions = split_layout_paper(layout_blocks(paper, True), warnings)
            paper_md = "\n".join([q.stem + "\n" + "\n".join(p.prompt for p in q.parts) for q in questions])
            solutions = split_layout_solutions(layout_blocks(solutions_pdf, False), questions, warnings, name and name.lower())
        else:
            questions, solutions, paper_md = read_with_pages(paper, solutions_pdf)
        solution_tabs = tabs(load_book(solutions_book)) if solutions_book else {}
        for (src, key), cells in SCRATCH.items():
            for r, c in cells if src == args.source else ():
                solution_tabs[key].cell(r, c).value = None
        for src, key in WORKED_ABOVE:
            if src == args.source:   # the marker goes, and with it the line between given and answered
                for row in solution_tabs[key].iter_rows():
                    for cell in row:
                        if isinstance(cell.value, str) and ANSWER_MARK_RE.search(cell.value):
                            cell.value = None
        answer_tabs = (open_workbooks(answer_book, args.code) if isinstance(answer_book, list)
                       else tabs(load_book(answer_book)) if answer_book else {})
        # A sitting published without the blank sheet (F2PC, F2ILA): what the paper gives is
        # still on the solutions workbook, on its data tabs and above each tab's answer marker.
        exhibit_tabs = answer_tabs if answer_book else {
            k: ws for k, ws in solution_tabs.items() if "data" in k or sheet_split(ws)[1] is not None or (name, k) in CAPSTONE_GIVEN}
        pictures = None
        if args.reader == "layout":
            import fsa_write  # noqa: PLC0415
            pictures = fsa_write.Pictures({"paper": str(paper)} | ({"solutions": str(solutions_pdf)} if solutions_pdf else {}),
                                          write=bool(args.out) and not args.dry_run, publisher="CIA",
                                          folder=picture_folder(args.out), overwrite=args.overwrite_pictures)
        read += len(questions)
        reread: dict[int, Question] | None = None
        records["paper"] += [q.__dict__ | {"num": q.num + offset, "parts": [p.__dict__ for p in q.parts]} for q in questions]
        records["solutions"] |= {n + offset: a for n, a in solutions.items()}
        for q in questions:
            num = q.num + offset
            if only and num not in only:
                continue
            meta = decisions.get(str(num))
            if args.dry_run and meta is None:
                meta = {"topic": "?", "learning_objective": "?", "difficulty": "medium", "wiki_link": []}
            answers = solutions.get(q.num, {})
            if unsolved:
                filled = []
            else:
                filled = [NONE_RE.sub(NO_SOLUTION, fill_tabs(a, solution_tabs, answer_tabs, [], args.reader == "layout")).strip() for a in answers.values()]
            no_solution = (all(re.fullmatch(rf"(?:(?:\*\*)?\([ivx]+\)(?:\*\*)?|\s|{re.escape(NO_SOLUTION)})+", a) for a in filled)
                           and not any(f"q{num}{p.label}" in own_solutions for p in q.parts))
            if meta is None:
                warnings.append(f"Q{num}: no decisions entry; not written")
                continue
            if no_solution and not unsolved and args.reader == "layout":
                # A question the CIA had no solution to at all (D34) is read as an unsolved paper is.
                if reread is None:
                    reread = {x.num: x for x in split_open_paper(open_blocks(paper, args.source, tex=False), [], args.source)}
                q = reread.get(q.num, q)
            if name:
                q.stem = f"*{name} Question {q.num}*\n\n{q.stem}"
            if pictures:
                pictures.trim = no_solution     # the solved questions' pictures stay as they were cut
            text = render_question(q, meta, args, solution_tabs, answer_tabs,
                                   answers, paper_md, warnings, translations, untranslated, notes, hashes,
                                   own_solutions, exhibit_tabs, pictures, offset, no_solution)
            qid = f"{args.prefix}-{args.year}{args.session[0].lower()}-q{num}"
            if args.dry_run or not args.out:
                print(f"===== {qid}.md\n{text}")
            else:
                args.out.mkdir(parents=True, exist_ok=True)
                (args.out / f"{qid}.md").write_text(text, encoding="utf-8")
                written += 1
        if pictures and pictures.kept:
            warnings.append(f"{len(pictures.kept)} pictures already there, kept (--overwrite-pictures to cut them again): "
                            + ", ".join(pictures.kept))
    if args.records:
        args.records.write_text(json.dumps(records, indent=1, ensure_ascii=False, default=str))
    if hashes is not None:
        print(json.dumps(hashes, indent=1))
    if args.untranslated:
        args.untranslated.write_text(json.dumps(untranslated, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"{read} questions read, {written} written", file=sys.stderr)
    for w in warnings:
        print(f"warning: {w}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
