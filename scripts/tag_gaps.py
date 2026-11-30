#!/usr/bin/env python3
"""
tag_gaps.py — concepts a question tests but doesn't tag, and tags no evidence supports.

docs/tagging-gaps-plan.md, Phase 0. A question's `wiki_link:` decides which questions a concept's
Practice draws, which concepts a right answer levels up and what coverage counts. Nothing has ever
held the tags to what the solution does: p-424 works ${}_4P_2$ and p-389 counts derangements of 4!,
and neither is tagged *Permutation*; p-185, which is, works a combination.

This reads the answerability records (`simulations/answerability/<bank>.json`, written by
`./check-answerable`): for every served question, the requirements its official solution uses, each
with a free-text `concept` and the passages, checked in code, that teach it. Two channels of evidence
come out of them:

  A1  **named** — a requirement's `concept` resolved to a concept page (`vault_links.canonical_page`,
      then the name's singular, then each part of a compound name: "Counting Principles and
      Permutations"). A name that resolves only once its leading words are dropped ("Circular
      Permutations" → *Permutation*) is a **head** match: weaker, and the full name goes on the gap
      list (decision T3: tag the nearest page and list the missing one).
  A2  **quoted** — a page holding a passage the check quoted for a requirement, the quote still on
      the page now.

Each untagged (question, page) pair with evidence is a candidate, in a band:

  propose  named; or a head match with a quote; or quoted for two requirements no tagged page
           teaches. In Phase 1's blind review of 100 such rows on Exam P (clear and likely then, which
           scored the same), none was wrong: two thirds were the question's own concept and the rest
           a concept used in passing, nearly always one of the general pages below.
  general  the same evidence, on a page `scripts/tag_gaps_broad.json` lists as `general`: a tool most
           questions use in passing (*Expected Value*, *Independent Events*). Two thirds of these were
           in passing in the review, so each needs a person to say whether the question is about it.
  weak     anything else. In the review a third were right and a third wrong: never applied.
  broad   a page listed in `scripts/tag_gaps_broad.json`: a page about a whole field (*Probability*,
          *Random Variable*). Decision T2: a broad page is tagged only where the question is
          specifically about it, which a person decides, so it is never proposed; the question's
          narrower pages are. The report lists the pages evidence points at on more than
          `FREQUENT_SHARE` of a bank's questions, as candidates for that list.

A tag with no requirement naming or quoting its page is **unsupported**. Phase 1 found 47 of 50
such tags right or close, so the list is not a removal list; it waits for the text channel (Phase 2).
A tag on a **broad** page is listed too (decision T2: it belongs only where the question is about
that page), as the wrong-tag review's starting point.

A record entry checked against an earlier text of the question (`input_hash`) is skipped, and said
so. The script edits nothing; it writes `.tag-gaps/<bank>.json` and `.tag-gaps/<bank>.md`.

Usage (repo root; standard library only):
  python3 scripts/tag_gaps.py report --exam P            # one exam
  python3 scripts/tag_gaps.py report --all               # every bank with a record
  python3 scripts/tag_gaps.py show --exam P --question p-424
  python3 scripts/tag_gaps.py sample --exam P --per-band 50 --out .tag-gaps/review/exam-p.json
  python3 scripts/tag_gaps.py score .tag-gaps/review/exam-p.json

`sample` draws a blind review set (Phase 1): rows from every band and from the unsupported tags,
shuffled, each only a question and a page, so a reviewer judges "does this question test this
concept?" without seeing why it was proposed. Each row gets a `verdict` (`yes`, `no`, or `partial`
for a step the question uses but isn't about) and a `note`. `score` reads the verdicts back against
the hidden bands and evidence: precision per band and per evidence pattern.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from collections import Counter, defaultdict
from dataclasses import dataclass, field
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import answerability_lib as AL  # noqa: E402
import vault_links as VL  # noqa: E402

OUT_DIR = AL.REPO_ROOT / ".tag-gaps"
BROAD_FILE = Path(__file__).resolve().parent / "tag_gaps_broad.json"
FREQUENT_SHARE = 0.10     # the report lists pages with evidence on more than this share of a bank's questions
BANDS = ("propose", "general", "weak", "broad")
_SPLIT = re.compile(r"\s*(?:,|;|/|&|\band\b|\bvs\.?\b|\bversus\b|\(|\))\s*", re.I)


# ── names to pages ──────────────────────────────────────────────────────────


def _singulars(word: str) -> list[str]:
    w = word
    out: list[str] = []
    if re.search(r"[^aeiou]ies$", w, re.I):
        out.append(w[:-3] + "y")
    if re.search(r"(ss|x|ch|sh)es$", w, re.I):
        out.append(w[:-2])
    if re.search(r"[^siu]s$", w, re.I):       # not "Analysis", "Bonus", "Loss"
        out.append(w[:-1])
    return out


def _variants(name: str) -> list[str]:
    """The name, then the name with its last word singular."""
    name = re.sub(r"\s+", " ", name).strip()
    if not name:
        return []
    words = name.split(" ")
    return [name] + [" ".join(words[:-1] + [s]) for s in _singulars(words[-1])]


class Resolver:
    """A requirement's free-text concept name → the concept pages it means, as `(page, how)`."""

    def __init__(self, pages: AL.Pages):
        self.pages = pages
        self._cache: dict[str, tuple[list[tuple[str, str]], bool]] = {}

    def _one(self, name: str) -> str | None:
        for v in _variants(name):
            page = VL.canonical_page(v, self.pages.vault, self.pages.wiki_id, self.pages.aliases)
            if page and self.pages.kind.get(page) == "concept":
                return page
        return None

    def resolve(self, name: str) -> tuple[list[tuple[str, str]], bool]:
        """(matches, whether the name as a whole names a page). `how` is `named` or `head`."""
        key = name.strip()
        if key in self._cache:
            return self._cache[key]
        out: list[tuple[str, str]] = []
        whole = self._one(key)
        if whole:
            out.append((whole, "named"))
        else:
            parts = [p for p in _SPLIT.split(key) if p and p.strip()]
            for part in parts if len(parts) > 1 else []:
                page = self._one(part)
                if page and (page, "named") not in out:
                    out.append((page, "named"))
            if not out:
                for part in parts or [key]:
                    words = part.split()
                    for i in range(1, len(words)):
                        page = self._one(" ".join(words[i:]))
                        if page:
                            if (page, "head") not in out:
                                out.append((page, "head"))
                            break
        result = (out, whole is not None or any(h == "named" for _, h in out))
        self._cache[key] = result
        return result


