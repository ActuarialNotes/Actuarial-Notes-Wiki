"""Direction A, "Mass": Exam MAS-I, set 3 — testing, incomplete data, and the
model families.

Conventions in this set:
- The testing pages are one family. Every one draws the same two normal
  densities on one baseline, H0 centred on mu0 and H1 on mu1, with the same
  critical value c (the pages' running test: sd of the mean 80, mu0 = 5,000,
  mu1 = 5,200, c = 5,131.6, so c sits 1.645 and mu1 2.50 standard deviations
  above mu0). Both densities are outlines; a figure changes only which region
  is solid (the one the page is about) or hatched.
- Censoring and Truncation share one row of losses standing on a baseline:
  a censored loss is solid up to the limit and dashed beyond it (its true size
  is unknown); a truncated loss is a dashed empty slot, never recorded.
- The model pages carry the frequency GLM: base rate e^(-2.3) = 0.10 claims per
  exposure-year, a linear predictor fed through the log link into a mean.
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, density, disc, square,  # noqa: F401
                      knockout_lines, vcard, INK, GREY, DIM, SURF, SOFT, EDGE,
                      BX0, BY0, BX1, BY1, BCX, BCY)

OUT = dict(fill="none", stroke=INK, stroke_width="2")
DASH = dict(fill="none", stroke=INK, stroke_width="2", stroke_dasharray="5 4")


def _npdf(x, mu=0.0, sd=1.0):
    return math.exp(-((x - mu) ** 2) / (2 * sd * sd)) / (sd * math.sqrt(2 * math.pi))


def _rng(seed: int):
    """A tiny LCG — reproducible across Python builds, unlike `random`."""
    state = seed

    def nxt() -> float:
        nonlocal state
        state = (1103515245 * state + 12345) % 2147483648
        return state / 2147483648

    return nxt


def _curve(f, fn, xa, xb, px, py, n=140, width=2.4, halo=False, **kw):
    pts = [(px(xa + (xb - xa) * i / n), py(fn(xa + (xb - xa) * i / n)))
           for i in range(n + 1)]
    d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts)
    if halo:   # a ground-coloured edge, so the line reads across a solid region
        f.path(d, cls="", fill="none", stroke=SURF, stroke_width=f"{width + 4:g}",
               stroke_linejoin="round", stroke_linecap="round")
    f.path(d, cls="", fill="none", stroke=INK, stroke_width=f"{width:g}",
           stroke_linejoin="round", stroke_linecap="round", **kw)


# ═══════════════════════════════════════════════════════════════════════════
# The testing family
# ═══════════════════════════════════════════════════════════════════════════

Z_LO, Z_HI = -3.3, 5.7
CRIT, MU1 = 1.645, 2.5
T_YB = 330                       # the baseline every testing card shares


def _tpx(z):
    return 36 + (z - Z_LO) * (288 / (Z_HI - Z_LO))


def _tpy(d):
    return T_YB - d * 520


def _h0(z):
    return _npdf(z)


def _h1(z):
    return _npdf(z, MU1)


# the steps every testing card plays (T_SEEN: the observed statistic, p-Value)
T_H0, T_H1, T_C, T_SEEN, T_REGION = 1, 2, 3, 4, 5


def _test_frame(f, regions=(), h1_dx=0, h1=True):
    """The shared picture: regions first (each (fn, lo, hi, kind) with kind
    'solid' or 'hatch'), then both densities as outlines, the baseline, the
    critical value and the three ticks.

    Every card plays the same way: the axis, then H0 is drawn with its name,
    then H1, then the critical value is set, and only then the region the page
    is about sweeps in (step T_REGION, where a builder adds its own labels)."""
    for fn, lo, hi, kind in regions:
        with f.phase(T_REGION):
            if kind == "solid":
                density(f, fn, lo, hi, _tpx, _tpy, T_YB, sub=(lo, hi))
            else:
                density(f, fn, lo, hi, _tpx, _tpy, T_YB, fill=hatch(f), stroke=INK,
                        sub=(lo, hi))
    solid_lo = min((lo for _, lo, _, k in regions if k == "solid"), default=None)
    step = {0: 0, CRIT: T_C, MU1: T_H1}
    for fn, ph in ((_h0, T_H0), (_h1, T_H1)) if h1 else ((_h0, T_H0),):
        with f.phase(ph), f.together(), f.motion("D", dur=0.8):
            _curve(f, fn, Z_LO, Z_HI, _tpx, _tpy, halo=solid_lo is not None)
    with f.together():        # the axis as one; c with its tick and letter as one
        baseline(f, _tpx(Z_LO), _tpx(Z_HI), T_YB)
        with f.phase(T_C):
            f.line(_tpx(CRIT), T_YB, _tpx(CRIT), _tpy(_h0(0)) - 4, cls="", stroke=INK,
                   stroke_width="2.4")
        for z, s in ((0, "μ₀"), (CRIT, "c")) + (((MU1, "μ₁"),) if h1 else ()):
            with f.phase(step[z]):
                f.line(_tpx(z), T_YB, _tpx(z), T_YB + 6, cls="", stroke=INK,
                       stroke_width="2")
                label(f, _tpx(z), T_YB + 24, s, size=13)
    with f.phase(T_H0):
        label(f, _tpx(0), _tpy(_h0(0)) - 12, "H₀", size=14)
    if h1:
        with f.phase(T_H1):
            label(f, _tpx(MU1) + h1_dx, _tpy(_h1(MU1)) - 12, "H₁", size=14)


def _region_label(f, x, y, text, tx, ty):
    """A region's name in a free corner, with an arrow to the region."""
    label(f, x, y, text, size=13)
    f.arrow(x, y + 8, tx, ty, colour=INK, width=2)


