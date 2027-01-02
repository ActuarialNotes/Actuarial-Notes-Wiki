#!/usr/bin/env python3
"""The CAS's question workbooks → question files (docs/question-sources.md, Step 2).

Exam 6I's samples keep a question a sheet, its answer under "SHOW ALL WORK."; the
practice items of Exams 5 and 6C to 9 keep an `Item n` sheet and an `Answer n` sheet.
Cells are moved, never computed on: what a cell shows is what the file prints. Nothing
here judges a question; its topic, concepts and difficulty come from
`scripts/cas_xlsx_tags.json`.

  python3 scripts/cas_xlsx.py show  [--id cas6i-sample-1]     # the body, unwritten
  python3 scripts/cas_xlsx.py write
"""
from __future__ import annotations

import argparse
import json
import re
import sys
import warnings
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cia_extract as C  # noqa: E402
import fsa_extract as X  # noqa: E402
import fsa_write as W  # noqa: E402
import mdmath  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
TAGS = ROOT / "scripts" / "cas_xlsx_tags.json"

# bank prefix, exam label, workbooks in order; a sheet named here is in an earlier file too
BOOKS: dict[str, dict] = {
    "cas6i-sample": {"exam": "Exam 6I", "bank": "exam-6i", "files": [
        ("cas-6i-6i-sample-exam", "CAS 6I Sample Exam"),
        ("cas-6i-ifrs-17-sample-questions-202412", "CAS IFRS 17 sample questions"),
        ("cas-6i-sample-questions-for-exam-6-international", "CAS sample questions for Exam 6-International"),
    ]},
    "cas5-practice": {"exam": "Exam 5", "bank": "exam-5", "files": [
        ("cas-5-exam-5-sample-items-and-solutions-september-2025", "CAS Exam 5 sample items")]},
    "cas6c-practice": {"exam": "Exam 6C", "bank": "exam-6c", "files": [
        ("cas-6c-exam-6c-practice-items-and-solutions-march-2026", "CAS Exam 6C practice items")]},
    "cas7-practice": {"exam": "Exam 7", "bank": "exam-7", "files": [
        ("cas-7-exam-7-practice-items-and-solutions-revised-july-2026", "CAS Exam 7 practice items")]},
    "cas8-practice": {"exam": "Exam 8", "bank": "exam-8", "files": [
        ("cas-8-exam-8-practice-items-and-solutions-august-2026", "CAS Exam 8 practice items")]},
    "cas9-practice": {"exam": "Exam 9", "bank": "exam-9", "files": [
        ("cas-9-exam-9-practice-items-and-solutions-august-2026", "CAS Exam 9 practice items")]},
}

Cells = dict[tuple[int, int], str]
SHOW_WORK = re.compile(r"^SHOW ALL WORK\b.*", re.I)
POINTS = re.compile(r"^(\d*\.?\d+) (?:total )?points?\b", re.I)
LABEL = re.compile(r"^\(?([a-h])[.)]\s*(?:\(?(\d*\.?\d+)\s*points?\)?)?\s*(.*)$", re.S)
META = re.compile(r"^(Points|Item Type|Domain|Subdomain|Task.*|Reference|Source Label|Administration|Selection Criteria|Note) ?: ?$", re.I)
ANSWER = re.compile(r"^(?:(?:Correct|Full-credit)\b[^:]*(?::|/ ?)|Solution:) *", re.I)
HEADING = re.compile(r"^(?:Shown Work|Full Credit Narrative) ?(?::|/) ?$", re.I)
SAYS_NOTHING = re.compile(r"^(?:See above|Question requires no calculations)\W*$", re.I)
NARRATIVE = re.compile(r"^(Full Credit Narrative|Pitfalls ?/ ?Mistakes|Candidates should note)\s*:?\s*$", re.I)
WHERE_TO_TYPE = re.compile(r"^Enter your (?:final )?responses?\b.*\bcell\b", re.I)


def clean(v: str) -> str:
    return re.sub(r"\s+", " ", v.replace("\xa0", " ")).strip()


def cells_of(ws) -> Cells:
    return {k: c for k, v in C._cells(ws).items() if (c := clean(v)) or v.strip()}


