#!/usr/bin/env python3
"""Check concept pages against the shape the skill sets (SKILL.md, "The shape of every page").

Only what code can decide is checked: the parts of a page and their order, how its
cards are written, and a few sentence tells. Whether a definition is precise, or a
heading reads like a textbook's, is for the reader.

    python3 .claude/skills/actuarial-concept-definitions/shape_check.py            # every page
    python3 .claude/skills/actuarial-concept-definitions/shape_check.py <files…>
    python3 …/shape_check.py --summary                                             # counts only

Standard library only. Exits 1 when any page fails, so it can gate a batch.

Checks
  figure        Media/Figures/<Name>.svg exists but the page does not open on it, or
                the page opens on an embed of a figure that does not exist
  opening       the body does not open (after the figure) on the bolded term:
                `A **Term** is`, `**Term**, or …, is`, `A rate is **Term** when`
  frontmatter   a key other than `aliases:` and `verification:`
  legacy        a `## Try it` section, an `Exam traps` fold, a `How it appears on the
                exam` callout, a `[!warning]` or `[!tip]` card
  example       an `[!example]` that is not folded or not tagged `{Example}`, a title
                that is not a question, a title over 25 words, a body with no bullets
  why           a why card that is folded, untitled, below the definition, or more than one
  idea          an idea card that is folded, not titled `The idea`, or more than one
  trap          a trap card that is folded or untitled, or more than one on a page
  no-example    a page with no worked example (credential pages are exempt)
  prose         a bullet joining two thoughts with a semicolon, an em dash, or a
                "see [[Page]]" pointer
"""
from __future__ import annotations

import glob
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
LIMIT = 25
MATH = re.compile(r"\$\$.*?\$\$|\$[^$\n]*\$", re.S)
EXAMPLE = re.compile(r"^> \[!example\](-?)\s*(.*)$")
# `A **Term** is`, `**Term**, or …, is`, and the adjective form a few pages need:
# `A rate is **Convertible m-thly** when`, `Random variables … are **Independent …**`.
OPENING = re.compile(r"^(An?\s+|The\s+)?\*\*|^[^*]{0,80}\b(is|are) \*\*")
# Pages whose shape is their own: the credential pages draw the route, not a concept.
EXEMPT = re.compile(r"^(Associate|Fellow) of .*\)$|^Credential Path$")


def body_of(text: str) -> tuple[list[str], str]:
    if text.startswith("---\n"):
        end = text.find("\n---", 4)
        return re.findall(r"^([A-Za-z_][\w-]*):", text[4:end], re.M), text[end + 4:].lstrip("\n")
    return [], text


def words(title: str) -> int:
    return len(MATH.sub("X", title).split())