@mass("Hypothesis Testing", "Two normal densities, H0 and H1, on one baseline with a "
      "critical value c between their centres: the baseline beyond c is a solid band, "
      "the region where H0 is rejected")
def hypothesis_testing():
    f = vcard()
    _test_frame(f)
    # the two hypotheses, then the cut-off c; from c the rejection region runs
    # out along the axis, and the two decisions are named either side of c
    # the critical region: every value of the statistic beyond c
    with f.phase(T_REGION):
        with f.motion("R", dur=0.9):
            f.rect(_tpx(CRIT), T_YB - 9, _tpx(Z_HI) - _tpx(CRIT), 9, fill=INK)
        with f.together():
            label(f, _tpx(CRIT) - 12, T_YB + 52, "keep H₀", anchor="end", size=13)
            label(f, _tpx(CRIT) + 12, T_YB + 52, "reject H₀", anchor="start", size=13)
    return f


@mass("Type I Error", "Two normal densities, H0 and H1, with the same critical value c: "
      "the tail of H0 beyond c is solid, the probability alpha of rejecting a true H0")
def type_i_error():
    f = vcard()
    _test_frame(f, [(_h0, CRIT, Z_HI, "solid")])
    # H0 is true; c is set; the tail of H0 that still falls beyond c sweeps in
    # from c outward, and that area is alpha
    with f.phase(T_REGION):
        label(f, _tpx(1.86), T_YB - 7, "α", on_ink=True, size=13)
        with f.emph():
            label(f, BX1 - 4, BY0 + 26, "α = 0.05", anchor="end", size=13)
    return f


@mass("Type II Error", "Two normal densities, H0 and H1, with the same critical value c: "
      "the part of H1 below c is solid, the probability beta of keeping H0 when H1 is "
      "true")
def type_ii_error():
    f = vcard()
    _test_frame(f, [(_h1, Z_LO, CRIT, "solid")])
    # H1 is true; c is set; the area of H1 accumulates from the left and stops
    # at c: the part of H1 where H0 is kept, beta
    with f.phase(T_REGION):
        label(f, _tpx(1.25), T_YB - 22, "β", on_ink=True, size=14)
        with f.emph():
            label(f, BX0 + 4, BY0 + 26, "β = 0.196", anchor="start", size=13)
    return f


@mass("Power of a Test", "Two normal densities, H0 and H1, with the same critical value "
      "c: the part of H1 beyond c is solid and holds 0.804, the part below c hatched")
def power_of_a_test():
    f = vcard()
    _test_frame(f, [(_h1, Z_LO, CRIT, "hatch"), (_h1, CRIT, Z_HI, "solid")])
    # one sweep across H1: hatched up to c (beta, the misses), then solid from
    # c on, the rest of H1, which is the power
    with f.phase(T_REGION), f.together():
        label(f, _tpx(2.7), T_YB - 96, "power", on_ink=True, size=13)
        label(f, _tpx(2.7), T_YB - 74, "0.804", on_ink=True, size=13)
    return f


