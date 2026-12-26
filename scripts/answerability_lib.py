#!/usr/bin/env python3
"""
answerability_lib.py — G8, the answerability gate, and the record it reads.

`simulations/check-answerable` (docs/simulated-learner.md, *Answerability*) asks,
for every question an exam serves, what its official solution uses and where the
vault teaches each item, and checks every quote in code. That check calls a
model, so it can't run in CI. What it leaves behind can: one committed record
per bank, `simulations/answerability/<bank>.json`, holding each question's
requirements and the passages that teach them. This module reads that record
against the vault *as it is now* (docs/content-plan.md §1, G8):

  An exam passes G8 when every question it serves has been checked since its
  text last changed, and every requirement of every one is either

  - **taught within reach**: a quote of the teaching passage is on a page, now,
    and that page is one the question is tagged with, one link from such a
    page, a page this exam's own learning objectives link (its syllabus — a
    candidate studies every one of them, as they study a prerequisite exam's),
    or a page of an exam this exam's *Prerequisite knowledge* callout names
    (transitively — MAS-II's names MAS-I, MAS-I's names P and FM), or
  - **not required**: a reviewer recorded why the item isn't course content
    the vault must teach (the extractor listed arithmetic, or data the
    question gives), with a note.

So the gate is a fact about the vault's pages, tags and links, re-read on every
run: a passage deleted, a tag dropped or a question rewritten re-opens the item.
What closes one is an edit, recorded with `resolve` — which refuses a quote
that isn't on the page, as `verify_record.py` refuses a `verified` with no
source (VERIFY's P1). Writing the passage, retagging the question and finding
a passage the check missed all end the same way: a quote on a page in reach.

"Changed since checked" compares `input_hash` — the sha256 of the question
file below its frontmatter (stem, options, solution: what the check read) — so
a retag, a fact-check sync or a status change doesn't send a question back to
the model; a reworded stem or solution does.

Usage:
  python3 scripts/answerability_lib.py status --exam MAS-II        # what G8 still needs
  python3 scripts/answerability_lib.py resolve --exam MAS-II --item masii-2018f-q41:r1 \
      --page "Principal Components Analysis" --quote "…" --note "written from ISLR §12.2.3" --run 3f2a
  python3 scripts/answerability_lib.py not-required --exam MAS-II --item masii-2019s-q4:r3 \
      --note "arithmetic: the question gives both exposures"
  python3 scripts/answerability_lib.py import-report --exam MAS-II simulations/runs/<run>/report.md
  python3 scripts/answerability_lib.py relocate --exam MAS-II [--apply --run <run>] [--json out.json]
  python3 scripts/answerability_lib.py guard --base origin/main          # CI: no quote lost unseen
  python3 scripts/answerability_lib.py lost --exam P --item p-12:r2 --page "Probability" --note "…"

Standard library only: `publication_readiness.py --hold` runs it in CI.
"""

from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import os
import re
import sys
from bisect import bisect_right
from dataclasses import dataclass, field
from typing import Callable
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import vault_links as VL  # noqa: E402

REPO_ROOT = Path(VL.REPO_ROOT)
RECORD_DIR = REPO_ROOT / "simulations" / "answerability"
MIN_QUOTE_CHARS = 12          # a shorter "quote" (a symbol, a name) proves nothing
RECORD_VERSION = 1

# Where a requirement is taught, nearest first. `syllabus` is a page the exam's own learning objectives link
# (content decision D30); `elsewhere` is in the vault but out of the question's reach — a tagging or linking
# gap; `missing` is on no page.
TIERS = ("tagged", "linked", "syllabus", "prerequisite", "elsewhere", "missing")
IN_REACH = ("tagged", "linked", "syllabus", "prerequisite")


# ── a page's text, for quote matching ──────────────────────────────────────


def body_of(text: str) -> str:
    """A file's text below its YAML frontmatter (`vault_parse.split_frontmatter`'s body)."""
    if not text.startswith("---"):
        return text
    m = re.search(r"^---\s*$", text[3:], re.M)
    return text[3 + m.end():].lstrip("\n") if m else text


def input_hash(text: str) -> str:
    """What the check read of a question: its file below the frontmatter."""
    return "sha256:" + hashlib.sha256(body_of(text).strip().encode("utf-8")).hexdigest()


_CALLOUT_HEAD = re.compile(r"^\[!([^\]]+)\]([+-]?)")


def _strip_markers(line: str) -> tuple[int, str]:
    """A line's callout depth and its text without the `>` markers."""
    depth = 0
    s = line.lstrip()
    while s.startswith(">"):
        depth += 1
        s = s[1:].lstrip()
    return depth, s


def _norm(text: str) -> str:
    text = text.replace("**", "").replace("__", "").replace(" ", " ")
    text = re.sub(r"\s+", " ", text)
    return text.strip().lower()


@dataclass
class PageIndex:
    """A page's text normalised for quote matching, remembering which characters sit in a collapsed callout."""
    text: str
    starts: list[int]          # offset of each line in `text`
    collapsed: list[bool]      # per line

    @classmethod
    def build(cls, markdown: str) -> "PageIndex":
        stack: list[tuple[int, bool]] = []
        parts: list[str] = []
        starts: list[int] = []
        flags: list[bool] = []
        pos = 0
        for raw in body_of(markdown).split("\n"):
            depth, line = _strip_markers(raw)
            m = _CALLOUT_HEAD.match(line) if depth else None
            if depth == 0:
                stack = []
            elif m:
                stack = [s for s in stack if s[0] < depth] + [(depth, m.group(2) == "-")]
                line = line[m.end():]
            else:
                stack = [s for s in stack if s[0] <= depth]
            n = _norm(line)
            starts.append(pos)
            flags.append(any(c for _, c in stack))
            parts.append(n)
            pos += len(n) + 1
        return cls(" ".join(parts), starts, flags)

    def find(self, quote: str) -> tuple[bool, bool]:
        """(found, every piece of it inside a collapsed callout)."""
        pieces = [_norm(p) for p in re.split(r"…|\.\.\.", quote or "")]
        pieces = [p for p in pieces if p]
        if not pieces or sum(len(p) for p in pieces) < MIN_QUOTE_CHARS:
            return False, False
        at, hidden = 0, True
        for p in pieces:
            i = self.text.find(p, at)
            if i < 0:
                return False, False
            line = bisect_right(self.starts, i) - 1
            hidden = hidden and self.collapsed[line]
            at = i + len(p)
        return True, hidden


