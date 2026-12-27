#!/usr/bin/env python3
"""
fsa_sitting.py — an FSA course's released sittings → question records and files.

Since November 2025 the FSA courses are examined under their own codes, three
times a year, and the SOA releases each paper as four files: the exam PDF, the
exam's workbook, the model solutions and, for most, a solutions workbook. The
layout is the same in every one: a question starts at its number in 18-point
type, and a later page of it says "N. Continued". So this needs none of
`fsa_extract.py`'s matching of old papers to new objectives; it reuses its
reading of parts, solutions and commentary, and `fsa_write.py`'s writing.

  python3 scripts/fsa_sitting.py extract --all --out <dir>
  python3 scripts/fsa_sitting.py sheet   --course GI-301 --records <dir>
  python3 scripts/fsa_sitting.py write   --course GI-301 --records <dir>

Ids are `<course>-<year><month>-q<n>` (`gi301-2026mar-q4`). The tags (topic,
concepts, code, difficulty) are judged, in `scripts/fsa_tags/<course>.json`
beside the curated set's. Nothing here writes a word of a question or answer.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fsa_extract as X  # noqa: E402
import fsa_layout as L  # noqa: E402
import cas_xlsx as K  # noqa: E402
import fsa_write as W  # noqa: E402

SITTINGS = [(2025, "November"), (2026, "March"), (2026, "July")]
# The SOA's "exam" file for this sitting is its model solutions: no question was released.
NO_PAPER = {("GI-101", 2025, "November")}
SOLUTIONS_BOOK = re.compile(r"\b(?:Excel|spreadsheet|workbook)\b", re.I)
FOOT = re.compile(r"^(?:Exam [A-Z]{2,3}[- ]?\d{3}.*|[A-Z]{2,3} ?\d{3}.*(?:20\d\d|\d{4}(?:\.docx)?).*|.*\.docx|(?:Page )?\d{1,3}|(?:Go|Continue) (?:to|on) next page.*)$", re.I)


def manifest(course: str, year: int, month: str) -> dict[str, dict]:
    """`exam`, `solution`, `exam-workbook`, `solution-workbook`, `case-study` → the document."""
    docs = json.loads(X.MANIFEST.read_text())["documents"]
    pre = f"soa-{SLUGS[course]}-{month.lower()}-{year}-"
    return {d["id"][len(pre):]: d for d in docs if d["id"].startswith(pre)}


SLUGS = {c: re.sub(r"(201)([a-z])$", r"\1-\2", c.lower()) for c in X.COURSES}


def question_id(course: str, year: int, month: str, num: int) -> str:
    return f"{course.lower().replace('-', '')}-{year}{month[:3].lower()}-q{num}"


# ── the paper ───────────────────────────────────────────────────────────────


NOTICE = re.compile(r"^(?:\d+\. )?Questions? \d(?:[\d, ]|and|through|to|-)* pertains? to the Case Study|^(?:The Excel spreadsheet has )?additional data and information applicable|^The Excel spreadsheet has$", re.I)
BLANK = re.compile(r"^(?:[\w’'()&./ -]{0,60}) ?: ?$|^\W*$|^[\d.IVX() ]{1,8}:?$")


def without_blanks(body: list[L.Block]) -> list[L.Block]:
    """The paper without the lines a candidate fills in under ANSWER ("1:", "Advantage:")."""
    out, space = [], False
    for b in body:
        said = f"{b.marker} {b.md}".replace("*", "").strip()
        if re.fullmatch(r"\([a-h]\)", b.marker or ""):
            space = False
        elif b.kind == "text" and X.ANSWER_LINE.match(said):
            space = True
        elif space and b.kind == "text" and BLANK.match(said) and not re.match(r"^\([ivx]+\)$", b.marker or ""):
            continue
        elif space:
            space = False
        out.append(b)
    return out


def cleaned(blocks: list[L.Block]) -> list[L.Block]:
    """Without the pages' feet, and "…Plan A and Plan / B." as one line again."""
    out: list[L.Block] = []
    for b in blocks:
        bare = re.sub(r"\*\*", "", b.md).strip()
        if b.kind == "text" and b.y0 > 712 and FOOT.match(f"{b.marker} {bare}".strip()):
            continue
        if b.kind == "text" and re.match(r"^The responses? for (?:some|all) (?:of the )?parts of this question (?:is|are) (?:to be|required)\b[^.]*\.?$", bare):
            continue
        if b.kind == "text" and re.fullmatch(r"\W*END OF (?:THE )?EXAM(?:INATION)?\W*", bare, re.I):
            continue
        if b.kind == "text" and NOTICE.match(bare):
            continue
        if b.kind == "table" and all(re.match(r"^\| ?[IVX]+\. ?\|", r) for r in b.md.split("\n") if not re.match(r"^\|[-| ]+$", r)):
            for r in b.md.split("\n"):          # I., II., III. set as a table: a list
                if not re.match(r"^\|[-| ]+$", r):
                    label, *said = [x.strip() for x in r.strip("| ").split("|")]
                    out.append(L.Block(**{**b.__dict__, "kind": "text", "marker": label, "md": " ".join(x for x in said if x)}))
            continue
        row = re.match(r"^\| ?(\([a-h]\)) \| ?(\(\d[^|]*points?\)[^|]*)\|", b.md) if b.kind == "table" else None
        under = re.sub(r"^[\s|:-]+|[\s|]+$", "", b.md[row.end():]) if row else "no"
        if row and (not under or X.ANSWER_LINE.match(under)):        # a part laid out as a table of one row
            b = L.Block(**{**b.__dict__, "kind": "text", "marker": row.group(1), "md": row.group(2).strip()})
        prev = out[-1] if out else None
        if (prev and b.kind == prev.kind == "text" and not b.md and re.fullmatch(r"[A-Z\d]{1,2}\.", b.marker or "")
                and re.search(r"[a-z,]$", prev.md) and b.size < 15):
            out[-1] = L.Block(**{**prev.__dict__, "md": f"{prev.md} {b.marker}"})
            continue
        out.append(b)
    return out