def rows_of(cells: Cells) -> dict[int, dict[int, str]]:
    out: dict[int, dict[int, str]] = {}
    for (r, c), v in sorted(cells.items()):
        out.setdefault(r, {})[c] = v
    return out


def cut(cells: Cells, lo: int, hi: int) -> Cells:
    return {k: v for k, v in cells.items() if lo <= k[0] < hi}


def prose(v: str) -> bool:
    return len(v) > 34 and len(re.findall(r"[A-Za-z]", v)) > 0.55 * len(v)


BULLET = re.compile(r"^(?:-> ?|[•▪·]|o(?=\s)|[-–](?!\s*\d)) *(?=\S)")


OPEN_END = re.compile(r"(?:,|\b(?:a|an|the|of|to|and|or|for|with|in|on|at|by|be|is|are|that|which|from|as|has|have|will|would|its|their))$")


def text_of(v: str) -> str:
    v = BULLET.sub("- ", v)
    v = v.replace("$", r"\$").replace("*", r"\*").replace("<", r"\<")
    v = re.sub(r"^#", r"\\#", v)
    return re.sub(r"^([-+=~]{2,}|\+)(?=\s|$)", r"\\\1", v)


def words_only(row: dict[int, str]) -> bool:
    return len(row) == 1 and not C.FIGURE_CELL_RE.fullmatch(next(iter(row.values())))


def side_by_side(run: dict[int, dict[int, str]]) -> list[dict[int, dict[int, str]]]:
    """A wide run cut at the columns no row uses, when each piece stands as a table."""
    held = sorted({c for row in run.values() for c in row})
    if len(held) <= 9:
        return [run]
    pieces = [[held[0]]]
    for c in held[1:]:
        if c == pieces[-1][-1] + 1:
            pieces[-1].append(c)
        else:
            pieces.append([c])
    out = [{r: kept for r, row in run.items() if (kept := {c: v for c, v in row.items() if c in cols})} for cols in pieces]
    good = len(out) > 1 and all(len(x) > 1 and max(len(row) for row in x.values()) > 1
                                and any(re.search(r"[A-Za-z]", v) for v in list(x.values())[0].values()) for x in out)
    return out if good else [run]


def table_md(run: dict[int, dict[int, str]]) -> str:
    if len(run) == 1:
        vals = [text_of(v) for v in next(iter(run.values())).values()]
        if len(vals) <= 3:
            return vals[0] + "".join((" " if re.search(r"[:=]$", x) else ": " if i == 0 and not C.FIGURE_CELL_RE.fullmatch(x) else " ") + y
                                     for i, (x, y) in enumerate(zip(vals, vals[1:])))
    for i, r in enumerate(run):
        numbers = [re.fullmatch(r"- ?(\d+)", v) for v in run[r].values()]
        if len(numbers) > 1 and all(numbers) and all(int(b[1]) == int(a[1]) + 1 for a, b in zip(numbers, numbers[1:])):
            run = {**run, r: {c: f"({m[1]})" for c, m in zip(run[r], numbers)}}      # the columns' numbers, (1) read as -1
        if i == 0:
            run = {**run, r: {c: re.sub(r"^(20)?2,0([12]\d)$", r"20\2", v) for c, v in run[r].items()}}      # a year read as a figure
    cols = sorted({c for row in run.values() for c in row})
    lines = ["| " + " | ".join(text_of(row.get(c, "")).replace("|", "\\|") for c in cols) + " |" for row in run.values()]
    return "\n".join([lines[0], "|" + "---|" * len(cols)] + lines[1:])


def heads(head: dict[int, str], row: dict[int, str]) -> bool:
    return len(head) > 2 and set(row) <= set(head) and not any(C.FIGURE_CELL_RE.fullmatch(v) for v in head.values()) \
        and any(C.FIGURE_CELL_RE.fullmatch(v) for v in row.values())


MARK = re.compile(r"[0-3]?\.(?:25|50?|75)0?|[123](?:\.0)?")


