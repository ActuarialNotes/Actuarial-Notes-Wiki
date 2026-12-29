"""Registry that ties each concept page to the figure drawn for it.

The builders live in `scripts/figures/mass_*.py` and register themselves with
`mass_kit.mass(...)`. `load_registry()` imports them all and returns one
`FigureSpec` per concept; `generate_concept_figures.py` walks it, writes each
SVG to `Media/Figures/<slug>.svg`, and (with `--embed`) inserts the
`![[Media/Figures/….svg|340]]` line into the matching `Concepts/*.md` page.
"""

from __future__ import annotations

import re
from dataclasses import dataclass
from pathlib import Path
from typing import Callable

from figure_kit import Fig


@dataclass
class FigureSpec:
    concept: str          # Concepts/<concept>.md
    slug: str             # Media/Figures/<slug>.svg
    width: int            # the |NNN| in the embed
    alt: str              # image alt text
    build: Callable[[], Fig]


REGISTRY: list[FigureSpec] = []


def slugify(name: str) -> str:
    s = re.sub(r"[^\w\s-]", "", name).strip()
    return re.sub(r"[\s_]+", "_", s)


def figure(concept: str, alt: str, width: int = 520, slug: str | None = None):
    """Register the builder that draws `concept`'s figure."""

    def wrap(fn: Callable[[], Fig]) -> Callable[[], Fig]:
        REGISTRY.append(
            FigureSpec(concept=concept, slug=slug or slugify(concept), width=width,
                       alt=alt, build=fn)
        )
        return fn

    return wrap


FIGURES_DIR = Path(__file__).resolve().parent / "figures"
EMBED_WIDTH = 340   # the |NNN| every concept page's embed asks for


def load_registry() -> list[FigureSpec]:
    """Import every builder module under scripts/figures/ and return their
    figures as specs, one per concept, in the order they were registered."""
    import importlib
    import sys

    if str(FIGURES_DIR) not in sys.path:
        sys.path.insert(0, str(FIGURES_DIR))
    from mass_kit import MASS  # noqa: E402

    if not MASS:
        for mod in sorted(p.stem for p in FIGURES_DIR.glob("mass_*.py")
                          if p.stem not in ("mass_kit", "mass_render", "mass_still")):
            importlib.import_module(mod)
    return [FigureSpec(concept=m.concept, slug=slugify(m.concept), width=EMBED_WIDTH,
                       alt=m.alt, build=m.build) for m in MASS]