def questions_in(blocks: list[L.Block]) -> dict[int, tuple[int, list[L.Block]]]:
    """Question number → where it starts and its blocks, the "N. Continued" heads dropped."""
    heads: list[tuple[int, int, L.Block]] = []
    want = 1
    for i, b in enumerate(blocks):
        if b.kind != "text":
            continue
        m = re.match(r"^\**(\d{1,2})\.\**\s*(.*)$", f"{b.marker} {b.md}".strip(), re.S)
        if not m or int(m.group(1)) != want or re.match(r"^\W*Continued", m.group(2), re.I):
            continue
        if b.size >= 15.5 or re.match(r"^\(\d+(?:\.\d+)? points?\)|^Provide the response", m.group(2)) and b.x0 < 130:
            heads.append((want, i, L.Block(**{**b.__dict__, "marker": "", "md": m.group(2)})))
            want += 1
    out = {}
    for k, (num, i, first) in enumerate(heads):
        end = heads[k + 1][1] if k + 1 < len(heads) else len(blocks)
        body = [first] * bool(first.md.strip()) + [
            b for b in blocks[i + 1:end]
            if not (b.kind == "text" and b.size >= 15.5 and (re.match(r"^\W*(?:\d+\. ?)?Continued", b.md, re.I) or not b.md and b.marker == f"{num}."))]
        out[num] = (i, body)
    return out


def held_to_part(body: list[L.Block]) -> list[L.Block]:
    """What stands between a part and its answer space is the part's, wherever it is set on the line."""
    out, part = [], None
    lines = [i for i, b in enumerate(body) if b.kind == "text" and X.ANSWER_LINE.match(re.sub(r"\*\*", "", b.md).strip())]
    for i, b in enumerate(body):
        if re.fullmatch(r"\([a-h]\)", b.marker or ""):
            nxt = next((j for j in range(i + 1, len(body)) if re.fullmatch(r"\([a-h]\)", body[j].marker or "")), len(body))
            part = max((j for j in lines if i < j < nxt), default=None)
        if part is not None and i < part and not b.marker and b.kind == "text":
            b = L.Block(**{**b.__dict__, "x0": max(b.x0, 200)})
        out.append(b)
    return out


MODEL = re.compile(r"^(?:\([a-h]\)\([ivx]+\) )?Model Solutions?(?: \(examples\))?(?: are as follows)? ?: ?", re.I)


