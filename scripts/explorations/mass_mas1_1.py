"""Direction A, "Mass": Exam MAS-I probability models, set 1.

Three families, each one picture changed only where its concept is about:

- The Poisson process pages share one month: a time line from 0 to 1 month with
  claims arriving at λ = 4 as solid discs, at the same four times in every
  figure (ARRIVALS). The process counts them, the interarrival times are the
  gaps between them, the compound process stands a claim size on each, the
  nonhomogeneous process moves them later as its rate climbs, and the mixed
  and stochastic pages draw the month again for other outcomes.
- The life pages share one cohort, the pages' own life table: l60 = 1,000,
  then 950, 870, 740 and 0 at 64, at i = 5%. Lives are solid, deaths hatched,
  and what was promised but not paid is a dashed outline.
- Frequency, Severity and the Aggregate Loss Model are one story: 12 claims on
  100 vehicle-years, the 12 claims' sizes averaging 7,000, and the 12 laid end
  to end as the total 84,000 = 12 × 7,000.
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, knockout_lines, time_axis,
                      payment, INK, SURF, BX0, BY0, BX1, BY1, BCX, BCY, vcard)


# ── the month every Poisson figure shares ───────────────────────────────────
MX0, MX1 = 44, 316            # time 0 and 1 month
ARRIVALS = (0.14, 0.31, 0.62, 0.86)
R = 8                         # a claim's disc


def _mx(t, x0=MX0, x1=MX1):
    return x0 + (x1 - x0) * t


def _month(f, y, x0=MX0, x1=MX1, ticks=True, size=12):
    """The month as one ink baseline, ticked at 0 and 1."""
    baseline(f, x0 - 8, x1 + 8, y)
    if ticks:
        for x, s in ((x0, "0"), (x1, "1 month")):
            f.line(x, y, x, y + 7, cls="", stroke=INK, stroke_width="2")
            label(f, x, y + 24, s, size=size, bold=False)


def _claim(f, x, y, solid=True, r=R):
    """A claim arriving: a disc on the time line, ringed in the ground so it
    stays a disc where it touches another solid shape."""
    if solid:
        f.circle(x, y, r, fill=INK, stroke=SURF, stroke_width="2.5")
    else:
        f.circle(x, y, r - 1, fill=SURF, stroke=INK, stroke_width="2.4")


def _tick(f, x, y, s, size=12):
    f.line(x, y, x, y + 6, cls="", stroke=INK, stroke_width="2")
    label(f, x, y + 21, s, size=size, bold=False)


# ═══════════════════════════════════════════════════════════════════════════
# Poisson processes
# ═══════════════════════════════════════════════════════════════════════════

@mass("Stochastic Processes", "The same month drawn for three outcomes, each with its own "
      "claims as discs; a dashed line at time t cuts all three, the claims before it solid, "
      "so N(t) is a different count, 2, 1 and 3, in each outcome")
def stochastic_processes():
    f = vcard()
    x0, x1, t = 74, 268, 0.5
    rows = (("ω₁", ARRIVALS), ("ω₂", (0.22, 0.58, 0.71)), ("ω₃", (0.09, 0.27, 0.41, 0.79, 0.93)))
    ys = (160, 245, 330)
    xt = _mx(t, x0, x1)
    f.line(xt, BY0 + 34, xt, ys[-1] + 22, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="6 4")
    label(f, xt, BY0 + 24, "t", size=15)
    label(f, 310, BY0 + 24, "N(t)", size=14)
    for (name, arr), y in zip(rows, ys):
        baseline(f, x0 - 8, x1 + 8, y)
        label(f, x0 - 18, y + 6, name, anchor="end", size=15)
        n = 0
        for a in arr:
            _claim(f, _mx(a, x0, x1), y, solid=a < t)
            n += a < t
        label(f, 310, y + 7, str(n), size=16)
    return f


@mass("Poisson Process", "One month with claims arriving at λ = 4 as solid discs on a time "
      "line; above it the count N(t) steps up by one at each claim, climbing around the "
      "dashed line λt to 4 at the end of the month")
def poisson_process():
    f = vcard()
    yb, u = 320, 48                       # the time line; one claim of count
    # the mean λt
    f.line(_mx(0), yb, _mx(1), yb - 4 * u, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="6 4")
    # the count, a staircase standing on the line
    pts = [(_mx(0), yb)]
    n = 0
    for a in ARRIVALS:
        pts += [(_mx(a), yb - n * u), (_mx(a), yb - (n + 1) * u)]
        n += 1
    pts += [(_mx(1), yb - n * u), (_mx(1), yb)]
    f.poly(pts[:-1], cls="", fill="none", stroke=INK, stroke_width="3",
           stroke_linejoin="round")
    for a in ARRIVALS:
        f.line(_mx(a), yb, _mx(a), yb - u * (ARRIVALS.index(a)), cls="", stroke=INK,
               stroke_width="2", stroke_dasharray="3 4")
    _month(f, yb)
    for a in ARRIVALS:
        _claim(f, _mx(a), yb)
    label(f, _mx(1) + 2, yb - 4 * u - 12, "4", size=15)
    label(f, _mx(0.62) + 8, yb - 3 * u - 12, "N(t)", anchor="end", size=14)
    label(f, _mx(0.42), yb - 1.25 * u - 4, "λt", anchor="start", size=14)
    label(f, BX0 + 10, BY0 + 24, "λ = 4", anchor="start", size=14)
    return f


@mass("Nonhomogeneous Poisson Process", "The same month with the rate climbing from 3 to 5, "
      "λ(t) = 3 + 2t, drawn as a solid shape over the dashed rectangle of a steady rate 4: "
      "both hold 4 claims, but the first half holds 1.75 and the second 2.25, so the same "
      "four claims arrive later")
def nonhomogeneous_poisson_process():
    f = vcard()
    yb, u = 320, 40                       # the time line; one claim a month of rate
    rate = lambda t: 3 + 2 * t
    f.polygon([(_mx(0), yb), (_mx(0), yb - rate(0) * u), (_mx(1), yb - rate(1) * u),
               (_mx(1), yb)], fill=INK)
    knockout_lines(f, xs=[_mx(0.5)], box=(0, yb - 5 * u, 0, yb - 1), width=3)
    # the steady rate of the Poisson process, as context
    f.rect(_mx(0), yb - 4 * u, _mx(1) - _mx(0), 4 * u, fill="none", stroke=INK,
           stroke_width="2", stroke_dasharray="6 4")
    label(f, _mx(0.25), yb - 70, "1.75", size=16, on_ink=True)
    label(f, _mx(0.75), yb - 70, "2.25", size=16, on_ink=True)
    label(f, _mx(0) + 4, yb - 4 * u - 12, "λ = 4", anchor="start", size=14)
    label(f, _mx(1), yb - 5 * u - 14, "λ(t)", anchor="end", size=14)
    _month(f, yb)
    # the same claims, moved through the time change m(t) = 3t + t² = 4s
    for s in ARRIVALS:
        t = (-3 + math.sqrt(9 + 16 * s)) / 2
        _claim(f, _mx(t), yb)
    return f


@mass("Compound Poisson Process", "The same month's four claims, each now a solid bar "
      "standing on its arrival time, its height the claim's size; at the end of the month "
      "the four bars are stacked into one column, the aggregate S(1)")
def compound_poisson_process():
    f = vcard()
    x0, x1, yb, u = 40, 236, 330, 27      # 1,000 of loss = u px
    sizes = (1.4, 3.1, 0.8, 2.2)
    w = 20
    for i, (a, s) in enumerate(zip(ARRIVALS, sizes)):
        x = _mx(a, x0, x1)
        payment(f, x, yb - R, s * u - R, width=w)
        label(f, x, yb - s * u - 12, f"X_{i + 1}", size=14)
    _month(f, yb, x0, x1)
    for a in ARRIVALS:
        _claim(f, _mx(a, x0, x1), yb)
    # the aggregate: the claims piled up
    cx, cw = 296, 34
    top = yb - sum(sizes) * u
    f.rect(cx - cw / 2, top, cw, sum(sizes) * u, fill=INK)
    y, cuts = yb, []
    for s in sizes[:-1]:
        y -= s * u
        cuts.append(y)
    knockout_lines(f, ys=cuts, box=(cx - cw / 2, 0, cx + cw / 2, 0), width=3)
    baseline(f, cx - cw / 2 - 8, cx + cw / 2 + 8, yb)
    label(f, cx, top - 12, "S(1)", size=14)
    f.arrow(_mx(1, x0, x1) + 10, yb - 120, cx - cw / 2 - 8, yb - 120, colour=INK, width=2)
    return f


@mass("Mixed Poisson Process", "Three risks over the same month, each a Poisson process at "
      "its own rate: Λ = 2 with two claims, Λ = 4 with the month's four, Λ = 8 with eight; "
      "the rate itself is the random variable")
def mixed_poisson_process():
    f = vcard()
    x0, x1 = 108, 316
    rows = (("Λ = 2", (0.29, 0.73)),
            ("Λ = 4", ARRIVALS),
            ("Λ = 8", (0.06, 0.17, 0.30, 0.41, 0.53, 0.66, 0.79, 0.92)))
    ys = (140, 228, 316)
    for (name, arr), y in zip(rows, ys):
        _month(f, y, x0, x1, ticks=(y == ys[-1]))
        label(f, BX0 + 4, y + 6, name, anchor="start", size=14)
        for a in arr:
            _claim(f, _mx(a, x0, x1), y)
    return f


@mass("Interarrival Time", "The same month's four claims as discs on the time line, the "
      "gaps between them laid along it as blocks T1 to T4, alternately solid and outlined, "
      "against a dashed block of the mean gap 1/λ, a quarter of the month")
def interarrival_time():
    f = vcard()
    yb, h = 300, 44
    prev = 0.0
    for i, a in enumerate(ARRIVALS):
        xa, xb = _mx(prev), _mx(a)
        solid = i % 2 == 0
        f.rect(xa, yb - R - 6 - h, xb - xa, h, fill=INK if solid else "none",
               stroke=INK, stroke_width="2")
        label(f, (xa + xb) / 2, yb - R - h - 18, f"T_{i + 1}", size=15)
        prev = a
    # the mean gap, a quarter of the month
    f.rect(_mx(0), BY0 + 40, _mx(0.25) - _mx(0), h, fill="none", stroke=INK,
           stroke_width="2", stroke_dasharray="6 4")
    label(f, _mx(0.25) + 12, BY0 + 40 + h / 2 + 6, "1/λ", anchor="start", size=15)
    _month(f, yb)
    for a in ARRIVALS:
        _claim(f, _mx(a), yb)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# Survival and life contingencies: one cohort
# ═══════════════════════════════════════════════════════════════════════════
ELL = (1000, 950, 870, 740, 0)        # l60 to l64, the pages' life table
V = 1 / 1.05


@mass("Survival Model", "Bars at ages 0 to 100 as tall as the survival function S(x) = "
      "1 − x/100, a cohort thinning along a straight line; the bar at 40 is 0.6, and the "
      "0.2 that dies between 60 and 80 is hatched on the bar at 80")
def survival_model():
    f = vcard()
    ages = (0, 20, 40, 60, 80, 100)
    yb, H, x0, x1, w = 330, 230, 52, 300, 30
    px = lambda a: x0 + (x1 - x0) * a / 100
    S = lambda a: 1 - a / 100
    for a in ages:
        h = S(a) * H
        if a == 80:
            f.rect(px(a) - w / 2, yb - S(60) * H, w, (S(60) - S(80)) * H,
                   fill=hatch(f), stroke=INK, stroke_width="2")
        if h > 0:
            f.rect(px(a) - w / 2, yb - h, w, h, fill=INK)
    f.line(px(0), yb - H, px(100), yb, cls="", stroke=INK, stroke_width="2")
    baseline(f, x0 - 26, x1 + 26, yb)
    for a in ages:
        _tick(f, px(a), yb, str(a))
    label(f, px(40), yb - S(40) * H + 24, "0.6", size=14, on_ink=True)
    label(f, px(80) + w / 2 + 6, yb - S(60) * H + 2, "0.2", anchor="start", size=14)
    label(f, px(20) + 18, yb - S(20) * H - 22, "S(x)", anchor="start", size=15)
    return f


@mass("Hazard Rate", "Five frames, one for those alive at each age 1 to 5, each filled "
      "from the bottom by the share of them dying now, h(x) = 0.1x: 0.1, 0.2, 0.3, 0.4 and "
      "0.5 of those still alive")
def hazard_rate():
    f = vcard()
    yb, H, w = 326, 220, 38
    xs = [62 + 59 * k for k in range(5)]
    for k, x in enumerate(xs):
        h = 0.1 * (k + 1)
        f.rect(x - w / 2, yb - H, w, H, fill="none", stroke=INK, stroke_width="2")
        f.rect(x - w / 2, yb - h * H, w, h * H, fill=INK)
        label(f, x, yb - h * H - 10, f"{h:.1f}", size=14)
    baseline(f, xs[0] - w / 2 - 10, xs[-1] + w / 2 + 10, yb)
    for k, x in enumerate(xs):
        _tick(f, x, yb, str(k + 1))
    label(f, BCX, yb - H - 16, "alive at age x", size=13)
    return f


@mass("Life Table", "The cohort of 1,000 lives at 60 as a solid column at each age 60 to 64, "
      "thinning to 950, 870, 740 and none; the deaths of each year, 50, 80, 130 and 740, "
      "hatched on top of the column that lost them")
def life_table():
    f = vcard()
    yb, H, w = 330, 236, 40
    xs = [64 + 58 * k for k in range(5)]
    sc = lambda v: v / 1000 * H
    for k, x in enumerate(xs):
        if k:
            f.rect(x - w / 2, yb - sc(ELL[k - 1]), w, sc(ELL[k - 1] - ELL[k]),
                   fill=hatch(f), stroke=INK, stroke_width="2")
            label(f, x, yb - sc(ELL[k - 1]) - 10, f"{ELL[k - 1] - ELL[k]:,}", size=13)
        if ELL[k]:
            f.rect(x - w / 2, yb - sc(ELL[k]), w, sc(ELL[k]), fill=INK)
            label(f, x, yb - sc(ELL[k]) + 22, f"{ELL[k]:,}", size=11, on_ink=True)
    baseline(f, xs[0] - w / 2 - 10, xs[-1] + w / 2 + 10, yb)
    for k, x in enumerate(xs):
        _tick(f, x, yb, str(60 + k))
    label(f, BX0 + 6, BY0 + 24, "deaths dₓ", anchor="start", size=13)
    return f


@mass("Joint Life", "Two lives as rows of years, solid while alive: (x) lives 6 more years, "
      "(y) lives 9; the joint life status (xy) is solid only while both are alive and fails "
      "at the first death, marked by a dashed line")
def joint_life():
    f = vcard()
    x0, cw, gap, ch = 82, 21, 4, 30
    rows = (("(x)", 6, 128), ("(y)", 9, 188), ("(xy)", 6, 280))
    for name, alive, y in rows:
        label(f, x0 - 14, y + ch / 2 + 6, name, anchor="end", size=15)
        for k in range(10):
            x = x0 + k * (cw + gap)
            if k < alive:
                f.rect(x, y, cw, ch, fill=INK)
            else:
                f.rect(x, y, cw, ch, fill="none", stroke=INK, stroke_width="2")
    xd = x0 + 6 * (cw + gap) - gap / 2
    f.line(xd, 104, xd, 336, cls="", stroke=INK, stroke_width="2", stroke_dasharray="6 4")
    label(f, xd, 360, "first death", size=13)
    return f


@mass("Whole Life Insurance", "A benefit of 1 promised at the end of each year 1 to 4 as a "
      "dashed bar, solid only as far as the chance of death that year, 0.05, 0.08, 0.13 and "
      "0.74; each carried back by v^k and stacked at time 0 into A60 = 0.84")
def whole_life_insurance():
    f = vcard()
    yb, U, x0, x1 = 322, 170, 64, 300
    xs = time_axis(f, x0, x1, yb, 4)
    q = [(ELL[k] - ELL[k + 1]) / ELL[0] for k in range(4)]
    w = 30
    for k in range(4):
        x = xs[k + 1]
        payment(f, x, yb, U, width=w, dashed=True)
        payment(f, x, yb, q[k] * U, width=w)
    label(f, xs[4], yb - q[3] * U + 22, "0.74", size=12, on_ink=True)
    # the value at issue: each year's expected benefit, discounted, piled up
    pv = [q[k] * V ** (k + 1) for k in range(4)]
    total = sum(pv)
    cw = 34
    f.rect(xs[0] - cw / 2, yb - total * U, cw, total * U, fill=INK)
    y, cuts = yb, []
    for p in pv[:-1]:
        y -= p * U
        cuts.append(y)
    knockout_lines(f, ys=cuts, box=(xs[0] - cw / 2, 0, xs[0] + cw / 2, 0), width=2)
    label(f, xs[0], yb - total * U + 26, "0.84", size=13, on_ink=True)
    label(f, xs[0], yb - total * U - 12, "A_{60}", size=15)
    f.arrow(xs[1] - w / 2 - 4, yb - U - 22, xs[0] + 4, yb - U - 22, colour=INK, width=2)
    label(f, (xs[0] + xs[1]) / 2 + 2, yb - U - 34, "× v^k", size=13)
    label(f, xs[1], yb - U - 12, "1", size=14)
    return f


@mass("Life Annuity", "A payment of 1 promised at the start of each year 0 to 4 as a dashed "
      "bar, solid only as far as the chance the life is alive to collect it, 1, 0.95, 0.87, "
      "0.74 and 0; the later ones carried back by v^k and stacked on the first into 3.33")
def life_annuity():
    f = vcard()
    yb, U, x0, x1 = 330, 66, 64, 300
    xs = time_axis(f, x0, x1, yb, 4)
    p = [e / ELL[0] for e in ELL]
    w = 30
    for k in range(1, 5):
        payment(f, xs[k], yb, U, width=w, dashed=True)
        if p[k]:
            payment(f, xs[k], yb, p[k] * U, width=w)
    # time 0: the first payment, with the later ones' present values piled on it
    pv = [p[k] * V ** k for k in range(4)]
    total = sum(pv)
    cw = 34
    f.rect(xs[0] - cw / 2, yb - total * U, cw, total * U, fill=INK)
    y, cuts = yb, []
    for v in pv[:-1]:
        y -= v * U
        cuts.append(y)
    knockout_lines(f, ys=cuts, box=(xs[0] - cw / 2, 0, xs[0] + cw / 2, 0), width=2)
    label(f, xs[0], yb - total * U - 12, "3.33", size=15)
    f.arrow(xs[1] - w / 2 - 4, yb - U - 22, xs[0] + cw / 2 + 4, yb - U - 22,
            colour=INK, width=2)
    label(f, (xs[0] + xs[1]) / 2 + 12, yb - U - 34, "× v^k", size=13)
    label(f, xs[1], yb - U - 56, "1", size=14)
    label(f, xs[2], yb - p[2] * U + 20, "0.87", size=11, on_ink=True)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# Losses
# ═══════════════════════════════════════════════════════════════════════════
LX0, LX1 = 36, 286


@mass("Limited Expected Value", "Five equally likely losses, 100 to 900, as bars cut at the "
      "limit u = 600: below it solid, the limited loss, above it hatched; the solid parts "
      "average to a last bar of 420, E[X ∧ 600]")
def limited_expected_value():
    f = vcard()
    lx = lambda v: LX0 + (LX1 - LX0) * v / 1000
    u, h, gap = 600, 30, 14
    losses = (100, 300, 500, 700, 900)
    y = BY0 + 44
    top = y
    for loss in losses:
        cut = min(loss, u)
        f.rect(lx(0), y, lx(cut) - lx(0), h, fill=INK)
        if loss > u:
            f.rect(lx(u), y, lx(loss) - lx(u), h, fill=hatch(f, gap=4.5))
            f.rect(lx(0), y, lx(loss) - lx(0), h, fill="none", stroke=INK, stroke_width="2")
        label(f, 318, y + h / 2 + 6, f"{cut}", size=14)
        y += h + gap
    bottom = y - gap
    y += 12
    mean = sum(min(v, u) for v in losses) / len(losses)
    f.rect(lx(0), y, lx(mean) - lx(0), h + 6, fill=INK)
    label(f, lx(mean) / 2 + LX0 / 2, y + h / 2 + 8, "mean", size=13, on_ink=True)
    label(f, 318, y + h / 2 + 9, f"{mean:.0f}", size=15)
    f.line(lx(u), top - 12, lx(u), bottom + 6, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    label(f, lx(u), top - 18, "u", size=14)
    label(f, 318, top - 14, "X ∧ u", size=13)
    yr = y + h + 22
    baseline(f, lx(0), lx(1000), yr)
    for v in (0, 600, 1000):
        _tick(f, lx(v), yr, f"{v:,}")
    return f


@mass("Probability Distributions", "The Poisson distribution with mean 4 as solid bars, the "
      "probability at each count, under the outline of a continuous density with the same "
      "mean and variance: probability as mass at points, and as area")
def probability_distributions():
    f = vcard()
    lam, yb, x0, dx, H = 4, 320, 44, 22, 1000
    xk = lambda k: x0 + dx * k
    for k in range(13):
        p = math.exp(-lam) * lam ** k / math.factorial(k)
        f.rect(xk(k) - 6, yb - p * H, 12, p * H, fill=INK)
    # a gamma density, mean 4 and variance 4, drawn per unit of count
    g = lambda x: x ** 3 * math.exp(-x) / 6 if x > 0 else 0.0
    pts = [(xk(x / 10), yb - g(x / 10) * H) for x in range(0, 131)]
    f.poly(pts, cls="", fill="none", stroke=SURF, stroke_width="7", stroke_linejoin="round")
    f.poly(pts, cls="", fill="none", stroke=INK, stroke_width="2.4", stroke_linejoin="round")
    baseline(f, x0 - 14, xk(12) + 14, yb)
    for k in (0, 4, 8, 12):
        _tick(f, xk(k), yb, str(k))
    label(f, xk(4), yb - 0.195 * H - 30, "P(X = k)", size=13)
    label(f, xk(7.2), yb - g(7.2) * H - 14, "f(x)", anchor="start", size=14)
    return f


# the 12 claims of one year: 100 vehicle-years, sizes in thousands averaging 7
CLAIMS = (5, 12, 3, 7, 4, 17, 6, 2, 10, 4, 8, 6)
CLAIM_CELLS = {3, 11, 16, 28, 34, 47, 52, 59, 65, 73, 86, 98}


@mass("Frequency", "One hundred vehicle-years as a ten-by-ten grid of outlined squares, "
      "twelve of them solid with a claim: 12 claims on 100 vehicle-years, a frequency "
      "of 0.12")
def frequency():
    f = vcard()
    s, g = 21, 6
    side = 10 * s + 9 * g
    x0, y0 = BCX - side / 2, BY0 + 36
    for i in range(100):
        r, c = divmod(i, 10)
        x, y = x0 + c * (s + g), y0 + r * (s + g)
        if i in CLAIM_CELLS:
            f.rect(x, y, s, s, fill=INK)
        else:
            f.rect(x, y, s, s, fill="none", stroke=INK, stroke_width="2")
    label(f, BCX, y0 - 14, "12 claims", size=14)
    label(f, BCX, y0 + side + 26, "100 vehicle-years", size=13)
    return f


@mass("Severity", "The year's 12 claims as solid bars on one dollar scale, from 2,000 to "
      "17,000, with a dashed line at their average, 7,000: total losses over the number of "
      "claims")
def severity():
    f = vcard()
    lx = lambda v: LX0 + (304 - LX0) * v / 17
    h, gap = 15, 7.4
    y = BY0 + 40
    top = y
    for v in sorted(CLAIMS):
        f.rect(lx(0), y, lx(v) - lx(0), h, fill=INK)
        y += h + gap
    bottom = y - gap
    f.line(lx(7), top - 12, lx(7), bottom + 6, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    label(f, lx(7), top - 18, "7,000", size=14)
    yr = bottom + 20
    baseline(f, lx(0), lx(17), yr)
    for v in (0, 7, 17):
        _tick(f, lx(v), yr, f"{v},000" if v else "0")
    return f


@mass("Aggregate Loss Model", "The year's 12 claims laid end to end as one solid bar, cut "
      "into its pieces, the aggregate S = 84,000; under it the same length as 12 outlined "
      "pieces of the average 7,000: 12 claims × 7,000")
def aggregate_loss_model():
    f = vcard()
    lx = lambda v: 40 + (320 - 40) * v / 84
    h = 58
    ya, yb_ = 140, 250
    f.rect(lx(0), ya, lx(84) - lx(0), h, fill=INK)
    cuts, run = [], 0
    for v in CLAIMS[:-1]:
        run += v
        cuts.append(lx(run))
    knockout_lines(f, xs=cuts, box=(0, ya, 0, ya + h), width=2.5)
    label(f, lx(0), ya - 14, "S", anchor="start", size=16)
    label(f, lx(84), ya - 14, "X₁ … X₁₂", anchor="end", size=13)
    for k in range(12):
        f.rect(lx(7 * k), yb_, lx(7) - lx(0), h, fill="none", stroke=INK, stroke_width="2")
    label(f, lx(42), yb_ - 14, "12 × 7,000", size=14)
    yr = yb_ + h + 22
    baseline(f, lx(0), lx(84), yr)
    for v in (0, 84):
        _tick(f, lx(v), yr, f"{v},000" if v else "0")
    return f
