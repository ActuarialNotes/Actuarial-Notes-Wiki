"""The nine subject drawings that fill a cover's top band.

`generate_resource_covers.py` picks one from the page's title and draws it in
ink on the paper of the band: the hump of a density, the staircase of a loss
triangle, the climb of a compounding curve. It is what makes a shelf of jackets
scannable — at the 64–112 px the metadata card renders them, the picture is
legible long before the title is.

Black and white (docs/image-refresh-plan.md, decision I2): the subject is solid
ink, everything around it a thin ink outline, and a detail cut out of a solid
shape is the paper's colour. No grey and no tint. Two constants run through
every drawing — an outline ring at the left and a rule near the band's foot —
so nine different drawings still read as one series.

Each function takes the `Cover`, the band's width and height, and an ink colour,
and draws in the band's own coordinates. Nothing here knows about the type below
it.
"""

from __future__ import annotations

import math

from cover_kit import n

PAPER = "#ffffff"
LINE = 1.5          # the weight of every outline


def _frame(c, w, h, ink) -> None:
    """The two marks every subject shares."""
    c.circle(66, h * 0.56, 58, fill="none", stroke=ink, width=LINE)
    c.line(0, h * 0.79, w, h * 0.79, ink, LINE)


def _ring(c, cx, cy, r, ink) -> None:
    c.circle(cx, cy, r, fill="none", stroke=ink, width=LINE)


def _area(pts, base: float) -> str:
    return (f"M {n(pts[0][0])} {n(base)} L "
            + " L ".join(f"{n(x)} {n(y)}" for x, y in pts)
            + f" L {n(pts[-1][0])} {n(base)} Z")


def _box(c, x, y, w, h, ink, solid, rx=4) -> None:
    if solid:
        c.rect(x, y, w, h, ink, rx=rx)
    else:
        c.raw(f'<rect x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}" rx="{rx}" '
              f'fill="none" stroke="{ink}" stroke-width="{LINE}"/>')


def bell(c, w, h, ink) -> None:
    """Probability: the density, sitting on the band's own baseline."""
    _frame(c, w, h, ink)
    base = h * 0.79
    left, right = 150, 400
    pts = []
    for i in range(49):
        t = i / 48
        z = (t - 0.5) * 6.2
        pts.append((left + t * (right - left),
                    base - math.exp(-z * z / 2) * (base - 26)))
    c.path(_area(pts, base), fill=ink)
    # The tail, cut out in paper with its edge kept: the half of a
    # distribution an exam asks about.
    tail = [p for p in pts if p[0] >= left + (right - left) * 0.72]
    c.path(_area(tail, base), fill=PAPER, stroke=ink, width=LINE)
    _ring(c, 176, 96, 44, ink)


def regression(c, w, h, ink) -> None:
    """Statistical models: one bold trend and the points it was fitted through."""
    _frame(c, w, h, ink)
    c.path(f"M 128 {n(h * 0.86)} L 380 34 L 400 66 L 152 {n(h * 0.98)} Z", fill=ink)
    for fx, fy in ((0.42, 0.72), (0.58, 0.44), (0.74, 0.52), (0.88, 0.24)):
        c.circle(fx * w, fy * h, 13, fill=PAPER, stroke=ink, width=LINE)
    _ring(c, 300, 62, 40, ink)


def triangle(c, w, h, ink) -> None:
    """Ratemaking and reserving: the development triangle, stepping down."""
    _frame(c, w, h, ink)
    bar, gap = 34, 9
    for i in range(5):
        x = 168 + i * (bar + gap)
        top = 30 + i * 30
        _box(c, x, top, bar, h - top, ink, solid=i % 2 == 0)
    _ring(c, 150, 78, 40, ink)


def wave(c, w, h, ink) -> None:
    """Time series: one thick band oscillating clean across the block."""
    _frame(c, w, h, ink)
    band = 26
    top, bottom = [], []
    for i in range(65):
        t = i / 64
        x = 96 + t * (w - 60)
        y = h * 0.52 - math.sin(t * 7.4) * h * 0.20
        top.append((x, y - band / 2))
        bottom.append((x, y + band / 2))
    c.path("M " + " L ".join(f"{n(x)} {n(y)}" for x, y in top)
           + " L " + " L ".join(f"{n(x)} {n(y)}" for x, y in reversed(bottom))
           + " Z", fill=ink)
    _ring(c, 330, 62, 40, ink)