def said_as_answer(body: list[L.Block]) -> list[L.Block]:
    """A model solution set in the commentary's italics, after "Model Solutions are as follows:"."""
    out, on = [], False
    for b in body:
        if re.fullmatch(r"\([a-h]\)", b.marker or "") or b.kind == "text" and X.COMMENTARY.match(b.md):
            on = False
        m = MODEL.match(b.md) if b.kind == "text" and b.italic else None
        if m:
            on = True
            b = L.Block(**{**b.__dict__, "md": b.md[m.end():]})
        if on:
            b = L.Block(**{**b.__dict__, "italic": False})
        if not m or b.md:
            out.append(b)
    return out


def solution_body(body: list[L.Block]) -> list[L.Block]:
    """A solution from its commentary on: what stands before it is the syllabus."""
    for i, b in enumerate(body):
        if b.kind == "text" and b.bold and (X.COMMENTARY.match(b.md) or X.SOLUTION.match(b.md)):
            return said_as_answer(body[i:])
    return said_as_answer(body)


def relettered(body: list[L.Block], asked: dict[str, str]) -> list[L.Block]:
    """The solution's parts under the paper's letters. Some solutions letter their parts
    from (c), skip a letter or print a part's question with none; the question they
    repeat says which part it is, else their order does when there are as many."""
    named: list[L.Block] = []
    for i, b in enumerate(body):          # "Commentary on question 7(b):" with no (b) before it
        m = re.match(r"^Commentary on question \d+ ?\(([a-h])\)", b.md, re.I) if b.kind == "text" else None
        if m and not any(x.marker == f"({m.group(1)})" for x in body[max(0, i - 6):i]):
            named.append(L.Block(**{**b.__dict__, "marker": f"({m.group(1)})", "md": "", "italic": False, "bold": False}))
        named.append(b)
    body = named
    labels = list(asked)
    tops = [i for i, b in enumerate(body) if re.fullmatch(r"\([a-h]\)", b.marker or "") and b.x0 < 176 and not b.italic]
    said = [body[i].marker[1] for i in tops]
    whole = {p: t.replace("|", "") for p, t in asked.items()}

    def part_of(b: L.Block, after: str) -> str | None:
        n = X.norm(re.sub(X.POINTS, "", b.md))
        hits = [p for p in labels if p > after and len(n) > 24 and (n in whole[p] or f"|{n}|" in asked[p])]
        return hits[0] if len(hits) == 1 else None

    out, at = [], ""
    if said == labels:
        return body
    by_order = dict(zip(tops, labels)) if len(tops) == len(labels) else {}
    for i, b in enumerate(body):
        new = None
        if b.kind in ("text", "image") and not b.italic and (i in tops or not b.marker and b.x0 < 176 and len(b.md) > 24):
            new = part_of(b, at) if b.kind == "text" else None
            new = new or by_order.get(i)
        if new and new > at:
            b, at = L.Block(**{**b.__dict__, "marker": f"({new})"}), new
        elif i in tops:
            at = max(at, b.marker[1])
        out.append(b)
    return out


def region_text(doc, body: list[L.Block]) -> str:
    """The words the page holds between a question's first line and its last."""
    first, last = body[0], body[-1]
    return " ".join(w[4] for pg in range(first.page, last.page + 1) for w in doc[pg].get_text("words", sort=True)
                    if (pg > first.page or w[3] >= first.y0) and (pg < last.page or w[1] <= last.y1 + 2))


