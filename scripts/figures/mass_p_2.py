"""Direction A, "Mass": Exam P, set 2 — Bayes, the univariate distributions and
their moments, and the five named discrete distributions.

The distributions are one family. A probability mass is a solid bar standing on
one baseline, its height the probability; a density is a solid shape on the same
kind of baseline. The part a concept is about is solid, the rest outlined or
hatched. The named discrete distributions show their mechanism above the bars
(the trials, the draw, the month's events) and the bar it lands on is solid.
Numbers and running examples are the concept pages' own.
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, density, disc, square,  # noqa: F401
                      knockout_lines, vcard, INK, GREY, DIM, SURF, SOFT, EDGE,
                      BX0, BY0, BX1, BY1, BCX, BCY)

OUT = dict(fill="none", stroke=INK, stroke_width="2")     # an outlined shape
DASH = dict(fill="none", stroke=INK, stroke_width="1.4", stroke_dasharray="3 3")


def _binom_pmf(n, p, k):
    return math.comb(n, k) * p ** k * (1 - p) ** (n - k)


def _tick(f, x, y, s, size=12):
    f.line(x, y, x, y + 5, cls="", stroke=INK, stroke_width="2")
    label(f, x, y + 20, s, size=size)


def _bars(f, ks, masses, x_of, y_base, h_per, w, solid=None, ticks=None, size=12,
          steps=(1, 1), gap=0.25):
    """Masses as bars on one baseline. `solid` is the set of k drawn solid (None:
    all solid); the rest are outlines.

    The baseline and its numbers are the setting. The solid bars rise in step
    `steps[0]` (the one bar a mechanism lands on pulses), the outlined ones,
    what else could have happened, in step `steps[1]`."""
    for k, m in zip(ks, masses):
        h = m * h_per
        x = x_of(k) - w / 2
        if solid is None or k in solid:
            with f.phase(steps[0]), f.motion("U", gap=gap), f.emph(1.12 if solid else 0):
                f.rect(x, y_base - h, w, h, fill=INK)
        elif h > 0.5:
            with f.phase(steps[1]), f.motion(None, dur=0.4, gap=0.05):
                f.rect(x + 1, y_base - h + 1, w - 2, h - 1, fill="none", stroke=INK,
                       stroke_width="1.6")
    with f.phase(0), f.together():
        baseline(f, x_of(ks[0]) - w, x_of(ks[-1]) + w, y_base)
        for k in (ticks if ticks is not None else ks):
            label(f, x_of(k), y_base + 18, str(k), size=size)


# ═══════════════════════════════════════════════════════════════════════════

@mass("Bayes Theorem", "A square cut into a narrow high-risk column of width 0.20 and a "
      "wide low-risk column of width 0.80, the claiming part of each solid and equal in "
      "area at 0.08, and below them the two solid pieces joined into one bar of claims, "
      "half high-risk")
def bayes_theorem():
    f = vcard()
    p_h, p_ch, p_cl = 0.20, 0.40, 0.10
    x0, y0, w, h = 62, 92, 236, 196
    split = x0 + w * p_h
    by, bh = 322, 36
    # the prior split of the policies; the claiming part of each column rises to
    # its rate, and the two parts are the same 0.08; given a claim, those two
    # parts leave the square and are the whole, so H is half of it
    with f.together():
        f.rect(x0, y0, w, h, **OUT)
        f.line(split, y0, split, y0 + h, cls="", stroke=INK, stroke_width="2")
    with f.phase(1), f.motion("U", dur=0.7, gap=0.35):
        f.rect(x0, y0 + h * (1 - p_ch), w * p_h, h * p_ch, fill=INK)
        f.rect(split, y0 + h * (1 - p_cl), w * (1 - p_h), h * p_cl, fill=INK)
    with f.together():
        label(f, x0 + w * p_h / 2, y0 - 9, "H 0.20")
        label(f, split + w * (1 - p_h) / 2, y0 - 9, "L 0.80")
    with f.phase(1):
        label(f, x0 - 7, y0 + h * (1 - p_ch) + 5, "0.40", anchor="end", size=12)
        label(f, x0 + w + 7, y0 + h * (1 - p_cl) + 5, "0.10", anchor="start", size=12)
    with f.phase(2), f.together():
        label(f, x0 + w * p_h / 2, y0 + h - h * p_ch / 2 + 5, "0.08", on_ink=True)
        label(f, split + w * (1 - p_h) / 2, y0 + h - h * p_cl / 2 + 5, "0.08", on_ink=True)
    # the claims, the two pieces together, become the whole: each half of the bar
    # starts as its piece of the square, in its place and at its size
    drop = y0 + h - (by + bh)
    with f.phase(3), f.together():
        with f.motion("M", x=x0 + w * p_h / 2 - (x0 + w / 4), y=drop,
                      sx=w * p_h / (w / 2), sy=h * p_ch / bh, dur=1.3):
            f.rect(x0, by, w / 2, bh, fill=INK)
        with f.motion("M", x=split + w * (1 - p_h) / 2 - (x0 + 3 * w / 4), y=drop,
                      sx=w * (1 - p_h) / (w / 2), sy=h * p_cl / bh, dur=1.3):
            f.rect(x0 + w / 2, by, w / 2, bh, **OUT)
    with f.phase(4):
        with f.emph(1.15):
            label(f, x0 + w / 4, by + bh / 2 + 5, "H 0.50", on_ink=True)
        label(f, x0 + 3 * w / 4, by + bh / 2 + 5, "L 0.50")
    with f.phase(3):
        label(f, BCX, by + bh + 22, "given a claim", size=12)
    return f


@mass("Discrete Univariate Distributions", "Four solid bars over 1 to 4 of heights 0.1 "
      "to 0.4, and beside them the same four pieces stacked into one column of height 1")
def discrete_univariate():
    f = vcard()
    ps = [0.1, 0.2, 0.3, 0.4]
    yb, hp, w = 356, 270, 34
    x_of = lambda k: 22 + 46 * k
    # each value gets its mass, one bar at a time; then a copy of each mass
    # leaves its bar and is stacked on the others, and the pile is exactly 1
    _bars(f, [1, 2, 3, 4], ps, x_of, yb, hp, w, gap=0.3)
    # the same masses stacked: together they are 1
    cx, cw, y = 270, 48, yb
    for k, p in zip((1, 2, 3, 4), ps):
        dx, dy = x_of(k) - (cx + cw / 2), yb - y
        with f.phase(2), f.together():
            with f.motion("M", x=dx, y=dy, sx=w / cw, dur=1.0, gap=0.45):
                f.rect(cx, y - p * hp, cw, p * hp, fill=INK)
            with f.motion("M", x=dx, y=dy, dur=1.0, gap=0.45):
                label(f, cx + cw / 2, y - p * hp / 2 + 5, f"{p:g}", on_ink=True, size=12)
        y -= p * hp
    # the cuts are in the ground's colour: there from the start, seen as the pieces land
    knockout_lines(f, ys=[yb - hp * s for s in (0.1, 0.3, 0.6)],
                   box=(cx, yb - hp, cx + cw, yb))
    with f.phase(3), f.emph(1.2):
        label(f, cx + cw / 2, yb + 18, "total 1", size=12)
    return f


@mass("Continuous Univariate Distributions", "The repair-cost density x/8 on 0 to 4 drawn "
      "as one solid triangle on its baseline, its area 1")
def continuous_univariate():
    f = vcard()
    yb = 346
    px = lambda x: 52 + x * 64
    py = lambda y: yb - y * 500
    # the range 0 to 4 is given; probability piles up under the density from
    # left to right, faster as the density rises, and all of it is 1
    with f.phase(1), f.motion("W", dur=1.5):
        f.polygon([(px(0), yb), (px(4), py(0.5)), (px(4), yb)], fill=INK)
    with f.together():
        baseline(f, 34, 326, yb)
        _tick(f, px(0), yb, "0")
        _tick(f, px(4), yb, "4")
    with f.phase(2), f.emph(1.2):
        label(f, px(3.05), yb - 50, "area 1", on_ink=True, size=15)
    return f


@mass("Random Variable", "The four outcomes of two coin tosses in S, each sent by an arrow "
      "to its number of heads on a line, where a disc's area is that number's probability")
def random_variable():
    f = vcard()
    # the outcomes in S, one by one; the number line; each outcome is sent to
    # its number; the probability that arrives at each number is its disc
    with f.together():
        f.rect(30, 84, 300, 100, rx=10, fill="none", stroke=INK, stroke_width="1.5")
        label(f, 42, 104, "S", anchor="start")
    outs = [("TT", 0, 74), ("HT", 1, 142), ("TH", 1, 210), ("HH", 2, 278)]
    for lab, _, cx in outs:
        with f.phase(1), f.together(), f.motion("P", gap=0.22):
            f.rect(cx - 28, 122, 56, 42, rx=6, fill=SURF, stroke=INK, stroke_width="2")
            label(f, cx, 148, lab)
    yb = 338
    xs = {0: 74, 1: 176, 2: 278}
    with f.phase(2):
        baseline(f, 40, 320, yb)
    rs = {}
    for k, p in ((0, 0.25), (1, 0.5), (2, 0.25)):
        rs[k] = math.sqrt(p * 2600 / math.pi)
        with f.phase(4), f.motion("S", origin="50% 100%", gap=0.25):
            disc(f, xs[k], yb - rs[k], rs[k])
        with f.phase(2), f.together():
            label(f, xs[k], yb + 22, str(k))
    for _, k, cx in outs:
        tx = xs[k] + (cx - xs[k]) * 0.25
        with f.phase(3), f.motion(None, gap=0.3):
            f.arrow(cx, 170, tx, yb - 2 * rs[k] - 8, colour=INK, width=2)
    return f


@mass("Probability Density Function (PDF)", "The loss-ratio density 3x² on 0 to 1 as an "
      "outlined shape, the area from 0.5 to 1 solid and marked 0.875")
def pdf():
    f = vcard()
    yb = 340
    px = lambda x: 50 + x * 260
    py = lambda y: yb - y * 82
    fn = lambda x: 3 * x * x
    # the density is given; the probability of an interval is the area that
    # piles up under it between the two ends, and that area has a number
    with f.phase(1):
        density(f, fn, 0, 1, px, py, yb, fill="none", stroke=INK)
    with f.phase(2):
        density(f, fn, 0, 1, px, py, yb, sub=(0.5, 1))
    with f.together():
        baseline(f, 34, 326, yb)
        for x, s in ((0, "0"), (0.5, "0.5"), (1, "1")):
            _tick(f, px(x), yb, s)
    with f.phase(3), f.emph(1.2):
        label(f, px(0.83), yb - 46, "0.875", on_ink=True, size=14)
    return f


@mass("Cumulative Distribution Function (CDF)", "An exponential loss density with mean "
      "1,000, its area up to 1,000 solid, and beside it a column of height 1 filled to the "
      "same 0.63")
def cdf():
    f = vcard()
    yb, th = 340, 1000.0
    px = lambda x: 34 + x * 0.05
    py = lambda y: yb - y * 236000
    fn = lambda x: math.exp(-x / th) / th
    # the density, and beside it an empty column that holds 1; as the area
    # piles up from the left as far as 1,000, the column fills in step with it,
    # and where it stops is F(1,000)
    with f.phase(1):
        density(f, fn, 0, 4600, px, py, yb, fill="none", stroke=INK)
    gx, gw, gh = 290, 34, 236
    F = 1 - math.exp(-1)
    with f.together():
        with f.phase(2):
            density(f, fn, 0, 4600, px, py, yb, sub=(0, 1000))
        baseline(f, 28, 270, yb)
        _tick(f, px(0), yb, "0")
        _tick(f, px(1000), yb, "1,000")
        # the area to the left, as a share of the whole
        with f.phase(1):
            f.rect(gx, yb - gh, gw, gh, **OUT)
        with f.phase(2), f.motion("U", dur=0.7):
            f.rect(gx, yb - gh * F, gw, gh * F, fill=INK)
    with f.phase(3), f.emph(1.2):
        label(f, gx + gw / 2, yb - gh * F / 2 + 5, "0.63", on_ink=True, size=12)
    with f.phase(1):
        label(f, gx + gw / 2, yb - gh - 8, "1", size=12)
    with f.phase(3):
        label(f, gx + gw / 2 - 4, yb + 20, "F(1,000)", size=12)
    return f


@mass("Percentile", "An exponential loss density with mean 1,000, the lower 0.90 of its "
      "area solid and the top 0.10 hatched, cut at the 90th percentile 2,303")
def percentile():
    f = vcard()
    yb, th, xp = 336, 1000.0, 1000 * math.log(10)
    px = lambda x: 40 + x * 0.054
    py = lambda y: yb - y * 240000
    fn = lambda x: math.exp(-x / th) / th
    # the area piles up from the left until it is 0.90; the loss where it
    # stops is the 90th percentile; the 0.10 still above it is what is left
    # density()'s polygon, drawn here so that it fades in: swept, the stroke of
    # its upright left edge shows at the cut before the area has got there
    tail = ([(px(xp), yb)]
            + [(px(xp + (5000 - xp) * i / 120), py(fn(xp + (5000 - xp) * i / 120)))
               for i in range(121)]
            + [(px(5000), yb)])
    with f.phase(3), f.motion("F", dur=0.7):
        f.polygon(tail, fill=hatch(f), stroke=INK, stroke_width="2", stroke_linejoin="round")
    with f.phase(1):
        density(f, fn, 0, 5000, px, py, yb, sub=(0, xp))
    with f.together():
        baseline(f, 30, 322, yb)
    x = px(xp)
    with f.phase(2):
        f.line(x, yb, x, yb + 8, cls="", stroke=INK, stroke_width="3")
        with f.emph(1.2):
            label(f, x, yb + 26, "2,303", size=14)
    with f.together():
        _tick(f, px(0), yb, "0")
    with f.phase(1):
        label(f, px(500), yb - 40, "0.90", on_ink=True, size=14)
    with f.phase(3):
        label(f, px(3300), py(fn(3300)) - 14, "0.10", size=13)
    return f


@mass("Expected Value", "A beam carrying claims of 0, 100 and 500 as bars whose areas are "
      "their probabilities 0.5, 0.3 and 0.2, balanced on a solid fulcrum at the mean 130")
def expected_value():
    f = vcard()
    vals, ps = [0, 100, 500], [0.5, 0.3, 0.2]
    px = lambda v: 52 + v * 0.53
    beam_y, w, hp = 286, 30, 300
    # the beam; each claim amount is loaded with its probability, one at a
    # time; the fulcrum starts under the middle of the beam and is pulled toward
    # the heavy end until it balances, at the mean
    f.line(px(0) - 24, beam_y, px(500) + 24, beam_y, cls="", stroke=INK,
           stroke_width="4", stroke_linecap="round")
    for v, p in zip(vals, ps):
        h = p * hp
        with f.phase(1), f.together(), f.motion(None, gap=0.4):
            with f.motion("U", dur=0.6, gap=0.4):
                f.rect(px(v) - w / 2, beam_y - 2 - h, w, h, fill=INK)
            label(f, px(v), beam_y - 2 - h + 18, f"{p:g}", on_ink=True, size=12)
            label(f, px(v), beam_y - 2 - h - 10, str(v), size=13)
    mx = px(130)
    with f.phase(2), f.motion("M", x=px(250) - mx, dur=1.3):
        f.polygon([(mx, beam_y + 3), (mx - 20, beam_y + 40), (mx + 20, beam_y + 40)], fill=INK)
    with f.phase(3), f.emph(1.2):
        label(f, mx, beam_y + 62, "130", size=15)
    return f


@mass("Variance", "For claims of 0, 100 and 500 with mean 130, each deviation from the "
      "mean drawn as a square, the solid share of each its probability, so the big "
      "deviation carries most of the variance")
def variance():
    f = vcard()
    vals, ps, mu = [0, 100, 500], [0.5, 0.3, 0.2], 130
    s = 0.6
    px = lambda v: 30 + v * s
    yb = 340
    m = px(mu)
    # the claims on their line, and the mean; each deviation from the mean
    # grows into its square, out of the mean; then each square is weighted, the
    # solid share its probability, and the far claim carries most of the sum
    for v, p in sorted(zip(vals, ps), key=lambda t: -abs(t[0] - mu)):
        side = abs(v - mu) * s
        x = min(px(v), m)
        corner = "0 100%" if v > mu else "100% 100%"       # the corner on μ
        if v == 100:   # 900, inside the solid share of 130²: carved out of it
            with f.phase(3):
                f.rect(x, yb - side, side, side, fill="none", stroke=SURF, stroke_width="2")
            continue
        with f.phase(2), f.motion("S", origin=corner, dur=0.9, gap=0.5):
            f.rect(x, yb - side, side, side, **OUT)
        with f.phase(3), f.motion("U", dur=0.7, gap=0.3):
            f.rect(x, yb - side * p, side, side * p, fill=INK)
    with f.together():
        baseline(f, 26, 334, yb)
        for v, t in ((0, "0"), (100, "100"), (500, "500")):
            _tick(f, px(v), yb, t)
    # μ's tick runs below the value ticks, so its label sits clear of 100's
    with f.phase(1):
        f.line(m, yb, m, yb + 28, cls="", stroke=INK, stroke_width="3")
        label(f, m, yb + 46, "μ", size=15)
    with f.phase(3):
        with f.emph(1.2):
            label(f, px(315), yb - 222 * 0.2 / 2 + 5, "27,380", on_ink=True, size=12)   # 0.2 × 370²
        label(f, px(65), yb - 78 * 0.5 / 2 + 5, "8,450", on_ink=True, size=11)
    with f.phase(2), f.together():
        label(f, px(315), yb - 130, "370²", size=13)
        label(f, px(55), yb - 52, "130²", size=12)
    return f


@mass("Standard Deviation", "A square of area 10,000, the variance, standing on the line "
      "at the mean 200; its side, solid along the line from 200 to 300, is the standard "
      "deviation 100")
def standard_deviation():
    f = vcard()
    yb = 330
    px = lambda v: BCX - 90 + (v - 200) * 1.8
    x0, x1 = px(200), px(300)
    side = x1 - x0
    # the line and the mean; the variance is a square standing at the mean;
    # the square is pressed flat onto the line (the square root), and what is
    # left is its side, a distance in the line's own units: σ
    with f.phase(1):
        f.rect(x0, yb - side, side, side, **OUT)
        with f.together():
            label(f, (x0 + x1) / 2, yb - side / 2 - 4, "Var", size=14)
            label(f, (x0 + x1) / 2, yb - side / 2 + 16, "10,000", size=14)
    baseline(f, x0 - 50, x1 + 10, yb)
    with f.phase(2), f.motion("M", y=-5, sy=side / 10, dur=1.3):
        f.rect(x0, yb - 5, side, 10, fill=INK)
    with f.together():
        _tick(f, x0, yb + 4, "μ 200")
    with f.phase(3), f.together():
        _tick(f, x1, yb + 4, "300")
    with f.phase(3), f.emph(1.2):
        label(f, (x0 + x1) / 2, yb + 26, "σ = 100", size=14)
    return f


@mass("Coefficient of Variation", "Two means drawn as bars of the same length, each with "
      "its standard deviation solid at the start: 100 of 500 is 0.20 of its bar, 300 of "
      "2,000 only 0.15")
def coefficient_of_variation():
    f = vcard()
    x0, w, bh = 40, 280, 44
    rows = [("A", 500, 100, 128), ("B", 2000, 300, 264)]
    for name, mu, sd, y in rows:
        cv = sd / mu
        # two very different means, each drawn as the same full bar; each σ is
        # laid along its own mean; the share of the bar it covers is the CV
        with f.phase(1):
            f.rect(x0, y, w, bh, **OUT)
        with f.phase(2), f.motion("R", dur=0.8):
            f.rect(x0, y, w * cv, bh, fill=INK)
        with f.phase(1), f.together():
            label(f, x0, y - 10, name, anchor="start", size=14)
            label(f, x0 + w, y - 10, f"μ = {mu:,}", anchor="end", size=13)
        # σ under the solid part it measures: inside, σ = 300 would not fit
        with f.phase(2), f.motion(None, gap=0.4):
            label(f, x0, y + bh + 20, f"σ = {sd}", anchor="start", size=12)
        with f.phase(3), f.emph(1.15), f.motion(None, gap=0.4):
            label(f, x0 + w * cv + 10, y + bh / 2 + 5, f"CV = {cv:.2f}", anchor="start", size=13)
    return f


# ── the named discrete distributions: mechanism above, mass below ──────────

def _trial_row(f, xs, y, size, wins, end=None, gap=0.2):
    """Trials as squares: a success solid, a failure outlined, a trial after
    `end` (never reached) dashed.

    The trials that happen are step 1, one at a time, `gap` apart so they can
    be counted; the ones never reached are step 2, all at once."""
    for k, x in xs:
        if end is not None and k > end:
            with f.phase(2), f.together():
                f.rect(x - size / 2, y, size, size, **DASH)
        elif k in wins:
            with f.phase(1), f.motion("P", gap=gap):
                f.rect(x - size / 2, y, size, size, fill=INK)
        else:
            with f.phase(1), f.motion("P", gap=gap):
                f.rect(x - size / 2 + 1, y + 1, size - 2, size - 2, fill="none", stroke=INK,
                       stroke_width="2")


@mass("Binomial Distribution", "Ten policies as a row of trials, three of them solid claims, "
      "and below them the binomial masses for 0 to 10 claims with the bar at 3 solid")
def binomial_distribution():
    f = vcard()
    n, p, wins = 10, 0.3, {2, 5, 9}
    size, gap = 22, 6
    rx0 = BCX - (n * size + (n - 1) * gap) / 2 + size / 2
    # ten trials, one after another, three of them claims; the count, 3, is
    # where the row lands on the line; the other bars are the counts it could
    # have been
    _trial_row(f, [(k, rx0 + (k - 1) * (size + gap)) for k in range(1, n + 1)], 88, size,
               wins, gap=0.16)
    ks = list(range(n + 1))
    masses = [_binom_pmf(n, p, k) for k in ks]
    x_of = lambda k: 40 + 28 * k
    yb = 352
    _bars(f, ks, masses, x_of, yb, 640, 18, solid={3}, steps=(3, 4))
    with f.phase(2):
        f.arrow(x_of(3), 120, x_of(3), yb - masses[3] * 640 - 8, colour=INK, width=2)
    return f


@mass("Geometric Distribution", "A row of trials: two failures, then the first success on "
      "the third, the trials after it dashed; under each trial its geometric mass, the bar "
      "at 3 solid")
def geometric_distribution():
    f = vcard()
    p, first = 0.2, 3
    ks = list(range(1, 11))
    x_of = lambda k: 54 + 28 * (k - 1)
    # a failure, a failure, then the first success, and the trials stop: the
    # rest are never run; the number of that trial, 3, is where it lands; the
    # other bars are the trials it could have ended on
    _trial_row(f, [(k, x_of(k)) for k in ks], 92, 20, {first}, end=first, gap=0.45)
    masses = [(1 - p) ** (k - 1) * p for k in ks]
    yb = 352
    _bars(f, ks, masses, x_of, yb, 1000, 18, solid={first}, steps=(4, 5))
    with f.phase(3):
        f.arrow(x_of(first), 122, x_of(first), yb - masses[first - 1] * 1000 - 8, colour=INK,
                width=2)
    return f


@mass("Hypergeometric Distribution", "A pool of ten policies, four solid with errors, and "
      "three drawn out into a sample below, two of them with errors, their places in the "
      "pool left as dashed rings")
def hypergeometric_distribution():
    f = vcard()
    errors, drawn = {1, 3, 5, 9}, [5, 7, 9]
    xs = [72 + 54 * (i % 5) for i in range(10)]
    ys = [128 + 60 * (i // 5) for i in range(10)]
    # the pool; three policies leave it for the sample, one at a time, each
    # from its own place and none put back; the places they left stay empty
    with f.together():
        f.rect(36, 90, 288, 136, rx=14, fill="none", stroke=INK, stroke_width="1.5")
    for i in range(10):
        if i in drawn:
            with f.phase(4), f.together():
                f.circle(xs[i], ys[i], 19, **DASH)
        elif i in errors:
            with f.phase(1), f.motion("P", gap=0.07):
                f.circle(xs[i], ys[i], 19, fill=INK)
        else:
            with f.phase(1), f.motion("P", gap=0.07):
                f.circle(xs[i], ys[i], 18, fill="none", stroke=INK, stroke_width="2")
    sx = [124, 180, 236]
    with f.phase(2):
        f.rect(92, 296, 176, 76, rx=14, fill="none", stroke=INK, stroke_width="1.5")
    for i, x in zip(drawn, sx):
        with f.phase(2), f.motion(None, gap=0.1):
            f.arrow(xs[i], ys[i] + 24, x, 302, colour=INK, width=1.6)
        with f.phase(3), f.motion("V", x=xs[i] - x, y=ys[i] - 334, origin="50% 50%",
                                  dur=1.0, gap=0.5):
            if i in errors:
                f.circle(x, 334, 19, fill=INK)
            else:
                f.circle(x, 334, 18, fill="none", stroke=INK, stroke_width="2")
    with f.together():
        label(f, 330, 84, "10 policies", anchor="end", size=12)
    with f.phase(2):
        label(f, 276, 388, "3 drawn", anchor="start", size=12)
    return f


@mass("Negative Binomial Distribution", "A row of trials with successes on the 2nd, 5th "
      "and 7th, the trials after the third success dashed; under each trial the negative "
      "binomial mass, the bar at 7 solid")
def negative_binomial_distribution():
    f = vcard()
    r, p, wins, end = 3, 0.25, {2, 5, 7}, 7
    ks = list(range(1, 17))
    x_of = lambda k: 40 + 18.6 * (k - 1)
    # trial after trial until the third success, on the 7th, and the trials
    # stop; the number of that trial is where it lands; the other bars are the
    # trials it could have ended on
    _trial_row(f, [(k, x_of(k)) for k in ks], 94, 14, wins, end=end, gap=0.24)
    masses = [math.comb(k - 1, r - 1) * p ** r * (1 - p) ** (k - r) if k >= r else 0.0
              for k in ks]
    yb = 352
    _bars(f, ks, masses, x_of, yb, 1900, 12, solid={end},
          ticks=[1, 3, 5, 7, 9, 11, 13, 15], steps=(4, 5))
    with f.phase(3):
        f.arrow(x_of(end), 116, x_of(end), yb - masses[end - 1] * 1900 - 8, colour=INK, width=2)
    return f


@mass("Poisson Distribution", "A month drawn as a strip with three claims landing in it, "
      "and below it the Poisson masses with mean 3 for 0 to 10 claims, the bar at 3 solid")
def poisson_distribution():
    f = vcard()
    lam = 3.0
    # one month; claims land in it at their own times, one by one; the count
    # at the month's end, 3, is where it lands on the line; the other bars are
    # the counts it could have been
    with f.together():
        f.rect(40, 88, 280, 34, rx=6, fill="none", stroke=INK, stroke_width="2")
    for t in (0.17, 0.46, 0.84):
        with f.phase(1), f.motion("P", gap=0.45):
            f.circle(40 + 280 * t, 105, 9, fill=INK)
    ks = list(range(11))
    masses = [math.exp(-lam) * lam ** k / math.factorial(k) for k in ks]
    x_of = lambda k: 40 + 28 * k
    yb = 352
    _bars(f, ks, masses, x_of, yb, 840, 18, solid={3}, steps=(3, 4))
    with f.phase(2):
        f.arrow(x_of(3), 128, x_of(3), yb - masses[3] * 840 - 8, colour=INK, width=2)
    with f.together():
        label(f, 320, 80, "one month", anchor="end", size=12)
    return f
