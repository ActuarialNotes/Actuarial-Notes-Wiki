#!/usr/bin/env python3
"""Generate (and embed) the Exam P / FM / MAS-I / MAS-II / 5 / 6C concept-page figures.

Every concept linked from `Exam P-1 (SOA).md`, `Exam FM-2 (SOA).md`,
`Exam MAS-I (CAS).md`, `Exam MAS-II (CAS).md`, `Exam 5 (CAS).md` and
`Exam 6C (CAS).md` should carry one figure that makes the idea visible — a Venn diagram, a payment timeline, an
annotated density, a rejection region, a loss triangle. This script draws them into
`Media/Figures/` and can insert the Obsidian embed into the matching
`Concepts/*.md` page.

A concept on two syllabuses is registered by exactly one builder — the exam that
introduces it — because a duplicate registration would have the two fight over
the same slug. `main()` warns when that happens.

    python3 scripts/generate_concept_figures.py            # write the SVGs
    python3 scripts/generate_concept_figures.py --embed    # ...and embed them
    python3 scripts/generate_concept_figures.py --check    # report coverage only

The embed is placed after the definition/formula block and before the first
`> [!example]` callout, matching the hand-authored pages (e.g. Bayes Theorem).
Pages that already contain an `![[...]]` embed are left alone, so re-running is
safe — except for the distribution plots the simulator replaces, which the
figure is deliberately inserted *below*.

The figures are theme-aware: each SVG carries its own light palette plus a
`@media (prefers-color-scheme: dark)` override, because an `<img>`-embedded SVG
cannot inherit the app's CSS variables. See `scripts/figure_kit.py`.
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))

from figure_registry import REGISTRY  # noqa: E402
import figures_exam_p  # noqa: F401,E402
import figures_exam_fm  # noqa: F401,E402
import figures_exam_mas_i  # noqa: F401,E402
import figures_exam_mas_ii  # noqa: F401,E402
import figures_exam_5  # noqa: F401,E402
import figures_exam_6c  # noqa: F401,E402

OUT_DIR = ROOT / "Media" / "Figures"
CONCEPTS = ROOT / "Concepts"
EXAM_PAGES = [
    "Exam P-1 (SOA).md",
    "Exam FM-2 (SOA).md",
    "Exam MAS-I (CAS).md",
    "Exam MAS-II (CAS).md",
    "Exam 5 (CAS).md",
    "Exam 6C (CAS).md",
]

EMBED_TARGET_RE = re.compile(r"!\[\[([^\]|]+)")
EXAMPLE_RE = re.compile(r"^> \[!(example|answer|quote|info|tip|warning)\]", re.M)

# The hand-authored distribution plots the app renders as a live simulator
# (`DISTRIBUTION_IMAGES` in quiz/src/lib/distributions.ts — kept in step by
# hand, as Python cannot import the TypeScript map). A page that embeds one is
# *not* treated as already illustrated: the simulator is a control, the figure
# is the picture, and the concept popup shows the figure under the card. So the
# generated embed is inserted below the plot rather than skipped.
SIMULATOR_EMBEDS = {
    "Normal_distribution_pdf.svg",
    "Lognormal_distribution_pdf.svg",
    "Exponential_pdf.svg",
    "Gamma_distribution_pdf.svg",
    "Beta_distribution_pdf.svg",
    "Binomial_distribution_pmf.svg",
    "Binomial_distribution_cdf.svg",
    "Poisson_pmf.svg",
    "Geometric_pmf.svg",
    "Negative_binomial_pmf.svg",
    "Hypergeometric_pmf.svg",
}


def has_figure_embed(text: str) -> bool:
    """Does the page already carry an embed that counts as its figure?

    A distribution plot does not: it is the simulator's fallback image, not the
    concept's figure.
    """
    return any(target.split("/")[-1].strip() not in SIMULATOR_EMBEDS
               for target in EMBED_TARGET_RE.findall(text))


def exam_concepts() -> list[str]:
    """Concept pages linked from the exam syllabus pages, in order."""
    seen: list[str] = []
    for page in EXAM_PAGES:
        text = (ROOT / page).read_text(encoding="utf-8")
        for link in re.findall(r"\[\[([^\]]+)\]\]", text):
            name = link.split("|")[0].strip()
            if name.startswith("Resources/"):
                continue
            if not (CONCEPTS / f"{name}.md").exists():
                continue
            if name not in seen:
                seen.append(name)
    return seen


def embed_line(spec) -> str:
    return f"![[Media/Figures/{spec.slug}.svg|{spec.width}]]"


def insert_embed(text: str, line: str, slug: str) -> str | None:
    """Insert `line` before the first example callout, else at the end.

    A page that already embeds *this* figure has its embed rewritten, so a
    change of canvas size lands on the page too. Any other embed — bar a
    distribution plot, which the figure joins rather than replaces — is left
    alone and the page is skipped (returns None).
    """
    own = re.compile(rf"!\[\[Media/Figures/{re.escape(slug)}\.svg(?:\|[^\]]*)?\]\]")
    if own.search(text):
        updated = own.sub(line.replace("\\", "\\\\"), text)
        return updated if updated != text else None
    if has_figure_embed(text):
        return None
    match = EXAMPLE_RE.search(text)
    if match:
        head = text[: match.start()].rstrip("\n")
        tail = text[match.start():]
        return f"{head}\n\n{line}\n\n{tail}"
    return text.rstrip("\n") + f"\n\n{line}\n"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--embed", action="store_true",
                    help="insert the embed into each Concepts/*.md page")
    ap.add_argument("--check", action="store_true",
                    help="report which exam concepts still lack a figure")
    ap.add_argument("--only", action="append",
                    help="regenerate only this concept (repeatable)")
    ap.add_argument("--out", type=Path, default=OUT_DIR,
                    help="write the SVGs here instead of Media/Figures (to compare a change)")
    args = ap.parse_args()

    by_concept = {spec.concept: spec for spec in REGISTRY}
    duplicates = len(REGISTRY) - len(by_concept)
    if duplicates:
        print(f"warning: {duplicates} duplicate concept registration(s)", file=sys.stderr)

    if args.check:
        missing = []
        for name in exam_concepts():
            page = (CONCEPTS / f"{name}.md").read_text(encoding="utf-8")
            if has_figure_embed(page) or name in by_concept:
                continue
            missing.append(name)
        print(f"{len(exam_concepts())} exam concepts, {len(missing)} without a figure")
        for name in missing:
            print("  ", name)
        return 1 if missing else 0

    out_dir = args.out.resolve()
    out_dir.mkdir(parents=True, exist_ok=True)
    written = embedded = 0
    for spec in REGISTRY:
        if args.only and spec.concept not in args.only:
            continue
        page_path = CONCEPTS / f"{spec.concept}.md"
        if not page_path.exists():
            print(f"  ! no page for {spec.concept!r}", file=sys.stderr)
            continue
        fig = spec.build()
        fig.alt = spec.alt
        fig.save(out_dir, spec.slug)
        written += 1
        if args.embed:
            text = page_path.read_text(encoding="utf-8")
            updated = insert_embed(text, embed_line(spec), spec.slug)
            if updated is not None:
                page_path.write_text(updated, encoding="utf-8")
                embedded += 1

    print(f"wrote {written} figure(s) to {out_dir}")
    if args.embed:
        print(f"embedded {embedded} figure(s) into Concepts/")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