def without_marks(cells: Cells) -> Cells:
    """Without the marker's quarter-points, which stand in the leftmost column."""
    if not cells:
        return cells
    first = min(c for _, c in cells)
    mine = {k: v for k, v in cells.items() if k[1] == first and MARK.fullmatch(v)}
    rest = [v for k, v in cells.items() if k[1] == first and k not in mine]
    if mine and any("." in v for v in mine.values()) and not any(C.FIGURE_CELL_RE.fullmatch(v) for v in rest):
        return {k: v for k, v in cells.items() if k not in mine}
    return cells


def render(cells: Cells, lines: bool = False) -> str:
    """Lines of words as paragraphs, a sentence that runs over several rows joined;
    rows of several cells as the tables they stand in. `lines` keeps every cell of
    words a line of its own unless it plainly breaks off (a list with no marks)."""
    out: list[str] = []
    last = (0, 0, "")

    def say(r: int, c: int, v: str) -> None:
        nonlocal last
        text = text_of(v)
        runs_on = last[0] == r - 1 and last[1] == c and len(last[2]) > 40 and not re.search(r"[.:;?!]\W*$", last[2]) \
            and not text.startswith("- ") and not re.match(r"^\(?[ivx]+[.)]", text) and not re.match(r"\d+[.)] ", text) \
            and (OPEN_END.search(last[2]) or not lines and re.match(r"[a-z(\d]", text))
        if runs_on:
            out[-1] += " " + text
        elif out and text.startswith("- ") and last[0] == r - 1 and out[-1].split("\n")[-1].startswith("- "):
            out[-1] += "\n" + text
        else:
            out.append(text)
        last = (r, c, v)

    rows = rows_of(cells)
    runs: list[dict[int, dict[int, str]]] = []
    for r, row in rows.items():
        if runs and r - 1 in runs[-1]:
            runs[-1][r] = row
        elif runs and r - 2 in runs[-1] and len(runs[-1]) == 1 and len(row) > 2 and heads(runs[-1][r - 2], row):
            runs[-1][r] = row          # a table's head, a blank row under it
        else:
            runs.append({r: row})
    for run in runs:
        for piece in side_by_side(run):
            grid: dict[int, dict[int, str]] = {}
            names = list(piece)
            for i, r in enumerate(names):
                row = piece[r]
                (c, v), *_ = row.items()
                first_col = min(min(x) for x in piece.values())
                inside = grid and i + 1 < len(names) and any(len(piece[k]) > 1 for k in names[i + 1:]) and c == first_col
                if words_only(row) and (prose(v) or BULLET.match(v) or not inside and c <= first_col + 1):
                    if grid:
                        out.append(table_md(grid))
                        grid = {}
                    say(r, c, v)
                else:
                    grid[r] = row
                    last = (0, 0, "")
            if grid:
                out.append(table_md(grid))
    return "\n\n".join(x for x in out if x)


def parts_of(cells: Cells, known: list[str] | None = None, wide: int = 3) -> tuple[Cells, list[dict]]:
    """The cells before the first lettered part, and each part's: its label at the left edge."""
    rows = rows_of(cells)
    marks: list[dict] = []
    for r, row in rows.items():
        for c, v in list(row.items())[:2 if known else 1]:
            m = LABEL.match(v)
            if not m or c > wide or (known is not None and m.group(1) not in known) or not v.strip()[0] in "(abcdefgh":
                continue
            if m.group(1) <= (marks[-1]["label"] if marks else ""):
                continue
            if known is None and m.group(1) != chr(97 + len(marks)):
                continue
            pts, rest, gone = m.group(2), m.group(3), {c}
            for c2, v2 in row.items():
                if c2 > c and not pts and not rest and (p := POINTS.match(v2)) and p.end() == len(v2):
                    pts = p.group(1)
                    gone.add(c2)
            marks.append({"label": m.group(1), "points": float(pts) if pts else None, "row": r, "gone": gone, "rest": rest, "col": c})
            break
    end = max(rows, default=0) + 1
    for i, p in enumerate(marks):
        body = cut(cells, p["row"], marks[i + 1]["row"] if i + 1 < len(marks) else end)
        for c in p["gone"]:
            body.pop((p["row"], c), None)
        if p["rest"]:
            body[(p["row"], p["col"])] = p["rest"]
        p["cells"] = body
    return cut(cells, 0, marks[0]["row"] if marks else end), marks


