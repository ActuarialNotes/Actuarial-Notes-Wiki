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

What is a judgment — the topic, learning objective, difficulty and concepts —
comes from a decisions file (`--decisions`, JSON keyed by question number):

    {"1": {"topic": "...", "learning_objective": "...", "difficulty": "medium",
           "wiki_link": ["Concepts/Ratemaking"]}}

Usage
-----
    python3 scripts/cia_extract.py --source cia-f1pc-june-2025-paper \\
        --code F1PC --exam "Exam F1PC" --prefix cia-f1pc --year 2025 \\
        --session Spring --decisions decisions.json --out questions/exam-f1pc

`--dry-run` prints the files instead of writing them; `--records` writes the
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
        if b.kind == "text" and not b.marker and b.x0 <= margin + 8 and not runs_on:
            break
        cut += 1
    return blocks[:cut], blocks[cut:]


ASKS_RE = re.compile(
    r"\?|(?:^|[.:)] |^\(\w+\) |, |\band |\bto )(?:[Pp]lease |[Bb]riefly |[Cc]learly )?(?:[A-Z][a-z]+ly )?(?i:adapt|apply|analy[sz]e|appraise|assess|build|calculate|choose|comment|compare|"
    r"complete|compute|consider|construct|contrast|create|critique|deduce|define|demonstrate|derive|describe|design|detail|"
    r"determine|develop|discuss|draft|estimate|evaluate|explain|express|find|fit|formulate|give|identify|illustrate|indicate|interpret|"
    r"justify|list|modify|name|outline|perform|prepare|produce|project|propose|provide|prove|quantify|rank|recalculate|recommend|"
    r"rewrite|select|show|sketch|specify|state|suggest|summari[sz]e|use|verify|write)\b|equation|\bdraw\b")


# "…to provide your answers to the following questions:" leads into the parts after it.
NEXT_PARTS_RE = re.compile(r"following(?: questions)?:$|^Use the following", re.I)


def split_layout_paper(blocks: list, warnings: list[str]) -> list[Question]:
    """The paper's questions. A part's letter must be the next one due, so a list
    lettered inside a part can't open another; its points are its own or its sub-parts' sum."""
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
    stems: dict[int, list] = {}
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
        q = Question(num, float(h.group(2)), _md(lead + (stems.get(borrowed, []) if borrowed else []) + stems[num]))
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
            own, rest = (part, []) if j + 1 == len(starts) else _own_and_rest(part, margin)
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


def _cells(ws) -> dict[tuple[int, int], str]:
    out = {}
    # the cells the file holds: a tab formatted to its last row has 17 billion places
    for _, c in sorted(ws._cells.items()):
        shown = excel_display(c.value, c.number_format)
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


def sheet_split(ws) -> tuple[dict, int | None]:
    """A tab's cells without the exam's own banner, and the row of its answer marker (or None)."""
    cells = {k: v for k, v in _cells(ws).items() if not BANNER_RE.fullmatch(v)}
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
                    offset: int = 0) -> str:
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
    for key, ws in sorted((answer_tabs if exhibit_tabs is None else exhibit_tabs).items()):
        if not key_covers(key, q.num):
            continue
        # Held to this question's own words: another question's text says "profit and
        # contingencies" too.
        own = "\n".join([q.stem, *(p.prompt for p in q.parts)])
        for block in map(money, exhibit_blocks(ws, own)):
            # Two tabs often carry one table: the question shows it once, where first named.
            if block in stem or any(block in p.prompt for p in parts):
                continue
            home = next((p for p in parts if any(tab_key(t) == key for t in TAB_RE.findall(p.prompt))), None)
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
        if hashes is not None and answer != NO_SOLUTION:
            hashes[key] = text_hash(answer)
        note = errors_note(notes.get(key), answer, key, warnings)
        answer = dollars(with_translation(answer, translations.get(key), key, warnings, note))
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
            answer if answer.startswith(NO_SOLUTION) else f"{CIA_NOTE}\n\n{answer}",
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
    warnings: list[str] = []
    untranslated: dict = {}
    hashes: dict | None = {} if args.answer_hashes else None
    records: dict = {"paper": [], "solutions": {}}
    read = written = 0
    for part in exam_sections(args.source):
        paper, solutions_pdf, solutions_book, answer_book, offset, name = part
        if args.reader == "layout":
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
        answer_tabs = tabs(load_book(answer_book)) if answer_book else {}
        # A sitting published without the blank sheet (F2PC, F2ILA): what the paper gives is
        # still on the solutions workbook, on its data tabs and above each tab's answer marker.
        exhibit_tabs = answer_tabs if answer_book else {
            k: ws for k, ws in solution_tabs.items() if "data" in k or sheet_split(ws)[1] is not None or (name, k) in CAPSTONE_GIVEN}
        pictures = None
        if args.reader == "layout":
            import fsa_write  # noqa: PLC0415
            pictures = fsa_write.Pictures({"paper": str(paper), "solutions": str(solutions_pdf)},
                                          write=bool(args.out) and not args.dry_run, publisher="CIA",
                                          folder=picture_folder(args.out), overwrite=args.overwrite_pictures)
        read += len(questions)
        records["paper"] += [q.__dict__ | {"num": q.num + offset, "parts": [p.__dict__ for p in q.parts]} for q in questions]
        records["solutions"] |= {n + offset: a for n, a in solutions.items()}
        for q in questions:
            num = q.num + offset
            meta = decisions.get(str(num))
            if args.dry_run and meta is None:
                meta = {"topic": "?", "learning_objective": "?", "difficulty": "medium", "wiki_link": []}
            answers = solutions.get(q.num, {})
            filled = [NONE_RE.sub(NO_SOLUTION, fill_tabs(a, solution_tabs, answer_tabs, [], args.reader == "layout")).strip() for a in answers.values()]
            if (all(re.fullmatch(rf"(?:(?:\*\*)?\([ivx]+\)(?:\*\*)?|\s|{re.escape(NO_SOLUTION)})+", a) for a in filled)
                    and not any(f"q{num}{p.label}" in own_solutions for p in q.parts)):
                warnings.append(f"Q{num}: the CIA had no solution to any part; not written (D34)")
                continue
            if meta is None:
                warnings.append(f"Q{num}: no decisions entry; not written")
                continue
            if name:
                q.stem = f"*{name} Question {q.num}*\n\n{q.stem}"
            text = render_question(q, meta, args, solution_tabs, answer_tabs,
                                   answers, paper_md, warnings, translations, untranslated, notes, hashes,
                                   own_solutions, exhibit_tabs, pictures, offset)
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
