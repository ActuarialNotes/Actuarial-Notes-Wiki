#!/usr/bin/env python3
"""
fsa_write.py — FSA question records + tags → `questions/exam-<course>/*.md`.

Takes the records `fsa_extract.py` wrote and the tags someone judged
(`scripts/fsa_tags/<course>.json`: topic, concepts, code, difficulty), and
writes one question file each, with the pictures cut from the SOA's pages.

  python3 scripts/fsa_write.py --records <dir> --course GI-101 --sheet    # what the tagger reads
  python3 scripts/fsa_write.py --records <dir> --course GI-101            # write the files

Nothing here writes a word of a question or an answer. What it adds is said to
be ours: where a workbook is, and that a part the SOA dropped is left out.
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
import mdmath  # noqa: E402

ROOT = X.ROOT
MEDIA = ROOT / "Media" / "Attachments"
TAGS = Path(__file__).resolve().parent / "fsa_tags"
RAW = "https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/"
SLOT = re.compile(r"\{\{image:(\{.*?\})\}\}")
ALT = {"printed": "As the SOA printed it", "equation": "Equation, as the SOA printed it", "table": "Table, as the SOA printed it",
       "chart": "Exhibit, as the SOA printed it"}

# ── the exam page's objectives ──────────────────────────────────────────────


def exam_page(course: str) -> str:
    return (ROOT / f"Exam {course} (SOA).md").read_text()


def objective_lines(md: str) -> dict[str, dict]:
    """Outcome code → its words and the concepts the page links: `3g` is the
    seventh line of the third objective, `1.2b` the second under its heading 2."""
    out: dict[str, dict] = {}
    blocks = re.split(r"^> \[!example\]-? ", md, flags=re.M)[1:]
    for n, block in enumerate(blocks, 1):
        title = re.sub(r"\s*\{.*", "", block.split("\n")[0]).strip()
        sub, cur = None, None
        out[str(n)] = {"title": title, "text": title, "links": []}
        for line in block.split("\n")[1:]:
            if not line.startswith(">"):
                break
            t = line[1:].strip()
            if t.startswith("**Readings"):
                break
            m = re.match(r"^\*\*(\d+)\. (.+?)\*\*$", t)
            if m:
                sub = int(m.group(1))
                continue
            m = re.match(r"^(\d+)\. (.+)$", t)
            links = [re.split(r"[|#]", x)[0].strip() for x in re.findall(r"\[\[([^\]]+)\]\]", t)]
            if m:
                letter = chr(96 + int(m.group(1)))
                cur = f"{n}.{sub}{letter}" if sub else f"{n}{letter}"
                text = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", m.group(2))
                out[cur] = {"title": title, "text": text, "links": links}
            elif cur and links:
                out[cur]["links"] += links
            out[str(n)]["links"] += links
    for v in out.values():
        v["links"] = list(dict.fromkeys(v["links"]))
    return out


# ── workbooks ───────────────────────────────────────────────────────────────

TAB_SITTING = re.compile(r"\b(Fall|Spring|F|S)[ -]?(?:20)?(\d\d)(?=\D|$)", re.I)


def tab_facts(title: str) -> dict:
    """What a tab's name says: its sitting, its question, its parts, and which side."""
    t = title.replace("_", " ")
    t = re.sub(r"^(F|S)(\d\d)(?=[A-Z]|Q)", r"\1\2 ", t)
    out = {"title": title, "solution": bool(re.search(r"Sol(?!v)|SOL(?!V)|A(?:ns|NS)\b|^A |^LO ?\d A\d", t)), "data": "data" in t.lower()}
    m = re.match(r"^LO ?(\d) [QA](\d+)", t)
    if m:
        out["place"] = [int(m.group(1)), int(m.group(2))]
        return out
    m = TAB_SITTING.search(t)
    if not m:
        return out
    out["year"], out["session"] = 2000 + int(m.group(2)), "Fall" if m.group(1)[0] in "Ff" else "Spring"
    rest = t[:m.start()] + " " + t[m.end():]
    out["hint"] = re.sub(r"[^A-Z]", "", t[:m.start()].upper())
    q = re.search(r"(?:Question|Q|#) ?0?(\d+)", rest) or re.search(r"\b0?(\d{1,2})(?=\s?\(|[a-h]\b)", rest) or re.search(r"(?<!\d)(\d{1,2})(?!\d)", rest)
    if q:
        out["num"] = int(q.group(1))
        out["parts"] = "".join(re.findall(r"\(([a-h])\)", rest[q.start():])) or \
            "".join(re.findall(r"^\d+ ?\.?([a-h])(?![a-z])", rest[q.start():].lstrip("QuestionQ# 0")))
    return out