@mass("p-Value", "The null density H0 with its critical value c and the observed "
      "statistic 2.50 as a heavy line beyond it: the solid tail of H0 past the observed "
      "value is the p-value, 0.0062")
def p_value():
    f = vcard()
    z = 2.5                     # the page's worked example: z = 2.50
    _test_frame(f, [(_h0, z, Z_HI, "solid")], h1=False)
    # H0 and its cut-off; the observed statistic drops onto the axis at 2.50;
    # the tail of H0 beyond it sweeps in, and that area is the p-value
    with f.phase(T_SEEN):
        with f.motion("T", dur=0.7):
            f.line(_tpx(z), T_YB + 8, _tpx(z), T_YB - 150, cls="", stroke=INK,
                   stroke_width="4")
        with f.together():
            label(f, _tpx(z), T_YB + 26, "2.50", size=13)
            label(f, _tpx(z) + 8, T_YB - 136, "observed", anchor="start", size=12)
    # the tail is a few pixels tall: the arrow lands on it, just past the line
    with f.phase(T_REGION), f.emph():
        _region_label(f, 296, 250, "p = 0.0062", _tpx(z) + 8, T_YB - 6)
    return f


@mass("Confidence Interval", "Twenty intervals from twenty samples stacked down the "
      "card across a vertical line at the true mean: nineteen are solid bars crossing it, "
      "one is a dashed outline that misses")
def confidence_interval():
    f = vcard()
    mid = BCX + 4
    top, bot = BY0 + 40, BY1 - 14
    u = _rng(2027)
    miss = 11
    rows = 20
    step = (bot - top) / (rows - 1)
    # the true mean is fixed; twenty samples come one at a time, each interval
    # opening out from its own estimate; nineteen cross the line, one misses
    with f.together():
        f.line(mid, top - 16, mid, bot + 10, cls="", stroke=INK, stroke_width="2.4")
        label(f, mid, top - 24, "μ", size=15)
    for i in range(rows):
        y = top + i * step
        half = 70 + (u() - 0.5) * 22
        off = (u() - 0.5) * 1.3 * half
        c = mid + (half + 18 if i == miss else off)
        with f.phase(1), f.motion("R", origin="50% 50%", dur=0.4, gap=0.2):
            if i == miss:
                with f.emph(1.08):
                    f.rect(c - half, y - 4.5, 2 * half, 9, rx=2, **DASH)
            else:
                f.rect(c - half, y - 4.5, 2 * half, 9, rx=2, fill=INK)
    return f


def _hat(f, x, y):
    """A circumflex drawn over a letter whose top is at y."""
    f.path(f"M{x - 5:.1f},{y:.1f} L{x:.1f},{y - 6:.1f} L{x + 5:.1f},{y:.1f}", cls="",
           fill="none", stroke=INK, stroke_width="2", stroke_linejoin="round")


@mass("Likelihood Ratio Test", "A log-likelihood hill with a bar at the restricted "
      "estimate up to its height and a bar at the peak; the part of the peak's bar above "
      "the restricted height is solid, the gap of 5.5 the test is built on")
def likelihood_ratio_test():
    f = vcard()
    full, reduced, hat, nul, floor = -407.1, -412.6, 0.6, -1.2, -420.0
    ll = lambda t: max(floor, full - (full - reduced) / (hat - nul) ** 2 * (t - hat) ** 2)
    yb = 336
    t_lo, t_hi = -2.157, 3.357
    px = lambda t: 42 + (t - t_lo) * 50.8
    py = lambda v: yb - (v - floor) * 17
    # the log-likelihood hill; the restricted fit rises to its height; that
    # height is carried across to the peak; what the peak has above it is 5.5
    with f.together():
        density(f, ll, t_lo, t_hi, px, py, yb, fill="none", stroke=INK)
        baseline(f, px(t_lo) - 8, px(t_hi) + 8, yb)
    w = 28
    # the restricted model, an outline up to its height
    with f.phase(1), f.motion("U", dur=0.7):
        f.rect(px(nul) - w / 2, py(reduced), w, yb - py(reduced), **OUT)
    # the full model: the same height outlined, the gap above it solid
    with f.together():        # the outline travels as the dashed level is drawn
        with f.phase(2), f.motion("M", x=px(nul) - px(hat), dur=1.0):
            f.rect(px(hat) - w / 2, py(reduced), w, yb - py(reduced), **OUT)
        with f.phase(3), f.motion("U", dur=0.7):
            f.rect(px(hat) - w / 2, py(full), w, py(reduced) - py(full), fill=INK)
        with f.phase(2), f.motion("W", dur=1.0):
            f.line(px(nul) + w / 2, py(reduced), px(hat) - w / 2, py(reduced), cls="",
                   stroke=INK, stroke_width="2", stroke_dasharray="5 4")
    with f.phase(3), f.emph(1.2):
        label(f, px(hat) + w / 2 + 10, (py(full) + py(reduced)) / 2 + 6, "5.5",
              anchor="start", size=15)
    with f.phase(1), f.together():
        label(f, px(nul), yb + 34, "θ₀", size=14)
        _hat(f, px(nul) - 3.5, yb + 16)
    with f.phase(2), f.together():
        label(f, px(hat), yb + 34, "θ", size=14)
        _hat(f, px(hat), yb + 16)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# Incomplete data: one row of losses
