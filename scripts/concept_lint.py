#!/usr/bin/env python3
"""The shape lint for concept pages (`Concepts/*.md`).

The shape is the one the `actuarial-concept-definitions` skill sets out
(.claude/skills/actuarial-concept-definitions/SKILL.md, "The shape of every
page" and its quality checklist): a figure first when one exists, `A **Term**
is …`, every formula in a `> $$…$$` box, each example a folded
`> [!example]- <question> {Example}` card, `##` sections, at most one open
`[!idea] The idea` card and at most one open `[!trap]`. This lint checks the
parts of it a script can read. Whether a definition is precise, a bullet
defines the right symbol or a heading reads like a textbook's is left to the
writer and the reviewer.

Errors (each a rule the skill states outright, or a construct the app draws
wrongly):

  frontmatter      a key other than `aliases` and `verification`, or
                   `verification` not the last key
  title-heading    a `# Title` heading (the file name is the title)
  figure-missing   `Media/Figures/<Concept>.svg` exists and the page does not
                   open with its embed
  figure-first     a figure embed that is not the first line of the body (the
                   old shape put it under the definition), or one whose file
                   does not exist
  opening          the body (after the figure) opens with something other than
                   the definition paragraph: a callout, heading, list, table
                   or formula box
  definition       the definition paragraph names no **bold** term
  retired          a retired part of the old shape: `## Try it`, an
                   *Exam traps* fold, *How it appears on the exam*, a running
                   example, or a `[!warning]` card (a trap is `[!trap]`)
  example-form     an `[!example]` that is not `[!example]- <question> {Example}`:
                   unfolded, or untagged (an untagged one draws as a learning
                   objective)
  idea             an `[!idea]` not titled exactly `The idea`, folded, or a
                   second one
  trap             a folded `[!trap]`, or a second one
  table-in-bullet  a table written inside a bullet (`> - | a | b |`), which
                   renders as a line of pipes

Warnings (the skill's rules where a script can only suspect a slip):

  definition-term  the bold term is not the page's title or one of its aliases
  definition-word  the definition says "Formally" or "Recall"
  long-example     an example title over 25 words not split into setup and a
                   nested `> > [!answer]-` box (long_example_titles.py's rule)
  example-question an example title that does not end in a question mark
  idea-length      an idea card of more than one sentence
  unboxed-formula  a `$$…$$` display formula outside a `>` box
  heading-depth    a heading deeper than `###`

Usage:
    python3 scripts/concept_lint.py                     # every concept page
    python3 scripts/concept_lint.py "Concepts/Permutation.md"
    python3 scripts/concept_lint.py --exam "Exam 5"     # the pages an exam's syllabus links
    python3 scripts/concept_lint.py --summary           # counts by rule, and pages in the old shape
    python3 scripts/concept_lint.py --quiet             # errors only

Exits 1 on any error (0 with --report-only). Stdlib only.
"""

from __future__ import annotations

import argparse
import glob
import os
import re
import sys
from collections import Counter
from dataclasses import dataclass

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import vault_links as vl  # noqa: E402

ROOT = vl.REPO_ROOT
FIGURES = "Media/Figures"
ALLOWED_KEYS = ("aliases", "verification")
EXAMPLE_LIMIT = 25  # words, each $…$ one word — long_example_titles.py's LIMIT

CALLOUT_RE = re.compile(r"^>\s*\[!([A-Za-z-]+)\]([-+]?)\s*(.*?)\s*$")
FIGURE_RE = re.compile(r"^!\[\[(Media/Figures/[^|\]]+)(?:\|[^\]]*)?\]\]\s*$")
EMBED_FIGURE_RE = re.compile(r"!\[\[(Media/Figures/[^|\]]+)")
BOLD_RE = re.compile(r"\*\*(.+?)\*\*")
MATH_RE = re.compile(r"\$[^$]*\$")
HEADING_RE = re.compile(r"^(#{1,6})\s+(.*)$")
RETIRED_TITLES = re.compile(
    r"^(try it|exam traps?|how it appears on the exam|running example)\b", re.I)
RETIRED_HEADINGS = re.compile(
    r"^(try it|exam traps?|how it appears on the exam|running example)\b", re.I)


@dataclass
class Finding:
    severity: str
    path: str
    line: int
    code: str
    msg: str


class Report:
    def __init__(self) -> None:
        self.items: list[Finding] = []

    def error(self, path: str, line: int, code: str, msg: str) -> None:
        self.items.append(Finding("error", path, line, code, msg))

    def warn(self, path: str, line: int, code: str, msg: str) -> None:
        self.items.append(Finding("warning", path, line, code, msg))

    def by(self, severity: str) -> list[Finding]:
        return [f for f in self.items if f.severity == severity]