def printed_solution(doc, body: list[L.Block], labels: list[str]) -> tuple[str, dict[str, str], str, dict[str, str]]:
    """A solution half of whose lines are equations, as the SOA printed it: each part's
    text while it is text and the page from there on, its commentary taken out of it."""
    tops, at = [], ""
    for i, b in enumerate(body):
        m = re.fullmatch(r"\(([a-h])\)", b.marker or "")
        if m and b.x0 < 176 and not b.italic and m.group(1) in labels and m.group(1) > at:
            at = m.group(1)
            tops.append((at, i))
    texts, notes = {}, {}
    edges = [("", 0)] + tops
    for k, (name, i) in enumerate(edges):
        part = body[i:edges[k + 1][1] if k + 1 < len(edges) else len(body)]
        runs, note, j = [[]], [], 0
        while j < len(part):
            b = part[j]
            head = X.COMMENTARY.match(b.md) if b.kind == "text" else None
            if head:
                if b.md[head.end():].strip():
                    note.append(L.Block(**{**b.__dict__, "md": b.md[head.end():]}))
                j += 1
                while j < len(part) and part[j].kind == "text" and part[j].italic:
                    note.append(part[j])
                    j += 1
                runs.append([])
                continue
            if not (b.kind == "text" and X.SOLUTION.fullmatch(b.md.strip("* "))):
                runs[-1].append(b)
            j += 1
        out = []
        for run in runs:
            if run:
                start = (run[0].page, X.between_lines(doc[run[0].page], run[0].y0 - 1))
                out.append(X.piece(doc, run, start, (run[-1].page, run[-1].y1 + 2), name))
        texts[name], notes[name] = "\n\n".join(x for x in out if x), X.join(note)
    if labels and tops and labels[0] not in texts and texts[""]:
        texts[labels[0]], texts[""] = texts[""], ""
    return texts.pop(""), texts, notes.pop(""), notes


def codes_of(body: list[L.Block]) -> list[str]:
    """The outcomes the SOA prints over a solution. Two shapes: "(1a) …", and an
    objective "(2)" with its outcomes "(c) …" under it."""
    pre = body[:next((i for i, b in enumerate(body) if b.kind == "text" and b.bold and re.match(r"^Sources?", b.md)), len(body))]
    codes, objective, objectives = [], None, []
    for b in pre:
        text = f"{b.marker} {b.md}".strip()
        for line in text.split("\n"):
            line = line.strip("| ")
            m = re.match(r"^\(?(\d) ?\(?([a-z])\)?\)?(?=\s|\||$)", line)
            if m:
                codes.append(m.group(1) + m.group(2))
                continue
            m = re.match(r"^\(?(\d)[.)] ", line)
            if m:
                objective = m.group(1)
                objectives.append(objective)
                continue
            m = re.match(r"^\(([a-z])\)(?=\s|$)", line)
            if m and objective:
                codes.append(objective + m.group(1))
    return list(dict.fromkeys(codes)) or objectives


def asks_excel(body: list[L.Block]) -> bool:
    return any(b.kind == "text" and re.search(r"\b(?:Excel|spreadsheet)\b", b.md, re.I) for b in body)


ABOUT_CANDIDATES = re.compile(r"\bcandidates?\b", re.I)


def tidied(rec: dict) -> None:
    """The question's own words out of its answers, and what is said of candidates into the commentary."""
    asked = X.norm(re.sub(r"\{\{image:.*?\}\}\}?", "", rec["stem"] + "".join(p["stem"] for p in rec["parts"])))
    for p in rec["parts"]:
        paras = [x for x in p["answer"].split("\n\n") if x.strip()]

        def repeats(x: str) -> bool:
            n = X.norm(re.sub(r"\{\{image:.*", "", re.sub(r"^\W*\([a-h]\) ?", "", x)))
            return bool(n) and (len(n) > 24 or x.startswith("|") and len(n) > 8) and n in asked

        head = next((i for i, x in enumerate(paras) if re.fullmatch(r"\W*ANSWER ?:?\W*", x)), None)
        if head is not None and all(repeats(x) or len(X.norm(x)) < 4 for x in paras[:head]):
            paras = paras[head + 1:]
        lead = []
        while paras and (repeats(paras[0]) or ABOUT_CANDIDATES.search(paras[0]) and not paras[0].startswith("|") and len(paras) > 1):
            if not repeats(paras[0]):
                lead.append(paras[0])
            paras.pop(0)
        while len(paras) > 1 and repeats(paras[-1]):
            paras.pop()
        if lead:
            p["commentary"] = "\n\n".join([p["commentary"]] * bool(p["commentary"]) + lead)
        answer = "\n\n".join(paras)
        if re.search(r"^\W*\(i\)", p["stem"], re.M) and re.search(r"^\W*\(ii\)", answer, re.M) and not re.search(r"\(i\)", answer):
            answer = "(i) " + answer if not answer.startswith(("|", "-", "{")) else "(i)\n\n" + answer
        p["answer"] = answer