# ── the pages a question can reach ─────────────────────────────────────────


def _scrub_links_text(md: str) -> str:
    """What a reader sees of a page, as far as its links go (`content_loader.scrub`, less the images)."""
    body = re.sub(r"<!--.*?-->", "", body_of(md), flags=re.S)
    return re.sub(r"%%.*?%%", "", body, flags=re.S)


class Pages:
    """The study pages of one exam's view of the vault — the same set `ContentLoader` opens: every exam
    page, `Concepts/`, the general guides and this exam's tip pages, by title."""

    def __init__(self, exam: dict, root: Path = REPO_ROOT):
        self.root = Path(root)
        self.exam_title = exam["page"][:-3]
        self.wiki_id = exam["wiki_id"]
        self.vault = VL.Vault(str(self.root))
        self.aliases = VL.load_aliases()
        self.paths: dict[str, str] = {}
        self.kind: dict[str, str] = {}
        for fn in sorted(os.listdir(self.root)):
            if fn.endswith(".md") and VL.is_syllabus_page(fn):
                self._add(fn[:-3], fn, "exam")
        for folder, kind in (("Concepts", "concept"), ("Guides", "guide"),
                             (f"Guides/{self.exam_title}", "guide")):
            base = self.root / folder
            if base.is_dir():
                for fn in sorted(os.listdir(base)):
                    if fn.endswith(".md"):
                        self._add(fn[:-3], f"{folder}/{fn}", kind)
        self._lower = {t.lower(): t for t in self.paths}
        self._text: dict[str, str] = {}
        self._index: dict[str, PageIndex] = {}
        self._links: dict[str, list[str]] = {}

    def _add(self, title: str, rel: str, kind: str) -> None:
        if title not in self.paths:
            self.paths[title], self.kind[title] = rel, kind

    def text(self, title: str) -> str:
        if title not in self._text:
            self._text[title] = (self.root / self.paths[title]).read_text(encoding="utf-8")
        return self._text[title]

    def index(self, title: str) -> PageIndex:
        if title not in self._index:
            self._index[title] = PageIndex.build(self.text(title))
        return self._index[title]

    def resolve_tag(self, slug: str) -> str | None:
        """The page a question's concept tag opens (`ContentLoader.resolve_title`)."""
        name = VL.link_basename(slug)
        if name in self.paths:
            return name
        if name.lower() in self._lower:
            return self._lower[name.lower()]
        canon = VL.canonical_page(name, self.vault, self.wiki_id, self.aliases)
        return canon if canon in self.paths else None

    def resolve_link(self, target: str) -> str | None:
        """The page a `[[link]]` opens (`ContentLoader.link_status`): exact or case-folded title."""
        name = VL.link_basename(target)
        return name if name in self.paths else self._lower.get(name.lower())

    def links(self, title: str) -> list[str]:
        """The pages a page links to, in order."""
        if title not in self._links:
            out: list[str] = []
            for link in VL.iter_links(_scrub_links_text(self.text(title))):
                t = self.resolve_link(link.target)
                if t and t not in out:
                    out.append(t)
            self._links[title] = out
        return self._links[title]

    # The exam pages' own structure ----------------------------------------------------------

    def _callouts(self, title: str, kind: str, heading: str | None = None) -> list[str]:
        """The text of each top-level callout of `kind` on an exam page (optionally only the one whose title
        starts with `heading`)."""
        out: list[str] = []
        lines = body_of(self.text(title)).split("\n")
        i = 0
        while i < len(lines):
            m = re.match(r"^>\s*\[!(\w+)\][-+]?\s*(.*)$", lines[i])
            if m and m.group(1).lower() == kind and (heading is None or m.group(2).lower().startswith(heading)):
                block = []
                i += 1
                while i < len(lines) and lines[i].startswith(">"):
                    block.append(lines[i])
                    i += 1
                out.append("\n".join(block))
                continue
            i += 1
        return out

    def objective_concepts(self, title: str) -> list[str]:
        """The concept pages an exam page's learning-objective callouts (`[!example]`) link."""
        out: list[str] = []
        for block in self._callouts(title, "example"):
            for link in VL.iter_links(_scrub_links_text(block)):
                t = self.resolve_link(link.target)
                if t and self.kind[t] == "concept" and t not in out:
                    out.append(t)
        return out

    def prerequisite_pages(self, title: str | None = None) -> set[str]:
        """Every page an exam assumes: what its *Prerequisite knowledge* callout links — a concept page as
        itself, an exam page as that exam's learning-objective concepts — and, through each exam it names,
        what that exam assumes in turn. Read off the pages, never inferred: an exam page with no such
        callout assumes nothing."""
        seen: set[str] = set()
        out: set[str] = set()
        todo = [title or self.exam_title]
        while todo:
            exam = todo.pop()
            if exam in seen or exam not in self.paths:
                continue
            seen.add(exam)
            for block in self._callouts(exam, "question", "prerequisite"):
                for link in VL.iter_links(_scrub_links_text(block)):
                    t = self.resolve_link(link.target)
                    if not t:
                        continue
                    if self.kind[t] == "exam":
                        out.update(self.objective_concepts(t))
                        todo.append(t)
                    else:
                        out.add(t)
        return out


def question_tags(text: str) -> list[str]:
    """A question's `wiki_link:` entries as concept slugs (`vault_parse._concepts`)."""
    m = re.match(r"^---\s*\n(.*?)\n---\s*$", text, re.S | re.M)
    out: list[str] = []
    if not m:
        return out
    in_links = False
    for line in m.group(1).splitlines():
        if re.match(r"^wiki_link:\s*$", line):
            in_links = True
            continue
        inline = re.match(r"^wiki_link:\s*\[(.*)\]\s*$", line)
        if inline:
            entries = [e.strip().strip("\"'") for e in inline.group(1).split(",")]
        elif in_links and (e := re.match(r"^\s*-\s*(.+?)\s*$", line)):
            entries = [e.group(1).strip("\"'")]
        else:
            in_links = False
            continue
        for entry in entries:
            slug = VL.question_link_slug(entry) if entry else None
            if slug and slug not in out:
                out.append(slug)
    return out