# ═══════════════════════════════════════════════════════════════════════════

LOSSES = [3.4, 8.3, 5.1, 1.2, 0.6, 7.2, 2.6, 4.4]   # 000s
L_YB, L_U = 340, 30          # baseline; pixels per 1,000
LIMIT, DEDUCT = 6.0, 2.0
L_W = 22


def _loss_x(i):
    return 128 + i * 28.5


def _loss_line(f, level, name, sym):
    """The limit or the deductible: a line across the row, named at its left."""
    y = L_YB - level * L_U
    f.line(110, y, 334, y, cls="", stroke=INK, stroke_width="2.4")
    label(f, 102, y - 8, name, anchor="end", size=13)
    label(f, 102, y + 20, sym, anchor="end", size=14)


@mass("Censoring", "A row of eight losses as bars on a baseline with the policy limit "
      "drawn across them: the two losses above the limit are solid only up to it, the "
      "part beyond dashed because their true size is unknown")
def censoring():
    f = vcard()
    # the limit is set; the losses come in one at a time, and the two that reach
    # the limit stop there; what they were beyond it is unknown
    for i, v in enumerate(LOSSES):
        x = _loss_x(i) - L_W / 2
        h = min(v, LIMIT) * L_U
        with f.phase(2), f.motion("U", dur=0.5, gap=0.25):
            f.rect(x, L_YB - h, L_W, h, fill=INK)
        if v > LIMIT:
            with f.phase(3), f.together():
                f.rect(x + 1, L_YB - v * L_U, L_W - 2, (v - LIMIT) * L_U, **DASH)
                label(f, _loss_x(i), L_YB - v * L_U - 10, "?", size=14)
    baseline(f, 110, 334, L_YB)
    with f.phase(1), f.together():
        _loss_line(f, LIMIT, "limit", "u")
    return f


@mass("Truncation", "The same row of eight losses with the deductible drawn across "
      "them: the two losses below the deductible are dashed empty slots, never recorded, "
      "and the six above it are solid")
def truncation():
    f = vcard()
    for i, v in enumerate(LOSSES):
        x = _loss_x(i) - L_W / 2
        h = v * L_U
        # the deductible is set; the losses come in one at a time: one above it
        # rises solid, one below it leaves only an empty slot, never recorded
        with f.phase(2):
            if v <= DEDUCT:
                with f.motion("F", dur=0.5, gap=0.25):
                    f.rect(x + 1, L_YB - h, L_W - 2, h, **DASH)
            else:
                with f.motion("U", dur=0.5, gap=0.25):
                    f.rect(x, L_YB - h, L_W, h, fill=INK)
    baseline(f, 110, 334, L_YB)
    with f.phase(1), f.together():
        _loss_line(f, DEDUCT, "deductible", "d")
    with f.phase(3), f.emph(1.1):
        label(f, (_loss_x(3) + _loss_x(4)) / 2, L_YB + 24, "not recorded", size=12)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# The model families
# ═══════════════════════════════════════════════════════════════════════════

@mass("Extended Linear Model", "Three nested rounded shapes: linear regression solid at "
      "the centre, inside the generalized linear model, inside the extended linear "
      "models")