def extract(course: str, year: int, month: str) -> list[dict]:
    import pymupdf
    docs = manifest(course, year, month)
    if (course, year, month) in NO_PAPER or not {"exam", "solution"} <= set(docs):
        return []
    qpath, spath = X.fetch(docs["exam"]["id"]), X.fetch(docs["solution"]["id"])
    asked_for, solved = questions_in(cleaned(X.read_document(qpath))), questions_in(cleaned(X.read_document(spath)))
    qdoc, sdoc = pymupdf.open(qpath), pymupdf.open(spath)
    out = []
    for num, (_, body) in asked_for.items():
        excel = asks_excel(body)
        body = [b for b in body if b.md or b.marker or b.kind != "text"]
        stem, parts, total = X.split_question(held_to_part(without_blanks(body)))
        rec = {"id": question_id(course, year, month, num), "course": course, "originally": course, "year": year, "session": month,
               "num": num, "only": "", "codes": [], "points": total, "stem": X.join(stem), "parts": [], "warnings": [],
               "page": body[0].page + 1 if body else None, "excel": excel, "case": (docs.get("case-study") or {}).get("url")}
        if num not in solved:
            rec["warnings"].append("no solution in the set")
            out.append(rec)
            continue
        whole = solved[num][1]
        rec["codes"] = codes_of(whole)
        sbody = solution_body(whole)
        rec["solution_page"] = whole[0].page + 1
        labels = [p.label for p in parts]
        asked = {p.label: X.asked_text(p.lead + p.blocks) for p in parts}
        sbody = relettered(sbody, asked)
        overall, answers = X.split_solution(sbody, labels, asked, X.asked_text(stem))
        if labels and labels[0] not in answers and answers and overall.blocks:
            answers[labels[0]] = X.Answer(blocks=overall.blocks)      # the first part's answer, its letter left out
            overall.blocks = []
        rec["commentary"] = X.join(overall.commentary)
        for p in parts:
            a = answers.get(p.label, X.Answer())
            rec["parts"].append({"label": p.label, "points": p.points, "codes": p.codes, "stem": X.join(p.lead + p.blocks),
                                 "dropped": False, "answer": X.join(a.blocks), "commentary": X.join(a.commentary)})
        if not parts:
            rec["answer"] = X.join(overall.blocks)
        elif overall.blocks and not any(p["answer"] for p in rec["parts"]):
            rec["warnings"].append("the solution isn't split into parts")
            rec["answer"] = X.join(overall.blocks)
        text = rec["stem"] + "".join(p["stem"] for p in rec["parts"])
        reply = rec.get("answer", "") + "".join(p["answer"] for p in rec["parts"])
        if course.startswith("INV") and (text.count('"equation"') >= 3 or reply.count('"equation"') >= 4):
            stem_md, asked_md, _, _ = X.as_printed(qdoc, body)
            overall_md, reply_md, note, notes_md = printed_solution(sdoc, sbody, list(asked_md))
            points = {p["label"]: p["points"] for p in rec["parts"]}
            rec.update(stem=stem_md, commentary=note, warnings=[], printed=True, parts=[
                {"label": n, "points": points.get(n), "codes": [], "stem": t, "dropped": False,
                 "answer": reply_md.get(n, ""), "commentary": notes_md.get(n, "")} for n, t in asked_md.items()])
            rec.pop("answer", None)
            if not any(p["answer"] for p in rec["parts"]):
                rec["answer"] = overall_md
            rec["raw"] = " ".join(b.md for b in body if b.kind == "text")
        printed = region_text(qdoc, body)
        for p in rec["parts"]:
            # a part the reader could only take as a picture still prints its points
            m = re.search(rf"\({p['label']}\)\s*\((\d+(?:\.\d+)?) points?\)", printed)
            if m and p["points"] != float(m.group(1)):
                p["points"] = float(m.group(1))
        tidied(rec)
        live = [p["points"] or 0 for p in rec["parts"]]
        if total and live and abs(sum(live) - total) > 1e-6:
            rec["warnings"].append(f"parts add to {sum(live):g}, the question says {total:g}")
        out.append(rec)
    if set(solved) - set(asked_for):
        print(f"{course} {month} {year}: solutions with no question: {sorted(set(solved) - set(asked_for))}", file=sys.stderr)
    return out


# ── the workbooks ───────────────────────────────────────────────────────────