def question_id(text: str) -> str | None:
    m = re.search(r"^id:\s*[\"']?([^\"'\n]+?)[\"']?\s*$", text, re.M)
    return m.group(1).strip() if m else None


def is_served(text: str) -> bool:
    """What a quiz can draw (`generate_coverage_report.question_concepts`): not off-syllabus, with a solution, no open critical."""
    m = re.match(r"^---\s*\n(.*?)\n---\s*$", text, re.S | re.M)
    if not m:
        return False
    fm = m.group(1)
    return not (re.search(r"^(?:off_syllabus|no_solution):\s*true\s*$", fm, re.M)
                or re.search(r"^\s+open_critical:\s*[1-9]", fm, re.M))


@dataclass
class Reach:
    tagged: list[str]
    linked: set[str]
    prerequisite: set[str]
    syllabus: set[str] = field(default_factory=set)

    def tier(self, page: str) -> str:
        if page in self.tagged:
            return "tagged"
        if page in self.linked:
            return "linked"
        if page in self.syllabus:
            return "syllabus"
        if page in self.prerequisite:
            return "prerequisite"
        return "elsewhere"


def reach(pages: Pages, tags: list[str], prerequisite: set[str], syllabus: set[str] | None = None) -> Reach:
    """Tagged pages and the pages one link from them — the exam page itself is neither (an objective line
    names a concept, it doesn't teach it) — with the exam's own syllabus pages and its prerequisites'."""
    tagged: list[str] = []
    for slug in tags:
        t = pages.resolve_tag(slug)
        if t and pages.kind[t] != "exam" and t not in tagged:
            tagged.append(t)
    linked = {t for page in tagged for t in pages.links(page) if pages.kind[t] != "exam" and t not in tagged}
    return Reach(tagged, linked, prerequisite, set(syllabus or ()))


# ── the record ─────────────────────────────────────────────────────────────


def record_path(bank: str) -> Path:
    return RECORD_DIR / f"{bank}.json"


def load_record(bank: str) -> dict | None:
    path = record_path(bank)
    if not path.exists():
        return None
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def save_record(record: dict) -> Path:
    path = record_path(record["bank"])
    path.parent.mkdir(parents=True, exist_ok=True)
    record["questions"] = dict(sorted(record["questions"].items()))
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(record, fh, indent=1, ensure_ascii=False, sort_keys=False)
        fh.write("\n")
    return path


def new_record(exam: dict) -> dict:
    return {"version": RECORD_VERSION, "exam": exam["page"][:-3], "bank": exam["bank"], "questions": {}}


def merge_results(record: dict, results: dict[str, dict], run: str, hashes: dict[str, str]) -> dict:
    """Write one run's results into the bank's standing record. A question checked again replaces its entry;
    a `not-required` call on a requirement worded exactly as before carries over (anything else is the new
    check's to make). `results` is `answerability.run_check`'s output; `hashes` each question's input hash."""
    for sid, r in results.items():
        old = record["questions"].get(sid) or {}
        kept = {req["statement"]: req["resolution"] for req in old.get("requirements") or []
                if (req.get("resolution") or {}).get("kind") == "not-required"}
        reqs = []
        for req in r.get("requirements") or []:
            item = {"id": req["id"], "kind": req.get("kind"), "statement": req["statement"],
                    "concept": req.get("concept") or "", "status": req["status"],
                    "places": [{"page": p["page"], "quote": p["quote"]} for p in req.get("places") or []
                               if p.get("page") and p.get("quote")]}
            if item["statement"] in kept:
                item["resolution"] = kept[item["statement"]]
            reqs.append(item)
        record["questions"][sid] = {"path": r.get("path"), "run": run, "input_hash": hashes.get(sid),
                                    "verdict": r.get("verdict"), "requirements": reqs}
        if r.get("error"):
            record["questions"][sid]["error"] = r["error"]
    return record


# ── the gate ───────────────────────────────────────────────────────────────


def requirement_state(req: dict, pages: Pages, where: Reach) -> tuple[str, str | None]:
    """(tier, page) for a requirement now: the nearest tier any of its places — the check's, or the one its
    resolution added — reaches with a quote that is really on the page. `not-required` is its own state;
    `gone` means it had places and none of them holds any more."""
    res = req.get("resolution") or {}
    if res.get("kind") == "not-required":
        return "not-required", None
    places = list(req.get("places") or [])
    if res.get("kind") == "taught":
        places.append({"page": res.get("page"), "quote": res.get("quote")})
    best: tuple[int, str] | None = None
    for p in places:
        page = p.get("page")
        if page not in pages.paths or pages.kind[page] == "exam":
            continue
        if not pages.index(page).find(p.get("quote") or "")[0]:
            continue
        t = TIERS.index(where.tier(page))
        if best is None or t < best[0]:
            best = (t, page)
    if best:
        return TIERS[best[0]], best[1]
    return ("gone" if places else "missing"), None