# ── one bank ────────────────────────────────────────────────────────────────


@dataclass
class Evidence:
    req: str
    channel: str              # named | head | quoted
    statement: str
    concept: str
    quote: str | None = None


@dataclass
class Candidate:
    question: str
    path: str
    page: str
    evidence: list[Evidence] = field(default_factory=list)
    uncovered: set[str] = field(default_factory=set)   # requirements no tagged page teaches
    band: str = "weak"

    def counts(self) -> tuple[int, int, int]:
        named = {e.req for e in self.evidence if e.channel == "named"}
        head = {e.req for e in self.evidence if e.channel == "head"}
        quoted = {e.req for e in self.evidence if e.channel == "quoted"}
        return len(named), len(head), len(quoted)


def classify(c: Candidate, kind: str | None = None) -> str:
    """The band; `kind` is `broad` or `general` for a page on those lists."""
    named, head, quoted = c.counts()
    if kind == "broad":
        return "broad"
    quoted_uncovered = {e.req for e in c.evidence if e.channel == "quoted" and e.req in c.uncovered}
    if not (named or (head and quoted) or len(quoted_uncovered) >= 2):
        return "weak"
    return "general" if kind == "general" else "propose"


def page_lists(path: Path = BROAD_FILE) -> dict[str, set[str]]:
    data = json.loads(path.read_text(encoding="utf-8"))
    return {"broad": set(data["pages"]), "general": set(data.get("general", []))}


def broad_pages(path: Path = BROAD_FILE) -> set[str]:
    return page_lists(path)["broad"]