def tabs_for(rec: dict, facts: list[dict]) -> list[dict]:
    hits, near = [], []
    old = rec["originally"]
    for f in facts:
        if "place" in f:
            if f["place"] in rec.get("places", []):
                hits.append(f)
        elif f.get("num") == rec["num"] and f.get("year") == rec["year"] and f.get("session") == rec["session"]:
            hint = re.sub(r"^(?:GH|QFI|ILA|CFE|RET|GI|EXAM|Q|A)+", "", f["hint"]) if f["hint"] else ""
            if not hint or hint in old or old.endswith(hint):
                hits.append(f)
            elif hint.startswith(re.sub(r"^(?:RET|GH|QFI|ILA|CFE)", "", old)):
                near.append(f)       # RETDA's question, its tab named for DA-C or DA-U
    return hits or near


class Workbooks:
    """A course's workbooks: which tab belongs to a question, and an answer tab's cells."""

    def __init__(self, course: str):
        import openpyxl
        import warnings
        warnings.filterwarnings("ignore")
        self.sheets = []
        for key, doc in X.source(course).items():
            if "excel" not in key:
                continue
            path = X.fetch(doc["id"])
            try:
                book = openpyxl.load_workbook(path, data_only=True)
            except Exception as err:  # noqa: BLE001 — say so and go on without it
                print(f"{doc['id']}: {err}", file=sys.stderr)
                continue
            for ws in book.worksheets:
                f = tab_facts(ws.title)
                if key.endswith("solutions"):
                    f["solution"] = True
                f.update(sheet=ws, url=doc["url"])
                self.sheets.append(f)

    def find(self, rec: dict) -> tuple[list[dict], list[dict]]:
        hits = tabs_for(rec, self.sheets)
        return [h for h in hits if not h["solution"]], [h for h in hits if h["solution"]]


MAX_ROWS, MAX_COLS = 45, 14


def tab_answer(sol: dict, asked: dict | None, part: str | None) -> str | None:
    """An answer tab as tables: the cells the question's tab doesn't have. None
    when it is too big to read as one."""
    import cia_extract as C
    cells = C._cells(sol["sheet"])
    if asked:
        base = C._cells(asked["sheet"])
        cells = {k: v for k, v in cells.items() if base.get(k) != v}
    cells = {k: v for k, v in cells.items() if str(v).strip()}
    if part:
        starts = sorted((r, m.group(1)) for (r, c), v in cells.items()
                        if c <= 3 and (m := re.match(r"^(?:Part )?\(?([a-h])\)?(?:[ .:)]|$)", str(v).strip())))
        if not starts:
            # a tab for two parts, each under its own prompt, wherever the columns start
            found = sorted((c, r, m.group(1)) for (r, c), v in cells.items() if (m := re.match(r"^\(?([a-h])\) (?=[A-Z].{20})", str(v).strip())))
            if len({p for _, _, p in found}) > 1 and len({c for c, _, _ in found}) == 1:
                starts = [(r, p) for _, r, p in found]
        if any(p == part for _, p in starts):
            lo = min(r for r, p in starts if p == part)
            hi = min([r for r, p in starts if r > lo and p != part], default=10**9)
            cells = {k: v for k, v in cells.items() if lo <= k[0] < hi}
        elif starts or (sol.get("parts") and part not in sol["parts"]):
            return None
    if not cells:
        return None
    rows, cols = {r for r, _ in cells}, {c for _, c in cells}
    if len(rows) > MAX_ROWS or len(cols) > MAX_COLS:
        return None
    return re.sub(r"(?<!\\)\$", r"\\$", C.render_cells(cells))


# ── writing ─────────────────────────────────────────────────────────────────