def assess_bank(exam: dict, root: Path = REPO_ROOT, record: dict | None = None) -> dict:
    """G8 for one exam: every served question checked and current, every requirement in reach or not
    required. Returns the counts and every open item, each with what would close it."""
    bank = exam.get("bank")
    out = {"recorded": False, "served": 0, "checked": 0, "not_checked": [], "changed": [], "errors": [],
           "open": [], "passes": True}
    if not bank:
        return out
    files: dict[str, tuple[str, str]] = {}
    for path in sorted((Path(root) / "questions" / bank).glob("*.md")):
        text = path.read_text(encoding="utf-8")
        sid = question_id(text)
        if sid and is_served(text) and sid not in files:
            files[sid] = (f"questions/{bank}/{path.name}", text)
    out["served"] = len(files)
    if not files:
        return out
    record = record if record is not None else load_record(bank)
    if record is None:
        out["not_checked"] = sorted(files)
        out["passes"] = False
        return out
    out["recorded"] = True
    pages = Pages(exam, root)
    prereq = pages.prerequisite_pages()
    syllabus = set(pages.objective_concepts(pages.exam_title))
    for sid, (rel, text) in sorted(files.items()):
        entry = record["questions"].get(sid)
        if not entry:
            out["not_checked"].append(sid)
            continue
        if entry.get("input_hash") != input_hash(text):
            out["changed"].append(sid)
            continue
        if entry.get("verdict") in ("error", None):
            out["errors"].append(sid)
            continue
        out["checked"] += 1
        where = reach(pages, question_tags(text), prereq, syllabus)
        for req in entry.get("requirements") or []:
            state, _ = requirement_state(req, pages, where)
            if state in IN_REACH or state == "not-required":
                continue
            item = {"question": sid, "item": f"{sid}:{req['id']}", "statement": req["statement"],
                    "concept": req.get("concept") or "", "state": state}
            if state == "elsewhere":
                item["pages"] = sorted({p["page"] for p in req.get("places") or []
                                        if p.get("page") in pages.paths
                                        and pages.index(p["page"]).find(p.get("quote") or "")[0]})
            out["open"].append(item)
    out["passes"] = not (out["not_checked"] or out["changed"] or out["errors"] or out["open"])
    return out


WHY = {
    "missing": "taught on no page — write it from the reading, on the page it belongs on",
    "elsewhere": "taught, but on a page the question neither tags nor reaches by a link, and not on the exam's "
                 "syllabus — retag it or link it",
    "gone": "the quoted passage is no longer on its page — re-quote it, or re-run the check on this question",
}


def describe(r: dict) -> list[str]:
    """`r` (from `assess_bank`) as lines for a report."""
    out: list[str] = []
    if not r["served"]:
        return out
    if not r["recorded"]:
        return [f"- no answerability record: run `simulations/check-answerable --exam …` ({r['served']} served questions)"]
    out.append(f"- {r['checked']} of {r['served']} served questions checked and current")
    if r["not_checked"]:
        out.append(f"- never checked ({len(r['not_checked'])}): " + ", ".join(r["not_checked"]))
    if r["changed"]:
        out.append(f"- changed since checked — re-run `--ids` ({len(r['changed'])}): " + ", ".join(r["changed"]))
    if r["errors"]:
        out.append(f"- the check failed — re-run ({len(r['errors'])}): " + ", ".join(r["errors"]))
    by: dict[str, list[dict]] = {}
    for item in r["open"]:
        by.setdefault(item["state"], []).append(item)
    for state in ("missing", "elsewhere", "gone"):
        items = by.get(state) or []
        if not items:
            continue
        out.append(f"- {len(items)} requirement(s) {WHY[state]}:")
        for item in items:
            where = f" (on {', '.join(item['pages'])})" if item.get("pages") else ""
            concept = f" [{item['concept']}]" if item["concept"] and state == "missing" else ""
            out.append(f"    - `{item['item']}`{concept}{where}: {item['statement'][:200]}")
    return out


# ── closing an item ────────────────────────────────────────────────────────


def find_requirement(record: dict, item: str) -> dict:
    sid, _, rid = item.partition(":")
    entry = record["questions"].get(sid)
    if not entry:
        raise ValueError(f"{sid} is not in the record")
    for req in entry.get("requirements") or []:
        if req["id"] == rid:
            return req
    raise ValueError(f"{sid} has no requirement {rid!r}")


def resolve(record: dict, exam: dict, item: str, *, note: str, page: str | None = None,
            quote: str | None = None, not_required: bool = False, run: str | None = None,
            root: Path = REPO_ROOT, today: str | None = None) -> dict:
    """Record what closed an item. A `taught` resolution must quote a passage that is on the page now (and
    says whether that page is in the question's reach); `not-required` needs a note saying why."""
    if not note or not note.strip():
        raise ValueError("a resolution needs --note: what was done, or why the item isn't required")
    req = find_requirement(record, item)
    stamp = {"note": note.strip(), "date": today or dt.date.today().isoformat()}
    if run:
        stamp["run"] = run
    if not_required:
        req["resolution"] = {"kind": "not-required", **stamp}
        return req
    pages = Pages(exam, root)
    title = pages.resolve_link(page or "")
    if not title:
        raise ValueError(f"no page {page!r} in this exam's view of the vault")
    if pages.kind[title] == "exam":
        raise ValueError("an exam page names concepts; it doesn't teach them")
    if not pages.index(title).find(quote or "")[0]:
        raise ValueError(f"the quote is not on {title!r} (at least {MIN_QUOTE_CHARS} characters, copied exactly)")
    req["resolution"] = {"kind": "taught", "page": title, "quote": quote, **stamp}
    return req


# ── re-finding a quote on an edited page ───────────────────────────────────
#
# A page rewritten in another shape keeps most of what it taught, reworded or moved, and every quote the
# record holds on it stops matching (2026-12: 2,609 items across thirteen banks). `relocate` proposes, for
# each such item, the passage on the same page closest to the lost quote. It never changes what an item
# requires and asks no model, so it opens nothing new (D31): a proposal is a candidate for `resolve`, and
# `--apply` records only those close enough to be the same sentence (the same numbers, negations and
# abbreviations, a whole quote, in reach) as one more place, which keeps the quote it replaces. It carries
# the check's judgment forward unchanged: a quote that taught its item loosely still does, reworded.

RELOCATE_APPLY = 0.9          # the least similarity `--apply` records
RELOCATE_SHOW = 0.6           # below this a page has nothing worth proposing
_NEGATIONS = re.compile(r"\b(?:not|no|never|none|neither|nor|cannot|without)\b|n't\b")
_NUMBERS = re.compile(r"(?<![a-z])\d+(?:[.,]\d+)*")
_ACRONYMS = re.compile(r"\b[A-Z][A-Z0-9]{1,}s?\b")   # CDF, ALAE, MLE, AR(2)'s AR: the terms a rewording can drop
_SENTENCE_END = re.compile(r"(?<=[.!?:;])\s+(?=[\[$*(\"“A-Z0-9])")