def total_points(cells: Cells) -> float | None:
    for k, v in sorted(cells.items())[:3]:
        if m := POINTS.match(v):
            return float(m.group(1))
        if re.match(r"^points:?$", v, re.I) and (n := cells.get((k[0], k[1] + 1), cells.get((k[0] + 1, k[1])))):
            return float(re.match(r"[\d.]+", n).group(0))
    return None


def drop_points_line(cells: Cells) -> Cells:
    rows = rows_of(cells)
    for r in sorted(rows)[:2]:
        vals = list(rows[r].values())
        if all(POINTS.match(v) or re.match(r"^points:?$|^[\d.]+$", v, re.I) for v in vals):
            cells = {k: v for k, v in cells.items() if k[0] != r}
    return cells


def region_filled(ws) -> int:
    """The 2021 samples shade the question: the first row after the shading."""
    shaded = [c.row for row in ws.iter_rows() for c in row if c.fill.fill_type and c.value is not None]
    return max(shaded) + 1 if shaded else 0


def read_sample(ws) -> dict:
    cells = cells_of(ws)
    end = next((r for (r, _), v in sorted(cells.items()) if SHOW_WORK.match(v)), None)
    if end is None:
        end = region_filled(ws)
    asked, answered = cut(cells, 0, end), cut(cells, end, 10**6)
    answered = {k: v for k, v in answered.items() if not SHOW_WORK.match(v)}
    pts = total_points(asked)
    stem, parts = parts_of(drop_points_line(asked))
    # the marker's quarter-points stand in a column of their own at the left
    grades = {k for k in answered if k[1] == 1 and re.fullmatch(r"\d?\.?\d+", answered[k])}
    if len(grades) > 1 or grades and not parts:
        answered = {k: v for k, v in answered.items() if k not in grades}
    if not parts:
        answered = {k: v for k, v in answered.items() if not (k[1] < 4 and re.fullmatch(r"a\.?", v))}
    lead, answers = parts_of(answered, [p["label"] for p in parts]) if parts else (answered, [])
    return {"points": pts, "stem": stem, "parts": parts, "lead": lead, "answers": answers, "note": {}}


def read_item(item, answer) -> dict:
    asked = {k: v for k, v in cells_of(item).items() if not SHOW_WORK.match(v) and not WHERE_TO_TYPE.match(v)}
    pts = total_points(asked)
    stem, parts = parts_of(drop_points_line(asked), wide=14)
    cells = cells_of(answer)
    meta = {v.rstrip(": "): cells.get((r, c + 1), "") for (r, c), v in cells.items() if META.match(v) and c == 1}
    body = {k: v for k, v in cells.items() if k[0] > len(meta)}
    start = next((r for (r, _), v in sorted(body.items()) if ANSWER.match(v)), max(r for r, _ in cells) + 1)
    beside = any(k[0] == start and k[1] > 1 for k in body)      # the headings stand beside the answer, not over it
    rest = {k: ANSWER.sub("", v) if k[0] == start else v for k, v in cut(body, start, 10**6).items()}
    rest = {k: v for k, v in rest.items() if v and not SAYS_NOTHING.match(v) and not (k[1] == 1 and HEADING.match(v) and (beside or v.lower().startswith("shown")))
            and not SHOW_WORK.match(v) and not WHERE_TO_TYPE.match(v)}
    cut_at = next((r for (r, c), v in sorted(rest.items()) if NARRATIVE.match(v) and c == 1), 10**6)
    note = cut(rest, cut_at, 10**6)
    lead, answers = parts_of(cut(rest, 0, cut_at), [p["label"] for p in parts], wide=4) if parts else (cut(rest, 0, cut_at), [])
    return {"points": pts or total_points({(1, 1): meta.get("Points", "")}), "stem": stem, "parts": parts,
            "lead": lead, "answers": answers, "note": note, "meta": meta}


def sheet_key(title: str) -> str:
    """"Item 3" is Q3, "Answer 3" and "Answer Item 3" are A3."""
    m = re.fullmatch(r"(Answer )?(?:Item )?(\d+)", title)
    return f"{'A' if m[1] else 'Q'}{m[2]}" if m else title