def analyse(exam: dict, root: Path = AL.REPO_ROOT, record: dict | None = None) -> dict:
    bank = exam["bank"]
    record = record if record is not None else AL.load_record(bank)
    out = {"exam": exam["page"][:-3], "bank": bank, "recorded": record is not None, "questions": 0,
           "stale": [], "not_checked": [], "candidates": [], "unsupported": [], "broad_tags": [], "gaps": [],
           "frequent_pages": []}
    if record is None:
        return out
    pages = AL.Pages(exam, root)
    res = Resolver(pages)
    prereq = pages.prerequisite_pages()
    syllabus = set(pages.objective_concepts(pages.exam_title))

    per_q: dict[str, dict[str, Candidate]] = {}
    support: dict[str, dict[str, list[Evidence]]] = {}
    gaps: dict[str, dict] = {}
    seen_on: Counter = Counter()
    files = sorted((Path(root) / "questions" / bank).glob("*.md"))
    for path in files:
        text = path.read_text(encoding="utf-8")
        sid = AL.question_id(text)
        if not sid or not AL.is_served(text):
            continue
        rel = f"questions/{bank}/{path.name}"
        entry = record["questions"].get(sid)
        if not entry:
            out["not_checked"].append(sid)
            continue
        if entry.get("input_hash") != AL.input_hash(text):
            out["stale"].append(sid)
            continue
        out["questions"] += 1
        where = AL.reach(pages, AL.question_tags(text), prereq, syllabus)
        tagged = set(where.tagged)
        cands: dict[str, Candidate] = {}
        sup: dict[str, list[Evidence]] = {t: [] for t in where.tagged}
        touched: set[str] = set()

        def add(page: str, ev: Evidence, covered: bool) -> None:
            touched.add(page)
            if page in tagged:
                sup[page].append(ev)
                return
            c = cands.setdefault(page, Candidate(sid, rel, page))
            c.evidence.append(ev)
            if not covered:
                c.uncovered.add(ev.req)

        for req in entry.get("requirements") or []:
            if (req.get("resolution") or {}).get("kind") == "not-required":
                continue
            state, _ = AL.requirement_state(req, pages, where)
            covered = state == "tagged"
            name = (req.get("concept") or "").strip()
            if name:
                matches, whole = res.resolve(name)
                for page, how in matches:
                    add(page, Evidence(req["id"], how, req["statement"], name), covered)
                if not whole:
                    g = gaps.setdefault(VL.normalize_term(_variants(name)[-1]),
                                        {"concept": name, "questions": [], "nearest": Counter()})
                    if sid not in g["questions"]:
                        g["questions"].append(sid)
                    for page, _ in matches:
                        g["nearest"][page] += 1
                    for p in req.get("places") or []:
                        if p.get("page") in pages.paths and pages.kind[p["page"]] == "concept":
                            g["nearest"][p["page"]] += 1
            for p in req.get("places") or []:
                page = p.get("page")
                if page not in pages.paths or pages.kind[page] != "concept":
                    continue
                if not pages.index(page).find(p.get("quote") or "")[0]:
                    continue
                add(page, Evidence(req["id"], "quoted", req["statement"], name, p.get("quote")), covered)
        for page in touched:
            seen_on[page] += 1
        per_q[sid] = cands
        support[sid] = {"path": rel, "tags": sup, "requirements": len(entry.get("requirements") or [])}

    n = max(out["questions"], 1)
    lists = page_lists()
    broad, general = lists["broad"], lists["general"]
    out["frequent_pages"] = sorted(({"page": p, "share": round(k / n, 3), "broad": p in broad}
                                    for p, k in seen_on.items() if k / n > FREQUENT_SHARE),
                                   key=lambda d: -d["share"])
    for sid, cands in per_q.items():
        for c in cands.values():
            c.band = classify(c, "broad" if c.page in broad else "general" if c.page in general else None)
            named, head, quoted = c.counts()
            out["candidates"].append({
                "question": sid, "path": c.path, "page": c.page, "band": c.band,
                "named": named, "head": head, "quoted": quoted, "uncovered": len(c.uncovered),
                "evidence": [{k: v for k, v in e.__dict__.items() if v is not None} for e in c.evidence],
            })
    for sid, s in support.items():
        for page in s["tags"]:
            if page in broad:
                out["broad_tags"].append({"question": sid, "path": s["path"], "page": page})
        if not s["requirements"]:
            continue
        for page, evs in s["tags"].items():
            if not evs:
                out["unsupported"].append({"question": sid, "path": s["path"], "page": page,
                                           "broad": page in broad})
    for g in gaps.values():
        out["gaps"].append({"concept": g["concept"], "questions": sorted(g["questions"]),
                            "nearest": [p for p, _ in g["nearest"].most_common(3)]})
    order = {b: i for i, b in enumerate(BANDS)}
    out["candidates"].sort(key=lambda d: (order[d["band"]], -(d["named"] * 2 + d["quoted"]), d["question"]))
    out["unsupported"].sort(key=lambda d: (d["broad"], d["question"]))
    out["gaps"].sort(key=lambda d: (-len(d["questions"]), d["concept"].lower()))
    return out


# ── the report ──────────────────────────────────────────────────────────────


def summary(r: dict) -> dict:
    bands = Counter(c["band"] for c in r["candidates"])
    return {"questions": r["questions"], **{b: bands.get(b, 0) for b in BANDS},
            "questions_with_propose": len({c["question"] for c in r["candidates"] if c["band"] == "propose"}),
            "unsupported": len(r["unsupported"]), "broad_tags": len(r["broad_tags"]), "gaps": len(r["gaps"]), "stale": len(r["stale"]),
            "not_checked": len(r["not_checked"])}


