#!/usr/bin/env python3
"""Measure concept pages against what Exam P's, FM's and Exam 5's pages look like now.

`shape_check.py` checks the parts of a page and their order, and every page passes it.
The three reference exams were then tidied further (2027-01-02, docs/formula-sheet.md), and
this counts what code can see of that, so the other exams can be compared with them. It is a
worklist, not a gate: a few pages of the reference exams are on it too.

    python3 .claude/skills/actuarial-concept-definitions/standard_check.py           # a row per exam
    python3 …/standard_check.py --exam DISC-RM      # one exam's pages and what each needs
    python3 …/standard_check.py --unlinked          # the pages no study guide links
    python3 …/standard_check.py <files…>            # the pages named

Standard library only. Always exits 0.

Differences
  long-para      a paragraph over 100 words (formulas count as one word)
  unnamed        a formula box with no =, inequality or other relation, so the formula sheet
                 prints an expression without saying what it gives
  two-in-a-box   two formulas side by side in one box (`\\qquad` between them)
  no-answer-box  an example whose setup is in the card and whose working is not in an
                 `[!answer]` box, so opening the card shows both
  main-no-ex     the page's main formula has no example before the first `##`
  sec-no-ex      a `##` section has a formula and no example

What it can't see: whether a formula's condition needs to be in its box, whether a
qualitative page needs its formula at all, and whether the notation matches the exam's table.
`cond` (the share of boxes that state a condition) shows only whether an exam's pages have been
through that pass.
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts"))

KINDS = ["long-para", "unnamed", "two-in-a-box", "no-answer-box", "main-no-ex", "sec-no-ex"]
PARA_LIMIT = 100
SETUP_LIMIT = 20  # words of setup; a shorter first line is the lead-in sentence the skill allows
MATH = re.compile(r"\$\$.*?\$\$|\$[^$\n]*\$", re.S)
WIKI = re.compile(r"\[\[([^\]|]*\|)?([^\]]*)\]\]")
RELATION = re.compile(
    r"=|<|>|\\(?:leq?|geq?|lt|gt|ll|gg|approx|sim|to|propto|equiv|neq?|in|notin|subset|subseteq|prec|succ"
    r"|iff|Rightarrow|longrightarrow|rightarrow|xrightarrow|pm)(?![a-zA-Z])")
CONDITION = re.compile(r"\\text\{[^}]*\b(if|for|when|where|under|after|before|at|given|by|with|while)\b")


def words(text: str) -> int:
    return len(MATH.sub("X", WIKI.sub(r"\2", text)).split())


def body_of(text: str) -> str:
    end = text.find("\n---", 4) if text.startswith("---\n") else -1
    return (text[end + 4:] if end >= 0 else text).lstrip("\n")


def unquote(block: str) -> str:
    return "\n".join(re.sub(r"^> ?", "", line) for line in block.split("\n"))


def has_box(text: str) -> bool:
    return bool(re.search(r"^> ?\$\$", text, re.M))


def differences(text: str) -> tuple[dict[str, list[str]], int, int]:
    """(what differs, by kind; formula boxes; boxes that state a condition) for one page."""
    body = body_of(text)
    blocks = [b for b in re.split(r"\n\s*\n", body) if b.strip()]
    boxes = [unquote(b) for b in blocks if re.match(r"> ?\$\$", b)]
    out: dict[str, list[str]] = {k: [] for k in KINDS}

    for b in blocks:
        is_prose = b.startswith("**") or not re.match(r">|#|[-*|!]|\d+\.|\s", b)
        if is_prose and words(b) > PARA_LIMIT:
            out["long-para"].append(f"{words(b)} words: {b[:50]}…")
    for box in boxes:
        flat = re.sub(r"\s+", " ", box.replace("$$", "")).strip()
        if not RELATION.search(box):
            out["unnamed"].append(flat[:70])
        # An aligned box uses \qquad to indent, not to set two formulas side by side.
        if r"\qquad" in box and r"\begin" not in box:
            out["two-in-a-box"].append(flat[:70])

    for card in re.findall(r"^> \[!example\]-? .*(?:\n>.*)*", body, re.M):
        title, _, rest = card.partition("\n")
        first = re.split(r"\n\s*\n", unquote(rest).strip())[0]
        setup = re.split(r"\n(?:- |\d+\. )", first)[0]
        if "[!answer]" not in rest and not re.match(r"- |\d+\. |\||\$\$", first) and words(setup) > SETUP_LIMIT:
            out["no-answer-box"].append(title[14:84])

    opening, *sections = re.split(r"^## ", body, flags=re.M)
    if has_box(opening) and "[!example]" not in opening:
        out["main-no-ex"].append("the main formula")
    for s in sections:
        if has_box(s) and "[!example]" not in s:
            out["sec-no-ex"].append(s.split("\n")[0])
    return out, len(boxes), sum(1 for b in boxes if CONDITION.search(b))


def exam_pages() -> list[tuple[str, str, list[str]]]:
    """(exam, status, its concept pages) for every exam page: every page its learning objectives link (G6's set)."""
    import publication_readiness as PR
    import vault_links as VL
    vault, tables = VL.Vault(), VL.load_aliases()
    return [(e["page"][:-3], e["status"],
             PR.syllabus_concepts(ROOT / e["page"], vault, e["wiki_id"], tables)) for e in VL.load_catalog()]


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("files", nargs="*")
    ap.add_argument("--exam", help="an exam page's name, or part of it")
    ap.add_argument("--unlinked", action="store_true")
    args = ap.parse_args()

    pages = {p.stem: p for p in (ROOT / "Concepts").glob("*.md")}
    if args.files:
        names = [Path(f).stem for f in args.files]
    else:
        # An alias or a page not written yet has no file, and is gate G2's business.
        exams = [(e, s, [c for c in map(lambda c: Path(c).stem, cs) if c in pages]) for e, s, cs in exam_pages()]
        linked = {c for _, _, cs in exams for c in cs}
        if args.unlinked:
            names = sorted(set(pages) - linked)
        elif args.exam:
            want = args.exam.lower()
            hits = [x for x in exams if x[0].lower().replace("exam ", "").split(" (")[0] == want] \
                or [x for x in exams if want in x[0].lower()]
            if len(hits) != 1:
                ap.error(f"{args.exam!r} names {len(hits)} exams: {', '.join(h[0] for h in hits[:8])}")
            names = hits[0][2]
        else:
            names = []

    if names or args.files or args.exam or args.unlinked:
        clean = 0
        for n in names:
            if n not in pages:
                print(f"{n}: no such page")
                continue
            diff, _, _ = differences(pages[n].read_text(encoding="utf-8"))
            found = [(k, v) for k in KINDS for v in diff[k]]
            clean += not found
            for kind, what in found:
                print(f"{n}: {kind}: {what}")
        print(f"{clean} of {len(names)} pages differ in nothing counted here", file=sys.stderr)
        return 0

    measured = {n: differences(p.read_text(encoding="utf-8")) for n, p in pages.items()}

    def row(label: str, status: str, cs: list[str]) -> str:
        ms = [measured[c] for c in cs]
        boxes = sum(m[1] for m in ms)
        differ = sum(1 for m in ms if any(m[0].values()))
        cells = [str(sum(1 for m in ms if m[0][k])) for k in KINDS]
        return (f"| {label} | {status} | {len(ms)} | {differ} ({100 * differ / max(1, len(ms)):.0f}%) | "
                + " | ".join(cells) + f" | {100 * sum(m[2] for m in ms) / max(1, boxes):.0f}% |")

    print("| Exam | Status | Pages | Differ | " + " | ".join(KINDS) + " | cond |")
    print("|---|---|---:|---:|" + "---:|" * (len(KINDS) + 1))
    print(row("**Every page**", "", sorted(pages)))
    for exam, status, cs in exams:
        print(row(exam, status, cs))
    print(row("On no study guide", "", sorted(set(pages) - linked)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