def read_book(prefix: str) -> list[dict]:
    import openpyxl
    out: list[dict] = []
    seen: set[str] = set()
    for source, title in BOOKS[prefix]["files"]:
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            book = openpyxl.load_workbook(X.fetch(source), data_only=True)
        url = X.D.by_id(source)["url"] if hasattr(X, "D") else ""
        sheets = {sheet_key(ws.title): ws for ws in book.worksheets}
        for ws in book.worksheets:
            m = re.fullmatch(r"Item (\d+)", ws.title)
            if m:
                answer = next(w for w in book.worksheets if re.fullmatch(rf"Answer (?:Item )?{m.group(1)}", w.title))
                rec = read_item(ws, answer)
            elif ws.title.startswith("Answer"):
                continue
            else:
                rec = read_sample(ws)
            rec |= {"sheets": sheets, "file": X.fetch(source), "id": f"{prefix}-{len(out) + 1}", "source": source, "sheet": ws.title, "title": title, "url": url}
            out.append(rec)
    return out


MEDIA = ROOT / "Media" / "Attachments"
RAW = "https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/"
RANGE = re.compile(r"(?:([QA])(\d*) )?([A-Z]+)(\d+)(?::([A-Z]+)(\d+))?((?:\+[A-Z]+\d+:[A-Z]+\d+)?)((?: [a-z]+(?:=\d+)?)*)")


def shapes_of(path, drawing: str) -> dict[str, str]:
    """The words of a drawing's text boxes, by the cell (column, row, both from 0) each starts in."""
    import zipfile
    from xml.etree import ElementTree
    xdr = "{http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing}"
    out = {}
    for anchor in ElementTree.fromstring(zipfile.ZipFile(path).read(f"xl/drawings/{drawing}.xml")):
        at = anchor.find(f"{xdr}from")
        if at is not None and (words := clean("".join(t.text or "" for t in anchor.iter("{http://schemas.openxmlformats.org/drawingml/2006/main}t")))):
            out[f"{at.find(f'{xdr}col').text},{at.find(f'{xdr}row').text}"] = words
    return out


def picture(rec: dict, p: dict) -> str:
    """A workbook's picture, or the `box` of it asked for, saved beside the vault's others."""
    name = f"{rec['id']}-{p['picture']}.png"
    if p.get("media"):
        import io
        import zipfile
        from PIL import Image
        im = Image.open(io.BytesIO(zipfile.ZipFile(rec["file"]).read(f"xl/media/{p['media']}")))
        im = im.crop(p["box"]) if p.get("box") else im
        buf = io.BytesIO()
        im.save(buf, "PNG", optimize=True)
        rec.setdefault("pictures", {})[name] = buf.getvalue()
    elif not (MEDIA / name).exists():
        raise SystemExit(f"{rec['id']}: no picture {name} (made from the workbook's EMF)")
    return f"![{p['alt']}]({RAW}{name})"


def listed(kind: str, words: list[str]) -> str:
    marks = {"items": lambda i: f"{i + 1}. ", "options": lambda i: f"- {chr(65 + i)}) ", "bullets": lambda i: "- "}[kind]
    return "\n".join(marks(i) + re.sub(r"^- |\.$" if kind == "options" and not prose(w) else r"^- ", "", w) for i, w in enumerate(words))