def _candidates(markdown: str) -> list[str]:
    """Every passage of a page a quote can be: each sentence of each line (callout markers and a callout's
    heading taken off, as `PageIndex` does), each two sentences running together, and the whole line."""
    out: list[str] = []
    seen: set[str] = set()
    for raw in body_of(_scrub_comments(markdown)).split("\n"):
        depth, line = _strip_markers(raw)
        m = _CALLOUT_HEAD.match(line) if depth else None
        if m:
            line = line[m.end():]
        line = re.sub(r"^(?:[-*+]|\d+[.)])\s+", "", line.strip())
        line = re.sub(r"\s*\{Example\}\s*$", "", line)
        if len(line) < MIN_QUOTE_CHARS:
            continue
        sentences = [s for s in _SENTENCE_END.split(line) if s.strip()]
        pieces = sentences + [" ".join(sentences[i:i + 2]) for i in range(len(sentences) - 1)] + [line]
        for p in pieces:
            p = p.strip()
            if len(p) >= MIN_QUOTE_CHARS and p not in seen:
                seen.add(p)
                out.append(p)
    return out


def _scrub_comments(md: str) -> str:
    return re.sub(r"<!--.*?-->", "", md, flags=re.S)


def _similarity(a: str, b: str) -> float:
    from difflib import SequenceMatcher
    if not a or not b or min(len(a), len(b)) / max(len(a), len(b)) < 0.4:
        return 0.0
    sm = SequenceMatcher(None, a, b, autojunk=False)
    return sm.ratio() if sm.real_quick_ratio() >= RELOCATE_SHOW and sm.quick_ratio() >= RELOCATE_SHOW else 0.0


def _plain(text: str) -> str:
    """Prose only: math and link targets out, so $A^c$ → $E^c$ or a renamed link isn't read as a lost term."""
    text = re.sub(r"\$\$.*?\$\$|\$[^$]*\$", " ", text)
    return re.sub(r"\[\[[^\]|]*\|([^\]]*)\]\]", r"\1", text)


def same_claims(old: str, new: str) -> bool:
    """Whether a passage can stand in for a lost quote unread: the same numbers and the same negations (what
    a reworded sentence can flip while staying 90% similar — "is" → "is not", 1.5 → 1.15), a whole quote
    rather than one piece of a "…"-joined one, every abbreviation it named (CDF must not become "density"), and a sentence that doesn't stop where the old one went on
    (a formula moved to the next line leaves "…an entry ratio," behind)."""
    o, n = _norm(old), _norm(new)
    if "…" in old or "..." in old:
        return False
    if re.search(r"[,:;—–-]$", n) and not re.search(r"[,:;—–-]$", o):
        return False
    if len(n) < 0.8 * len(o):
        return False
    if not set(_ACRONYMS.findall(_plain(old))) <= set(_ACRONYMS.findall(_plain(new))):
        return False
    return (sorted(_NUMBERS.findall(o)) == sorted(_NUMBERS.findall(n))
            and sorted(_NEGATIONS.findall(o)) == sorted(_NEGATIONS.findall(n)))


@dataclass
class Relocation:
    item: str
    statement: str
    page: str
    old: str
    new: str | None
    score: float
    tier: str
    safe: bool          # close enough, same numbers and negations: `--apply` records it

    def as_dict(self) -> dict:
        return {"item": self.item, "statement": self.statement, "page": self.page, "old_quote": self.old,
                "new_quote": self.new, "similarity": round(self.score, 3), "tier": self.tier, "safe": self.safe}


def relocate_bank(exam: dict, root: Path = REPO_ROOT, record: dict | None = None,
                  threshold: float = RELOCATE_APPLY) -> list[Relocation]:
    """For every requirement of a current, served question whose quotes are all gone from their pages
    (`gone`), the closest passage on those same pages now. One per item: the best score, an in-reach page
    preferred on a tie. A page deleted or out of the vault proposes nothing."""
    bank = exam.get("bank")
    record = record if record is not None else (load_record(bank) if bank else None)
    if not record:
        return []
    pages = Pages(exam, root)
    prereq = pages.prerequisite_pages()
    syllabus = set(pages.objective_concepts(pages.exam_title))
    cands: dict[str, list[tuple[str, str]]] = {}
    out: list[Relocation] = []
    for path in sorted((Path(root) / "questions" / bank).glob("*.md")):
        text = path.read_text(encoding="utf-8")
        sid = question_id(text)
        entry = record["questions"].get(sid or "")
        if not entry or not is_served(text) or entry.get("input_hash") != input_hash(text):
            continue
        where = reach(pages, question_tags(text), prereq, syllabus)
        for req in entry.get("requirements") or []:
            if requirement_state(req, pages, where)[0] != "gone":
                continue
            places = list(req.get("places") or [])
            res = req.get("resolution") or {}
            if res.get("kind") == "taught":
                places.append({"page": res.get("page"), "quote": res.get("quote")})
            best: Relocation | None = None
            for p in places:
                title = p.get("page")
                if title not in pages.paths or pages.kind[title] == "exam":
                    continue
                if title not in cands:
                    cands[title] = [(c, _norm(c)) for c in _candidates(pages.text(title))]
                old = p.get("quote") or ""
                old_n = _norm(old.replace("…", " "))
                tier = where.tier(title)
                for cand, cand_n in cands[title]:
                    s = _similarity(old_n, cand_n)
                    if s < RELOCATE_SHOW:
                        continue
                    rank = (s, TIERS.index(tier) * -1)
                    if best is None or rank > (best.score, TIERS.index(best.tier) * -1):
                        best = Relocation(f"{sid}:{req['id']}", req.get("statement", ""), title, old, cand, s,
                                          tier, False)
            if best is None:
                first = next((p for p in places if p.get("page") in pages.paths), places[0] if places else {})
                best = Relocation(f"{sid}:{req['id']}", req.get("statement", ""), first.get("page") or "",
                                  first.get("quote") or "", None, 0.0, "missing", False)
            else:
                best.safe = (best.score >= threshold and best.tier in IN_REACH and same_claims(best.old, best.new)
                             and pages.index(best.page).find(best.new)[0])
            out.append(best)
    return out