def survival(c, w, h, ink) -> None:
    """Life contingencies: a quarter disc falling away to the right."""
    _frame(c, w, h, ink)
    r = 150
    cx, cy = 176, h * 0.79
    c.path(f"M {n(cx)} {n(cy - r)} A {r} {r} 0 0 1 {n(cx + r)} {n(cy)} "
           f"L {n(cx)} {n(cy)} Z", fill=ink)
    _box(c, cx + r + 16, h * 0.52, 62, h * 0.27, ink, solid=False)
    _ring(c, 344, 58, 36, ink)


def arrivals(c, w, h, ink) -> None:
    """Poisson processes: bars stepping up, one mark per arrival."""
    _frame(c, w, h, ink)
    bar = 26
    for i, k in enumerate((0.30, 0.46, 0.58, 0.74, 0.92)):
        x = 150 + i * (bar + 18)
        top = h * 0.79 - h * k * 0.78
        _box(c, x, top, bar, h * k * 0.78, ink, solid=i % 2 == 1)
        c.circle(x + bar / 2, top - 16, 7, fill=ink)
    _ring(c, 108, 62, 34, ink)


def compounding(c, w, h, ink) -> None:
    """Interest theory: a quarter disc sweeping up out of the corner."""
    _frame(c, w, h, ink)
    r = 196
    cx, cy = 150, h * 0.79
    c.path(f"M {n(cx)} {n(cy)} L {n(cx + r)} {n(cy)} "
           f"A {r} {r} 0 0 0 {n(cx)} {n(cy - r)} Z", fill=ink)
    for i in range(3):
        c.circle(cx, cy, r * (1.10 + i * 0.16), fill="none", stroke=ink, width=LINE)
    _ring(c, 348, 56, 32, ink)


def shield(c, w, h, ink) -> None:
    """A standard of practice: the shield, with its tick cut out."""
    _frame(c, w, h, ink)
    cx, cy, r = 292, h * 0.50, 104
    c.path(f"M {n(cx)} {n(cy - r * 0.92)} "
           f"L {n(cx + r * 0.72)} {n(cy - r * 0.48)} "
           f"L {n(cx + r * 0.72)} {n(cy + r * 0.22)} "
           f"Q {n(cx + r * 0.72)} {n(cy + r * 0.76)} {n(cx)} {n(cy + r * 0.96)} "
           f"Q {n(cx - r * 0.72)} {n(cy + r * 0.76)} {n(cx - r * 0.72)} {n(cy + r * 0.22)} "
           f"L {n(cx - r * 0.72)} {n(cy - r * 0.48)} Z", fill=ink)
    c.path(f"M {n(cx - r * 0.34)} {n(cy + r * 0.02)} "
           f"L {n(cx - r * 0.06)} {n(cy + r * 0.32)} "
           f"L {n(cx + r * 0.38)} {n(cy - r * 0.34)}",
           stroke=PAPER, width=13)
    _ring(c, 162, 92, 40, ink)


def lattice(c, w, h, ink) -> None:
    """No single picture fits: a grid of points, and one disc to anchor it."""
    _frame(c, w, h, ink)
    c.circle(316, 78, 92, fill=ink)
    for row in range(4):
        for col in range(7):
            x, y = 132 + col * 34, 44 + row * 40
            inside = (x - 316) ** 2 + (y - 78) ** 2 < 92 ** 2
            if inside:
                c.circle(x, y, 6.5, fill=PAPER)
            else:
                _ring(c, x, y, 6.5, ink)


MOTIFS = {
    "bell": bell,
    "regression": regression,
    "triangle": triangle,
    "wave": wave,
    "survival": survival,
    "arrivals": arrivals,
    "compounding": compounding,
    "shield": shield,
    "lattice": lattice,
}
