"""Direction A, "Mass": the shared pieces every redrawn figure uses.

docs/image-refresh-plan.md chose this direction on 2026-11-29. A figure is a few
simple objects (disc, square, bar, slice, line) whose relationships carry the
idea: how much of a shape there is, what is cut out of it, what is pulled apart
from it, what sits inside what. Everything here draws through `figure_kit`.

A builder module registers figures with `@mass("Concept", "alt")`; the renderer
(`mass_render.py`) draws every registered figure and checks it.
"""
from __future__ import annotations

import math
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Callable

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from figure_kit import (  # noqa: E402
    INK, GREY, DIM, Fig, vcard, BX0, BY0, BX1, BY1, BCX, BCY, BW, BH,
)

SURF = "var(--surf)"   # the ground: knock-outs, cut lines, a hole in a shape
SOFT = "var(--soft)"   # the one faint fill, for a frame such as S; use sparingly
EDGE = "var(--edge)"   # a hairline, below 3:1 — never for meaning

__all__ = [
    "INK", "GREY", "DIM", "SURF", "SOFT", "EDGE", "Fig", "vcard",
    "BX0", "BY0", "BX1", "BY1", "BCX", "BCY", "BW", "BH",
    "mass", "MASS", "label", "hatch", "baseline", "density", "disc", "square",
    "knockout_lines",
]


@dataclass
class MassSpec:
    concept: str
    alt: str
    build: Callable[[], Fig]


MASS: list[MassSpec] = []


def mass(concept: str, alt: str):
    """Register a Direction A figure for `concept` (the Concepts/<name>.md name)."""
    def wrap(fn):
        MASS.append(MassSpec(concept, alt, fn))
        return fn
    return wrap


def label(f: Fig, x, y, s, anchor="middle", size=13, bold=True, on_ink=False):
    """A label: one to three words. `on_ink` sets it in the ground's colour, for
    text standing on a solid ink shape."""
    style = [f"font-size:{size}px"]
    if on_ink:
        style.append("fill:var(--surf)")
    f.text(x, y, s, cls="bold" if bold else "", anchor=anchor, style=";".join(style))


def hatch(f: Fig, gap=5, width=1.2) -> str:
    """The fill for what is negative, excluded or taken off."""
    return f.hatch(INK, gap=gap, width=width)


def baseline(f: Fig, x0, x1, y, width=2):
    """The one axis a figure may need: a plain ink line, no arrow, no grid."""
    f.line(x0, y, x1, y, cls="", stroke=INK, stroke_width=str(width))


def density(f: Fig, fn, xa, xb, px, py, y_base, fill=INK, stroke=None, n=120,
            sub=None):
    """A density as a solid shape standing on `y_base`.

    `fn` is the density, `px`/`py` map data to the canvas. `sub=(lo, hi)` draws
    only that slice of the area (the part in question), so a builder can draw
    the whole curve as an outline and the slice solid on top of it.
    """
    lo, hi = sub if sub else (xa, xb)
    pts = [(px(lo), y_base)]
    for i in range(n + 1):
        x = lo + (hi - lo) * i / n
        pts.append((px(x), py(fn(x))))
    pts.append((px(hi), y_base))
    kw = {"fill": fill}
    if stroke:
        kw.update(stroke=stroke, stroke_width="2", stroke_linejoin="round")
    else:
        kw.update(stroke="none")
    f.polygon(pts, **kw)


def disc(f: Fig, cx, cy, area_or_r, fill=INK, by_area=False, scale=1.0, **kw):
    """A disc; with `by_area` the radius is chosen so its *area* is the value."""
    r = math.sqrt(area_or_r / math.pi) * scale if by_area else area_or_r
    f.circle(cx, cy, r, fill=fill, **kw)
    return r


def square(f: Fig, x, y, side, fill=INK, **kw):
    f.rect(x, y, side, side, fill=fill, **kw)


def knockout_lines(f: Fig, xs=(), ys=(), box=None, width=2):
    """Cut a solid shape into pieces with lines in the ground's colour."""
    x0, y0, x1, y1 = box
    for x in xs:
        f.line(x, y0, x, y1, cls="", stroke=SURF, stroke_width=str(width))
    for y in ys:
        f.line(x0, y, x1, y, cls="", stroke=SURF, stroke_width=str(width))