class Pictures:
    def __init__(self, paths: dict[str, str], write: bool):
        import pymupdf
        self.docs = {k: pymupdf.open(p) for k, p in paths.items()}
        self.write, self.made = write, []

    def place(self, text: str, side: str, qid: str) -> str:
        def one(m):
            slot = json.loads(m.group(1))
            name = f"{qid}-{len(self.made_for(qid)) + 1}.png"
            self.made.append(name)
            if self.write:
                self.cut(self.docs[side], slot["boxes"][0], MEDIA / name, slot["alt"] == "printed")
            return f"![{ALT.get(slot['alt'], ALT['chart'])}]({RAW}{name})"
        return SLOT.sub(one, text)

    def made_for(self, qid: str) -> list[str]:
        return [n for n in self.made if re.fullmatch(re.escape(qid) + r"-\d+\.png", n)]

    @staticmethod
    def cut(doc, box, out: Path, printed: bool = False) -> None:
        import pymupdf
        from PIL import Image, ImageChops
        page = doc[box[0]]
        air = 0 if printed else 3        # a printed strip is already cut between lines
        clip = pymupdf.Rect(box[1] - 5, box[2] - air, box[3] + 5, box[4] + air) & page.rect
        pix = page.get_pixmap(dpi=170, clip=clip, colorspace=pymupdf.csRGB)
        im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        bbox = ImageChops.difference(im, Image.new("RGB", im.size, (255, 255, 255))).getbbox()
        if bbox:
            im = im.crop((max(0, bbox[0] - 8), max(0, bbox[1] - 8), min(im.width, bbox[2] + 8), min(im.height, bbox[3] + 8)))
        hsv = im.convert("HSV").getchannel("S").histogram()
        colour = sum(hsv[70:]) / (im.width * im.height) > 0.004
        im = im.quantize(48) if colour else im.convert("L").quantize(16)
        out.parent.mkdir(parents=True, exist_ok=True)
        im.save(out, optimize=True)


def points(n: float | None) -> str:
    return "" if n is None else f"{n:g}"


def tidy(text: str) -> str:
    text = re.sub(r"\n{3,}", "\n\n", text.strip())
    text = re.sub(r"^- *$\n?", "", text, flags=re.M)
    return re.sub(r"^(#{1,6}) ", r"\\\1 ", text, flags=re.M)


def answer_of(part: dict, rec: dict, books: "Workbooks | None", used: set) -> tuple[str, str]:
    """A part's model answer, and how it was come by: pdf · tab · link · none."""
    text = tidy(part["answer"])
    bare = re.sub(r"\W+", " ", text).strip()
    points_away = bool(X.IN_WORKBOOK.search(text)) and len(bare) < 260
    if bare and not points_away:
        return text, "pdf"
    # "Part i: … Part ii: See excel": what is said beside the pointer stays
    said = "\n\n".join(p for p in text.split("\n\n") if not X.IN_WORKBOOK.search(p)) if points_away else ""
    if len(re.sub(r"\W+", "", said)) < 60:
        said = ""
    answer, how = _in_workbook(part, rec, books, used, points_away)
    return (f"{said}\n\n{answer}" if said else answer), how


def _in_workbook(part: dict, rec: dict, books: "Workbooks | None", used: set, points_away: bool) -> tuple[str, str]:
    asked, sols = books.find(rec) if books else ([], [])
    label = part["label"] or None
    for f in sols:
        if f.get("parts") and label and label not in f["parts"]:
            continue
        base = next((a for a in asked if a.get("parts") == f.get("parts") and not a["data"]), None)
        table = tab_answer(f, base, label)
        if table and not re.search(r"[A-Za-z]{3}", table):
            break                    # figures with no word beside them: the workbook itself reads better
        if table and (f["title"], table) not in used:
            used.add((f["title"], table))
            return f"From the SOA's solutions workbook, tab *{f['title']}*:\n\n{table}", "tab"
    if sols:
        f = next((f for f in sols if label and label in (f.get("parts") or "")), sols[0])
        return f"The SOA's model solution is in [its workbook]({f['url']}), tab *{f['title']}*.", "link"
    if asked and points_away:
        return f"The SOA's model solution is in [its workbook]({asked[0]['url']}), tab *{asked[0]['title']}*.", "link"
    if points_away:
        return "The SOA's model solution for this part is in an Excel file it doesn't publish with the set.", "none"
    return "The SOA's published set has no model solution for this part.", "none"


CASE_URL = re.compile(r"\**(https://www\.soa\.org/(?:[^\s*]|\**\s+\**(?=[^\s]*\.pdf))+?\.pdf)\**")


def link_case_study(stem: str, uri: str | None) -> str:
    """The address the SOA prints, broken over two lines, as one link, without the
    cache segment (`soa.org/49ac19/…`) that has since stopped working."""
    return re.sub(r"(soa\.org/)[0-9a-f]{6}/(?=globalassets/)", r"\1", _link_case_study(stem, uri))