def extended_linear_model():
    f = vcard()
    base = BY1 - 8
    rings = [(150, 300, "1.5", "extended"), (110, 206, "2", "GLM")]
    # linear regression is the core; the GLM's outline starts as the core's and
    # widens around it, then the extended family's starts as the GLM's and widens
    # (phase, where the outline starts: y offset and size, as the family inside it)
    grow = [(3, 0, 110 / 150, 206 / 300), (2, -18, 70 / 110, 108 / 206)]
    for (half, h, sw, name), (ph, y0, sx, sy) in zip(rings, grow):
        with f.phase(ph):
            with f.motion("M", y=y0, sx=sx, sy=sy, dur=1.0, gap=0.9):
                f.rect(BCX - half, base - h, 2 * half, h, rx=26, fill="none", stroke=INK,
                       stroke_width=sw)
            label(f, BCX, base - h + 32, name, size=14)
    half, h, bot = 70, 108, base - 18
    with f.phase(1):
        with f.motion("S", origin="50% 100%", gap=0.5):
            f.rect(BCX - half, bot - h, 2 * half, h, rx=20, fill=INK)
        label(f, BCX, bot - h + 30, "linear", on_ink=True, size=14)
        # a fitted line knocked out of the solid shape
        with f.motion("D"):
            f.line(BCX - 42, bot - 18, BCX + 42, bot - 56, cls="", stroke=SURF,
                   stroke_width="3.4", stroke_linecap="round")
    return f


@mass("Linear Regression", "Ten points as solid dots with the least-squares line through "
      "them and each residual a short vertical line from point to line")
def linear_regression():
    f = vcard()
    pts = [(0.8, 33), (1.9, 27), (2.9, 36), (3.8, 30), (4.7, 41), (5.6, 38),
           (6.6, 49), (7.5, 43), (8.4, 53), (9.2, 48)]
    xbar = sum(x for x, _ in pts) / len(pts)
    ybar = sum(y for _, y in pts) / len(pts)
    b1 = (sum((x - xbar) * (y - ybar) for x, y in pts)
          / sum((x - xbar) ** 2 for x, _ in pts))
    b0 = ybar - b1 * xbar
    fit = lambda x: b0 + b1 * x
    yb = 340
    px = lambda x: 40 + x * 28
    py = lambda y: yb - (y - 23) * 8.2
    # the data come first, point by point; the line is drawn through them; then
    # each residual drops from its point to the line, what the line leaves over
    with f.phase(3), f.motion("D", dur=0.4, gap=0.14):
        for x, y in pts:
            f.line(px(x), py(y), px(x), py(fit(x)), cls="", stroke=INK,
                   stroke_width="2.4")
    with f.phase(2), f.motion("D", dur=1.0):
        f.line(px(0), py(fit(0)), px(10.2), py(fit(10.2)), cls="", stroke=INK,
               stroke_width="3.4", stroke_linecap="round")
    with f.phase(1), f.motion("P", gap=0.14):
        for x, y in pts:
            f.circle(px(x), py(y), 6.5, fill=INK, stroke=SURF, stroke_width="2")
    baseline(f, 30, 330, yb)
    with f.phase(2):
        label(f, px(10.2) - 2, py(fit(10.2)) - 14, "ŷ", size=15)
    return f


@mass("Generalized Linear Model", "Claim counts against a rating variable: at three "
      "levels, ten policies drawn as dots at the number of claims each had, a ring at "
      "each group's mean, and the fitted mean e^eta curving up through the rings from "
      "the base rate 0.10")
def generalized_linear_model():
    f = vcard()
    px = lambda x: 60 + x * 22
    py = lambda c: 314 - c * 52
    mean = lambda x: math.exp(-2.3 + 0.35 * x)      # 0.10 at x = 0
    # ten policies a group, each a dot at its claim count; the counts follow the
    # group's Poisson mean (0.10, 0.41, 2.34): sample means 0.1, 0.4 and 2.2
    counts = {0: [9, 1], 4: [6, 4], 9: [1, 2, 3, 2, 2]}
    # the policies of each level land at their claim counts, a level at a time;
    # each level's mean is ringed; the fitted mean curves up through the rings
    for x0, row in counts.items():
        with f.phase(1), f.together(), f.motion("P", gap=0.35):
            for k, n in enumerate(row):
                for j in range(n):
                    f.circle(px(x0) + 14 + j * 9.6, py(k), 4.2, fill=INK)
    with f.phase(3), f.together(), f.motion("D", dur=1.3):
        _curve(f, mean, 0, 9, px, py, width=3.4, halo=True)
    with f.phase(2), f.motion("P", gap=0.3):
        for x0 in counts:                             # the group's mean, on the curve
            f.circle(px(x0), py(mean(x0)), 7.5, fill=SURF, stroke=INK, stroke_width="3")
    with f.together():
        for k in range(5):
            label(f, 44, py(k) + 5, str(k), anchor="end", size=12)
        label(f, 26, py(4) - 32, "claims", anchor="start", size=11)
        baseline(f, 44, 336, py(0) + 16)
        with f.phase(2):
            for x0, mu in zip(counts, ("0.10", "0.41", "2.3")):
                label(f, px(x0) + 4, py(0) + 40, "μ = " + mu, anchor="start", size=11)
        label(f, 336, py(0) + 62, "rating variable", anchor="end", size=11)
    with f.phase(3), f.emph(1.1):
        label(f, px(6.2), py(mean(6.2)) - 16, "mean e^η", anchor="end", size=13)
    return f


