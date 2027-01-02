#!/usr/bin/env python3
"""
publication_readiness.py — how far each exam is from `ready`, gate by gate.

An exam leaves Beta / In Development (`quiz/src/lib/examStatus.ts`, mirrored in
`scripts/exam_catalog.json`) when a student can trust everything behind it.
This script is the one definition of "everything", so the content plan
(`docs/content-plan.md`) is measured rather than argued:

  G1 page       the exam page is `verified`
  G2 written    every link in a learning objective lands on a page, and every
                syllabus concept page is not a stub (the stub rule of
                `find_concept_gaps.py`)
  G3 specific   no concept page is linked, *under another name*, from more than
                `MAX_ITEMS` objective lines of one exam page — a link to
                *Commercial General Liability* displayed as "CGL Coverage B", "CGL
                Conditions", "CGL Who is an Insured"… sends a reader to one page
                for a dozen topics. A link whose text names its page ("Premium
                Auditing Process" → *Premium Audit*) is the objective naming its
                subject and doesn't count, nor does one that shortens it ("distributions"
                → *Probability Distributions*).
  G4 checked    every syllabus concept page is `verified`
  G5 sources    every Source Material reading has a `Resources/` page, `verified`
  G6 questions  every syllabus concept has at least one served question in the
                exam's own bank (the coverage rule of `generate_coverage_report.py`).
                Here a syllabus concept is every concept page the objectives link,
                a lead sentence's links included: what the app's syllabus counts and
                its study plan books (`syllabus_concepts`)
  G7 bank       every served question in the bank is `verified`
  G8 answerable every served question can be answered from the pages within its
                reach: checked by `simulations/check-answerable` since its text
                last changed, and every requirement its solution uses either
                quoted on a page it is tagged with, one link away, on the
                exam's own syllabus or on a prerequisite exam's page — re-read
                in code, now — or recorded as
                not required (`answerability_lib.py`, content decision D29)

A syllabus concept is a `[[link]]` inside a learning-objective callout, resolved
by `vault_links.canonical_page` — the same set the coverage report counts.

**The beta bar** (docs/content-plan.md §1.1a) is what an exam needs to leave
In Development, and it is not a subset of the eight gates:

  B1 covered    every link in the learning objectives lands on a page that isn't a
                stub, and every numbered objective links a concept or is recorded in
                `beta_requirements.json` as needing none
  B2 specific   G3
  B3 depth      every syllabus concept has `BETA_QUESTIONS` different served questions:
                a level is a point and a question answered right gives at most one, so
                Level 3 takes three
  B4 page       G1
  B5 bank       the exam has a bank and every served question in it is `verified`
  B6 critical   no syllabus concept page has an open critical finding

Its seventh part, the app's own setup (quiz builder, pace, Practice Exam shape,
track), is TypeScript, held by `quiz/src/lib/examSetup.test.ts`.

Usage:
  python3 scripts/publication_readiness.py                 # CAS exams, summary table
  python3 scripts/publication_readiness.py --body all      # every exam
  python3 scripts/publication_readiness.py --exam disc-ia  # one exam, every failing item
  python3 scripts/publication_readiness.py --json out.json
  python3 scripts/publication_readiness.py --check 5-1     # exit 1 unless every gate passes
  python3 scripts/publication_readiness.py --beta          # every in-development exam against the beta bar
  python3 scripts/publication_readiness.py --beta 6u       # one exam, every item it still needs
  python3 scripts/publication_readiness.py --check-beta 6u # exit 1 unless it passes the beta bar
  python3 scripts/publication_readiness.py --hold          # CI: every `ready` exam still holds
  python3 scripts/publication_readiness.py --hold --base origin/main   # and every promotion passes

`--hold` is the promise kept (docs/content-plan.md, Phase 1). An exam marked
`ready` has passed every gate once; the structural gates (G2 written, G3
specific, G6 questions) are a fact about the vault's pages, links and bank, so a
PR that breaks one on a ready exam fails. So is one part of G8, the **quote
guard**: a passage the answerability record quotes for a ready exam that is no
longer on its page fails the PR, which re-finds it (`answerability_lib.py
relocate`, then `resolve`) or puts it back. The rest of G8 (a reworded question
waits for the model check, which CI can't run) and the fact-check gates (G1, G4,
G5, G7) move with every edit — any edit makes a file `stale` (P4), and the record
is repaired, not authored, in CI — so they are printed as warnings, the re-check
a ready exam is now owed. A beta exam below the development → beta bar (G2, G3,
G6) is a warning too: it is the worklist, not a regression.

The beta bar is held the same way. An exam that was in development at `--base` and
isn't now must pass all of it. After that, B1 to B3 and B6 are errors if a PR breaks
them and B4 and B5 are warnings. The exams promoted before the bar existed
(`before_the_bar` in `beta_requirements.json`) keep their status: what they lack is
counted in one line, never failed.
"""