def apply_relocations(record: dict, relocations: list[Relocation], *, run: str | None = None,
                      today: str | None = None) -> int:
    """Record every safe relocation as one more place for its requirement: the page, the passage as it reads
    now, and what it replaces. Nothing already in the record changes: the check's places and any resolution,
    with its note, stay as they were, so the record still shows what was found and when."""
    n = 0
    for r in relocations:
        if not r.safe:
            continue
        req = find_requirement(record, r.item)
        place = {"page": r.page, "quote": r.new, "relocated": {
            "from": r.old, "similarity": round(r.score, 3), "date": today or dt.date.today().isoformat()}}
        if run:
            place["relocated"]["run"] = run
        req.setdefault("places", []).append(place)
        n += 1
    return n


# ── the quote guard ────────────────────────────────────────────────────────
#
# G8 is re-read in code, but `--hold` prints it as a warning, so a page edit that takes a quoted passage off
# its page passed CI unseen (2026-11: 2,536 quotes and twelve ready exams). The guard is §1.2 rule 13 as a
# check: for the study pages a change touches, every requirement that some quote held before the change must
# be held by a quote after it. What clears it is what the rule asks for — `relocate --apply`, `resolve` to the
# passage as it reads now, or `not-required` — each an edit to the record in the same PR, which the guard reads
# as it stands after the change. `lost` records a quote taken off on purpose (the page no longer teaches it);
# the item stays open for G8, so the gate still counts it.


def _page_title(rel: str, exam_title: str) -> str | None:
    """The title a path is in one exam's view of the vault (`Pages`), or None for any other file."""
    parts = rel.split("/")
    if not rel.endswith(".md"):
        return None
    if len(parts) == 1:
        return rel[:-3] if VL.is_syllabus_page(rel) else None
    if len(parts) == 2 and parts[0] in ("Concepts", "Guides"):
        return parts[1][:-3]
    if len(parts) == 3 and parts[0] == "Guides" and parts[1] == exam_title:
        return parts[2][:-3]
    return None


def _git(root: Path, *args: str) -> str:
    import subprocess
    return subprocess.run(["git", "-C", str(root), *args], check=True, capture_output=True,
                          text=True, encoding="utf-8").stdout


@dataclass
class Change:
    """What a change did to the vault's files: the paths it touched, and each one's text before it."""
    paths: set[str]
    before: Callable[[str], str | None]


def git_change(base: str, root: Path = REPO_ROOT) -> Change:
    """Everything that differs between `base`'s merge-base with HEAD and the working tree."""
    mb = _git(root, "merge-base", base, "HEAD").strip()
    paths = {p for p in _git(root, "diff", "--name-only", "--no-renames", mb).splitlines() if p}

    def before(rel: str) -> str | None:
        try:
            return _git(root, "show", f"{mb}:{rel}")
        except Exception:
            return None
    return Change(paths, before)


@dataclass
class LostQuote:
    bank: str
    item: str
    statement: str
    page: str
    quote: str


def _acknowledged(req: dict, page: str, quote: str) -> bool:
    return any(l.get("page") == page and l.get("quote") == quote for l in req.get("lost") or [])


def guard_bank(exam: dict, record: dict, change: Change, root: Path = REPO_ROOT) -> list[LostQuote]:
    """Every quote a change took off a page, of a requirement no quote holds after it. Only the questions G8
    reads (served, unchanged since checked) and only requirements a quote held before the change."""
    pages = Pages(exam, root)
    changed: dict[str, str] = {}
    for rel in sorted(change.paths):
        title = _page_title(rel, pages.exam_title)
        # A title two folders share is the one `Pages` opens; a deleted page is whichever path it had.
        if title and (pages.paths.get(title, rel) == rel):
            changed.setdefault(title, rel)
    if not changed:
        return []
    cache: dict[tuple[str, bool], PageIndex | None] = {}

    def index(title: str, after: bool) -> PageIndex | None:
        key = (title, after)
        if key not in cache:
            if title in changed and not after:
                text = change.before(changed[title])
            elif title in pages.paths and (Path(root) / pages.paths[title]).exists():
                text = pages.text(title)
            else:
                text = None
            cache[key] = PageIndex.build(text) if text is not None else None
        return cache[key]

    def held(place: dict, after: bool) -> bool:
        idx = index(place.get("page") or "", after)
        return bool(idx and idx.find(place.get("quote") or "")[0])

    out: list[LostQuote] = []
    for sid, entry in sorted(record["questions"].items()):
        places_on = [(req, p) for req in entry.get("requirements") or [] for p in _places(req)
                     if p.get("page") in changed]
        if not places_on:
            continue
        path = Path(root) / (entry.get("path") or "")
        if not entry.get("path") or not path.exists():
            continue
        text = path.read_text(encoding="utf-8")
        if not is_served(text) or entry.get("input_hash") != input_hash(text):
            continue
        for req in entry.get("requirements") or []:
            if (req.get("resolution") or {}).get("kind") == "not-required":
                continue
            places = _places(req)
            if not any(p.get("page") in changed for p in places):
                continue
            if any(held(p, True) for p in places):
                continue
            for p in places:
                if p.get("page") in changed and held(p, False) and not _acknowledged(req, p["page"], p["quote"]):
                    out.append(LostQuote(record["bank"], f"{sid}:{req['id']}", req.get("statement", ""),
                                         p["page"], p["quote"]))
    return out


def _places(req: dict) -> list[dict]:
    places = [p for p in req.get("places") or [] if p.get("page") and p.get("quote")]
    res = req.get("resolution") or {}
    if res.get("kind") == "taught" and res.get("page") and res.get("quote"):
        places.append({"page": res["page"], "quote": res["quote"]})
    return places


def guard(change: Change, root: Path = REPO_ROOT, records: dict[str, dict] | None = None) -> list[LostQuote]:
    """The guard over every bank with a record."""
    catalog = VL.load_catalog()
    if records is None:
        records = {}
        for path in sorted(RECORD_DIR.glob("*.json")):
            with open(path, encoding="utf-8") as fh:
                rec = json.load(fh)
            records[rec["bank"]] = rec
    out: list[LostQuote] = []
    for bank, record in sorted(records.items()):
        exam = next((e for e in catalog if e.get("bank") == bank), None)
        if exam:
            out.extend(guard_bank(exam, record, change, root))
    return out