@mass("Linear Mixed Model", "A thick population line with three dashed group lines "
      "parallel to it, each group's points around its own line and each group's random "
      "intercept an arrow from the population line")
def linear_mixed_model():
    f = vcard()
    px = lambda x: 64 + x * 25
    py = lambda y: 380 - y * 4.6
    pop = lambda x: 20 + 2.6 * x
    u = _rng(88)
    groups = [(13.0, 0.0), (-6.0, 0.0), (-19.0, 1.5)]     # (random intercept, arrow x)
    # the three groups' points; one population line through all of them; then,
    # a group at a time, a copy of that line shifts by the group's own intercept
    for g, (b, ax) in enumerate(groups):
        line = lambda x, b=b: pop(x) + b
        with f.together():    # a group's pieces of one step start as one
            # it starts on the population line: 4.6 px for each unit of u
            with f.phase(3), f.motion("M", y=4.6 * b, dur=1.0, gap=0.6):
                f.line(px(0), py(line(0)), px(10.2), py(line(10.2)), cls="", stroke=INK,
                       stroke_width="2", stroke_dasharray="6 4")
            with f.phase(1), f.motion("P", gap=0.3):
                for k in range(4):
                    x = 2.8 + k * 2.2 + (u() - 0.5)
                    f.circle(px(x), py(line(x) + (u() - 0.5) * 5), 5.5, fill=INK)
            with f.phase(3):
                # the group's random intercept: its departure from the population line
                f.arrow(px(ax), py(pop(ax)), px(ax), py(line(ax)) + (3 if b > 0 else -3),
                        colour=INK, width=2)
                side = -8 if ax == 0 else 8
                label(f, px(ax) + side, py(pop(ax) + b / 2) + 6, f"u_{g + 1}",
                      anchor="end" if side < 0 else "start", size=13)
    with f.phase(2), f.motion("D", dur=1.0):
        f.line(px(0), py(pop(0)), px(10.2), py(pop(10.2)), cls="", stroke=INK,
               stroke_width="4.5", stroke_linecap="round")
    return f


@mass("Model Structure", "The three choices of a model laid out in a row and joined by "
      "arrows: the terms stacked into the linear predictor, the link curve, and the "
      "distribution of the response as bars")
def model_structure():
    f = vcard()
    yb, cy = 300, 246
    # 1. the terms of the linear predictor, stacked
    terms = [("β₀", 60), ("x₁", 34), ("x₂", 30), ("x₁x₂", 26)]
    x0, w = 26, 66
    y = yb
    # the terms stack up into the linear predictor; it is passed through the
    # link; what comes out is the mean of the response's distribution
    for name, h in terms:
        with f.phase(1):
            with f.motion("U", gap=0.05):
                f.rect(x0, y - h, w, h, fill=INK)
            with f.motion("F", gap=0.25):
                label(f, x0 + w / 2, y - h / 2 + 5, name, on_ink=True, size=11)
        y -= h
    with f.together():        # the cuts are ground on ground until the blocks land
        knockout_lines(f, ys=[yb - 60, yb - 94, yb - 124], box=(x0, 0, x0 + w, 0))
    # 2. the link: the log link's inverse, a curve in a frame
    lx, lw = 130, 76
    with f.phase(3):
        f.rect(lx, yb - lw, lw, lw, rx=6, **OUT)
        with f.motion("D", dur=0.8):
            _curve(f, math.exp, -2.3, 1.2, lambda e: lx + 9 + (e + 2.3) * (lw - 18) / 3.5,
                   lambda m: yb - 10 - m * (lw - 22) / 3.32, width=3)
    # 3. the distribution of the response: Poisson bars
    dx = 246
    with f.phase(5), f.together():
        for k, p in enumerate([0.37, 0.37, 0.18, 0.06]):
            f.rect(dx + k * 22, yb - p * 300, 15, p * 300, fill=INK)
        baseline(f, dx - 6, dx + 86, yb)
    for ph, (xa, xb) in ((2, (x0 + w + 6, lx - 6)), (4, (lx + lw + 6, dx - 10))):
        with f.phase(ph):
            f.arrow(xa, yb - lw / 2, xb, yb - lw / 2, colour=INK, width=2.4)
    for ph, (x, sym, word) in ((1, (x0 + w / 2, "η", "terms")), (3, (lx + lw / 2, "g", "link")),
                               (5, (dx + 40, "Y", "family"))):
        with f.phase(ph), f.together():
            label(f, x, BY0 + 50, sym, size=16)
            label(f, x, yb + 30, word, size=12)
    return f