def _link_case_study(stem: str, uri: str | None) -> str:
    found = []

    def one(m):
        found.append(m.group(1))
        return f"[The SOA's case study for this sitting]({re.sub(r'[*]|[ \n]', '', m.group(1))})"
    stem = CASE_URL.sub(one, stem)
    stem = re.sub(r"The case study for this question is at (\[.*?\)) ?\*{0,2} ?", r"\1\n\n", stem)
    if not found and uri:
        stem += f"\n\n[The SOA's case study for this sitting]({uri})"
    return stem


def case_links(records: Path) -> dict[tuple, str]:
    """(year, session, old exam) → the case study the SOA links for that paper. One set
    leaves out a link another set prints for the same paper."""
    out: dict[tuple, str] = {}
    for f in sorted(records.glob("*.jsonl")):
        for line in f.read_text().splitlines():
            r = json.loads(line)
            if r.get("case"):
                out.setdefault((r["year"], r["session"], r["originally"]), r["case"])
    for (year, session, exam), uri in list(out.items()):
        if exam == "GHFVC" and "ghfv-case" in uri:      # one case study for both of its papers
            out.setdefault((year, session, "GHFVA"), uri)
    return out


def body_of(rec: dict, books, pics: Pictures, stats: Counter) -> tuple[str, float]:
    qid = rec["id"]
    out: list[str] = []
    live = [p for p in rec["parts"] if not p["dropped"]]
    stem = tidy(rec["stem"])
    stem = link_case_study(stem, rec.get("case") if re.search(
        r"case study", stem + " ".join(p["stem"] for p in live), re.I) else None)
    asked, _ = books.find(rec) if books else ([], [])
    everything = " ".join([stem] + [p["stem"] for p in live])
    if asked and re.search(r"\bExcel|spreadsheet|workbook|\btab\b", everything, re.I):
        names = ", ".join(f"*{a['title']}*" for a in asked[:4])
        stem += f"\n\nThe SOA's workbook for this question is [here]({asked[0]['url']}), tab {names}."
        stats["workbook linked"] += 1
    for ours, one, more in ((False, "is no longer on this exam and left out", "are no longer on this exam and left out"),
                            (True, "is left out: we didn't find it in this exam's learning outcomes",
                             "are left out: we didn't find them in this exam's learning outcomes")):
        gone = [f"({p['label']})" for p in rec["parts"] if p["dropped"] and bool(p.get("ours")) == ours]
        if gone and live:            # the first is the SOA's word, the second the tagger's
            stem += f"\n\n*Part{'s' if len(gone) > 1 else ''} {', '.join(gone)} {more if len(gone) > 1 else one}.*"
    out.append(pics.place(stem.strip(), "questions", qid))
    used: set = set()
    total = 0.0
    commentary = tidy(rec.get("commentary", ""))
    if live and rec.get("answer") and not any(p["answer"] for p in live):
        # one solution for the whole question: it stands under the last part
        live[-1] = {**live[-1], "answer": rec["answer"]}
        for p in live[:-1]:
            p["answer"] = f"The model solution answers the parts together, under part ({live[-1]['label']})."
    for i, p in enumerate(live or [{"label": "", "points": rec["points"], "stem": "", "answer": rec.get("answer", ""), "commentary": ""}]):
        if p["label"]:
            pt = points(p["points"])
            out.append(f"## Part {p['label']}" + (f" ({pt} point{'' if pt == '1' else 's'})" if pt else ""))
            out.append(pics.place(tidy(p["stem"]), "questions", qid))
        total += p["points"] or 0
        ans, how = answer_of(p, rec, books, used)
        stats[how] += 1
        out.append("### Explanation")
        out.append(pics.place(ans, "solutions", qid))
        note = tidy(p["commentary"])
        if i == 0 and commentary:
            note = (commentary + "\n\n" + note).strip()
        if note:
            out.append("### Examiner Report")
            out.append(pics.place(note, "solutions", qid))
    return "\n\n".join(x for x in out if x) + "\n", total or rec["points"] or 0


def q(text: str) -> str:
    return '"' + text.replace("\\", "").replace('"', "'") + '"'