def lose(record: dict, exam: dict, item: str, *, page: str, note: str, run: str | None = None,
         root: Path = REPO_ROOT, today: str | None = None) -> list[dict]:
    """Record that an edit took a requirement's quotes off `page` on purpose. Refused for a quote still on the
    page. The requirement keeps its places, so G8 still reads it as open until something closes it."""
    if not note or not note.strip():
        raise ValueError("--note: why the page no longer teaches it, and who was told")
    req = find_requirement(record, item)
    pages = Pages(exam, root)
    title = pages.resolve_link(page) or page
    gone = [p for p in _places(req) if p["page"] == title
            and not (title in pages.paths and pages.index(title).find(p["quote"])[0])]
    if not gone:
        raise ValueError(f"{item} has no quote on {title!r} that is off the page")
    stamp = {"note": note.strip(), "date": today or dt.date.today().isoformat()}
    if run:
        stamp["run"] = run
    added = []
    for p in gone:
        if not _acknowledged(req, title, p["quote"]):
            entry = {"page": title, "quote": p["quote"], **stamp}
            req.setdefault("lost", []).append(entry)
            added.append(entry)
    return added


def describe_lost(lost: list[LostQuote]) -> list[str]:
    by: dict[str, list[LostQuote]] = {}
    for q in lost:
        by.setdefault(q.page, []).append(q)
    out: list[str] = []
    for page, items in sorted(by.items()):
        banks = sorted({q.bank for q in items})
        out.append(f"\n{page}: {len(items)} quote(s) gone ({', '.join(banks)})")
        for q in items:
            out.append(f"  - `{q.item}` ({q.bank}): {q.statement[:160]}")
            out.append(f"      was: {q.quote[:200]}")
    return out


# ── rebuilding a record from a committed report ────────────────────────────


def _uncell(text: str) -> str:
    return text.replace("\\|", "|").strip()


def import_report(md: str, exam: dict, run: str, root: Path = REPO_ROOT) -> dict:
    """A record rebuilt from a run's committed `report.md`, for a run whose `results.jsonl` (never committed)
    is gone. The report prints every requirement with its status and the start of its quote; a quote cut
    short ends in "…", which `PageIndex.find` reads as a piece of the passage, so the gate re-checks it like
    any other. A gap's full wording comes from the report's gap list. Questions changed since the report was
    written get no input hash, so the gate sends them back to the check."""
    full: dict[tuple[str, str], list[tuple[str, str]]] = {}
    for m in re.finditer(r"^- `([^`]+)` \((\w+)\): (.+?)(?: — \*the locator quoted.*)?$", md, re.M):
        full.setdefault((m.group(1), m.group(2)), []).append((m.group(3).rstrip("…"), m.group(3)))
    files = {}
    bank = exam["bank"]
    for path in sorted((Path(root) / "questions" / bank).glob("*.md")):
        text = path.read_text(encoding="utf-8")
        sid = question_id(text)
        if sid:
            files[sid] = (f"questions/{bank}/{path.name}", text)
    record = new_record(exam)
    blocks = re.split(r"^<details><summary><code>", md, flags=re.M)[1:]
    for block in blocks:
        head = re.match(r"([^<]+)</code> · ([^<]+)</summary>", block)
        if not head:
            continue
        sid, verdict = head.group(1), head.group(2).strip()
        reqs = []
        for row in re.finditer(r"^\| (.+?) \| (definition|formula|procedure|fact) \| (\w+) \| (.*) \|$", block, re.M):
            statement, kind, status, where = (_uncell(row.group(1)), row.group(2), row.group(3), row.group(4))
            cut = statement.rstrip("…")
            for prefix, whole in full.get((sid, kind), []):
                if whole.startswith(cut) or prefix.startswith(cut):
                    statement = whole
                    break
            places = []
            wm = re.match(r"^(.*?)(?: \(collapsed\))?: “(.*?)…?”$", where)
            if wm and status != "missing":
                # The report escapes the quote's pipes twice (once as a quote, once in its cell).
                places.append({"page": _uncell(wm.group(1)), "quote": _uncell(_uncell(wm.group(2)))})
            reqs.append({"id": f"r{len(reqs) + 1}", "kind": kind, "statement": statement, "concept": "",
                         "status": "prerequisite" if status == "prerequisite" else status, "places": places})
        rel, text = files.get(sid, (None, None))
        record["questions"][sid] = {"path": rel, "run": run, "input_hash": input_hash(text) if text else None,
                                    "verdict": verdict, "requirements": reqs, "imported_from": "report.md"}
    # The gap list names the page each missing item belongs on — keep it as the concept.
    for m in re.finditer(r"^### (?:`Concepts/(.+?)\.md`|\*\*no page for (.+?)\*\*|\*\*(.+?)\*\*) — \d+ question",
                         md, re.M):
        concept = next(g for g in m.groups() if g)
        section = md[m.end():].split("\n### ", 1)[0].split("\n## ", 1)[0]
        for im in re.finditer(r"^- `([^`]+)` \((\w+)\): (.+?)(?: — \*the locator quoted.*)?$", section, re.M):
            entry = record["questions"].get(im.group(1))
            for req in (entry or {}).get("requirements") or []:
                if req["status"] == "missing" and req["kind"] == im.group(2) and req["statement"] == im.group(3) \
                        and not req["concept"]:
                    req["concept"] = concept
                    break
    return record


# ── CLI ────────────────────────────────────────────────────────────────────