from __future__ import annotations

import argparse
import functools
import json
import os
import re
import subprocess
import sys
from collections import Counter, defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import answerability_lib as AL  # noqa: E402
import generate_coverage_report as COV  # noqa: E402
import syllabus_lib as SL  # noqa: E402
import vault_links as VL  # noqa: E402
import verify_lib as V  # noqa: E402

REPO_ROOT = Path(VL.REPO_ROOT)
STUB_WORDS = 100        # find_concept_gaps.STUB_WORDS
BETA_QUESTIONS = 3      # B3: points to Level 3, at one a question (quiz/src/lib/masteryCredit.ts)
QUOTES_SHOWN = 10       # the quote guard: lost passages listed per page
MAX_ITEMS = 2           # G3: more renamed links than this to one concept page is a catch-all

GATES = ("page", "written", "specific", "checked", "sources", "questions", "bank", "answerable")
# The gates a page, link or bank edit can break; the rest are the fact check's.
STRUCTURAL = ("written", "specific", "questions")

GATE_LABELS = {
    "page": "G1 page verified",
    "written": "G2 concepts written",
    "specific": "G3 links specific",
    "checked": "G4 concepts verified",
    "sources": "G5 sources written + verified",
    "questions": "G6 every concept has a question",
    "bank": "G7 bank verified",
    "answerable": "G8 every question answerable from its pages",
}

BETA_BAR = ("covered", "specific", "depth", "page", "bank", "critical")
# An edit makes a page or question stale by design, so these two only warn once an exam is beta.
BETA_FACT_CHECK = ("page", "bank")
BETA_LABELS = {
    "covered": "B1 concepts covered",
    "specific": "B2 links specific",
    "depth": f"B3 {BETA_QUESTIONS} questions a concept",
    "page": "B4 page verified",
    "bank": "B5 every served question verified",
    "critical": "B6 no open critical finding on a concept page",
}


def status_of(rel: str) -> str:
    path = REPO_ROOT / rel
    if not path.exists():
        return "missing"
    block = V.parse_verification(path.read_text(encoding="utf-8"))
    return (block or {}).get("status", "unverified")


def stub_reason(rel: str) -> str | None:
    """Why a concept page is a stub, or None — find_concept_gaps.find_stubs, without the inbound term."""
    _, body = SL.split_frontmatter((REPO_ROOT / rel).read_text(encoding="utf-8"))
    prose = re.sub(r"!\[\[[^\]]*\]\]", " ", body)
    words = len(re.findall(r"[A-Za-z][A-Za-z'-]*", re.sub(r"\$[^$]*\$", " x ", prose)))
    has_def = bool(re.search(r"\*\*[^*]+\*\*", body[:600]))
    if words < 40:
        return f"{words} words"
    if not has_def and words < STUB_WORDS:
        return f"{words} words, no bold definition"
    return None


IRREGULAR_STEMS = {"lives": "life"}


def _stems(text: str) -> list[str]:
    """Lower-cased words cut to a five-letter stem — "Auditing" and "Audit", "Plots" and "Plot",
    "lives" and "Life" agree."""
    words = re.sub(r"[^a-z0-9 ]+", " ", text.lower().replace("'s", "")).split()
    return [re.sub(r"s$", "", IRREGULAR_STEMS.get(w, w))[:5] for w in words]


def _expand_acronyms(display: str, page_name: str) -> str:
    """`display` with each capitalised acronym spelled out as the run of page-name words whose
    initials it is: "DB plan" for *Defined Benefit Plan* reads "Defined Benefit plan"."""
    words = re.sub(r"[^A-Za-z0-9 ]+", " ", page_name).split()

    def spell(m: re.Match) -> str:
        acronym = m.group(0)
        for i in range(len(words) - len(acronym) + 1):
            run = words[i:i + len(acronym)]
            if "".join(w[0] for w in run).upper() == acronym:
                return " ".join(run)
        return acronym
    return re.sub(r"\b[A-Z]{2,}\b", spell, display)