def tab_facts(title: str) -> dict:
    """A tab's question and parts: `Q01`, `0726Q4`, `1125-Q1`, `Question 5 (b)(ii)`, `2_b-i`, `Q2bcde`."""
    t = re.sub(r"^(?:0326|0726|1125)[ -]?|^[A-Z]{2,3}\d{3}[A-Z]?(?:July|March|November)\d{4}_?", "", title.strip())
    t = re.sub(r" - (?:Spring|July|March|November).*$", "", t)
    out = {"title": title, "solution": bool(re.search(r"sol|answer|rubric", t, re.I)), "data": bool(re.search(r"\bdata|info|tables|case", t, re.I))}
    m = re.search(r"(?:Question|Q|Solutions? ?(?:for )?|answer-|Info for |^)[ #]*0?(\d{1,2})(?!\d)", t)
    if not m:
        return out
    rest = re.sub(r"\(\d\)$", "", t[m.end():])
    letters = re.findall(r"(?<![A-Za-z])([a-hA-H]{1,5}?)(?:i{1,3}|iv|vi{0,3})?(?![A-Za-z])", rest)
    out.update(num=int(m.group(1)), parts="".join(dict.fromkeys("".join(letters).lower())))
    return out


class Workbooks:
    """The two workbooks of one sitting."""

    def __init__(self, course: str, year: int, month: str):
        import openpyxl
        import warnings
        warnings.filterwarnings("ignore")
        self.sheets, self.solutions = [], None
        docs = manifest(course, year, month)
        for key in ("exam-workbook", "solution-workbook"):
            if key not in docs:
                continue
            book = openpyxl.load_workbook(X.fetch(docs[key]["id"]), data_only=True)
            if key == "solution-workbook":
                self.solutions = docs[key]["url"]
            for ws in book.worksheets:
                self.sheets.append({**tab_facts(ws.title), "side": key, "sheet": ws, "url": docs[key]["url"]})

    def find(self, rec: dict) -> tuple[list[dict], list[dict]]:
        mine = [s for s in self.sheets if s.get("num") == rec["num"]]
        asked = [s for s in mine if s["side"] == "exam-workbook"]
        sols = [s for s in mine if s["side"] == "solution-workbook"]
        named = [s for s in sols if s["solution"]]
        # "Q3", the blank question tab, beside "Solution for Q3"
        return asked, named or [s for s in sols if not s["data"]] or sols


FURNITURE = re.compile(r"^#REF|^\d+ ?>$|^(?:Type |Provide |Enter )?(?:your )?answers? in the (?:space|tables?) below|^Answer:?$", re.I)
TAB_PART = re.compile(r"^(?:Part |Question \d+ ?)?(?:\(([a-h])\)|([a-h])[.)](?=\s|$))|^Part ([a-h])\b", re.I)


MAX_ROWS = 75


def tab_answer(sol, base, part: str | None, asked: str = "") -> str | None:
    """An answer tab as it reads, each new figure on the row that names it: the rows that
    differ from the question's tab and those they stand among. None when it is too big."""
    cells = K.cells_of(sol["sheet"])
    given = K.cells_of(base["sheet"]) if base else {}
    if part:
        starts: list[tuple[int, str]] = []
        for (r, c), v in sorted(cells.items()):
            m = TAB_PART.match(v) if c <= 3 else None
            letter = next(g for g in m.groups() if g).lower() if m else ""
            if letter and all(letter != p for _, p in starts):
                starts.append((r, letter))
        if any(p == part for _, p in starts):
            lo = next(r for r, p in starts if p == part)
            cells = K.cut(cells, lo, min([r for r, _ in starts if r > lo], default=10**9))
            cells = {k: v for k, v in cells.items() if not (k[0] == lo and k[1] <= 3 and TAB_PART.fullmatch(v))}
        elif starts and len({p for _, p in starts}) > 1:
            return None
    known = {v for v in given.values() if K.prose(v)}
    cells = {k: v for k, v in cells.items() if v not in known and not (len(X.norm(v)) > 24 and X.norm(TAB_PART.sub("", v)) in asked) and not FURNITURE.match(v)}
    kept: dict = {}
    run: list[int] = []
    rows = K.rows_of(cells)
    for r in [*rows, 10**9]:
        if run and r != run[-1] + 1:
            block = {(x, c): v for x in run for c, v in rows[x].items()}
            pieces: list[list[int]] = []
            for c in sorted({c for _, c in block}):
                if pieces and c == pieces[-1][-1] + 1:
                    pieces[-1].append(c)
                else:
                    pieces.append([c])
            if not given or any(given.get(k) != v for k, v in block.items()):
                for cols in pieces:        # the question's own table beside the answer stays out
                    piece = {k: v for k, v in block.items() if k[1] in cols}
                    if not given or len(cols) == 1 or any(given.get(k) != v for k, v in piece.items()):
                        kept.update(piece)
            run = []
        run.append(r)
    if not kept or len({r for r, _ in kept}) > MAX_ROWS or len({c for _, c in kept}) > W.MAX_COLS:
        return None
    if not any(re.search(r"\d", v) for v in kept.values()) and sum(map(len, kept.values())) < 160:
        return None
    return K.render(kept)