def _cell(s: str, n: int = 140) -> str:
    s = re.sub(r"\s+", " ", s or "").replace("|", "\\|")
    return s if len(s) <= n else s[: n - 1] + "…"


def markdown(r: dict) -> str:
    s = summary(r)
    lines = [f"# Tagging gaps: {r['exam']} (`{r['bank']}`)", "",
             "Generated by `scripts/tag_gaps.py` from the answerability record "
             f"(`simulations/answerability/{r['bank']}.json`). Nothing here has been applied. "
             "See `docs/tagging-gaps-plan.md`.", "",
             f"- Questions read: {s['questions']} (skipped: {s['stale']} changed since checked, "
             f"{s['not_checked']} never checked)",
             f"- Candidate tags: {s['propose']} to propose on {s['questions_with_propose']} questions, "
             f"{s['general']} on general pages, {s['weak']} weak, {s['broad']} on broad pages",
             f"- Existing tags on broad pages: {s['broad_tags']}",
             f"- Tags nothing in the record supports: {s['unsupported']}",
             f"- Concepts named with no page: {s['gaps']}", ""]
    for band in ("propose", "general"):
        rows = [c for c in r["candidates"] if c["band"] == band]
        lines += [f"## {band.capitalize()} ({len(rows)})", "",
                  "| Question | Add | Named | Quoted | Evidence |", "|---|---|---|---|---|"]
        for c in rows:
            ev = c["evidence"][0]
            why = f"{ev['req']} ({ev['channel']}): {ev.get('concept') or ''}: {ev['statement']}"
            lines.append(f"| {c['question']} | {c['page']} | {c['named'] + c['head']} | {c['quoted']} | {_cell(why)} |")
        lines.append("")
    lines += ["## Frequent pages", "", f"Evidence points at these on more than {int(FREQUENT_SHARE * 100)}% of the "
              "bank's questions. Those marked *broad* are in `scripts/tag_gaps_broad.json` and never proposed "
              "(decision T2); add another there if it is about a whole field rather than one idea.", ""]
    lines += [f"- {b['page']}: {round(b['share'] * 100)}%{' (broad)' if b['broad'] else ''}"
              for b in r["frequent_pages"]] + [""]
    lines += [f"## Existing tags on broad pages ({len(r['broad_tags'])})", "",
              "Decision T2: a broad page is tagged only where the question is about it. Review each.", "",
              "| Question | Tag |", "|---|---|"]
    lines += [f"| {u['question']} | {u['page']} |" for u in r["broad_tags"]]
    lines += ["", f"## Unsupported tags ({len(r['unsupported'])})", "",
              "No requirement names or quotes the page. Not a removal list: in Phase 1, 47 of 50 such tags "
              "were right or close.", "", "| Question | Tag |", "|---|---|"]
    lines += [f"| {u['question']} | {u['page']}{' (broad)' if u['broad'] else ''} |" for u in r["unsupported"]]
    lines += ["", f"## Concepts with no page ({len(r['gaps'])})", "",
              "For the concept-gap list (decision T3). *Nearest* is the page to tag meanwhile.", "",
              "| Concept | Questions | Nearest |", "|---|---|---|"]
    for g in r["gaps"]:
        qs = ", ".join(g["questions"][:6]) + (f" +{len(g['questions']) - 6}" if len(g["questions"]) > 6 else "")
        lines.append(f"| {_cell(g['concept'], 60)} | {qs} | {', '.join(g['nearest']) or '—'} |")
    return "\n".join(lines) + "\n"