PREPOSITIONS = {"in", "of", "to", "for", "on", "with", "by", "from", "under", "at"}


def _shared_head(after: str, missing: set[str]) -> bool:
    """True when the text after a link coordinates it with a phrase whose last words are
    exactly `missing` — the head noun the two share: "long-term life *and health insurance*"
    says "long-term life insurance"."""
    m = re.match(r"\s*(?:and|or)\s+([^,;.:()]+)", after)
    if not m or not missing:
        return False
    words = _stems(m.group(1))
    # A parallel noun phrase: a modifier or two before the shared head, no clause of its own
    # ("and manage liquidity in fixed income portfolios" coordinates a verb, not a noun).
    if len(words) > len(missing) + 2 or set(words) & PREPOSITIONS:
        return False
    return set(words[-len(missing):]) == missing


def renamed(link: VL.Link, page_name: str, after: str = "") -> bool:
    """True when a link's text names something other than its page.

    Not renamed: text that contains the page's name ("Premium Auditing Process" names *Premium
    Audit*) or shortens it ("distributions" for *Probability Distributions*), counting a head
    noun shared with the phrase it is coordinated with (`after`, the line's text past the
    link: "long-term life and health insurance" names *Life Insurance*). Renamed: text with
    words of its own that leave part of the page's name out ("CGL Coverage B" does not name
    *Commercial General Liability*)."""
    if not link.display:
        return False
    shown = set(_stems(link.display))
    page = set(_stems(re.sub(r"\s*\([^)]*\)", "", page_name)))
    if _shared_head(after, page - shown):
        shown |= page - shown
    if page <= shown or shown <= page:
        return False
    # An acronym of the page's own name shortens it ("DB plan"), but an acronym followed by
    # words of its own still names something else ("CGL Coverage B").
    return not set(_stems(_expand_acronyms(link.display, page_name))) <= page


def unresolved_links(page: Path, vault: VL.Vault, wiki_id: str, tables: dict) -> list[str]:
    """Link targets in the learning objectives that land on no page at all."""
    missing: list[str] = []
    for s in SL.parse_exam_page(str(page)).sections:
        for line in s.lines:
            for link in VL.iter_links(line):
                name = VL.link_basename(link.target)
                if VL.canonical_page(name, vault, wiki_id, tables) or vault.exists(link.target):
                    continue
                if name not in missing:
                    missing.append(name)
    return missing


def unpointed_links(page: Path, vault: VL.Vault, wiki_id: str, tables: dict) -> dict[str, str]:
    """Objective links that only the alias table resolves, with the page each should name.
    The app fetches `Concepts/<link target>.md` and reads no table, so such a link opens nothing."""
    out: dict[str, str] = {}
    for s in SL.parse_exam_page(str(page)).sections:
        for line in s.lines:
            for link in VL.iter_links(line):
                if vault.resolve(link.target)[0] != "missing":
                    continue
                name = VL.canonical_page(VL.link_basename(link.target), vault, wiki_id, tables)
                if name:
                    out[link.target] = name
    return out


def objective_lines(page: Path, vault: VL.Vault, wiki_id: str, tables: dict) -> list[tuple[str, str, list[str], set[str]]]:
    """(section title, the objective line's text, the concept pages it links, those linked under
    another name) per numbered line."""
    exam = SL.parse_exam_page(str(page))
    out: list[tuple[str, str, list[str]]] = []
    for s in exam.sections:
        for line in s.lines:
            if not re.match(r"^\s*(\d+\.|-|\*)\s+", line):
                continue
            names: list[str] = []
            aliased: set[str] = set()
            for link in VL.iter_links(line):
                name = VL.canonical_page(VL.link_basename(link.target), vault, wiki_id, tables)
                if name and vault.is_concept(name):
                    if name not in names:
                        names.append(name)
                    after = SL.strip_links(line[line.index("]]", link.start) + 2:])
                    if renamed(link, name, after):
                        aliased.add(name)
            if names:
                out.append((s.title, SL.strip_links(line).strip(), names, aliased))
    return out


def syllabus_links(page: Path, vault: VL.Vault, wiki_id: str, tables: dict) -> list[tuple[str, str]]:
    """(the name a link is written under, the concept page it lands on) for every concept link in
    the learning objectives, numbered line or not."""
    out: list[tuple[str, str]] = []
    for s in SL.parse_exam_page(str(page)).sections:
        for line in s.lines:
            for link in VL.iter_links(line):
                raw = VL.link_basename(link.target)
                name = VL.canonical_page(raw, vault, wiki_id, tables)
                if name and vault.is_concept(name) and (raw, name) not in out:
                    out.append((raw, name))
    return out