def with_workbook(rec: dict, books: Workbooks) -> None:
    """The part whose working the SOA left to its solutions workbook gets the tab's cells,
    or the way to them where the tab is too big to print."""
    asked, sols = books.find(rec)
    used = set()
    whole = X.norm(rec["stem"] + "".join(p["stem"] for p in rec["parts"]))
    parts = rec["parts"] or [rec]
    for p in parts:
        said = f"{p.get('answer', '')}\n{p.get('commentary', '')}" + ("\n" + rec.get("commentary", "") if p is not rec else "")
        answer = p.get("answer", "")
        if not SOLUTIONS_BOOK.search(said) and len(re.sub(r"\W+", "", answer)) > 20:
            continue
        label = p.get("label")
        mine = [s for s in sols if not s["parts"] or not label or label in s["parts"]]
        if label and any(s["parts"] for s in mine):
            mine = [s for s in mine if s["parts"]]
        found = []
        for s in mine:
            base = next((a for a in asked if a["title"] == s["title"]), None) or \
                next((a for a in asked if a["parts"] == s["parts"] and not a["data"]), None)
            table = tab_answer(s, base, label if not s["parts"] or len(s["parts"]) > 1 else None, whole)
            words = re.findall(r"[A-Za-z]{4,}|\d[\d,.]*\d", table or "")
            if table and len(words) > 5 and sum(w in answer for w in words) > 0.7 * len(words):
                break           # the solutions print it already
            if table and table not in used:
                used.add(table)
                found.append(f"From the SOA's solutions workbook, tab *{s['title'].strip()}*:\n\n{table}")
        if not found and mine and not (len(re.sub(r"\W+", "", answer)) > 20 and label and not any(s["parts"] for s in mine)
                                       and not SOLUTIONS_BOOK.search(f"{answer}\n{p.get('commentary', '')}")):
            found = [f"The SOA's working is in [its solutions workbook]({mine[0]['url']}), tab *{mine[0]['title'].strip()}*."]
        elif not found and books.solutions and (SOLUTIONS_BOOK.search(f"{answer}\n{p.get('commentary', '')}") or len(answer) < 20):
            found = [f"The SOA's working is in [its solutions workbook]({books.solutions})."]
        if found and len(answer) < 160 and X.IN_WORKBOOK.search(answer):
            answer = ""
        elif not found and len(answer) < 160 and X.IN_WORKBOOK.search(answer):
            # the SOA has put no solutions workbook on its page for this sitting
            answer += "\n\nThe SOA's page for this sitting has no solutions workbook." if not books.solutions else ""
        p["answer"] = "\n\n".join(x for x in [answer] + found if x)


def body_of(rec: dict, tag: dict, books: Workbooks, pics, stats: Counter) -> tuple[str, float]:
    """A question's file, less its frontmatter."""
    with_workbook(rec, books)
    rec["tabs_placed"] = True
    for p in rec["parts"]:
        p["dropped"] = p["label"] in tag.get("drop", [])
        opens = tag.get("answer_from", {}).get(p["label"])      # the answer, set after what is said of candidates
        if opens and opens in p["commentary"]:
            cut = p["commentary"].index(opens)
            cut = p["commentary"].rfind("\n", 0, cut) + 1
            p["answer"], p["commentary"] = p["commentary"][cut:], p["commentary"][:cut].strip()
        where = tag.get("under", {}).get(p["label"])      # its answer runs on from another part's
        if where:
            p["answer"] = f"The SOA's model solution for this part is at the end of part ({where})'s."
    if rec["case"] and tag.get("case") and "case study" not in rec["stem"].lower():
        rec["stem"] += f"\n\n[The SOA's case study for this sitting]({rec['case']})"
        rec["case"] = None
    return W.body_of(rec, books, pics, stats)


