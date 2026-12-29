"""Draw every Direction A figure and check it.

    python3 scripts/figures/mass_render.py OUT_DIR [module ...]

With no modules, imports every `mass_*.py` beside this file except the kit and
this renderer. Writes `<slug>.svg` per figure into OUT_DIR, then checks each:
labels of three words or fewer and under 28 characters, and no text outside the
card. Prints a line per problem and exits non-zero if there is one.
"""
from __future__ import annotations

import importlib
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent))

from mass_kit import MASS  # noqa: E402


def slug(concept: str) -> str:
    return re.sub(r"[^A-Za-z0-9\-]+", "_", concept).strip("_")


def main() -> int:
    out = Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    mods = sys.argv[2:] or sorted(
        p.stem for p in HERE.glob("mass_*.py") if p.stem not in ("mass_kit", "mass_render", "mass_still"))
    for m in mods:
        importlib.import_module(m)
    problems = 0
    seen = set()
    for spec in MASS:
        if spec.concept in seen:
            print(f"{spec.concept}: registered twice"); problems += 1
        seen.add(spec.concept)
        if not (HERE.parents[1] / "Concepts" / f"{spec.concept}.md").exists():
            print(f"{spec.concept}: no Concepts page by that name"); problems += 1
        try:
            fig = spec.build()
        except Exception as e:  # noqa: BLE001
            print(f"{spec.concept}: build failed: {e!r}"); problems += 1
            continue
        fig.alt = spec.alt
        svg = fig.svg()
        (out / f"{slug(spec.concept)}.svg").write_text(svg, encoding="utf-8")
        for t in re.findall(r"<text[^>]*>(.*?)</text>", svg, re.S):
            t = re.sub(r"<[^>]+>", "", t).replace("\u2005", " ")
            # a label is at most three words; a piece of mathematics is checked
            # for length only (its symbols are not words)
            words = [w for w in re.findall(r"[A-Za-z]{2,}", t)]
            if len(words) >= 4 or len(t) >= 28:
                print(f"{spec.concept}: label too long: {t!r}"); problems += 1
        for x, y in re.findall(r'<text x="([-\d.]+)" y="([-\d.]+)"', svg):
            x, y = float(x), float(y)
            if not (4 <= x <= 356 and 52 <= y <= 410):
                print(f"{spec.concept}: text at ({x}, {y}) is off the card"); problems += 1
    print(f"{len(MASS)} figure(s) drawn, {problems} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main())