def syllabus_concepts(page: Path, vault: VL.Vault, wiki_id: str, tables: dict) -> list[str]:
    """Every concept page the learning objectives link, numbered line or not: the set the app's
    syllabus parser counts (`parseExamSyllabus`), so the plan books and readiness scores these.
    A link in an objective's lead sentence is on the syllabus as far as the app is concerned, so
    G6 holds it to a question too (docs/study-plan-exam5-journey.md §4.2)."""
    return list(dict.fromkeys(name for _, name in syllabus_links(page, vault, wiki_id, tables)))


def served_bank(bank: str | None) -> tuple[Counter, list[str]]:
    """Concept tag counts over the questions the quiz serves, and those questions' paths."""
    counts: Counter = Counter()
    paths: list[str] = []
    if not bank:
        return counts, paths
    for path in sorted((REPO_ROOT / "questions" / bank).glob("*.md")):
        tags = COV.question_concepts(path)
        if tags is None:
            continue
        counts.update(tags)
        paths.append(f"questions/{bank}/{path.name}")
    return counts, paths


def bank_label(exam: dict) -> str:
    """The label an exam's questions carry in `exam:`; an exam with no bank yet goes by its id."""
    for path in sorted((REPO_ROOT / "questions" / exam["bank"]).glob("*.md")) if exam.get("bank") else []:
        if m := re.search(r'^exam:\s*"?([^"\n]+)', path.read_text(encoding="utf-8"), re.M):
            return m.group(1).strip()
    return f"Exam {exam['exam_id']}"


@functools.cache
def question_paths() -> dict[str, Path]:
    """Every question's file by its `id:`, which an older file's name doesn't always repeat."""
    out: dict[str, Path] = {}
    for path in sorted((REPO_ROOT / "questions").glob("*/*.md")):
        with path.open(encoding="utf-8") as f:
            head = f.read(400)
        if m := re.search(r'^id:\s*"?([^"\n]+)', head, re.M):
            out[m.group(1).strip()] = path
    return out


def shared_bank(exam: dict) -> tuple[Counter, list[str]]:
    """What other exams' questions add to this one (scripts/shared_questions.json, D54):
    concept counts, and the paths of the questions served."""
    entries = json.loads((REPO_ROOT / "scripts/shared_questions.json").read_text(encoding="utf-8"))["exams"].get(bank_label(exam), {})
    counts: Counter = Counter()
    paths: list[str] = []
    for qid, entry in entries.items():
        path = question_paths().get(qid)
        if path is None or COV.question_concepts(path) is None:
            continue
        counts.update({c.lower() for c in entry["concepts"]})
        paths.append(str(path.relative_to(REPO_ROOT)))
    return counts, paths


def assess(exam: dict, vault: VL.Vault, tables: dict) -> dict:
    page = REPO_ROOT / exam["page"]
    wiki_id = exam["wiki_id"]
    lines = objective_lines(page, vault, wiki_id, tables)
    concepts: list[str] = []
    items: dict[str, list[str]] = defaultdict(list)
    for _, text, names, aliased in lines:
        for n in names:
            if n not in concepts:
                concepts.append(n)
        for n in aliased:
            items[n].append(text)

    counts, bank_paths = served_bank(exam.get("bank"))
    rel = {c: vault.by_name[c] for c in concepts}

    stubs = {c: r for c in concepts if (r := stub_reason(rel[c]))}
    stubs.update({name: "no page" for name in unresolved_links(page, vault, wiki_id, tables)})
    catch_alls = {c: ts for c, ts in items.items() if len(ts) > MAX_ITEMS}
    unchecked = {c: s for c in concepts if (s := status_of(rel[c])) != "verified"}
    no_question = [c for c in syllabus_concepts(page, vault, wiki_id, tables) if counts[c.lower()] == 0]

    sources: dict[str, str] = {}
    for _, link, _ in SL.source_entries(SL.parse_exam_page(str(page))):
        how, path = vault.resolve(link.target)
        sources[VL.link_basename(link.target)] = status_of(path) if path else "missing"
    bad_sources = {s: st for s, st in sources.items() if st != "verified"}
    bank_status = Counter(status_of(p) for p in bank_paths)

    answerable = AL.assess_bank(exam, REPO_ROOT)
    page_status = status_of(exam["page"])
    failing = {
        "page": page_status != "verified",
        "written": bool(stubs),
        "specific": bool(catch_alls),
        "checked": bool(unchecked),
        "sources": bool(bad_sources),
        "questions": bool(no_question),
        "bank": bool(bank_paths) and bank_status["verified"] < len(bank_paths),
        "answerable": not answerable["passes"],
    }
    return {
        "exam": exam["page"][:-3],
        "wiki_id": wiki_id,
        "status": exam["status"],
        "bank": exam.get("bank"),
        "page_status": page_status,
        "concepts": len(concepts),
        "stubs": stubs,
        "catch_alls": catch_alls,
        "unchecked": unchecked,
        "no_question": no_question,
        "sources": sources,
        "bad_sources": bad_sources,
        "bank_served": len(bank_paths),
        "bank_status": dict(bank_status),
        "answerability": answerable,
        "failing": failing,
        "ready": not any(failing.values()),
    }