# ── reading a page ───────────────────────────────────────────────────────────

def split_page(text: str) -> tuple[list[str], list[str], int]:
    """(frontmatter lines, body lines, the body's first line number)."""
    lines = text.split("\n")
    if lines and lines[0].strip() == "---":
        for i in range(1, len(lines)):
            if lines[i].strip() == "---":
                return lines[1:i], lines[i + 1:], i + 2
    return [], lines, 1


def top_keys(front: list[str]) -> list[str]:
    return [m.group(1) for line in front if (m := re.match(r"^([A-Za-z_][\w-]*)\s*:", line))]


def aliases(front: list[str]) -> list[str]:
    out: list[str] = []
    inside = False
    for line in front:
        m = re.match(r"^aliases\s*:\s*(.*)$", line)
        if m:
            inside = True
            rest = m.group(1).strip()
            if rest.startswith("["):
                out += [a.strip().strip("\"'") for a in rest.strip("[]").split(",") if a.strip()]
                inside = False
            continue
        if inside:
            item = re.match(r"^\s+-\s+(.*)$", line)
            if item:
                out.append(item.group(1).strip().strip("\"'"))
            elif re.match(r"^\S", line):
                inside = False
    return out


def blocks(body: list[str], first: int) -> list[tuple[int, list[str]]]:
    """Blank-line separated blocks with their first line number, fenced code kept whole."""
    out: list[tuple[int, list[str]]] = []
    cur: list[str] = []
    start = first
    fence = False
    for i, line in enumerate(body):
        if line.strip().startswith("```"):
            fence = not fence
        if not line.strip() and not fence:
            if cur:
                out.append((start, cur))
                cur = []
            continue
        if not cur:
            start = first + i
        cur.append(line)
    if cur:
        out.append((start, cur))
    return out


def norm(text: str) -> str:
    text = re.sub(r"\[\[([^\]|]+\|)?([^\]]+)\]\]", r"\2", text)
    return re.sub(r"[^a-z0-9]+", " ", text.lower()).strip()


def names_match(term: str, names: set[str]) -> bool:
    """The bold term is the title, an alias, or one written inside the other (a parenthesised
    abbreviation, a title qualified for its exam)."""
    return bool(term) and any(term == n or term in n or n in term for n in names)


def title_words(title: str) -> int:
    return len(MATH_RE.sub("X", title).split())


def figure_file(stem: str) -> str:
    return f"{FIGURES}/{stem.replace(' ', '_')}.svg"


def strip_comments(body: list[str]) -> list[str]:
    """Blank out `%%…%%` lines (Obsidian comments, the credential-path markers)."""
    return ["" if re.fullmatch(r"\s*%%.*%%\s*", line) else line for line in body]


# ── the rules ────────────────────────────────────────────────────────────────