def preview(course: str, records: Path) -> None:
    """Every question in full, for whoever tags it: `full/<id>.md`."""
    (records / "full").mkdir(exist_ok=True)
    recs = load(course, records)
    for year, month in SITTINGS:
        mine = [r for r in recs if (r["year"], r["session"]) == (year, month)]
        if mine:
            docs, books = manifest(course, year, month), Workbooks(course, year, month)
            pics = W.Pictures({"questions": X.fetch(docs["exam"]["id"]), "solutions": X.fetch(docs["solution"]["id"])}, False)
            for rec in mine:
                (records / "full" / f"{rec['id']}.md").write_text(body_of(rec, {}, books, pics, Counter())[0])


# ── commands ────────────────────────────────────────────────────────────────


def load(course: str, records: Path) -> list[dict]:
    return [json.loads(x) for x in (records / f"{course}.jsonl").read_text().splitlines()]


def write(course: str, records: Path, really: bool) -> Counter:
    import mdmath
    tags = json.loads((W.TAGS / f"{course}.json").read_text())
    outcomes = W.objective_lines(W.exam_page(course))
    stats: Counter = Counter()
    folder = W.ROOT / "questions" / ("exam-" + course.lower())
    recs = load(course, records)
    for year, month in SITTINGS:
        mine = [r for r in recs if (r["year"], r["session"]) == (year, month)]
        if not mine:
            continue
        docs = manifest(course, year, month)
        books = Workbooks(course, year, month)
        pics = W.Pictures({"questions": X.fetch(docs["exam"]["id"]), "solutions": X.fetch(docs["solution"]["id"])}, really)
        for rec in mine:
            tag = tags.get(rec["id"])
            if not tag or tag.get("skip") or "no solution in the set" in rec["warnings"]:
                stats["skipped"] += 1
                continue
            body, total = body_of(rec, tag, books, pics, stats)
            head = ["---", f"id: {W.q(rec['id'])}", f"exam: {W.q('Exam ' + course)}", f"topic: {W.q(tag['topic'])}",
                    f"learning_objective: {W.q(outcomes[tag['code'][0]]['title'])}", f"difficulty: {tag['difficulty']}",
                    "type: multi-part", f"year: {year}", f"session: {month}", "wiki_link:"] + \
                [f"  - Concepts/{c.replace(' ', '+')}" for c in tag["concepts"]] + [f"points: {W.points(total)}", "---"]
            text = "\n".join(head) + "\n\n" + mdmath.join_split_tables(mdmath.normalize_markdown(body))
            text = re.sub(r"√([A-Z][A-Za-z ]+[a-z])", r"$\\sqrt{\\text{\1}}$", text)
            stats["written"] += 1
            if really:
                folder.mkdir(parents=True, exist_ok=True)
                (folder / f"{rec['id']}.md").write_text(text)
        stats["pictures"] += len(pics.made)
    return stats


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["extract", "sheet", "write"])
    ap.add_argument("--course", action="append", choices=sorted(X.COURSES))
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--records", "--out", type=Path, required=True, dest="records")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args(argv)
    args.records.mkdir(parents=True, exist_ok=True)
    for course in sorted(X.COURSES) if args.all else args.course or []:
        if args.cmd == "extract":
            recs = [r for y, m in SITTINGS for r in extract(course, y, m)]
            (args.records / f"{course}.jsonl").write_text("".join(json.dumps(r, ensure_ascii=False) + "\n" for r in recs))
            print(course, dict(X.report(recs)), [(r["id"], r["warnings"]) for r in recs if r["warnings"]], flush=True)
        elif args.cmd == "sheet":
            (args.records / "sheets").mkdir(exist_ok=True)
            (args.records / "sheets" / f"{course}.md").write_text(W.sheet(course, args.records))
            preview(course, args.records)
        else:
            print(course, dict(write(course, args.records, not args.dry_run)))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