def write(r: dict, out_dir: Path = OUT_DIR) -> None:
    out_dir.mkdir(exist_ok=True)
    (out_dir / f"{r['bank']}.json").write_text(json.dumps(r, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    (out_dir / f"{r['bank']}.md").write_text(markdown(r), encoding="utf-8")


def find_exam(key: str) -> dict:
    """An exam by its id (`P-1`, `5`), its progress key (`P`, `CAS-5`) or its bank (`exam-p`)."""
    k = key.strip().lower()
    for e in VL.load_catalog():
        if e.get("bank") and k in {str(e.get(f, "")).lower() for f in ("exam_id", "progress_key", "bank")}:
            return e
    raise SystemExit(f"no exam with a question bank for {key!r} in scripts/exam_catalog.json")


def sample(r: dict, per_band: int, seed: int = 20261130) -> dict:
    import random
    rng = random.Random(seed)
    pools = {b: [c for c in r["candidates"] if c["band"] == b] for b in ("propose", "general", "weak")}
    pools["unsupported"] = [u for u in r["unsupported"] if not u["broad"]]
    rows = []
    for source, pool in pools.items():
        for item in rng.sample(pool, min(per_band, len(pool))):
            hidden = {"source": source}
            if source != "unsupported":
                hidden.update({k: item[k] for k in ("named", "head", "quoted", "uncovered")})
            rows.append({"question": item["question"], "path": item["path"], "page": item["page"],
                         "verdict": None, "note": "", "_hidden": hidden})
    rng.shuffle(rows)
    for i, row in enumerate(rows, 1):
        row["row"] = i
    return {"exam": r["exam"], "bank": r["bank"], "seed": seed, "per_band": per_band,
            "question": "Does answering this question require knowing or applying what this concept page "
                        "teaches, as a step of its own (yes), only in passing (partial), or not at all (no)?",
            "rows": rows}


def pattern(h: dict) -> str:
    if h["source"] == "unsupported":
        return "unsupported"
    parts = [f"{k}{h[k]}" for k in ("named", "head", "quoted") if h[k]]
    return "+".join(parts) + (" uncovered" if h.get("uncovered") else "")


def score(review: dict) -> dict:
    by_source: dict[str, Counter] = defaultdict(Counter)
    by_pattern: dict[str, Counter] = defaultdict(Counter)
    for row in review["rows"]:
        v = row.get("verdict")
        if v not in ("yes", "no", "partial"):
            continue
        by_source[row["_hidden"]["source"]][v] += 1
        by_pattern[pattern(row["_hidden"])][v] += 1

    def table(d):
        return {k: {**c, "n": sum(c.values()), "precision": round(c["yes"] / max(sum(c.values()), 1), 2)}
                for k, c in sorted(d.items(), key=lambda kv: -sum(kv[1].values()))}
    return {"by_source": table(by_source), "by_pattern": table(by_pattern)}


def _exams(args) -> list[dict]:
    cat = VL.load_catalog()
    if args.all:
        return [e for e in cat if e.get("bank") and AL.record_path(e["bank"]).exists()]
    return [find_exam(k) for k in args.exam]


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    sub = ap.add_subparsers(dest="cmd", required=True)
    rp = sub.add_parser("report", help="write .tag-gaps/<bank>.json and .md")
    rp.add_argument("--exam", action="append", default=[])
    rp.add_argument("--all", action="store_true")
    sp = sub.add_parser("show", help="one question's candidates and unsupported tags")
    sp.add_argument("--exam", required=True)
    sp.add_argument("--question", required=True)
    sa = sub.add_parser("sample", help="a blind review set for Phase 1")
    sa.add_argument("--exam", required=True)
    sa.add_argument("--per-band", type=int, default=50)
    sa.add_argument("--out", required=True)
    sc = sub.add_parser("score", help="precision per band from a reviewed sample")
    sc.add_argument("review")
    args = ap.parse_args(argv)

    if args.cmd == "sample":
        out = Path(args.out)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(sample(analyse(find_exam(args.exam)), args.per_band), indent=1,
                                  ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"wrote {out}")
        return 0
    if args.cmd == "score":
        print(json.dumps(score(json.loads(Path(args.review).read_text(encoding="utf-8"))), indent=1))
        return 0

    if args.cmd == "report":
        exams = _exams(args)
        if not exams:
            ap.error("name an --exam or pass --all")
        for exam in exams:
            r = analyse(exam)
            if not r["recorded"]:
                print(f"{exam['exam_id']}: no answerability record")
                continue
            write(r)
            s = summary(r)
            print(f"{exam['exam_id']:>8} {s['questions']:4} questions  propose {s['propose']:4} "
                  f"({s['questions_with_propose']} q)  general {s['general']:4}  weak {s['weak']:4}  "
                  f"broad {s['broad']:4}  broad tags {s['broad_tags']:4}  gaps {s['gaps']:4}  "
                  f"stale {s['stale']}")
        return 0

    r = analyse(find_exam(args.exam))
    for c in r["candidates"]:
        if c["question"] == args.question:
            print(f"+ {c['page']}  [{c['band']}]")
            for e in c["evidence"]:
                print(f"    {e['req']} {e['channel']}: {e.get('concept', '')}: {_cell(e['statement'], 100)}")
    for u in r["unsupported"]:
        if u["question"] == args.question:
            print(f"? {u['page']}  [unsupported]")
    return 0


if __name__ == "__main__":
    sys.exit(main())