def unlinked_objectives(page: Path, needs_none: list[str]) -> list[str]:
    """Numbered objectives with no link in their words, sub-items or *Key concepts:* line, less
    those recorded as needing no concept."""
    recorded = set(needs_none)
    return [text for s in SL.parse_exam_page(str(page)).sections for o in s.objectives
            if not any(list(VL.iter_links(l)) for l in o.all_lines())
            and (text := o.text.strip()) not in recorded]


def open_critical(rel: str) -> int:
    block = V.parse_verification((REPO_ROOT / rel).read_text(encoding="utf-8")) or {}
    return int(block.get("open_critical") or 0)


def assess_beta(exam: dict, vault: VL.Vault, tables: dict, record: dict) -> dict:
    """What an exam still needs under the beta bar, item by item."""
    page, wiki_id = REPO_ROOT / exam["page"], exam["wiki_id"]
    concepts = syllabus_concepts(page, vault, wiki_id, tables)
    rel = {c: vault.by_name[c] for c in concepts}
    stubs = {name: "no page" for name in unresolved_links(page, vault, wiki_id, tables)}
    stubs.update({c: why for c in concepts if (why := stub_reason(rel[c]))})
    stubs.update({t: f"link not pointed at its page, {n}" for t, n in unpointed_links(page, vault, wiki_id, tables).items()})
    unlinked = unlinked_objectives(page, record["needs_no_concept"].get(wiki_id, []))

    renamed_on: dict[str, list[str]] = defaultdict(list)
    for _, text, _, aliased in objective_lines(page, vault, wiki_id, tables):
        for n in aliased:
            renamed_on[n].append(text)
    catch_alls = {c: ts for c, ts in renamed_on.items() if len(ts) > MAX_ITEMS}

    counts, bank_paths = served_bank(exam.get("bank"))
    lent, lent_paths = shared_bank(exam)
    counts, bank_paths = counts + lent, bank_paths + lent_paths
    # A concept with no page yet has no questions either; it is B1's until it is written.
    short = {c: counts[c.lower()] for c in concepts if counts[c.lower()] < BETA_QUESTIONS}
    bank_status = Counter(status_of(p) for p in bank_paths)
    critical = {c: n for c in concepts if (n := open_critical(rel[c]))}
    page_status = status_of(exam["page"])
    failing = {
        "covered": bool(stubs or unlinked),
        "specific": bool(catch_alls),
        "depth": bool(short),
        "page": page_status != "verified",
        "bank": bank_status["verified"] < len(bank_paths) or not bank_paths,
        "critical": bool(critical),
    }
    return {
        "exam": exam["page"][:-3], "wiki_id": wiki_id, "status": exam["status"],
        "concepts": len(concepts), "stubs": stubs, "unlinked": unlinked, "catch_alls": catch_alls,
        "short": short, "questions_needed": sum(BETA_QUESTIONS - n for n in short.values()),
        "bank_served": len(bank_paths), "bank_status": dict(bank_status),
        "page_status": page_status, "critical": critical,
        "failing": failing, "passes": not any(failing.values()),
    }


def beta_table(results: list[dict]) -> str:
    rows = [
        "| Exam | Missing / stub pages | Unlinked objectives | Catch-alls | Concepts | Short of "
        f"{BETA_QUESTIONS} questions | Bank verified | Page | Passed |",
        "|---|---:|---:|---:|---:|---:|---|---|---:|",
    ]
    for r in results:
        bank = f"{r['bank_status'].get('verified', 0)} / {r['bank_served']}" if r["bank_served"] else "no bank"
        rows.append(f"| {r['exam']} | {len(r['stubs'])} | {len(r['unlinked'])} | {len(r['catch_alls'])} "
                    f"| {r['concepts']} | {len(r['short'])} | {bank} | {r['page_status']} "
                    f"| {sum(not v for v in r['failing'].values())} / {len(BETA_BAR)} |")
    return "\n".join(rows)