@mass("Link Function", "The log link's inverse e^eta as a thick curve that stays above "
      "zero, the identity link a dashed line falling into the hatched region below zero, "
      "and the base rate eta = -2.3 marked at 0.10")
def link_function():
    f = vcard()
    lo, hi = -3.0, 1.0
    px = lambda e: 44 + (e - lo) * 70
    zero = 270
    py = lambda m: zero - m * 66
    # means below zero are impossible for a count
    # the predictor used as the mean itself is a straight line; below zero it
    # gives means a count cannot have; e^eta bends the same eta to stay above
    # zero; the base rate eta = -2.3 lands at 0.10
    with f.phase(2), f.motion("T", dur=0.8):
        f.rect(px(lo), zero, px(hi) - px(lo), py(-1.3) - zero, fill=hatch(f),
               stroke="none")
    with f.phase(1), f.motion("W", dur=1.0):
        f.line(px(-1.3), py(-1.3), px(hi), py(hi), cls="", stroke=INK, stroke_width="2.4",
               stroke_dasharray="7 5")
    with f.phase(3), f.motion("D", dur=1.3):
        _curve(f, math.exp, lo, hi, px, py, width=4)
    baseline(f, px(lo), px(hi), zero)
    with f.phase(4):
        f.circle(px(-2.3), py(0.10), 7, fill=INK, stroke=SURF, stroke_width="2")
        with f.emph(1.2):
            label(f, px(-2.3), py(0.10) - 16, "0.10", size=13)
    with f.phase(3):
        label(f, px(0.92) - 8, py(math.exp(0.92)) + 4, "e^η", anchor="end", size=15)
    with f.phase(1):
        label(f, px(0.62) + 12, py(0.62) + 14, "η", anchor="start", size=15)
    with f.phase(2):
        label(f, px(-1.9), py(-1.3) + 26, "μ < 0", size=13)
    return f

@mass("Exponential Family", "Four variance functions against the mean: the normal's "
      "flat line, the Poisson's straight line, the gamma's parabola and the inverse "
      "Gaussian's cubic, each named at its end")
def exponential_family():
    f = vcard()
    yb = 346
    px = lambda m: 44 + m * 92
    py = lambda v: yb - v * 25
    # the mean runs along the axis; one family at a time, its variance is drawn
    # against the mean, each climbing faster than the last: 1, mu, mu^2, mu^3
    for p, end in ((0, 3.0), (1, 3.0), (2, 3.0), (3, 10 ** (1 / 3) * 0.995)):
        with f.phase(p + 1), f.motion("D", dur=0.9):
            _curve(f, lambda m, p=p: m ** p, 0.0 if p else 0.0, end, px, py, width=3.4)
    with f.together():
        baseline(f, 34, 330, yb)
        with f.phase(1):
            label(f, px(3.0), py(1) - 12, "Normal 1", anchor="end", size=12)
        with f.phase(2):
            label(f, px(3.0), py(3) - 12, "Poisson μ", anchor="end", size=12)
        with f.phase(3):
            label(f, px(3.0) - 4, py(9) + 4, "Gamma μ²", anchor="end", size=12)
        with f.phase(4):
            label(f, px(2.154) - 10, py(10) + 12, "inv. Gaussian μ³", anchor="end", size=12)
        for m in (0, 1, 2, 3):
            f.line(px(m), yb, px(m), yb + 6, cls="", stroke=INK, stroke_width="2")
            label(f, px(m), yb + 24, str(m), size=12)
    return f