def write_course(course: str, records: Path, tags: dict, write: bool) -> Counter:
    slug = "exam-" + course.lower()
    src = X.source(course)
    paths = {k.split("-")[0] if k.startswith(("questions", "solutions")) else k: X.fetch(d["id"])
             for k, d in src.items() if "excel" not in k}
    cases = case_links(records)
    recs = [json.loads(line) for line in (records / f"{course}.jsonl").read_text().splitlines()]
    books = Workbooks(course)
    pics = Pictures(paths, write)
    stats: Counter = Counter()
    folder = ROOT / "questions" / slug
    outcomes = objective_lines(exam_page(course))
    if write:
        folder.mkdir(parents=True, exist_ok=True)
    for rec in recs:
        tag = tags.get(rec["id"])
        if {"no solution in the set", "the question isn't printed in the set"} & set(rec["warnings"]):
            stats["skipped, no solution or no question"] += 1
            continue
        if rec["parts"] and all(p["dropped"] for p in rec["parts"]):
            stats["skipped, off the course"] += 1
            continue
        if not tag or tag.get("skip"):
            stats["skipped, not tagged" if not tag else "skipped by the tagger"] += 1
            continue
        names = [p["label"] for p in rec["parts"]]
        if names and names[0] != "a" and names[-1] > "h":
            # Word numbered these on from the question before
            for i, p in enumerate(rec["parts"]):
                p["label"] = chr(97 + i)
        for p in rec["parts"]:
            if p["label"] in tag.get("drop", []) and not p["dropped"]:
                p["dropped"] = p["ours"] = True
        if not rec.get("case"):
            rec["case"] = cases.get((rec["year"], rec["session"], rec["originally"]))
        if rec["case"] and tag.get("case") and "case study" not in rec["stem"].lower():
            rec["stem"] += f"\n\n[The SOA's case study for this sitting]({rec['case']})"
            rec["case"] = None
        body, total = body_of(rec, books, pics, stats)
        head = ["---", f"id: {q(rec['id'])}", f"exam: {q('Exam ' + course)}", f"originally_exam: {q('Exam ' + rec['originally'])}",
                f"topic: {q(tag['topic'])}", f"learning_objective: {q(outcomes[tag['code'][0]]['title'])}",
                f"difficulty: {tag['difficulty']}", "type: multi-part", f"year: {rec['year']}", f"session: {rec['session']}",
                "wiki_link:"] + [f"  - Concepts/{c.replace(' ', '+')}" for c in tag["concepts"]] + [f"points: {points(total)}", "---"]
        text = "\n".join(head) + "\n\n" + mdmath.join_split_tables(mdmath.normalize_markdown(body))
        stats["written"] += 1
        stats["bytes"] += len(text)
        if write:
            path = folder / f"{rec['id']}.md"
            path.write_text(text)
    stats["pictures"] = len(pics.made)
    return stats


# ── the tagging sheet ───────────────────────────────────────────────────────


def sheet(course: str, records: Path) -> str:
    """Every question in brief beside the outcome lines the SOA filed it under."""
    lines = objective_lines(exam_page(course))
    have = {p.stem for p in (ROOT / "Concepts").glob("*.md")}
    out = [f"# {course}: outcomes and the concepts each links (* = page not written yet)"]
    for code, v in lines.items():
        if len(code) == 1:
            out.append(f"\n## {code}. {v['title']}")
        else:
            out.append(f"{code}: {v['text']} → " + "; ".join(x + ("" if x in have else "*") for x in v["links"]))
    out.append("\n# Questions")
    for line in (records / f"{course}.jsonl").read_text().splitlines():
        r = json.loads(line)
        if any("in the set" in w for w in r["warnings"]) or r["parts"] and all(p["dropped"] for p in r["parts"]):
            continue
        short = lambda t, n: re.sub(r"\s+", " ", SLOT.sub("[picture]", re.sub(r"^\|.*$", "", t, flags=re.M)))[:n]  # noqa: E731
        out.append(f"\n@ {r['id']} | outcomes {', '.join(r['codes'])}")
        if r.get("raw"):
            out.append("  " + r["raw"][:1100])
            continue
        if r["stem"]:
            out.append("  " + short(r["stem"], 260))
        for p in r["parts"]:
            if not p["dropped"]:
                out.append(f"  ({p['label']}) {short(p['stem'], 230)}")
        if not r["parts"]:
            out.append("  " + short(r["stem"][-420:], 420))
    return "\n".join(out) + "\n"


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--records", type=Path, required=True)
    ap.add_argument("--course", action="append", required=True, choices=sorted(X.COURSES))
    ap.add_argument("--sheet", action="store_true", help="write sheets/<course>.md for the tagger, and nothing else")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args(argv)
    for course in args.course:
        if args.sheet:
            d = args.records / "sheets"
            d.mkdir(exist_ok=True)
            (d / f"{course}.md").write_text(sheet(course, args.records))
            continue
        tag_file = TAGS / f"{course}.json"
        tags = json.loads(tag_file.read_text())
        print(course, dict(write_course(course, args.records, tags, not args.dry_run)))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