def beta_detail(r: dict) -> str:
    out = [f"# {r['exam']} — {r['status']}, against the beta bar", ""]
    out += [f"- [{' ' if r['failing'][g] else 'x'}] {BETA_LABELS[g]}" for g in BETA_BAR]
    out.append("")
    if r["stubs"]:
        out += [f"## B1 missing pages and stubs ({len(r['stubs'])})",
                *[f"- {c} ({why})" for c, why in r["stubs"].items()], ""]
    if r["unlinked"]:
        out += [f"## B1 objectives that link no concept ({len(r['unlinked'])})", *[f"- {t}" for t in r["unlinked"]], ""]
    if r["catch_alls"]:
        out.append("## B2 catch-all links")
        for c, ts in sorted(r["catch_alls"].items(), key=lambda kv: -len(kv[1])):
            out += [f"- **{c}**, renamed, on {len(ts)} objective lines:", *[f"    - {t}" for t in ts]]
        out.append("")
    if r["failing"]["depth"]:
        out += [f"## B3 concepts short of {BETA_QUESTIONS} questions ({len(r['short'])}, {r['questions_needed']} to add)",
                *[f"- {c}: {n}" for c, n in sorted(r["short"].items(), key=lambda kv: (kv[1], kv[0]))], ""]
    if r["failing"]["page"]:
        out += ["## B4 page", f"- {r['page_status']}", ""]
    if r["failing"]["bank"]:
        out += ["## B5 bank", *([f"- {s}: {n}" for s, n in sorted(r["bank_status"].items())] or ["- no bank"]), ""]
    if r["critical"]:
        out += ["## B6 open critical findings", *[f"- {c}: {n}" for c, n in r["critical"].items()], ""]
    return "\n".join(out)


def load_beta_record() -> dict:
    return json.loads((REPO_ROOT / "scripts/beta_requirements.json").read_text(encoding="utf-8"))


def promoted_since(base: str, catalog: list[dict]) -> set[str]:
    """The wiki ids of exams in development in `base`'s catalogue (or not in it) and not now."""
    shown = subprocess.run(["git", "show", f"{base}:scripts/exam_catalog.json"], cwd=REPO_ROOT,
                           capture_output=True, text=True, check=True).stdout
    before = {e["wiki_id"]: e["status"] for e in json.loads(shown)["exams"]}
    return {e["wiki_id"] for e in catalog
            if e["status"] != "development" and before.get(e["wiki_id"], "development") == "development"}


def hold_beta(results: list[dict], promoted: set[str], before_the_bar: set[str]) -> tuple[list[str], list[str]]:
    """Errors and warnings from the beta bar, for `--hold`."""
    errors: list[str] = []
    warnings: list[str] = []
    for r in results:
        if r["status"] == "development":
            continue
        failing = [g for g in BETA_BAR if r["failing"][g]]
        more = f"(--beta {r['wiki_id']} lists the items)"
        if r["wiki_id"] in promoted:
            errors += [f"{r['exam']} can't leave development: fails {BETA_LABELS[g]} {more}" for g in failing]
        elif r["wiki_id"] in before_the_bar:
            if failing:
                warnings.append(f"{r['exam']} was promoted before the beta bar and lacks "
                                f"{', '.join(BETA_LABELS[g] for g in failing)} {more}")
        else:
            for g in failing:
                (warnings if g in BETA_FACT_CHECK else errors).append(f"{r['exam']} no longer passes {BETA_LABELS[g]} {more}")
    return errors, warnings