def piece(rec: dict, p, drop=()) -> str:
    """One piece of a page a tag lays out itself: a range of the question's sheet (`Q A8:E19`), of its
    answer's (`A B22:G30`, `A C69:C75+H69:J75` for two blocks side by side) or of another item's (`A3 A13:A16`), a picture, a drawing's text boxes, or a
    heading. After the range: `table` (one table, blank rows and columns out; `head=2` its first two
    rows are one head), `say` (one paragraph), `bold` (a heading), `items` / `options` / `bullets`
    (a line each), `rows` (each row a line), `lines` (as the tag of that name); `top=26` heads a
    table with row 26."""
    if isinstance(p, dict):
        if "list" in p:
            words = [shapes_of(rec["file"], p["shapes"])[at] for at in p["at"]] if "shapes" in p else [piece(rec, x, drop) for x in p["of"]]
            return listed(p["list"], [text_of(w) if "shapes" in p else w for w in words])
        if "pairs" in p:
            boxes = shapes_of(rec["file"], p["pairs"])
            return "\n".join([f"| {p['head'][0]} | {p['head'][1]} |", "|---|---|"] + [f"| {text_of(boxes[a])} | {text_of(boxes[b])} |" for a, b in p["at"]])
        return picture(rec, p) if "picture" in p else p["text"]
    m = RANGE.fullmatch(p)
    if not m:
        raise SystemExit(f"{rec['id']}: not a range: {p}")
    from openpyxl.utils import column_index_from_string as col
    side, n, c1, r1, c2, r2, also, how = m.groups()
    cells = rec["sheets"][f"{side}{n or rec['sheet'].split()[-1]}"]
    cells = cells_of(cells) if not isinstance(cells, dict) else cells
    how = how.split()
    all_cells = cells
    boxes = [(int(r1), int(r2 or r1), col(c1), col(c2 or c1))]
    if also:
        a, b, c, d = re.match(r"\+([A-Z]+)(\d+):([A-Z]+)(\d+)", also).groups()
        boxes.append((int(b), int(d), col(a), col(c)))
    cells = {k: v for k, v in cells.items() if v and any(t <= k[0] <= b and l <= k[1] <= r for t, b, l, r in boxes)
             and not any(d.search(v) for d in drop)}
    if not cells:
        raise SystemExit(f"{rec['id']}: nothing at {p}")
    if "rows" in how:
        return "\n\n".join(text_of(" ".join(row.values())) for row in rows_of(cells).values())
    if kind := next((h for h in how if h in ("items", "options", "bullets")), None):
        return listed(kind, [text_of(" ".join(row.values())) for row in rows_of(cells).values()])
    if "say" in how or "bold" in how:
        text = text_of(" ".join(v for _, v in sorted(cells.items())))
        return f"**{text}**" if "bold" in how else text
    if "table" in how:
        rows = list(rows_of(cells).values())
        if above := next((int(h[4:]) for h in how if h.startswith("top=")), 0):
            rows.insert(0, {k[1]: v for k, v in all_cells.items() if k[0] == above and col(c1) <= k[1] <= col(c2 or c1) and v})
        top = next((int(h[5:]) for h in how if h.startswith("head=")), 1)
        head: dict[int, str] = {}
        for row in rows[:top]:
            for c, v in row.items():
                head[c] = f"{head[c]} {v}" if c in head else v
        grid = {i: row for i, row in enumerate([head, *rows[top:]])}
        return table_md(grid) if len(grid) > 1 else render(cells)
    return render(cells, "lines" in how)


FOUND_BY = "Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CAS published it."