def lint_text(rel: str, text: str, report: Report, root: str = ROOT) -> None:
    stem = os.path.splitext(os.path.basename(rel))[0]
    front, body, first = split_page(text)
    body = strip_comments(body)

    keys = top_keys(front)
    extra = [k for k in keys if k not in ALLOWED_KEYS]
    if extra:
        report.error(rel, 1, "frontmatter", f"keys other than aliases and verification: {', '.join(extra)}")
    if "verification" in keys and keys[-1] != "verification":
        report.error(rel, 1, "frontmatter", "`verification` is not the last key")

    bl = blocks(body, first)
    if not bl:
        report.error(rel, first, "opening", "the page has no body")
        return

    # The figure.
    fig_path = figure_file(stem)
    has_fig_file = os.path.exists(os.path.join(root, fig_path))
    lead_line, lead = bl[0]
    lead_fig = FIGURE_RE.match(lead[0])
    idx = 0
    if lead_fig:
        if not os.path.exists(os.path.join(root, lead_fig.group(1))):
            report.error(rel, lead_line, "figure-first", f"the figure {lead_fig.group(1)} does not exist")
        if len(lead) > 1:
            bl[0] = (lead_line + 1, lead[1:])
        else:
            idx = 1
    later = [(first + n, m.group(1)) for n, line in enumerate(body)
             if (m := EMBED_FIGURE_RE.search(line)) and not (lead_fig and first + n == lead_line)]
    for no, fig in later:
        report.error(rel, no, "figure-first", f"the figure {fig} is not the first line of the body; move it there")
    if not lead_fig and has_fig_file and fig_path not in {f for _, f in later}:
        report.error(rel, lead_line, "figure-missing", f"{fig_path} exists; open the page with its embed")

    # The definition.
    if idx < len(bl):
        dline, dblock = bl[idx]
        head = dblock[0].lstrip()
        kind = None
        if head.startswith(">"):
            kind = "a callout or formula box"
        elif HEADING_RE.match(head):
            kind = "a heading"
        elif re.match(r"^([-*+]|\d+[.)])\s", head):
            kind = "a list"
        elif head.startswith("|"):
            kind = "a table"
        elif head.startswith("$$"):
            kind = "a display formula"
        if kind:
            report.error(rel, dline, "opening", f"the page opens with {kind}, not the definition")
        else:
            para = " ".join(dblock)
            bold = BOLD_RE.search(para)
            if not bold:
                report.error(rel, dline, "definition", "the definition names no **bold** term")
            else:
                names = {norm(stem), *(norm(a) for a in aliases(front))}
                names |= {norm(re.sub(r"\s*\(.*?\)\s*", " ", n)) for n in list(names)}
                term = norm(bold.group(1))
                initials = "".join(w[0] for w in term.split() if w not in {"of", "and", "the", "for"})
                if not (names_match(term, names) or initials in {n.replace(" ", "") for n in names}):
                    report.warn(rel, dline, "definition-term",
                                f"the bold term **{bold.group(1)}** is not the page's title or an alias")
            if re.search(r"\b(Formally|Recall)\b", para):
                report.warn(rel, dline, "definition-word", "the definition says \"Formally\" or \"Recall\"")

    # Line by line: headings, callouts, tables, formulas.
    ideas = traps = 0
    callout: tuple[str, int] | None = None  # (type, line) of the callout we are inside
    idea_text: list[str] = []
    example_open: tuple[int, str, bool] | None = None  # line, title, nested answer seen
    fence = False

    def close_example() -> None:
        nonlocal example_open
        if example_open:
            line_no, title, answered = example_open
            if title_words(title) > EXAMPLE_LIMIT and not answered:
                report.warn(rel, line_no, "long-example",
                            f"example title of {title_words(title)} words: put the setup in the card "
                            "and the working in a nested > > [!answer]- box")
            example_open = None

    def close_idea() -> None:
        nonlocal idea_text
        if idea_text:
            words = " ".join(idea_text)
            words = MATH_RE.sub("X", words)
            sentences = [s for s in re.split(r"(?<=[.!?])\s+(?=[A-Z])", words.strip()) if s]
            if len(sentences) > 1:
                report.warn(rel, callout[1] if callout else first, "idea-length",
                            "the idea card is more than one sentence; put the rest below it as plain text")
        idea_text = []

    for n, line in enumerate(body):
        no = first + n
        stripped = line.strip()
        if stripped.startswith("```"):
            fence = not fence
        if fence:
            continue

        if not stripped.startswith(">"):
            if callout:
                if callout[0] == "idea":
                    close_idea()
                close_example()
                callout = None
        h = HEADING_RE.match(stripped)
        if h:
            depth, text_ = len(h.group(1)), h.group(2).strip()
            if depth == 1:
                report.error(rel, no, "title-heading", "a # heading: the file name is the title")
            elif depth > 3:
                report.warn(rel, no, "heading-depth", f"a heading at depth {depth}")
            if RETIRED_HEADINGS.match(text_):
                report.error(rel, no, "retired", f"retired section \"{text_}\"")
            continue

        m = CALLOUT_RE.match(stripped)
        if m and re.match(r"^>\s*\[!", stripped) and not re.match(r"^>\s*>", stripped):
            if callout and callout[0] == "idea":
                close_idea()
            close_example()
            ctype, fold, title = m.group(1).lower(), m.group(2), m.group(3)
            callout = (ctype, no)
            if ctype == "warning":
                report.error(rel, no, "retired", "a [!warning] card: a trap is written [!trap]")
            if RETIRED_TITLES.match(title):
                report.error(rel, no, "retired", f"retired callout \"{title}\"")
            if ctype == "example":
                tagged = title.endswith("{Example}")
                if fold != "-" or not tagged:
                    what = [w for w, bad in (("folded (-)", fold != "-"), ("tagged {Example}", not tagged)) if bad]
                    report.error(rel, no, "example-form",
                                 f"an example card must be {' and '.join(what)}: > [!example]- <question> {{Example}}")
                q = title[: -len("{Example}")].strip() if tagged else title
                if tagged and not q.rstrip("*_ ").endswith("?"):
                    report.warn(rel, no, "example-question", "the example's title does not end in a question mark")
                example_open = (no, q, False)
            elif ctype == "idea":
                ideas += 1
                if title != "The idea":
                    report.error(rel, no, "idea", f"the idea card is titled \"{title}\", not \"The idea\"")
                if fold:
                    report.error(rel, no, "idea", "the idea card is folded; it is always open")
                if ideas == 2:
                    report.error(rel, no, "idea", "a second idea card")
            elif ctype == "trap":
                traps += 1
                if fold:
                    report.error(rel, no, "trap", "the trap card is folded; it is always open")
                if traps == 2:
                    report.error(rel, no, "trap", "a second trap card")
            continue

        if stripped.startswith(">"):
            inner = re.sub(r"^>\s?", "", stripped)
            if re.match(r"^([-*+]|\d+[.)])\s+\|", inner):
                report.error(rel, no, "table-in-bullet", "a table inside a bullet renders as a line of pipes")
            if example_open and re.match(r"^>\s*\[!answer\]", inner):
                example_open = (example_open[0], example_open[1], True)
            if callout and callout[0] == "idea" and inner.strip():
                idea_text.append(inner)
            continue

        if re.match(r"^([-*+]|\d+[.)])\s+\|", stripped):
            report.error(rel, no, "table-in-bullet", "a table inside a bullet renders as a line of pipes")
        if stripped.startswith("$$"):
            report.warn(rel, no, "unboxed-formula", "a display formula outside a > box")

    if callout and callout[0] == "idea":
        close_idea()
    close_example()


