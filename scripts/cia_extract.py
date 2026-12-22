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
    r"Please see the [“\"]([^”\"]+)[”\"] tab in the Excel answer sheet\."
    r"(?:\s*/\s*Veuillez consulter l[’']onglet «[^»]+»\s*dans la\s+feuille de\s+réponse Excel\.)?"
)
NONE_RE = re.compile(r"No solutions deemed sufficient were available\.\s*/\s*Aucune solution jugée suffisante n[’']était disponible\.")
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


# ─── The workbooks ────────────────────────────────────────────────────────────

def tab_key(name: str) -> str | None:
    """`F1PC Q5a`, `F1IARD Q5a`, `F1Q5d` → `Q5a`; `F1PC Q7 data` → `Q7 data`."""
    m = re.search(r"Q\s*(\d+)\s*((?!data\b)[a-z]*)(\s*data)?\s*$", name.strip(), re.I)
    if not m:
        return None
    return f"Q{m.group(1)}{m.group(2).lower()}{' data' if m.group(3) else ''}"


def excel_display(value, fmt: str = "General") -> str:
    """A cell's value as Excel shows it, near enough: its number format, or General."""
    import datetime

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
        section = fmt.split(";")[0]
        decimals = len(re.search(r"\.(0+)", section).group(1)) if re.search(r"\.(0+)", section) else 0
        if "%" in section:
            return f"{value * 100:.{decimals}f}%"
        if re.search(r"[#0]", section) and section != "General":
            text = f"{value:,.{decimals}f}" if "," in section else f"{value:.{decimals}f}"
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
    return sorted(_pair_values(blocks), key=lambda b: (min(r for r, _ in b), min(c for _, c in b)))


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
    return "\n\n".join(_table(b) for b in _components(cells))


ANSWER_MARK_RE = re.compile(r"Provide your answers? in this yellow section|Fournissez vos réponses dans cette section jaune", re.I)


def sheet_split(ws) -> tuple[dict, int | None]:
    """A tab's cells, and the row of its answer marker (or None)."""
    cells = _cells(ws)
    mark = next((r for (r, _c), v in sorted(cells.items()) if ANSWER_MARK_RE.search(v)), None)
    return cells, mark


def _numbers(text: str) -> set[str]:
    return {re.sub(r"[,$]", "", n).rstrip("0").rstrip(".") for n in re.findall(r"\d[\d,]*(?:\.\d+)?", text)}


def _words(text: str) -> set[str]:
    return {w.lower() for w in re.findall(r"[A-Za-zÀ-ÿ]{4,}", text)}


def exhibit_blocks(ws, paper_text: str) -> list[str]:
    """Tables on the answer sheet, above its marker, whose figures the paper does not print."""
    cells, mark = sheet_split(ws)
    above = {k: v for k, v in cells.items() if mark is None or k[0] < mark}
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
        md = _table(block)
        out.append(f"{next(iter(title.values()))}\n\n{md}" if title else md)
    return out


def added_cells(answer_ws, solution_ws) -> dict:
    """What the participant put on the tab: cells the blank answer sheet does not hold."""
    blank = _cells(answer_ws) if answer_ws is not None else {}
    filled, mark = sheet_split(solution_ws)
    return {k: v for k, v in filled.items()
            if blank.get(k) != v and (mark is None or k[0] > mark)}


def load_book(path: Path):
    import openpyxl

    return openpyxl.load_workbook(path, data_only=True)


def tabs(book) -> dict[str, object]:
    return {k: ws for ws in book.worksheets if (k := tab_key(ws.title))}


# ─── Writing ──────────────────────────────────────────────────────────────────

CIA_NOTE = ("*Answers are provided as submitted by participants, unedited and in their "
            "original language. Some answers may contain inaccurate calculations or content.* "
            "(CIA, sample solutions)")


def fill_tabs(text: str, solution_tabs: dict, answer_tabs: dict, warnings: list[str]) -> str:
    def swap(m: re.Match[str]) -> str:
        key = tab_key(m.group(1))
        sol = solution_tabs.get(key)
        if sol is None:
            warnings.append(f"no tab {m.group(1)!r} in the solutions workbook")
            return m.group(0)
        md = render_cells(added_cells(answer_tabs.get(key), sol))
        return md or m.group(0)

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


