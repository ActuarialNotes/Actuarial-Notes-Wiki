"""Direction A: the two Exam P figures drawn while choosing the direction.
They are the reference for the rest of the set."""
from __future__ import annotations

from mass_kit import *  # noqa: F401,F403
from mass_kit import mass, label, INK, SURF, GREY, BX0, BY0, BX1, BY1, BCX, BCY, vcard

COV_PTS = [(2.0, 1.7), (1.3, 0.6), (0.5, 1.2), (-1.6, -1.4), (-0.7, -0.5), (-0.9, 0.7), (1.1, -0.45)]
LTP = [("F₁", 0.30, "0.03"), ("F₂", 0.25, "0.10"), ("F₃", 0.25, "0.05"), ("F₄", 0.20, "0.01")]


@mass("Covariance", "Seven points, each making a rectangle with the two means: the rectangles where both deviations share a sign are solid, the others hatched, so the covariance is their net area")
def covariance():
    f = vcard()
    cx, cy, s = BCX, BCY + 6, 62
    off = f.hatch(INK, gap=5, width=1.2)
    # largest first, so the small ones sit on top and every edge shows
    for x, y in sorted(COV_PTS, key=lambda p: -abs(p[0] * p[1])):
        px, py = cx + x * s, cy - y * s
        pos = x * y > 0
        f.rect(min(cx, px), min(cy, py), abs(px - cx), abs(py - cy),
               fill=INK if pos else off, stroke=INK if not pos else SURF,
               stroke_width="1.4" if not pos else "2")
    f.line(BX0 + 10, cy, BX1 - 10, cy, cls="", stroke=INK, stroke_width="2")
    f.line(cx, BY0 + 8, cx, BY1 - 8, cls="", stroke=INK, stroke_width="2")
    for x, y in COV_PTS:
        f.circle(cx + x * s, cy - y * s, 6.5, fill=SURF, stroke=INK, stroke_width="2.4")
    label(f, BX1 - 8, cy - 10, "X", anchor="end")
    label(f, cx + 10, BY0 + 18, "Y", anchor="start")
    return f


@mass("The Law of Total Probability", "A disc E cut along four columns F1 to F4 and its slices pulled apart, each slice marked with its probability")
def law_of_total_probability():
    """E cut along the partition and the slices pulled apart: E is their sum."""
    f = vcard()
    r, cy, gap = 112, BCY + 18, 12
    x0 = BCX - r - gap * 1.5
    f.defs.append(f'<clipPath id="ltpA"><circle cx="{BCX}" cy="{cy}" r="{r}"/></clipPath>')
    x = BCX - r
    for i, (name, frac, p) in enumerate(LTP):
        w = 2 * r * frac
        shift = (i - 1.5) * gap
        # the column of the partition, as an outline, carries the slice
        f.rect(x + shift, BY0 + 30, w, BY1 - BY0 - 40, fill="none", stroke=GREY,
               stroke_width="1")
        f.raw(f'<g transform="translate({shift:.1f},0)"><g clip-path="url(#ltpA)">'
              f'<rect x="{x:.1f}" y="{cy - r}" width="{w:.1f}" height="{2 * r}" fill="{INK}"/>'
              f'</g></g>')
        label(f, x + shift + w / 2, BY0 + 20, name)
        label(f, x + shift + w / 2, cy + 5, p, size=13, on_ink=True)
        x += w
    label(f, BCX - r - 2 * gap - 8, cy + 5, "E", anchor="end", size=14)
    return f