def check(path: Path, figures: set[str]) -> list[str]:
    name = path.stem
    keys, body = body_of(path.read_text(encoding="utf-8"))
    lines = body.splitlines()
    text = [l for l in lines if l.strip()]
    out: list[str] = []

    first = text[0] if text else ""
    embed = re.match(r"!\[\[Media/Figures/([^|\]]+)\.svg", first)
    if name.replace(" ", "_") in figures and not embed:
        out.append("figure: Media/Figures has this page's figure, but the page does not open on it")
    if embed and embed.group(1) not in figures:
        out.append(f"figure: opens on {embed.group(1)}.svg, which does not exist")
    at = 1 if embed else 0
    whys = re.findall(r"^>\s*\[!why\](-?)\s*(.*)$", body, re.M)
    if whys:
        if any(f for f, _ in whys):
            out.append("why: folded")
        if any(not t.strip() for _, t in whys):
            out.append("why: untitled")
        if len(whys) > 1:
            out.append("why: more than one")
        if at < len(text) and re.match(r">\s*\[!why\]", text[at]):
            while at < len(text) and text[at].startswith(">"):
                at += 1
        else:
            out.append("why: not above the definition")
    opening = text[at] if len(text) > at else ""
    if not OPENING.match(opening):
        out.append(f"opening: does not open on the bolded term: {opening[:80]!r}")

    extra = [k for k in keys if k not in ("aliases", "verification")]
    if extra:
        out.append(f"frontmatter: keys other than aliases and verification: {', '.join(extra)}")

    if re.search(r"^#+\s*Try it", body, re.M | re.I):
        out.append("legacy: a Try it section")
    if re.search(r"^>\s*\[!\w+\][-+]?\s*Exam traps", body, re.M | re.I):
        out.append("legacy: an Exam traps fold")
    if re.search(r"How it appears on the exam", body, re.I):
        out.append("legacy: a How it appears on the exam callout")
    for kind in ("warning", "tip"):
        if re.search(rf"^>\s*\[!{kind}\]", body, re.M):
            out.append(f"legacy: a [!{kind}] card")

    examples = 0
    for i, line in enumerate(lines):
        m = EXAMPLE.match(line)
        if not m:
            continue
        examples += 1
        fold, title = m.groups()
        where = f"line {i + 1}"
        if fold != "-":
            out.append(f"example: not folded ({where})")
        if not title.rstrip().endswith("{Example}"):
            out.append(f"example: not tagged {{Example}} ({where})")
            continue
        title = title.rstrip()[: -len("{Example}")].strip()
        if not MATH.sub("X", title).rstrip().endswith("?"):
            out.append(f"example: the title is not a question ({where})")
        if words(title) > LIMIT:
            out.append(f"example: the title is over {LIMIT} words ({where})")
        j = i + 1
        while j < len(lines) and lines[j].startswith(">"):
            j += 1
        if not any(re.match(r"^>( >)* ?(- |\d+\. )", b) for b in lines[i + 1:j]):
            out.append(f"example: the working is not in bullets ({where})")

    ideas = re.findall(r"^>\s*\[!idea\](-?)\s*(.*)$", body, re.M)
    if any(f for f, _ in ideas):
        out.append("idea: folded")
    if any(t.strip() != "The idea" for _, t in ideas):
        out.append("idea: not titled The idea")
    if len(ideas) > 1:
        out.append("idea: more than one")
    traps = re.findall(r"^>\s*\[!trap\](-?)\s*(.*)$", body, re.M)
    if any(f for f, _ in traps):
        out.append("trap: folded")
    if any(not t.strip() for _, t in traps):
        out.append("trap: untitled")
    if len(traps) > 1:
        out.append("trap: more than one")

    if not EXEMPT.match(name):
        if not examples:
            out.append("no-example: no worked example")
        for i, line in enumerate(lines):
            bare = MATH.sub("", line)
            if re.match(r"^(> )*- ", bare) and ";" in bare:
                out.append(f"prose: a semicolon joins two thoughts (line {i + 1})")
            if "—" in bare:
                out.append(f"prose: an em dash (line {i + 1})")
            if re.search(r"\bsee \[\[", bare):
                out.append(f"prose: a 'see [[Page]]' pointer (line {i + 1})")
    return out


def main(argv: list[str]) -> int:
    summary = "--summary" in argv
    files = [a for a in argv if not a.startswith("--")]
    paths = [Path(f) for f in files] or [Path(f) for f in sorted(glob.glob(str(ROOT / "Concepts/*.md")))]
    figures = {p.stem for p in (ROOT / "Media/Figures").glob("*.svg")}
    kinds: Counter = Counter()
    failing = 0
    for p in paths:
        problems = check(p, figures)
        if problems:
            failing += 1
        for msg in problems:
            kinds[msg.split(":")[0]] += 1
            if not summary:
                print(f"{p.relative_to(ROOT) if p.is_absolute() else p}: {msg}")
    for kind, n in kinds.most_common():
        print(f"{n:5d} {kind}", file=sys.stderr)
    print(f"{failing} of {len(paths)} concept pages out of shape", file=sys.stderr)
    return 1 if failing else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