def text_hash(text: str) -> str:
    import hashlib
    return hashlib.sha256(text.strip().encode("utf-8")).hexdigest()


def same_figures(original: str, translation: str) -> bool:
    """Every figure of the original, as many times, and no other."""
    from collections import Counter
    return Counter(NUMBER_RE.findall(original)) == Counter(NUMBER_RE.findall(translation))


def translated_note(reviewed: bool) -> str:
    who = "checked by a person" if reviewed else "not yet checked by a person"
    return (f"*English translation by Actuarial Notes ({who}). The participant wrote in "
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
    if not is_french(answer):
        return plain
    if entry is None:
        warnings.append(f"{key}: French answer with no translation")
        return plain
    if entry.get("source_sha256") != text_hash(answer):
        warnings.append(f"{key}: the translation is of different French; left out")
        return plain
    english = entry.get("en", "").strip()
    if not english or not same_figures(answer, english):
        warnings.append(f"{key}: the translation changes a figure; left out")
        return plain
    original = "\n".join(f"> {line}".rstrip() for line in answer.strip().split("\n"))
    middle = "" if note is None else f"{note}\n\n"
    return (f"{translated_note(bool(entry.get('reviewed')))}\n\n{english}\n\n{middle}"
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
                    written: dict | None = None) -> str:
    translations = translations or {}
    notes = notes or {}
    written = written or {}
    qid = f"{args.prefix}-{args.year}{args.session[0].lower()}-q{q.num}"
    stem = q.stem
    parts = [Part(p.label, p.points, p.prompt) for p in q.parts]
    # Data the paper leaves to the answer sheet, placed where a tab is named.
    for key, ws in sorted(answer_tabs.items()):
        if not key.startswith(f"Q{q.num}") or re.match(rf"Q{q.num}\d", key):
            continue
        # Held to this question's own words: another question's text says "profit and
        # contingencies" too.
        own = "\n".join([q.stem, *(p.prompt for p in q.parts)])
        for block in exhibit_blocks(ws, own):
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
        money(stem.strip()),
        "",
    ]
    for p in parts:
        answer = sols.get(p.label)
        if answer is None:
            warnings.append(f"Q{q.num}({p.label}): no sample solution printed")
            answer = NO_SOLUTION
        answer = fill_tabs(answer, solution_tabs, answer_tabs, warnings)
        key = f"q{q.num}{p.label}"
        if is_french(answer) and untranslated is not None and key not in translations:
            untranslated[key] = {"source_sha256": text_hash(answer), "fr": answer.strip()}
        if hashes is not None and answer != NO_SOLUTION:
            hashes[key] = text_hash(answer)
        note = errors_note(notes.get(key), answer, key, warnings)
        answer = money(with_translation(answer, translations.get(key), key, warnings, note))
        if answer.strip() == NO_SOLUTION and key in written:
            # Our own, under the CIA's line: the solver reads the question as it is
            # written here, its tables included (scripts/cia_solve.py).
            import cia_solve
            own = cia_solve.render(written[key], "\n\n".join([stem, *(x.prompt for x in parts)]), key, warnings)
            if own:
                answer = f"{NO_SOLUTION}\n\n{own}"
        lines += [
            f"## Part {p.label} ({points_label(p.points)})",
            "",
            money(p.prompt.strip()),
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


def pick(files: list[Path], *patterns: str, exclude: str | None = None) -> Path | None:
    for f in files:
        name = f.name.lower()
        if all(re.search(p, name) for p in patterns) and not (exclude and re.search(exclude, name)):
            return f
    return None


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--source", required=True, help="manifest id of the sitting's zip")
    ap.add_argument("--code", required=True, help="the paper's question prefix, e.g. F1PC")
    ap.add_argument("--exam", required=True, help='the bank\'s exam label, e.g. "Exam F1PC"')
    ap.add_argument("--prefix", required=True, help="id prefix, e.g. cia-f1pc")
    ap.add_argument("--year", type=int, required=True)
    ap.add_argument("--session", required=True, choices=["Spring", "Fall"])
    ap.add_argument("--decisions", type=Path)
    ap.add_argument("--out", type=Path)
    ap.add_argument("--records", type=Path, help="write the parsed paper and solutions as JSON")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--translations", type=Path,
                    help="the sidecar of English translations (default scripts/cia_translations/<source>.json)")
    ap.add_argument("--solutions", type=Path,
                    help="Actuarial Notes' own solutions to the parts the CIA has no answer for "
                         "(default scripts/cia_solutions/<source>.json; scripts/cia_solve.py)")
    ap.add_argument("--notes", type=Path,
                    help="the sidecar of errors found in the answers (default scripts/cia_notes/<source>.json)")
    ap.add_argument("--answer-hashes", action="store_true",
                    help="print each part's key and the sha256 of its answer as published, to key a note")
    ap.add_argument("--untranslated", type=Path,
                    help="write the French answers that have no translation yet, to translate")
    args = ap.parse_args(argv)

    files = source_files(args.source)
    paper = pick(files, r"\.pdf$", exclude=r"solution")
    solutions_pdf = pick(files, r"solution", r"\.pdf$")
    solutions_book = pick(files, r"solution", r"\.xlsx$")
    answer_book = pick(files, r"answer|memberid", r"\.xlsx$")
    if paper is None or solutions_pdf is None:
        raise SystemExit(f"{args.source}: needs the paper and its sample solutions; found {[f.name for f in files]}")

    pe = _pe()
    pages = english_pages(pe.read_pages(str(paper)))
    paper_md = joined_markdown(pages, running_header(pages))
    questions = split_paper(paper_md)

    # The solutions carry no running header — only page numbers — and their
    # `(a)`, `(b)` lines recur on every page, so nothing is dropped as one.
    sol_pages = pe.read_pages(str(solutions_pdf), want_tables=False)
    first = next((i for i, p in enumerate(sol_pages) if SOL_QUESTION_RE.search(p.text)), len(sol_pages))
    sol_pages = [p for p in sol_pages[first:] if not BACK_COVER_RE.search(p.text)]
    sol_md = joined_markdown(sol_pages, set())
    solutions = split_solutions(sol_md)

    solution_tabs = tabs(load_book(solutions_book)) if solutions_book else {}
    answer_tabs = tabs(load_book(answer_book)) if answer_book else {}

    if args.records:
        args.records.write_text(json.dumps({
            "paper": [q.__dict__ | {"parts": [p.__dict__ for p in q.parts]} for q in questions],
            "solutions": solutions,
        }, indent=1, ensure_ascii=False, default=str))

    decisions = json.loads(args.decisions.read_text()) if args.decisions else {}
    tr_path = args.translations or HERE / "cia_translations" / f"{args.source}.json"
    translations = json.loads(tr_path.read_text(encoding="utf-8")) if tr_path.is_file() else {}
    notes_path = args.notes or HERE / "cia_notes" / f"{args.source}.json"
    notes = json.loads(notes_path.read_text(encoding="utf-8")) if notes_path.is_file() else {}
    written_path = args.solutions or HERE / "cia_solutions" / f"{args.source}.json"
    own_solutions = json.loads(written_path.read_text(encoding="utf-8")) if written_path.is_file() else {}
    untranslated: dict = {}
    hashes: dict | None = {} if args.answer_hashes else None
    warnings: list[str] = []
    written = 0
    for q in questions:
        meta = decisions.get(str(q.num))
        if meta is None:
            warnings.append(f"Q{q.num}: no decisions entry; not written")
            continue
        text = render_question(q, meta, args, solution_tabs, answer_tabs,
                               solutions.get(q.num, {}), paper_md, warnings, translations, untranslated, notes, hashes,
                               own_solutions)
        qid = f"{args.prefix}-{args.year}{args.session[0].lower()}-q{q.num}"
        if args.dry_run or not args.out:
            print(f"===== {qid}.md\n{text}")
        else:
            args.out.mkdir(parents=True, exist_ok=True)
            (args.out / f"{qid}.md").write_text(text, encoding="utf-8")
            written += 1
    if hashes is not None:
        print(json.dumps(hashes, indent=1))
    if args.untranslated:
        args.untranslated.write_text(json.dumps(untranslated, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"{len(questions)} questions read, {written} written", file=sys.stderr)
    for w in warnings:
        print(f"warning: {w}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