def _exam(key: str) -> dict:
    exam = VL.exam_for_id(key, VL.load_catalog())
    if not exam or not exam.get("bank"):
        raise SystemExit(f"no exam with a question bank for {key!r} in scripts/exam_catalog.json")
    return exam


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    sub = ap.add_subparsers(dest="cmd", required=True)
    st = sub.add_parser("status", help="what G8 still needs for one exam")
    st.add_argument("--exam", required=True)
    for name in ("resolve", "not-required"):
        p = sub.add_parser(name, help="close one item: a quote on a page in reach" if name == "resolve"
                           else "close one item as not course content the vault must teach")
        p.add_argument("--exam", required=True)
        p.add_argument("--item", required=True, help="<question id>:<requirement id>, e.g. masii-2018f-q41:r1")
        p.add_argument("--note", required=True)
        p.add_argument("--run", help="the run (agent, PR) that did it")
        if name == "resolve":
            p.add_argument("--page", required=True)
            p.add_argument("--quote", required=True)
    im = sub.add_parser("import-report", help="rebuild a bank's record from a run's committed report.md")
    im.add_argument("--exam", required=True)
    im.add_argument("report")
    rl = sub.add_parser("relocate", help="propose a new quote for every item whose passage an edit moved")
    rl.add_argument("--exam", required=True)
    rl.add_argument("--apply", action="store_true",
                    help="record the safe proposals (similarity ≥ --min, in reach, same numbers and negations)")
    rl.add_argument("--min", type=float, default=RELOCATE_APPLY, help=f"least similarity --apply records "
                    f"(default {RELOCATE_APPLY}; never below {RELOCATE_SHOW + 0.2:.1f})")
    rl.add_argument("--run", help="the run (agent, PR) that did it")
    rl.add_argument("--json", metavar="PATH", help="write every proposal as JSON, for a reviewer or a locator")
    gd = sub.add_parser("guard", help="fail when a change takes a quote off a page and nothing holds its item now")
    gd.add_argument("--base", required=True, help="the ref the change is measured from (its merge-base with HEAD)")
    lo = sub.add_parser("lost", help="record that an edit took an item's quotes off a page on purpose")
    lo.add_argument("--exam", required=True)
    lo.add_argument("--item", required=True)
    lo.add_argument("--page", required=True)
    lo.add_argument("--note", required=True)
    lo.add_argument("--run")
    args = ap.parse_args(argv)

    if args.cmd == "guard":
        lost = guard(git_change(args.base))
        if not lost:
            print(f"quote guard: every quote the change touched still holds its item (against {args.base})")
            return 0
        print(f"quote guard: {len(lost)} quote(s) taken off their page, with nothing holding the item now")
        print("\n".join(describe_lost(lost)))
        print("\nRe-find them in this PR (docs/content-plan.md §1.2 rule 13):\n"
              "  answerability_lib.py relocate --exam <exam> --apply     the passage reworded, same claims\n"
              "  answerability_lib.py resolve --exam <exam> --item … --page … --quote … --note …\n"
              "  answerability_lib.py not-required --exam <exam> --item … --note …\n"
              "  answerability_lib.py lost --exam <exam> --item … --page … --note …   taken off on purpose "
              "(stays open for G8)")
        return 1

    exam = _exam(args.exam)

    if args.cmd == "lost":
        record = load_record(exam["bank"])
        if record is None:
            raise SystemExit(f"no record for {exam['bank']}")
        try:
            added = lose(record, exam, args.item, page=args.page, note=args.note, run=args.run)
        except ValueError as e:
            print(f"refused: {e}", file=sys.stderr)
            return 2
        save_record(record)
        print(f"{args.item}: {len(added)} quote(s) on {args.page} recorded as taken off; G8 still reads it as open")
        return 0

    if args.cmd == "relocate":
        threshold = max(args.min, RELOCATE_SHOW + 0.2)
        record = load_record(exam["bank"])
        if record is None:
            raise SystemExit(f"no record for {exam['bank']}: run simulations/check-answerable first")
        rels = relocate_bank(exam, record=record, threshold=threshold)
        if args.json:
            Path(args.json).write_text(json.dumps([r.as_dict() for r in rels], ensure_ascii=False, indent=1) + "\n",
                                       encoding="utf-8")
        bands = {"safe": [r for r in rels if r.safe],
                 "review": [r for r in rels if not r.safe and r.new],
                 "none": [r for r in rels if not r.new]}
        print(f"# relocate — {exam['page'][:-3]}: {len(rels)} item(s) whose quote is gone")
        print(f"- {len(bands['safe'])} safe (similarity ≥ {threshold:.2f}, in reach, same numbers and negations)")
        print(f"- {len(bands['review'])} with a closest passage to review (resolve it, or leave it for the locator)")
        print(f"- {len(bands['none'])} with nothing close on the page (the locator, or a writer)")
        for label, items in (("safe", bands["safe"]), ("review", bands["review"])):
            for r in sorted(items, key=lambda r: -r.score):
                print(f"\n[{label} {r.score:.2f}] `{r.item}` on {r.page} ({r.tier})")
                print(f"  was: {r.old[:220]}")
                print(f"  now: {r.new[:220]}")
        if args.apply:
            n = apply_relocations(record, rels, run=args.run)
            if n:
                save_record(record)
            print(f"\napplied {n}; `status --exam {args.exam}` re-reads the gate")
        return 0

    if args.cmd == "status":
        r = assess_bank(exam)
        print(f"# G8 answerability — {exam['page'][:-3]}: {'passes' if r['passes'] else 'fails'}")
        print("\n".join(describe(r)))
        return 0 if r["passes"] else 1
    if args.cmd == "import-report":
        if load_record(exam["bank"]) is not None:
            raise SystemExit(f"{record_path(exam['bank'])} exists; a report never overwrites a record")
        md = Path(args.report).read_text(encoding="utf-8")
        run = Path(args.report).resolve().parent.name
        print(f"record → {save_record(import_report(md, exam, run))}")
        return 0
    record = load_record(exam["bank"])
    if record is None:
        raise SystemExit(f"no record for {exam['bank']}: run simulations/check-answerable first")
    try:
        req = resolve(record, exam, args.item, note=args.note, page=getattr(args, "page", None),
                      quote=getattr(args, "quote", None), not_required=args.cmd == "not-required", run=args.run)
    except ValueError as e:
        print(f"refused: {e}", file=sys.stderr)
        return 2
    save_record(record)
    pages = Pages(exam)
    path = REPO_ROOT / record["questions"][args.item.partition(":")[0]]["path"]
    text = path.read_text(encoding="utf-8")
    where = reach(pages, question_tags(text), pages.prerequisite_pages(), set(pages.objective_concepts(pages.exam_title)))
    state, page = requirement_state(req, pages, where)
    print(f"{args.item}: {state}" + (f" on {page}" if page else ""))
    if state == "elsewhere":
        print("  the page is out of the question's reach — tag it on the question, or link it from a tagged page")
    return 0


if __name__ == "__main__":
    sys.exit(main())