def summary_table(results: list[dict]) -> str:
    rows = [
        "| Exam | Status | Page | Concepts | Missing / stub | Catch-alls | Unverified concepts | Concepts w/o question "
        "| Sources not verified | Bank verified | Answerable | Gates passed |",
        "|---|---|---|---:|---:|---:|---:|---:|---:|---|---|---:|",
    ]
    for r in results:
        served = r["bank_served"]
        bank = f"{r['bank_status'].get('verified', 0)} / {served}" if served else "no bank"
        passed = sum(not v for v in r["failing"].values())
        a = r["answerability"]
        if not served:
            answerable = "no bank"
        elif not a["recorded"]:
            answerable = "not run"
        else:
            open_questions = len({i["question"] for i in a["open"]})
            answerable = f"{a['checked'] - open_questions} / {a['served']}"
        rows.append(
            f"| {r['exam']} | {r['status']} | {r['page_status']} | {r['concepts']} | {len(r['stubs'])} "
            f"| {len(r['catch_alls'])} | {len(r['unchecked'])} | {len(r['no_question'])} "
            f"| {len(r['bad_sources'])} / {len(r['sources'])} | {bank} | {answerable} | {passed} / {len(GATES)} |"
        )
    return "\n".join(rows)


def detail(r: dict) -> str:
    out = [f"# {r['exam']} — {r['status']}", ""]
    for g in GATES:
        out.append(f"- [{' ' if r['failing'][g] else 'x'}] {GATE_LABELS[g]}")
    out.append("")
    if r["stubs"]:
        out += ["## G2 missing pages and stubs", *[f"- {c} ({why})" for c, why in r["stubs"].items()], ""]
    if r["catch_alls"]:
        out.append("## G3 catch-all links")
        for c, ts in sorted(r["catch_alls"].items(), key=lambda kv: -len(kv[1])):
            out.append(f"- **{c}** stands in, renamed, for {len(ts)} objective lines:")
            out += [f"    - {t}" for t in ts]
        out.append("")
    if r["unchecked"]:
        by: dict[str, list[str]] = defaultdict(list)
        for c, s in r["unchecked"].items():
            by[s].append(c)
        out.append("## G4 concepts not verified")
        for s, cs in sorted(by.items()):
            out.append(f"- {s} ({len(cs)}): " + ", ".join(sorted(cs)))
        out.append("")
    if r["bad_sources"]:
        out += ["## G5 sources", *[f"- {s}: {st}" for s, st in r["bad_sources"].items()], ""]
    if r["no_question"]:
        out += [f"## G6 concepts with no question ({len(r['no_question'])})", *[f"- {c}" for c in r["no_question"]], ""]
    if r["failing"]["bank"]:
        out += ["## G7 bank", *[f"- {s}: {n}" for s, n in sorted(r["bank_status"].items())], ""]
    if r["failing"]["answerable"]:
        out += ["## G8 answerability", *AL.describe(r["answerability"]), ""]
    return "\n".join(out)


def lost_quotes(r: dict) -> list[str]:
    """The quote guard's error for one ready exam, as at most one message: each passage its answerability
    record quotes that no page holds any more, by the page it was on, and how to close it."""
    gone = [i for i in (r.get("answerability") or {}).get("open") or [] if i["state"] == "gone"]
    if not gone:
        return []
    by: dict[str, list[dict]] = defaultdict(list)
    for item in gone:
        by[item["lost"][0]["page"]].append(item)
    out = [f"{r['exam']} is ready but {len(gone)} passage(s) its questions rely on are no longer on their page:"]
    for page, items in sorted(by.items()):
        out.append(f"  {page}")
        for item in items[:QUOTES_SHOWN]:
            quote = " ".join(item["lost"][0]["quote"].split())
            out.append(f"    {item['item']}: “{quote[:160]}{'…' if len(quote) > 160 else ''}”")
        if len(items) > QUOTES_SHOWN:
            out.append(f"    and {len(items) - QUOTES_SHOWN} more")
    cli = "python3 scripts/answerability_lib.py"
    out += ["  Put the passage back, or find it again in this PR:",
            f"    {cli} relocate --exam {r['wiki_id']} --apply   # records the safe ones, lists the rest",
            f"    {cli} resolve --exam {r['wiki_id']} --item <item> --page <page> --quote <passage> --note <why>"]
    return ["\n".join(out)]


