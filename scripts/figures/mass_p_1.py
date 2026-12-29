"""Direction A, "Mass": Exam P general probability, sets and counting.

The Venn figures are one family: E and F are the same two circles in the same
place inside the same S (Set Theory, Venn Diagram, Addition Rule, Conditional
Probability; Mutually Exclusive slides them apart at the same size), so a
student paging through sees one picture change. The two unit-square figures
(Independent Events, Multiplication Rule) share their square the same way, and
Combination and Permutation share their four objects.
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, square,
                      INK, SURF, SOFT, BX0, BX1, BCX, BCY, vcard)

# ── the Venn family's one geometry ─────────────────────────────────────────
SX, SY, SW, SH = 24, 84, 312, 296          # the sample space S
VCY, VR, VSEP = 236, 70, 72                # circle centre height, radius, gap
EX, FX = BCX - VSEP / 2, BCX + VSEP / 2    # centres of E and F
HH = math.sqrt(VR * VR - (VSEP / 2) ** 2)  # half-height of the lens


def _s_frame(f, fill="none", name=True):
    # S is an outline: the figure has no grey, so the space is drawn, not tinted.
    f.rect(SX, SY, SW, SH, rx=8, fill=fill, stroke=INK, stroke_width="1.5")
    if name:
        label(f, SX + 14, SY + 22, "S", anchor="start")


def _lens(dx=0.0):
    cx = BCX + dx
    return (f"M{cx},{VCY - HH:.2f} A{VR},{VR} 0 0 1 {cx},{VCY + HH:.2f} "
            f"A{VR},{VR} 0 0 1 {cx},{VCY - HH:.2f} Z")


def _e_only(dx=0.0):
    cx = BCX + dx
    return (f"M{cx},{VCY - HH:.2f} A{VR},{VR} 0 1 0 {cx},{VCY + HH:.2f} "
            f"A{VR},{VR} 0 0 1 {cx},{VCY - HH:.2f} Z")


def _f_only(dx=0.0):
    cx = BCX + dx
    return (f"M{cx},{VCY - HH:.2f} A{VR},{VR} 0 1 1 {cx},{VCY + HH:.2f} "
            f"A{VR},{VR} 0 0 0 {cx},{VCY - HH:.2f} Z")


def _ef_names(f, backed=False, e_dx=0.0, f_dx=0.0):
    """E above-left of its circle, F above-right of its own."""
    for x, s in ((EX - VR * 0.78 + e_dx, "E"), (FX + VR * 0.78 + f_dx, "F")):
        if backed:
            f.rect(x - 10, VCY - VR - 24, 20, 20, rx=4, fill=SURF)
        label(f, x, VCY - VR - 8, s, size=14)


def _backed(f, x, y, s, w=38):
    """A label on a hatched region, on a small patch of ground."""
    f.rect(x - w / 2, y - 14, w, 19, rx=4, fill=SURF)
    label(f, x, y, s)


# ═══════════════════════════════════════════════════════════════════════════

@mass("Probability", "A disc cut into twelve equal slices, the equally likely outcomes, "
      "five of them solid as the event E, so E has probability five twelfths")
def probability():
    f = vcard()
    cx, cy, r, n = BCX, BCY - 10, 124, 12
    pts = [(cx + r * math.sin(2 * math.pi * k / n), cy - r * math.cos(2 * math.pi * k / n))
           for k in range(n + 1)]
    # the outcomes are counted round the disc one slice at a time, the five in
    # E first and solid, on to twelve; then E is named, and its share read off
    with f.phase(1), f.motion("F", gap=0.2):
        for k in range(n):
            (x0, y0), (x1, y1) = pts[k], pts[k + 1]
            d = f"M{cx},{cy} L{x0:.2f},{y0:.2f} A{r},{r} 0 0 1 {x1:.2f},{y1:.2f} Z"
            if k < 5:
                f.path(d, cls="", fill=INK, stroke=INK, stroke_width="2",
                       stroke_linejoin="round")
            else:
                f.path(d, cls="", fill="none", stroke=INK, stroke_width="2",
                       stroke_linejoin="round")
    # the cuts are in the ground's colour: there from the start, seen as each
    # solid slice lands under them
    with f.together(), f.motion("F"):
        for k in range(1, 5):   # the cuts between the equally likely outcomes in E
            f.line(cx, cy, *pts[k], cls="", stroke=SURF, stroke_width="3")
    mid = 2 * math.pi * 2.5 / n
    with f.phase(2):
        label(f, cx + 0.62 * r * math.sin(mid), cy - 0.62 * r * math.cos(mid) + 6, "E",
              size=16, on_ink=True)
    with f.phase(3), f.emph():
        label(f, cx, cy + r + 30, "5 of 12", size=14)
    return f


@mass("Set Function", "Three sets E, F and G inside S, each sent by an arrow to a solid "
      "bar whose length is the number the set function gives it: 0.80, 0.48 and 0.18")
def set_function():
    f = vcard()
    # the sets in S and the scale of numbers are given; then the function takes
    # one set at a time: its arrow leaves the set and its number grows on the scale
    with f.together():
        f.rect(24, 96, 128, 280, rx=8, fill="none", stroke=INK, stroke_width="1.5")
        label(f, 36, 118, "S", anchor="start")
    x0, scale = 192, 118
    baseline_top, baseline_bot = 110, 362
    with f.together():
        f.line(x0, baseline_top, x0, baseline_bot, cls="", stroke=INK, stroke_width="2")
    for n, (cy, name, v) in enumerate(((150, "E", 0.80), (236, "F", 0.48), (322, "G", 0.18))):
        with f.phase(1), f.together(), f.motion("F"):
            f.ellipse(88, cy, 48, 26, fill=SURF, stroke=INK, stroke_width="2")
            label(f, 88, cy + 5, name, size=14)
        with f.phase(2):
            if n:
                f.beat(0.3)
            f.arrow(140, cy, x0 - 6, cy, width=2)
            with f.motion("R", dur=0.7, gap=0.5):
                f.rect(x0, cy - 16, v * scale, 32, fill=INK)
            label(f, x0 + v * scale + 8, cy + 5, f"{v:.2f}", anchor="start")
    # the scale's two ends
    with f.together():
        for v, s in ((0, "0"), (1, "1")):
            x = x0 + v * scale
            f.line(x, baseline_bot, x, baseline_bot + 8, cls="", stroke=INK, stroke_width="2")
            label(f, x, baseline_bot + 24, s, size=12)
        f.line(x0, baseline_bot, x0 + scale, baseline_bot, cls="", stroke=INK, stroke_width="2")
    return f


def _die(f, cx, cy, s, n):
    f.rect(cx - s / 2, cy - s / 2, s, s, rx=0.16 * s, fill=SURF, stroke=INK,
           stroke_width="2")
    o = 0.26 * s
    spots = {1: [(0, 0)], 2: [(-1, -1), (1, 1)], 3: [(-1, -1), (0, 0), (1, 1)],
             4: [(-1, -1), (1, -1), (-1, 1), (1, 1)],
             5: [(-1, -1), (1, -1), (0, 0), (-1, 1), (1, 1)],
             6: [(-1, -1), (1, -1), (-1, 0), (1, 0), (-1, 1), (1, 1)]}[n]
    for dx, dy in spots:
        f.circle(cx + dx * o, cy + dy * o, 0.09 * s, fill=INK)


@mass("Sample Space", "The six faces of a die laid out inside S, one for each outcome of "
      "a roll")
def sample_space():
    f = vcard()
    # S is opened, then the outcomes of a roll are put in it one at a time,
    # 1 to 6, until every one is there
    with f.together():
        _s_frame(f)
    for i in range(6):
        with f.phase(1), f.together(), f.motion("P", gap=0.4):
            _die(f, BCX - 92 + (i % 3) * 92, 196 + (i // 3) * 100, 70, i + 1)
    return f


@mass("Event", "Eight outcomes as dots in S: four of them inside the solid event E, one "
      "alone inside the simple event F")
def event():
    f = vcard()
    # an event is some of the outcomes: E, and the four outcomes in it counted;
    # the outcomes of S that are not in E; then F is drawn round just one of them
    with f.together():
        _s_frame(f)
    with f.phase(1):
        f.ellipse(126, 248, 82, 100, fill=INK)
        label(f, 126, 214, "E", size=16, on_ink=True)
    with f.phase(3):
        with f.motion("D", dur=0.8):
            f.circle(262, 158, 30, fill="none", stroke=INK, stroke_width="2")
        label(f, 262, 116, "F", size=14)
    for x, y, inside in [(100, 252, 1), (152, 244, 1), (110, 304, 1), (160, 296, 1),
             (262, 158, 0), (240, 262, 0), (296, 238, 0), (282, 336, 0)]:
        with f.phase(1 if inside else 2), f.motion("P", gap=0.25):
            f.circle(x, y, 6, fill=SURF if inside else INK)
    return f


@mass("Axioms of Probability", "S as a rectangle one unit wide over a ruler from 0 to 1, "
      "with two disjoint events side by side whose widths, 0.30 and 0.25, add to 0.55")
def axioms_of_probability():
    f = vcard()
    x0, x1, y0, y1 = 40, 320, 110, 296
    w = x1 - x0
    e1, e2 = 0.30, 0.25
    # S is the whole, measured 1 on a ruler that starts at 0; probability then
    # runs in from 0 through E₁ to 0.30 and on through E₂, and the two disjoint
    # widths end at their sum, 0.55
    with f.together():
        f.rect(x0, y0, w, y1 - y0, fill="none", stroke=INK, stroke_width="2")
    with f.phase(1), f.motion("R", dur=1.4, gap=0.45):
        f.rect(x0, y0, w * (e1 + e2), y1 - y0, fill=INK)
    with f.together(), f.motion("F"):   # in the ground's colour: seen once the ink passes it
        f.line(x0 + w * e1, y0, x0 + w * e1, y1, cls="", stroke=SURF, stroke_width="3")
    with f.phase(1):
        label(f, x0 + w * e1 / 2, (y0 + y1) / 2 + 6, "E₁", size=15, on_ink=True)
    with f.phase(2):
        label(f, x0 + w * (e1 + e2 / 2), (y0 + y1) / 2 + 6, "E₂", size=15, on_ink=True)
    with f.together():
        label(f, x0 + w * (1 + e1 + e2) / 2, (y0 + y1) / 2 + 6, "S", size=15)
        yb = 326
        baseline(f, x0, x1, yb)
    for v, s in ((0, "0"), (e1, "0.30"), (e1 + e2, "0.55"), (1, "1")):
        x = x0 + w * v
        if v in (0, 1):
            with f.together():
                f.line(x, yb, x, yb + 8, cls="", stroke=INK, stroke_width="2")
                label(f, x, yb + 26, s, size=12)
        else:
            with f.phase(1 if v == e1 else 2), f.together():
                f.line(x, yb, x, yb + 8, cls="", stroke=INK, stroke_width="2")
                with f.emph(1.12 if v != e1 else 0):
                    label(f, x, yb + 26, s, size=12)
    return f


@mass("Set Theory", "E and F inside S cut along their edges into their pieces and pulled "
      "apart: E without F, the overlap E and F, F without E, and around them the outside")
def set_theory():
    f = vcard()
    # E and F start as the two whole circles of the Venn diagram; they are cut
    # along their edges and the pieces pulled apart; each piece is then named,
    # and last what is outside both
    with f.together():
        _s_frame(f, name=False)
    pull = 10
    with f.phase(1), f.together():
        with f.motion("M", x=pull, dur=1.5):
            f.path(_e_only(-pull), cls="", fill=INK)
        with f.motion("F"):
            f.path(_lens(), cls="", fill=INK)
        with f.motion("M", x=-pull, dur=1.5):
            f.path(_f_only(pull), cls="", fill=INK)
    with f.phase(2), f.motion("F", gap=0.35):
        label(f, EX - 28 - pull, VCY + 5, "E \\ F", on_ink=True)
        label(f, BCX, VCY + 5, "E ∩ F", on_ink=True)
        label(f, FX + 28 + pull, VCY + 5, "F \\ E", on_ink=True)
    with f.phase(3):
        label(f, SX + SW - 14, SY + SH - 16, "(E ∪ F)ᶜ", anchor="end")
    return f


@mass("Venn Diagram", "Two overlapping events E and F inside S, with the probability of "
      "each of the four regions written in it: 0.50, 0.20, 0.20 and 0.10")
def venn_diagram():
    f = vcard()
    # S, then E and F are drawn in it; the two circles cut S into four regions,
    # and each gets its probability in turn, the outside last
    with f.together():
        _s_frame(f)
    with f.phase(1):
        with f.motion("D", dur=0.8, gap=0.5):
            for x in (EX, FX):
                f.circle(x, VCY, VR, fill="none", stroke=INK, stroke_width="2")
        with f.together():
            _ef_names(f)
    with f.phase(2), f.motion("F", gap=0.45):
        label(f, EX - 30, VCY + 5, "0.50")
        label(f, BCX, VCY + 5, "0.20")
        label(f, FX + 30, VCY + 5, "0.20")
        label(f, SX + SW - 16, SY + SH - 16, "0.10", anchor="end")
    return f


@mass("Combinatorics", "A four-by-four grid of every ordered pick of two from A, B, C and "
      "D: the diagonal, which repeats a letter, hatched; the cells above it solid and the "
      "mirror cells below it outlined")
def combinatorics():
    f = vcard()
    letters, cell = "ABCD", 58
    x0, y0 = BCX - 2 * cell + 14, 128
    # a first pick down the side and a second along the top; the six pairs are
    # counted in; each is then mirrored across the diagonal into the same pair
    # in the other order; last, the diagonal, a letter picked twice, is struck out
    off = hatch(f)
    for i in range(4):
        with f.together():
            label(f, x0 - 14, y0 + (i + 0.5) * cell + 5, letters[i], anchor="end", size=14)
            label(f, x0 + (i + 0.5) * cell, y0 - 12, letters[i], size=14)
        for j in range(4):
            x, y, s = x0 + j * cell + 3, y0 + i * cell + 3, cell - 6
            if i == j:
                with f.phase(3), f.motion("F", gap=0.15):
                    f.rect(x, y, s, s, fill=off, stroke=INK, stroke_width="1.4")
            elif j > i:
                with f.phase(1), f.motion("P", gap=0.22):
                    f.rect(x, y, s, s, fill=INK)
            else:
                # from its mirror cell, where the same two letters were counted
                with f.phase(2), f.motion("M", x=(i - j) * cell, y=(j - i) * cell,
                                          dur=0.8, gap=0.22):
                    f.rect(x + 1, y + 1, s - 2, s - 2, fill="none", stroke=INK,
                           stroke_width="2")
    with f.together():
        label(f, x0 - 14, y0 - 12, "1st", anchor="end", size=12)
        label(f, x0 + 2 * cell, y0 - 36, "2nd", size=12)
    return f


_NODES = [(84, 140), (276, 140), (276, 324), (84, 324)]
_NR = 24


def _nodes(f):
    for (x, y), s in zip(_NODES, "ABCD"):
        f.circle(x, y, _NR, fill=INK)
        label(f, x, y + 6, s, size=15, on_ink=True)


@mass("Combination", "Four objects A to D joined by every possible line between two of "
      "them: six lines, one for each unordered pair")
def combination():
    f = vcard()
    # the four objects are given; then every choice of two is drawn as one
    # line, one at a time, and there are six
    with f.phase(1), f.motion("D", dur=0.6, gap=0.5):
        for i in range(4):
            for j in range(i + 1, 4):
                (xa, ya), (xb, yb) = _NODES[i], _NODES[j]
                f.line(xa, ya, xb, yb, cls="", stroke=INK, stroke_width="3")
    with f.together():
        _nodes(f)
    return f


@mass("Permutation", "The same four objects with a pair of opposing arrows between every "
      "two of them: twelve arrows, one for each ordered pair")
def permutation():
    f = vcard()
    for i in range(4):
        for j in range(i + 1, 4):
            (xa, ya), (xb, yb) = _NODES[i], _NODES[j]
            d = math.hypot(xb - xa, yb - ya)
            ux, uy = (xb - xa) / d, (yb - ya) / d
            nx, ny = -uy * 7, ux * 7
            # the four objects are given; then each pair is taken in one
            # order and straight away in the other: two arrows a pair, twelve
            with f.phase(1):
                with f.motion(gap=0.22):
                    f.arrow(xa + ux * (_NR + 6) + nx, ya + uy * (_NR + 6) + ny,
                            xb - ux * (_NR + 8) + nx, yb - uy * (_NR + 8) + ny, width=2)
                with f.motion(gap=0.5):
                    f.arrow(xb - ux * (_NR + 6) - nx, yb - uy * (_NR + 6) - ny,
                            xa + ux * (_NR + 8) - nx, ya + uy * (_NR + 8) - ny, width=2)
    with f.together():
        _nodes(f)
    return f


# ── the unit square shared by Independent Events and the Multiplication Rule ──
QX, QY, QS = 86, 92, 232


def _unit_square(f):
    f.rect(QX, QY, QS, QS, fill="none", stroke=INK, stroke_width="2")


@mass("Independent Events", "A unit square cut 0.6 across for E and 0.5 down for F, the "
      "corner where they cross solid, its area 0.30 the product of the two")
def independent_events():
    f = vcard()
    pa, pb = 0.6, 0.5
    # the unit square is cut 0.6 across for E, then, without regard to that
    # cut, 0.5 down for F; the corner where both hold grows out to 0.6 by 0.5
    with f.together():
        _unit_square(f)
    with f.phase(3), f.motion("S", origin="0 0", dur=0.9):
        f.rect(QX, QY, QS * pa, QS * pb, fill=INK)
    with f.phase(1), f.motion("D", dur=0.7):
        f.line(QX + QS * pa, QY, QX + QS * pa, QY + QS, cls="", stroke=INK, stroke_width="2")
    with f.phase(2), f.motion("D", dur=0.7):
        f.line(QX, QY + QS * pb, QX + QS, QY + QS * pb, cls="", stroke=INK, stroke_width="2")
    with f.phase(3), f.emph():
        label(f, QX + QS * pa / 2, QY + QS * pb / 2 + 6, "0.30", size=15, on_ink=True)
    with f.phase(1):
        label(f, QX + QS * pa / 2, QY + QS * 0.78, "E", size=14)
    with f.phase(2):
        label(f, QX + QS * (1 + pa) / 2, QY + QS * pb / 2 + 5, "F", size=14)
    yb = QY + QS + 22
    with f.phase(1), f.together():
        f.line(QX, yb, QX + QS * pa, yb, cls="", stroke=INK, stroke_width="2")
        for x in (QX, QX + QS * pa):
            f.line(x, yb - 5, x, yb + 5, cls="", stroke=INK, stroke_width="2")
        label(f, QX + QS * pa / 2, yb + 22, "0.6")
    xb = QX - 18
    with f.phase(2), f.together():
        f.line(xb, QY, xb, QY + QS * pb, cls="", stroke=INK, stroke_width="2")
        for y in (QY, QY + QS * pb):
            f.line(xb - 5, y, xb + 5, y, cls="", stroke=INK, stroke_width="2")
        label(f, xb - 10, QY + QS * pb / 2 + 5, "0.5", anchor="end")
    return f


@mass("Mutually Exclusive Events", "The two circles E and F of the Venn diagram pulled "
      "apart inside S until no part of one lies in the other")
def mutually_exclusive_events():
    f = vcard()
    # E and F start where the Venn diagram has them, overlapping, and are
    # pulled apart until they share nothing
    with f.together():
        _s_frame(f)
    with f.phase(1), f.together():
        for x, s in ((BCX - VR - 8, "E"), (BCX + VR + 8, "F")):
            with f.motion("M", x=(EX if s == "E" else FX) - x, dur=1.6):
                f.circle(x, VCY, VR, fill=INK)
                label(f, x, VCY + 6, s, size=16, on_ink=True)
    return f


@mass("Probability Addition Rule", "E and F solid inside S, their overlap hatched as the "
      "part both circles count; 0.30, 0.15 and 0.25 make a union of 0.70 on a ruler below")
def probability_addition_rule():
    f = vcard()
    # E is laid down, then F on top of it; the overlap, which both circles
    # counted, is hatched as taken off once; the three pieces are then read
    # across and the union is measured below them
    with f.together():
        _s_frame(f)
    with f.phase(1), f.motion("P", dur=0.6, gap=0.6):
        for x in (EX, FX):
            f.circle(x, VCY, VR, fill=INK)
    with f.phase(2), f.together(), f.motion("F", dur=0.7):
        f.path(_lens(), cls="", fill=SURF)
        f.path(_lens(), cls="", fill=hatch(f), stroke=INK, stroke_width="2")
    with f.phase(1), f.together():
        _ef_names(f)
    with f.phase(3):
        with f.motion("F", gap=0.35):
            label(f, EX - 30, VCY + 5, "0.30", on_ink=True)
        with f.together(), f.motion("F", gap=0.35):
            _backed(f, BCX, VCY + 5, "0.15")
        label(f, FX + 30, VCY + 5, "0.25", on_ink=True)
    yb = VCY + VR + 24
    x0, x1 = EX - VR, FX + VR
    with f.phase(4):
        with f.together():
            f.line(x0, yb, x1, yb, cls="", stroke=INK, stroke_width="2")
            for x in (x0, x1):
                f.line(x, yb - 6, x, yb + 6, cls="", stroke=INK, stroke_width="2")
        with f.emph():
            label(f, BCX, yb + 24, "0.70")
    return f


@mass("Probability Multiplication Rule", "A unit square cut into a column E of width 0.30, "
      "and inside that column the part F of height 0.80 solid, so the solid block is "
      "0.30 of 0.80, an area of 0.24")
def probability_multiplication_rule():
    f = vcard()
    pe, pf = 0.30, 0.80
    # first E: the square is cut into a column 0.30 wide. Then F given E:
    # inside that column only, the ink fills 0.80 of the way down. What is
    # solid is 0.30 of 0.80
    with f.together():
        _unit_square(f)
    with f.phase(1), f.motion("D", dur=0.7):
        f.line(QX + QS * pe, QY, QX + QS * pe, QY + QS, cls="", stroke=INK, stroke_width="2")
    with f.phase(2), f.motion("T", dur=1.2):
        f.rect(QX, QY, QS * pe, QS * pf, fill=INK)
    with f.phase(3), f.emph():
        label(f, QX + QS * pe / 2, QY + QS * pf / 2 + 6, "0.24", size=15, on_ink=True)
    with f.phase(1):
        with f.together():
            label(f, QX + QS * pe / 2, QY + QS * (1 + pf) / 2 + 5, "E", size=14)
            label(f, QX + QS * (1 + pe) / 2, QY + QS / 2 + 5, "Eᶜ", size=14)
        yb = QY + QS + 22
        with f.together():
            f.line(QX, yb, QX + QS * pe, yb, cls="", stroke=INK, stroke_width="2")
            for x in (QX, QX + QS * pe):
                f.line(x, yb - 5, x, yb + 5, cls="", stroke=INK, stroke_width="2")
            label(f, QX + QS * pe / 2, yb + 22, "0.30")
    xb = QX - 18
    with f.phase(2), f.together():
        f.line(xb, QY, xb, QY + QS * pf, cls="", stroke=INK, stroke_width="2")
        for y in (QY, QY + QS * pf):
            f.line(xb - 5, y, xb + 5, y, cls="", stroke=INK, stroke_width="2")
        label(f, xb - 8, QY + QS * pf / 2 + 5, "0.80", anchor="end")
    return f


@mass("Inclusion-Exclusion Principle", "Three overlapping circles E, F and G: each region "
      "covered by two circles hatched with a minus, the region covered by all three solid "
      "with a plus, and each region covered once marked plus")
def inclusion_exclusion():
    f = vcard()
    cx, cy, r = BCX, BCY + 14, 80
    cs = {"E": (cx, cy - 44), "F": (cx - 50, cy + 38), "G": (cx + 50, cy + 38)}
    for k, (x, y) in cs.items():
        f.defs.append(f'<clipPath id="ie1{k}"><circle cx="{x}" cy="{y}" r="{r}"/></clipPath>')
    # the three circles; add each one; take off each overlap of two, which was
    # counted twice; put back the middle, which was added three times and taken
    # off three times
    off = hatch(f)
    with f.phase(3), f.motion("F", dur=0.5, gap=0.3):
        for a, b in (("E", "F"), ("E", "G"), ("F", "G")):
            x, y = cs[b]
            f.raw(f'<g clip-path="url(#ie1{a})"><circle cx="{x}" cy="{y}" r="{r}" '
                  f'fill="{off}"/></g>')
    x, y = cs["G"]
    with f.phase(4), f.motion("F", dur=0.5):
        f.raw(f'<g clip-path="url(#ie1E)"><g clip-path="url(#ie1F)"><circle cx="{x}" '
              f'cy="{y}" r="{r}" fill="{INK}"/></g></g>')
    with f.phase(1), f.motion("D", dur=0.7, gap=0.35):
        for x, y in cs.values():
            f.circle(x, y, r, fill="none", stroke=INK, stroke_width="2")
    with f.phase(1), f.together():
        label(f, cx - 74, cy - 112, "E", size=14)
        label(f, cx - 128, cy + 116, "F", size=14)
        label(f, cx + 128, cy + 116, "G", size=14)
    with f.phase(2), f.motion("P", gap=0.3):
        for x, y in ((cx, cy - 86), (cx - 82, cy + 68), (cx + 82, cy + 68)):
            label(f, x, y + 7, "+", size=20)
    for x, y in ((cx - 46, cy - 12), (cx + 46, cy - 12), (cx, cy + 74)):
        with f.phase(3), f.together(), f.motion("P", gap=0.3):
            f.circle(x, y, 11, fill=SURF)
            label(f, x, y + 7, "−", size=20)
    with f.phase(4), f.emph(1.3):
        label(f, cx, cy + 16, "+", size=20, on_ink=True)
    return f


@mass("Conditional Probability", "The Venn diagram of E and F with everything outside F "
      "hatched away, so F is the whole space: the overlap, 0.12, is solid, and F without "
      "E is 0.28")
def conditional_probability():
    f = vcard()
    # both events in S; then F is given, and everything outside it is struck
    # out; what is left of E is the overlap, a share of F alone
    with f.together():
        _s_frame(f, name=False)
    with f.phase(2), f.motion("W", dur=1.2):
        f.path(f"M{SX},{SY} h{SW} v{SH} h{-SW} Z "
               f"M{FX - VR},{VCY} a{VR},{VR} 0 1 0 {2 * VR},0 a{VR},{VR} 0 1 0 {-2 * VR},0 Z",
               cls="", fill=hatch(f, gap=7), fill_rule="evenodd", stroke="none")
    f.circle(FX, VCY, VR, fill=SURF)
    with f.phase(3), f.motion("P"), f.emph(1.1):
        f.path(_lens(), cls="", fill=INK)
    with f.phase(1), f.motion("F"):
        f.circle(EX, VCY, VR, fill="none", stroke=INK, stroke_width="1.6",
                 stroke_dasharray="5 4")
    with f.phase(1):
        f.circle(FX, VCY, VR, fill="none", stroke=INK, stroke_width="3")
        with f.together():
            _ef_names(f, backed=True)
    with f.phase(3):
        label(f, BCX, VCY + 5, "0.12", size=12, on_ink=True)
        label(f, FX + 30, VCY + 5, "0.28")
    return f
