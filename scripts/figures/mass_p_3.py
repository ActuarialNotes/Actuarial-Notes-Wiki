"""Direction A, "Mass": Exam P figures, set 3 — the named distributions, the
two maths prerequisites and the insurance family.

The named distribution pages also carry a live simulator, so each figure here
shows the mechanism behind the density rather than redrawing it. The six
insurance figures are one family: a loss is a solid bar on the same dollar
scale, what the insured keeps is hatched, what the insurer pays stays solid,
with the vault's running numbers (d = 200, 80% coinsurance, payment cap 400).
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, density, knockout_lines,
                      vcard, INK, SURF, BX0, BY0, BX1, BY1, BCX, BCY)


# ── maths helpers (copied from figures_exam_p.py) ────────────────────────────
def _npdf(x, mu=0.0, sd=1.0):
    return math.exp(-((x - mu) ** 2) / (2 * sd * sd)) / (sd * math.sqrt(2 * math.pi))


def _lognorm(x, mu=0.0, sd=0.7):
    if x <= 0:
        return 0.0
    return math.exp(-((math.log(x) - mu) ** 2) / (2 * sd * sd)) / (x * sd * math.sqrt(2 * math.pi))


def _gamma_pdf(x, alpha, theta):
    if x <= 0:
        return 0.0
    return math.exp((alpha - 1) * math.log(x) - x / theta
                    - math.lgamma(alpha) - alpha * math.log(theta))


def _outline(f, fn, xa, xb, px, py, yb, n=160, **kw):
    """A density as an outline standing on its baseline: context, not subject."""
    pts = [(px(xa), yb)] + [(px(xa + (xb - xa) * i / n), py(fn(xa + (xb - xa) * i / n)))
                             for i in range(n + 1)] + [(px(xb), yb)]
    f.polygon(pts, fill="none", stroke=INK, stroke_width="2", stroke_linejoin="round", **kw)


def _tick(f, x, y, s, size=12):
    f.line(x, y, x, y + 6, cls="", stroke=INK, stroke_width="2")
    label(f, x, y + 21, s, size=size)


# ═══════════════════════════════════════════════════════════════════════════
# Distributions
# ═══════════════════════════════════════════════════════════════════════════

_PIPS = {1: [(0, 0)], 2: [(-1, -1), (1, 1)], 3: [(-1, -1), (0, 0), (1, 1)],
         4: [(-1, -1), (1, -1), (-1, 1), (1, 1)],
         5: [(-1, -1), (1, -1), (0, 0), (-1, 1), (1, 1)],
         6: [(-1, -1), (1, -1), (-1, 0), (1, 0), (-1, 1), (1, 1)]}


@mass("Uniform Discrete", "The six faces of a die as six solid squares of the same size, "
      "each marked 1/6")
def uniform_discrete():
    f = vcard()
    s, gx, gy = 78, 26, 58
    x0 = BCX - (3 * s + 2 * gx) / 2
    y0 = BCY - (2 * s + gy + 22) / 2 + 2
    for i in range(6):
        cx = x0 + (i % 3) * (s + gx) + s / 2
        cy = y0 + (i // 3) * (s + gy) + s / 2
        f.rect(cx - s / 2, cy - s / 2, s, s, rx=12, fill=INK)
        for dx, dy in _PIPS[i + 1]:
            f.circle(cx + dx * 0.27 * s, cy + dy * 0.27 * s, 0.085 * s, fill=SURF)
        label(f, cx, cy + s / 2 + 24, "1/6", size=14)
    return f


@mass("Beta", "A unit bar cut at X, the part below X solid and the part above outlined: "
      "two of four uniform points fall below X and one above, which makes X a Beta(3, 2)")
def beta():
    f = vcard()
    x0, x1, yb, h = 44, 316, 268, 92
    px = lambda t: x0 + (x1 - x0) * t
    xv = 0.62
    f.rect(px(xv), yb - h, px(1) - px(xv), h, fill="none", stroke=INK, stroke_width="2")
    f.rect(px(0), yb - h, px(xv) - px(0), h, fill=INK)
    cy = yb - h / 2
    for t in (0.17, 0.4):
        f.circle(px(t), cy, 10, fill=SURF)
    f.circle(px(0.85), cy, 10, fill=INK)
    # X itself is the third of the four points
    f.line(px(xv), yb - h - 26, px(xv), yb + 8, cls="", stroke=INK, stroke_width="3")
    f.circle(px(xv), yb - h - 26, 10, fill=SURF, stroke=INK, stroke_width="3")
    label(f, px(xv), yb - h - 46, "X", size=15)
    label(f, px(xv / 2), yb - h - 14, "two below")
    label(f, px((1 + xv) / 2), yb - h - 14, "one above")
    label(f, px(xv / 2), yb + 30, "x", size=15)
    label(f, px((1 + xv) / 2), yb + 30, "1 − x", size=15)
    _tick(f, px(0), yb, "0")
    _tick(f, px(1), yb, "1")
    baseline(f, px(0) - 6, px(1) + 6, yb)
    label(f, BCX, BY1 - 14, "Beta(3, 2)", size=14)
    return f


@mass("Exponential Distribution", "An exponential density of mean 500 drawn as an outline, "
      "its tail past d = 300 solid, and a dashed copy of the whole density starting over at d: "
      "the tail is the same shape")
def exponential():
    f = vcard()
    theta, d = 500.0, 300.0
    dens = lambda t: math.exp(-t / theta) / theta
    x0, x1, yb, top = 40, 324, 320, 96
    px = lambda t: x0 + (x1 - x0) * t / 2400
    py = lambda v: yb - (yb - top) * v / (1 / theta)
    _outline(f, dens, 0, 2400, px, py, yb)
    density(f, dens, 0, 2400, px, py, yb, sub=(d, 2400))
    pts = [(px(d), yb)] + [(px(d + 2100 * i / 140), py(dens(2100 * i / 140)))
                           for i in range(141)] + [(px(2400), yb)]
    f.poly(pts[:-1], cls="", fill="none", stroke=INK, stroke_width="2",
           stroke_dasharray="6 4")
    baseline(f, x0 - 4, x1, yb)
    _tick(f, px(0), yb, "0")
    _tick(f, px(d), yb, "d")
    _tick(f, px(1000), yb, "1,000")
    _tick(f, px(2000), yb, "2,000")
    label(f, px(d) + 64, py(dens(0)) + 40, "starts over", anchor="start")
    return f


@mass("Gamma", "Four exponential waits laid end to end along the axis, alternately solid "
      "and outlined, ending at X under the outline of the gamma density they add up to")
def gamma():
    f = vcard()
    alpha, theta = 4, 250.0
    dens = lambda t: _gamma_pdf(t, alpha, theta)
    x0, x1, yb, top = 40, 324, 262, 104
    px = lambda t: x0 + (x1 - x0) * t / 2500
    peak = dens((alpha - 1) * theta)
    py = lambda v: yb - (yb - top) * v / peak
    _outline(f, dens, 0, 2500, px, py, yb, n=200)
    waits = (210, 430, 150, 320)
    wy, wh, x = yb + 18, 34, 0
    for i, w in enumerate(waits):
        if i % 2 == 0:
            f.rect(px(x), wy, px(x + w) - px(x), wh, fill=INK)
        else:
            f.rect(px(x) + 1, wy + 1, px(x + w) - px(x) - 2, wh - 2, fill="none",
                   stroke=INK, stroke_width="2")
        x += w
    total = x
    f.line(px(total), py(dens(total)), px(total), wy + wh, cls="", stroke=INK,
           stroke_width="3")
    f.circle(px(total), py(dens(total)), 7, fill=INK)
    label(f, px(total) + 12, py(dens(total)) - 8, "X", anchor="start", size=15)
    baseline(f, x0 - 4, x1, yb)
    label(f, px(0), wy + wh + 26, "4 waits", anchor="start")
    label(f, px(total), wy + wh + 26, "1,110")
    return f


@mass("Lognormal Distribution", "A symmetric normal shape on a ruler of ln x, cut at 5, 6 "
      "and 7, and below it the lognormal on a ruler of dollars, cut at the matching amounts "
      "148, 403 and 1,097: equal steps in logs spread apart in dollars")
def lognormal():
    f = vcard()
    mu, sd = 6.0, 0.8
    x0, x1 = 40, 324
    # top: ln X on its own ruler, a symmetric normal
    l0, l1 = mu - 3.1 * sd, mu + 3.1 * sd
    pl = lambda t: x0 + (x1 - x0) * (t - l0) / (l1 - l0)
    yt, ht = 176, 84
    pyt = lambda v: yt - ht * v / _npdf(mu, mu, sd)
    density(f, lambda t: _npdf(t, mu, sd), l0, l1, pl, pyt, yt)
    # bottom: X in dollars
    d1 = 2500
    pd = lambda t: x0 + (x1 - x0) * t / d1
    yb, hb = 350, 108
    peak = _lognorm(math.exp(mu - sd * sd), mu, sd)
    pyb = lambda v: yb - hb * v / peak
    dens = lambda t: _lognorm(t, mu, sd)
    density(f, dens, 0.5, d1, pd, pyb, yb, n=240)
    cuts = (5, 6, 7)
    knockout_lines(f, xs=[pl(c) for c in cuts], box=(x0, yt - ht - 4, x1, yt))
    knockout_lines(f, xs=[pd(math.exp(c)) for c in cuts], box=(x0, yb - hb - 4, x1, yb))
    for c in cuts:
        xb = pd(math.exp(c))
        f.line(pl(c), yt + 24, xb, pyb(dens(math.exp(c))) - 6, cls="", stroke=INK,
               stroke_width="1.4", stroke_dasharray="4 3")
    baseline(f, x0, x1, yt)
    baseline(f, x0, x1, yb)
    for c in cuts:
        label(f, pl(c), yt + 17, str(c), size=12)
    for c, s in zip(cuts, ("148", "403", "1,097")):
        _tick(f, pd(math.exp(c)), yb, s)
    label(f, x0 - 4, yt - 8, "ln X", anchor="start", size=14)
    label(f, x1, yb - 30, "X", anchor="end", size=15)
    return f


@mass("Normal Distribution", "A normal density of aggregate loss, mean 50 and standard "
      "deviation 5 (thousands), outlined, its tail past 55 solid and marked 0.1587, over two "
      "rulers: the losses, and the z scale that counts standard deviations")
def normal():
    f = vcard()
    mu, sd = 50.0, 5.0
    a0, a1 = mu - 3.1 * sd, mu + 3.1 * sd
    x0, x1, yb, top = 44, 324, 270, 96
    px = lambda t: x0 + (x1 - x0) * (t - a0) / (a1 - a0)
    py = lambda v: yb - (yb - top) * v / _npdf(mu, mu, sd)
    dens = lambda t: _npdf(t, mu, sd)
    _outline(f, dens, a0, a1, px, py, yb)
    density(f, dens, a0, a1, px, py, yb, sub=(55, a1))
    baseline(f, x0, x1, yb)
    for v in (40, 45, 50, 55, 60):
        _tick(f, px(v), yb, str(v))
    zy = yb + 56
    baseline(f, x0, x1, zy)
    for z in (-2, -1, 0, 1, 2):
        _tick(f, px(mu + z * sd), zy, f"{z}".replace("-", "−"))
    f.line(px(55), yb + 26, px(55), zy, cls="", stroke=INK, stroke_width="3")
    label(f, x0 - 10, yb + 21, "x", anchor="end", size=14)
    label(f, x0 - 10, zy + 21, "z", anchor="end", size=14)
    label(f, px(62.5), py(dens(57)) - 6, "0.1587", size=14)
    f.line(px(61.5), py(dens(57)) + 2, px(58.2), yb - 22, cls="", stroke=INK,
           stroke_width="1.4")
    return f


@mass("Uniform Continuous Distribution", "A flat rectangle over 0 to 500, outlined, with the "
      "slice from 100 to 250 solid: its share of the length, 0.3, is its probability")
def uniform_continuous():
    f = vcard()
    x0, x1, yb, h = 44, 316, 290, 150
    px = lambda t: x0 + (x1 - x0) * t / 500
    f.rect(px(0), yb - h, px(500) - px(0), h, fill="none", stroke=INK, stroke_width="2")
    f.rect(px(100), yb - h, px(250) - px(100), h, fill=INK)
    label(f, px(175), yb - h / 2 + 6, "0.3", size=16, on_ink=True)
    baseline(f, x0 - 6, x1 + 6, yb)
    for v in (0, 100, 250, 500):
        _tick(f, px(v), yb, str(v))
    return f


@mass("Transformations of Random Variables", "X uniform on (0, 1) cut into four equal slices, "
      "and below it Y = X squared cut at the squares of the same points: the same four "
      "masses on unequal widths, so the narrow first slice stands tall")
def transformations():
    f = vcard()
    x0, x1 = 44, 316
    px = lambda t: x0 + (x1 - x0) * t
    yt, ht = 120, 30
    yb = 352
    cuts = [0, 0.25, 0.5, 0.75, 1]
    area = ht * (x1 - x0) * 0.25          # each slice's area in px²
    heights = []
    for i in range(4):
        a, b = cuts[i], cuts[i + 1]
        ya, yb2 = a * a, b * b
        hb = area / (px(yb2) - px(ya))
        solid = i % 2 == 0
        for (l, r, y, hh) in ((px(a), px(b), yt, ht), (px(ya), px(yb2), yb, hb)):
            if solid:
                f.rect(l, y - hh, r - l, hh, fill=INK)
            else:
                f.rect(l + 1, y - hh + 1, r - l - 2, hh - 1, fill="none", stroke=INK,
                       stroke_width="2")
        heights.append(hb)
    # each cut of X lands at its square on Y's ruler
    for i, c in enumerate(cuts[1:-1]):
        top_b = yb - max(heights[i], heights[i + 1]) - 8
        f.line(px(c), yt + 26, px(c * c), top_b, cls="", stroke=INK, stroke_width="1.3",
               stroke_dasharray="4 3")
    baseline(f, x0, x1, yt)
    baseline(f, x0, x1, yb)
    for v, s in ((0, "0"), (0.5, "0.5"), (1, "1")):
        label(f, px(v), yt + 18, s, size=12)
    for v, s in ((0, "0"), (0.25, "0.25"), (1, "1")):
        _tick(f, px(v), yb, s)
    label(f, x0, yt - ht - 12, "X", anchor="start", size=15)
    label(f, x1, yb - 70, "Y = X²", anchor="end", size=15)
    return f


@mass("Calculus", "The exponential density of mean 500 as an outline, the area from 200 to "
      "500 filled with thin solid strips: the integral, 0.302, is their sum")
def calculus():
    f = vcard()
    dens = lambda t: 0.002 * math.exp(-0.002 * t)
    x0, x1, yb, top = 40, 324, 300, 100
    px = lambda t: x0 + (x1 - x0) * t / 1500
    py = lambda v: yb - (yb - top) * v / 0.002
    # the density and its axis are given; the strips are laid in one at a time,
    # and only then does their sum have a name
    with f.together():
        _outline(f, dens, 0, 1500, px, py, yb)
    a, b, n = 200, 500, 6
    w = (b - a) / n
    with f.phase(1), f.motion("U", dur=0.55, gap=0.28):
        for i in range(n):
            l = a + i * w
            h = dens(l + w / 2)
            f.rect(px(l) + 1, py(h), px(l + w) - px(l) - 2, yb - py(h), fill=INK)
    with f.together():
        baseline(f, x0 - 4, x1, yb)
        for v in (0, 200, 500, 1000):
            _tick(f, px(v), yb, f"{v:,}")
    with f.phase(2):
        with f.emph(1.25):
            label(f, px(700), 222, "0.302", size=14, anchor="start")
        f.line(px(690), 222, px(470), 262, cls="", stroke=INK, stroke_width="1.4")
    return f


@mass("Discrete Mathematics", "The sixteen ways to include any of 4 coverages, each a "
      "two-by-two tile with the chosen coverages solid, sorted into rows of 1, 4, 6, 4 and 1 "
      "by how many are chosen; the row of six with exactly two is framed")
def discrete_mathematics():
    f = vcard()
    rows = [[s for s in range(16) if bin(s).count("1") == k] for k in range(5)]
    t, c, gx, gy = 38, 14, 10, 22
    y = BY0 + 26
    xc = BCX + 14
    for k, row in enumerate(rows):
        w = len(row) * t + (len(row) - 1) * gx
        xs = xc - w / 2
        if k == 2:
            f.rect(xs - 9, y - 9, w + 18, t + 18, rx=8, fill="none", stroke=INK,
                   stroke_width="2")
        for j, s in enumerate(row):
            tx = xs + j * (t + gx)
            for bit in range(4):
                cx = tx + 3 + (bit % 2) * (c + 4)
                cy = y + 3 + (bit // 2) * (c + 4)
                if s >> bit & 1:
                    f.rect(cx, cy, c, c, rx=2, fill=INK)
                else:
                    f.rect(cx + 0.7, cy + 0.7, c - 1.4, c - 1.4, rx=2, fill="none",
                           stroke=INK, stroke_width="1.4")
        label(f, BX0 + 14, y + t / 2 + 5, str(len(row)), size=14)
        y += t + gy
    return f


# ═══════════════════════════════════════════════════════════════════════════
# Insurance: one loss, cut by the policy
# ═══════════════════════════════════════════════════════════════════════════

D, ALPHA, U = 200, 0.8, 400       # the vault's running policy (Payment Random Variable)
LX0, LX1, LMAX = 36, 290, 900     # the dollar scale every figure in the family shares


def _lx(v):
    return LX0 + (LX1 - LX0) * v / LMAX


def _loss_bar(f, y, h, loss, d=0, alpha=1.0, cap=None, solid_all=False):
    """One loss as a bar on the shared scale: what the insurer pays solid, what the
    insured keeps hatched. `cap` is the payment cap, reached at d + cap/alpha."""
    off = hatch(f, gap=4.5)
    if solid_all:
        f.rect(_lx(0), y, _lx(loss) - _lx(0), h, fill=INK)
        return loss
    stop = loss if cap is None else min(loss, d + cap / alpha)
    # kept below the deductible
    if d > 0:
        f.rect(_lx(0), y, _lx(min(loss, d)) - _lx(0), h, fill=off)
    paid = 0.0
    if loss > d:
        xa, xb = _lx(d), _lx(stop)
        f.rect(xa, y, xb - xa, h * alpha, fill=INK)
        if alpha < 1:
            f.rect(xa, y + h * alpha, xb - xa, h * (1 - alpha), fill=off)
        paid = alpha * (stop - d)
        if stop < loss:
            f.rect(xb, y, _lx(loss) - xb, h, fill=off)
    f.rect(_lx(0), y, _lx(loss) - _lx(0), h, fill="none", stroke=INK, stroke_width="2")
    return paid


def _marker(f, v, y0, y1, s):
    """A dashed line across the rows at a policy term, named at its top."""
    f.line(_lx(v), y0, _lx(v), y1, cls="", stroke=INK, stroke_width="1.6",
           stroke_dasharray="5 4")
    label(f, _lx(v), y0 - 7, s, size=14)


def _rows(f, losses, h=46, gap=26, top=None, **kw):
    n = len(losses)
    total = n * h + (n - 1) * gap
    y = top if top is not None else BCY - total / 2 + 4
    out = []
    for loss in losses:
        out.append((y, _loss_bar(f, y, h, loss, **kw)))
        y += h + gap
    return out, y - gap


def _ruler(f, y, ticks):
    baseline(f, _lx(0), _lx(LMAX), y)
    for v in ticks:
        _tick(f, _lx(v), y, f"{v:,}")


def _right(f, y, h, s):
    label(f, 318, y + h / 2 + 5, s, size=14)


@mass("Deductible", "Losses of 150, 450 and 900 as bars, the first 200 of each hatched as "
      "what the insured keeps and the rest solid: the insurer pays 0, 250 and 700")
def deductible():
    f = vcard()
    losses, h = (150, 450, 900), 50
    rows, bottom = _rows(f, losses, h=h, gap=30, top=BY0 + 50, d=D)
    for (y, paid) in rows:
        _right(f, y, h, f"{paid:,.0f}")
    label(f, 318, BY0 + 36, "pays", size=12)
    _marker(f, D, BY0 + 34, bottom + 6, "d")
    _ruler(f, bottom + 22, (0, 200, 900))
    return f


@mass("Benefit Limit", "Losses of 150, 450 and 900 as bars cut at the limit u = 400: below it "
      "solid, what the insurer pays, above it hatched, what the insured keeps")
def benefit_limit():
    f = vcard()
    losses, h = (150, 450, 900), 50
    rows, bottom = _rows(f, losses, h=h, gap=30, top=BY0 + 50, alpha=1.0, cap=U)
    for (y, paid) in rows:
        _right(f, y, h, f"{paid:,.0f}")
    label(f, 318, BY0 + 36, "pays", size=12)
    _marker(f, U, BY0 + 34, bottom + 6, "u")
    _ruler(f, bottom + 22, (0, 400, 900))
    return f


@mass("Coinsurance Percentage", "Losses of 150, 450 and 900 as bars: the first 200 hatched, "
      "and the rest split in height, 80% solid for the insurer over 20% hatched for the "
      "insured; the insurer pays 0, 200 and 560")
def coinsurance():
    f = vcard()
    losses, h = (150, 450, 900), 56
    rows, bottom = _rows(f, losses, h=h, gap=26, top=BY0 + 48, d=D, alpha=ALPHA)
    for (y, paid) in rows:
        _right(f, y, h, f"{paid:,.0f}")
    label(f, 318, BY0 + 34, "pays", size=12)
    y9 = rows[-1][0]
    label(f, _lx(550), y9 + h * ALPHA / 2 + 6, "80%", size=14, on_ink=True)
    _marker(f, D, BY0 + 32, bottom + 6, "d")
    _ruler(f, bottom + 22, (0, 200, 900))
    return f


@mass("Policy Information", "One loss of 900 as a tall bar cut by the three terms: the "
      "deductible d hatched, the coinsured middle 80% solid, and past 700, where the payment "
      "reaches its cap u = 400, hatched again")
def policy_information():
    f = vcard()
    h, y = 150, BCY - 75 + 6
    paid = _loss_bar(f, y, h, 900, d=D, alpha=ALPHA, cap=U)
    cap_x = D + U / ALPHA
    for v, s in ((D / 2, "d"), ((D + cap_x) / 2, "α"), ((cap_x + 900) / 2, "u")):
        label(f, _lx(v), y - 14, s, size=16)
    label(f, _lx((D + cap_x) / 2), y + h * ALPHA / 2 + 6, f"pays {paid:.0f}", size=15,
          on_ink=True)
    _ruler(f, y + h + 24, (0, 200, 700, 900))
    return f


_FIVE = (150, 300, 450, 700, 900)


@mass("Loss Random Variable", "Five ground-up losses, 150 to 900, as whole solid bars on one "
      "dollar scale, with the deductible d dashed across them: nothing has been taken off yet")
def loss_random_variable():
    f = vcard()
    h = 34
    rows, bottom = _rows(f, _FIVE, h=h, gap=16, top=BY0 + 46, solid_all=True)
    for (y, _), loss in zip(rows, _FIVE):
        _right(f, y, h, f"{loss:,}")
    label(f, 318, BY0 + 32, "X", size=14)
    top = BY0 + 32
    f.line(_lx(D), top, _lx(D), bottom + 6, cls="", stroke=INK, stroke_width="1.6",
           stroke_dasharray="5 4")
    for (y, _) in rows:
        f.line(_lx(D), y, _lx(D), y + h, cls="", stroke=SURF, stroke_width="1.6",
               stroke_dasharray="5 4")
    label(f, _lx(D), top - 7, "d", size=14)
    _ruler(f, bottom + 20, (0, 200, 900))
    return f


@mass("Payment Random Variable", "The same five losses cut by the policy, d = 200, 80% and a "
      "cap of 400: the insurer's solid part pays 0, 80, 200, 400 and 400, so the payment piles "
      "up at 0 and at the cap")
def payment_random_variable():
    f = vcard()
    h = 34
    rows, bottom = _rows(f, _FIVE, h=h, gap=16, top=BY0 + 46, d=D, alpha=ALPHA, cap=U)
    for (y, paid) in rows:
        _right(f, y, h, f"{paid:,.0f}")
    label(f, 318, BY0 + 32, "Y", size=14)
    _marker(f, D, BY0 + 32, bottom + 6, "d")
    _ruler(f, bottom + 20, (0, 200, 700, 900))
    return f