def hold(results: list[dict]) -> tuple[list[str], list[str]]:
    """Errors (a ready exam failing a structural gate, or the quote guard) and warnings, for `--hold`."""
    errors: list[str] = []
    warnings: list[str] = []
    for r in results:
        failing = [g for g in GATES if r["failing"][g]]
        if r["status"] == "ready":
            lost = lost_quotes(r)
            errors += lost
            a = r.get("answerability") or {}
            if lost and not (a["not_checked"] or a["changed"] or a["errors"]
                             or any(i["state"] != "gone" for i in a["open"])):
                failing.remove("answerable")    # the error says all of it
            for g in failing:
                (errors if g in STRUCTURAL else warnings).append(
                    f"{r['exam']} is ready but fails {GATE_LABELS[g]} (--exam {r['wiki_id']} lists the items)")
        elif r["status"] == "beta":
            for g in failing:
                if g in STRUCTURAL:
                    warnings.append(f"{r['exam']} is beta but fails {GATE_LABELS[g]}")
    return errors, warnings


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--body", default="CAS", help="CAS (default), SOA or all")
    ap.add_argument("--exam", help="one exam (wiki id, exam id, bank or page): print every failing item")
    ap.add_argument("--check", metavar="EXAM", help="exit 1 unless EXAM passes every gate")
    ap.add_argument("--json", metavar="PATH", help="write the full assessment as JSON")
    ap.add_argument("--hold", action="store_true",
                    help="exit 1 if a ready exam fails a structural gate (G2, G3, G6) or has lost a passage its "
                         "answerability record quotes; warn on the rest")
    ap.add_argument("--base", metavar="REF",
                    help="with --hold: an exam in development at this git ref and not now must pass the beta bar")
    ap.add_argument("--beta", metavar="EXAM", nargs="?", const="all",
                    help="the beta bar: one exam's list, or a table of every in-development exam")
    ap.add_argument("--check-beta", metavar="EXAM", help="exit 1 unless EXAM passes the beta bar")
    ap.add_argument("--syllabus-concepts", action="store_true",
                    help="print each exam page's syllabus concepts, the set G6 reads, as JSON: the name "
                         "each is linked under and the concept page it lands on "
                         "(quiz/src/lib/syllabusAgreement.test.ts holds the app to it)")
    args = ap.parse_args()

    vault, tables, catalog = VL.Vault(), VL.load_aliases(), VL.load_catalog()
    if args.syllabus_concepts:
        print(json.dumps({e["page"]: dict(syllabus_links(REPO_ROOT / e["page"], vault, e["wiki_id"], tables))
                          for e in catalog if (REPO_ROOT / e["page"]).exists()}, indent=1))
        return 0
    record = load_beta_record()
    beta_key = args.check_beta or args.beta
    if beta_key == "all" and not args.check_beta:
        results = [assess_beta(e, vault, tables, record) for e in catalog
                   if e["status"] == "development" and (REPO_ROOT / e["page"]).exists()]
        print(beta_table(sorted(results, key=lambda r: (len(r["stubs"]), r["questions_needed"]))))
        if args.json:
            Path(args.json).write_text(json.dumps(results, indent=1), encoding="utf-8")
        return 0
    if beta_key:
        exam = VL.exam_for_id(beta_key, catalog)
        if not exam:
            print(f"no exam {beta_key!r} in scripts/exam_catalog.json", file=sys.stderr)
            return 2
        r = assess_beta(exam, vault, tables, record)
        print(beta_detail(r))
        return 1 if args.check_beta and not r["passes"] else 0
    key = args.exam or args.check
    if key:
        exam = VL.exam_for_id(key, catalog)
        if not exam:
            print(f"no exam {key!r} in scripts/exam_catalog.json", file=sys.stderr)
            return 2
        r = assess(exam, vault, tables)
        print(detail(r))
        return 1 if args.check and not r["ready"] else 0

    if args.hold:
        results = [assess(e, vault, tables) for e in catalog if (REPO_ROOT / e["page"]).exists()]
        errors, warnings = hold(results)
        beta = [assess_beta(e, vault, tables, record) for e in catalog
                if e["status"] != "development" and (REPO_ROOT / e["page"]).exists()]
        promoted = promoted_since(args.base, catalog) if args.base else set()
        beta_errors, beta_warnings = hold_beta(beta, promoted, set(record["before_the_bar"]))
        errors, warnings = errors + beta_errors, warnings + beta_warnings
        for w in warnings:
            print(f"warning: {w}")
        for e in errors:
            print(f"error: {e}")
        ready = sum(r["status"] == "ready" for r in results)
        print(f"hold: {ready} ready exam(s), {len(errors)} error(s), {len(warnings)} warning(s)")
        return 1 if errors else 0

    exams = [e for e in catalog if args.body.lower() == "all" or e["body"] == args.body.upper()]
    results = [assess(e, vault, tables) for e in exams if (REPO_ROOT / e["page"]).exists()]
    print(summary_table(results))
    if args.json:
        with open(args.json, "w", encoding="utf-8") as fh:
            json.dump(results, fh, indent=1)
    return 0


if __name__ == "__main__":
    sys.exit(main())