def body_of(rec: dict, tag: dict | None = None) -> tuple[str, float | None]:
    """A question's file less its frontmatter. The tag may say how its workbook has to be read:
    `lines` (each cell its own line), `drop` (cells left over from another question),
    `until` (the last cell of the answer), `notes` (what is wrong in the CAS's answer, by part)
    and `replace` (words of the page as built, and what they should be). `pieces` lays out what
    the reader can't: `stem`, `report` and each part's `ask` and `answer` as a list of `piece`s,
    beside its `points` and `key`; what it doesn't name is read as usual. `type` and `answer`
    make a question with one key: its options, or its items and matches, are in the stem's pieces."""
    tag = tag or {}
    drop = [re.compile(x) for x in tag.get("drop", [])]

    def answered(cells: Cells) -> str:
        cells = without_marks({k: v for k, v in cells.items() if not any(d.search(v) for d in drop)})
        if stop := next((r for (r, _), v in sorted(cells.items()) if tag.get("until") and tag["until"] in v), None):
            cells = cut(cells, 0, stop + 1)
        return render(cells, bool(tag.get("lines")))

    if lost := set(tag.get("notes", {})) - {p["label"] for p in rec["parts"] or [{"label": ""}]}:
        raise SystemExit(f"{rec['id']}: a note on a part it doesn't have: {sorted(lost)}")
    given = {p["label"]: p for p in rec["answers"]}
    laid = tag.get("pieces", {})
    own = {k: v for k, v in laid.items() if len(k) < 2}

    def built(names: list) -> str:
        return "\n\n".join(piece(rec, x, drop) for x in names)

    lead, note = answered(rec["lead"]), render(rec["note"])
    if own:
        lead = ""
    if "report" in laid:
        note = built(laid["report"])
    out = [built(laid["stem"]) if "stem" in laid else render(rec["stem"])]
    parts = rec["parts"] or [{"label": "", "points": rec["points"], "cells": {}}]
    if own:
        known = {p["label"]: p for p in rec["parts"]}
        parts = [known.get(k, {"label": k, "points": None, "cells": {}}) | {x: v for x, v in own[k].items() if x == "points"} if k in own else known[k]
                 for k in sorted({""} if "" in own else set(own) | set(known))]
    single = "type" in tag
    for i, p in enumerate(parts):
        if p["label"]:
            pt = W.points(p["points"])
            out += [f"## Part {p['label']}" + (f" ({pt} point{'' if pt == '1' else 's'})" if pt else ""), built(own[p["label"]]["ask"]) if "ask" in own.get(p["label"], {}) else render(p["cells"])]
        elif "ask" in own.get("", {}):
            out.append(built(own[""]["ask"]))
        answer = answered(given[p["label"]]["cells"]) if p["label"] in given else ""
        if "answer" in own.get(p["label"], {}):
            answer = built(own[p["label"]]["answer"])
        if key := own.get(p["label"], {}).get("key"):
            out += ["### Answer", key]
        if i == 0 and lead:
            answer = f"{lead}\n\n{answer}".strip()
        wrong = tag.get("notes", {}).get(p["label"])
        out += ["## Explanation" if single else "### Explanation", answer or "The CAS's workbook gives no answer to this part on its own.",
                f"> [!warning] Errors in this answer\n>\n> *{FOUND_BY}*\n>\n> {wrong}" if wrong else ""]
        about = [f"{k}: {text_of(v)}" for k, v in rec.get("meta", {}).items() if v and v != "n/a" and k.startswith(("Reference", "Selection"))]
        if (note or about) and i == len(parts) - 1:
            out += ["## Examiner Report" if single else "### Examiner Report"] + about + [note]
    text = "\n\n".join(x for x in out if x) + "\n"
    for old, new in tag.get("replace", []):
        if old not in text:
            raise SystemExit(f"{rec['id']}: not on the page: {old[:60]!r}")
        text = text.replace(old, new, 1)
    return text, tag.get("points") or rec["points"] or sum(p["points"] or 0 for p in parts) or None


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("command", choices=["show", "write"])
    ap.add_argument("--book", choices=list(BOOKS))
    ap.add_argument("--id")
    args = ap.parse_args(argv)
    tags = json.loads(TAGS.read_text()) if TAGS.exists() else {}
    for prefix in [args.book] if args.book else list(BOOKS):
        info = BOOKS[prefix]
        for rec in read_book(prefix):
            if args.id and rec["id"] != args.id:
                continue
            tag = tags.get(rec["id"], {})
            body, pts = body_of(rec, tag)
            body = mdmath.join_split_tables(mdmath.normalize_markdown(body))
            if args.command == "show":
                print(f"@@ {rec['id']} | {rec['source']} {rec['sheet']} | {pts} points\n\n{body}")
                continue
            if not tag or tag.get("skip"):
                print(f"{rec['id']}: {'not tagged' if not tag else tag['skip']}")
                continue
            head = ["---", f"id: {W.q(rec['id'])}", f"exam: {W.q('Exam ' + tag['exam'] if tag.get('exam') else info['exam'])}", f"topic: {W.q(tag['topic'])}",
                    f"learning_objective: {W.q(tag['objective'])}", f"difficulty: {tag['difficulty']}", f"type: {tag.get('type', 'multi-part')}",
                    "wiki_link:"] + [f"  - Concepts/{c.replace(' ', '+')}" for c in tag["concepts"]] + ([f"answer: {W.q(tag['answer'])}"] if tag.get("answer") else []) + [f"points: {W.points(pts) or 0}", "---"]
            folder = ROOT / "questions" / (f"exam-{tag['exam'].lower()}" if tag.get("exam") else info["bank"])
            folder.mkdir(exist_ok=True)
            (folder / f"{rec['id']}.md").write_text("\n".join(head) + "\n\n" + body)
            for name, data in rec.get("pictures", {}).items():
                (MEDIA / name).write_bytes(data)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