def lint_page(rel: str, report: Report, root: str = ROOT) -> None:
    with open(os.path.join(root, rel), encoding="utf-8") as fh:
        lint_text(rel, fh.read(), report, root)


# ── the old shape ────────────────────────────────────────────────────────────

def old_shape(codes: set[str]) -> bool:
    """A page still in the shape before 2026-11-06: a retired part, examples not yet tagged, or the
    figure where generate_concept_figures.py used to put it, under the definition."""
    return bool(codes & {"retired", "example-form", "figure-first"})


def exam_pages(key: str) -> list[str]:
    import publication_readiness as pr
    from pathlib import Path
    exam = vl.exam_for_id(key, vl.load_catalog())
    if not exam:
        raise SystemExit(f"no exam {key!r} in scripts/exam_catalog.json")
    vault, tables = vl.Vault(), vl.load_aliases()
    names = pr.syllabus_concepts(Path(ROOT) / exam["page"], vault, exam["wiki_id"], tables)
    return [f"Concepts/{n}.md" for n in names if os.path.exists(os.path.join(ROOT, "Concepts", f"{n}.md"))]


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pages", nargs="*", help="pages to lint (default: every concept page)")
    ap.add_argument("--exam", help="lint the concept pages an exam's learning objectives link")
    ap.add_argument("--quiet", action="store_true", help="print errors only")
    ap.add_argument("--summary", action="store_true", help="print counts by rule and page, not each finding")
    ap.add_argument("--report-only", action="store_true", help="exit 0 even with errors")
    args = ap.parse_args(argv)

    if args.pages:
        pages = [os.path.relpath(os.path.abspath(p), ROOT) if os.path.exists(p) else p for p in args.pages]
    elif args.exam:
        pages = exam_pages(args.exam)
    else:
        pages = sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(ROOT, "Concepts", "*.md")))

    report = Report()
    for rel in pages:
        lint_page(rel, report)

    errors, warnings = report.by("error"), report.by("warning")
    if args.summary:
        by_page: dict[str, set[str]] = {}
        for f in report.items:
            by_page.setdefault(f.path, set()).add(f.code)
        err_pages = {f.path for f in errors}
        print(f"{len(pages)} concept page(s): {len(pages) - len(err_pages)} pass, {len(err_pages)} with errors, "
              f"{sum(1 for codes in by_page.values() if old_shape(codes))} in the old shape")
        for sev, items in (("errors", errors), ("warnings", warnings)):
            counts = Counter(f.code for f in items)
            pages_with = {c: len({f.path for f in items if f.code == c}) for c in counts}
            if counts:
                print(f"\n{sev}:")
                for code, n in counts.most_common():
                    print(f"  {code:<17} {n:>5} on {pages_with[code]} page(s)")
    else:
        for f in report.items:
            if args.quiet and f.severity != "error":
                continue
            print(f"{f.path}:{f.line}: {f.severity}: [{f.code}] {f.msg}")
        print(f"\n{len(pages)} concept page(s): {len(errors)} error(s), {len(warnings)} warning(s)")
    return 1 if errors and not args.report_only else 0


if __name__ == "__main__":
    import signal
    signal.signal(signal.SIGPIPE, signal.SIG_DFL)  # `| head` ends quietly
    sys.exit(main())
