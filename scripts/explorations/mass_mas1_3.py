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


def _test_frame(f, regions=()):
    """The shared picture: regions first (each (fn, lo, hi, kind) with kind
    'solid' or 'hatch'), then both densities as outlines, the baseline, the
    critical value and the three ticks."""
    for fn, lo, hi, kind in regions:
        if kind == "solid":
            density(f, fn, lo, hi, _tpx, _tpy, T_YB, sub=(lo, hi))
        else:
            density(f, fn, lo, hi, _tpx, _tpy, T_YB, fill=hatch(f), stroke=INK,
                    sub=(lo, hi))
    solid_lo = min((lo for _, lo, _, k in regions if k == "solid"), default=None)
    for fn in (_h0, _h1):
        _curve(f, fn, Z_LO, Z_HI, _tpx, _tpy, halo=solid_lo is not None)
    baseline(f, _tpx(Z_LO), _tpx(Z_HI), T_YB)
    f.line(_tpx(CRIT), T_YB, _tpx(CRIT), _tpy(_h0(0)) - 4, cls="", stroke=INK,
           stroke_width="2.4")
    for z, s in ((0, "μ₀"), (CRIT, "c"), (MU1, "μ₁")):
        f.line(_tpx(z), T_YB, _tpx(z), T_YB + 6, cls="", stroke=INK, stroke_width="2")
        label(f, _tpx(z), T_YB + 24, s, size=13)
    label(f, _tpx(0), _tpy(_h0(0)) - 12, "H₀", size=14)
    label(f, _tpx(MU1), _tpy(_h1(MU1)) - 12, "H₁", size=14)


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
    # the critical region: every value of the statistic beyond c
    f.rect(_tpx(CRIT), T_YB - 9, _tpx(Z_HI) - _tpx(CRIT), 9, fill=INK)
    label(f, _tpx(CRIT) - 10, BY0 + 22, "keep H₀", anchor="end", size=13)
    label(f, _tpx(CRIT) + 10, BY0 + 22, "reject H₀", anchor="start", size=13)
    return f


@mass("Type I Error", "Two normal densities, H0 and H1, with the same critical value c: "
      "the tail of H0 beyond c is solid, the probability alpha of rejecting a true H0")
def type_i_error():
    f = vcard()
    _test_frame(f, [(_h0, CRIT, Z_HI, "solid")])
    label(f, _tpx(1.86), T_YB - 7, "α", on_ink=True, size=13)
    label(f, BX1 - 4, BY0 + 26, "α = 0.05", anchor="end", size=13)
    return f


@mass("Type II Error", "Two normal densities, H0 and H1, with the same critical value c: "
      "the part of H1 below c is solid, the probability beta of keeping H0 when H1 is "
      "true")
def type_ii_error():
    f = vcard()
    _test_frame(f, [(_h1, Z_LO, CRIT, "solid")])
    label(f, _tpx(1.25), T_YB - 22, "β", on_ink=True, size=14)
    label(f, BX0 + 4, BY0 + 26, "β = 0.196", anchor="start", size=13)
    return f


@mass("Power of a Test", "Two normal densities, H0 and H1, with the same critical value "
      "c: the part of H1 beyond c is solid and holds 0.804, the part below c hatched")
def power_of_a_test():
    f = vcard()
    _test_frame(f, [(_h1, Z_LO, CRIT, "hatch"), (_h1, CRIT, Z_HI, "solid")])
    label(f, _tpx(2.7), T_YB - 96, "power", on_ink=True, size=13)
    label(f, _tpx(2.7), T_YB - 74, "0.804", on_ink=True, size=13)
    label(f, _tpx(1.25), T_YB - 22, "β", size=14)
    return f


@mass("p-Value", "Two normal densities, H0 and H1, with the same critical value c and "
      "the observed statistic at 2.50: the sliver of H0 beyond it is solid, the p-value "
      "0.0062")
def p_value():
    f = vcard()
    _test_frame(f, [(_h0, MU1, Z_HI, "solid")])
    # the observed statistic, a heavy line at 2.50
    f.line(_tpx(MU1), T_YB, _tpx(MU1), _tpy(_h1(MU1)) - 30, cls="", stroke=INK,
           stroke_width="4")
    label(f, _tpx(MU1) + 8, _tpy(_h1(MU1)) - 26, "observed", anchor="start", size=12)
    _region_label(f, 298, 262, "p = 0.0062", _tpx(2.8), T_YB - 6)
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
    f.line(mid, top - 16, mid, bot + 10, cls="", stroke=INK, stroke_width="2.4")
    label(f, mid, top - 24, "μ", size=15)
    for i in range(rows):
        y = top + i * step
        half = 70 + (u() - 0.5) * 22
        off = (u() - 0.5) * 1.3 * half
        c = mid + (half + 18 if i == miss else off)
        if i == miss:
            f.rect(c - half, y - 4.5, 2 * half, 9, rx=2, **DASH)
        else:
            f.rect(c - half, y - 4.5, 2 * half, 9, rx=2, fill=INK)
    return f


@mass("Likelihood Ratio Test", "A log-likelihood hill with a bar at the restricted "
      "estimate up to its height and a bar at the peak; the part of the peak's bar above "
      "the restricted height is solid, the gap of 5.5 the test is built on")
def likelihood_ratio_test():
    f = vcard()
    full, reduced, hat, nul, floor = -407.1, -412.6, 0.6, -1.2, -420.0
    ll = lambda t: full - (full - reduced) / (hat - nul) ** 2 * (t - hat) ** 2
    yb = 336
    px = lambda t: 40 + (t + 2.6) * 52
    py = lambda v: yb - (v - floor) * 17
    t_lo, t_hi = -2.6, 3.2
    density(f, ll, t_lo, t_hi, px, py, yb, fill="none", stroke=INK)
    baseline(f, px(t_lo) - 6, px(t_hi) + 6, yb)
    w = 26
    # the restricted model, an outline up to its height
    f.rect(px(nul) - w / 2, py(reduced), w, yb - py(reduced), **OUT)
    # the full model: the same height outlined, the gap above it solid
    f.rect(px(hat) - w / 2, py(reduced), w, yb - py(reduced), **OUT)
    f.rect(px(hat) - w / 2, py(full), w, py(reduced) - py(full), fill=INK)
    f.line(px(nul) + w / 2, py(reduced), px(hat) - w / 2, py(reduced), cls="",
           stroke=INK, stroke_width="2", stroke_dasharray="5 4")
    label(f, px(hat) + w / 2 + 8, (py(full) + py(reduced)) / 2 + 6, "5.5",
          anchor="start", size=14)
    label(f, px(nul), yb + 24, "θ̂₀", size=14)
    label(f, px(hat), yb + 24, "θ̂", size=14)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# Incomplete data: one row of losses
# ═══════════════════════════════════════════════════════════════════════════

LOSSES = [3.4, 1.2, 8.3, 5.1, 2.6, 0.6, 7.2, 4.4]   # 000s
L_YB, L_U = 344, 30          # baseline; pixels per 1,000
LIMIT, DEDUCT = 6.0, 2.0


def _loss_x(i):
    return 56 + i * 36


@mass("Censoring", "A row of eight losses as bars on a baseline with the policy limit "
      "drawn across them: the two losses above the limit are solid only up to it, the "
      "part beyond dashed because their true size is unknown")
def censoring():
    f = vcard()
    w = 24
    for i, v in enumerate(LOSSES):
        x = _loss_x(i) - w / 2
        h = min(v, LIMIT) * L_U
        f.rect(x, L_YB - h, w, h, fill=INK)
        if v > LIMIT:
            f.rect(x + 1, L_YB - v * L_U, w - 2, (v - LIMIT) * L_U, **DASH)
            label(f, _loss_x(i), L_YB - v * L_U - 10, "?", size=14)
    baseline(f, 34, 326, L_YB)
    y = L_YB - LIMIT * L_U
    f.line(34, y, 326, y, cls="", stroke=INK, stroke_width="2.4")
    label(f, 34, y - 10, "limit u", anchor="start", size=13)
    return f


@mass("Truncation", "The same row of eight losses with the deductible drawn across "
      "them: the two losses below the deductible are dashed empty slots, never recorded, "
      "and the six above it are solid")
def truncation():
    f = vcard()
    w = 24
    for i, v in enumerate(LOSSES):
        x = _loss_x(i) - w / 2
        h = v * L_U
        if v <= DEDUCT:
            f.rect(x + 1, L_YB - h, w - 2, h, **DASH)
        else:
            f.rect(x, L_YB - h, w, h, fill=INK)
    baseline(f, 34, 326, L_YB)
    y = L_YB - DEDUCT * L_U
    f.line(34, y, 326, y, cls="", stroke=INK, stroke_width="2.4")
    label(f, 326, y - 34, "deductible d", anchor="end", size=13)
    label(f, _loss_x(1) + 18, L_YB + 24, "not recorded", size=12)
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
    rings = [(150, 296, "1.5", "extended"), (108, 196, "2", "GLM")]
    for half, h, sw, name in rings:
        f.rect(BCX - half, base - h, 2 * half, h, rx=26, fill="none", stroke=INK,
               stroke_width=sw)
        label(f, BCX, base - h + 30, name, size=14)
    half, h = 64, 96
    f.rect(BCX - half, base - h - 14, 2 * half, h, rx=20, fill=INK)
    label(f, BCX, base - h + 14, "linear", on_ink=True, size=14)
    # a fitted line knocked out of the solid shape
    f.line(BCX - 40, base - 40, BCX + 40, base - 74, cls="", stroke=SURF,
           stroke_width="3", stroke_linecap="round")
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
    yb = 352
    px = lambda x: 40 + x * 28
    py = lambda y: yb - (y - 15) * 6.4
    for x, y in pts:
        f.line(px(x), py(y), px(x), py(fit(x)), cls="", stroke=INK, stroke_width="2.4")
    f.line(px(0), py(fit(0)), px(10.2), py(fit(10.2)), cls="", stroke=INK,
           stroke_width="3.4", stroke_linecap="round")
    for x, y in pts:
        f.circle(px(x), py(y), 6.5, fill=INK, stroke=SURF, stroke_width="2")
    baseline(f, 30, 330, yb)
    label(f, px(10.2) - 2, py(fit(10.2)) - 14, "ŷ", size=15)
    return f


@mass("Generalized Linear Model", "A rising mean curve e^eta starting at 0.10 claims, "
      "and at three points along it the Poisson distribution of the claim count drawn "
      "sideways as solid bars, spreading out as the mean grows")
def generalized_linear_model():
    f = vcard()
    yb = 338
    px = lambda x: 44 + x * 26
    py = lambda c: yb - c * 54
    mean = lambda x: math.exp(-2.3 + 0.3 * x)        # 0.10 at x = 0, 2.0 at x = 10
    for x0 in (0, 5, 9.6):
        m = mean(x0)
        for k in range(5):
            p = math.exp(-m) * m ** k / math.factorial(k)
            if p * 90 < 2:
                continue
            f.rect(px(x0), py(k) - 7, p * 90, 14, fill=INK)
    _curve(f, mean, 0, 10.6, px, py, width=3.4)
    baseline(f, 30, 330, yb)
    for k in (0, 1, 2, 3, 4):
        label(f, 28, py(k) + 5, str(k), anchor="end", size=12)
    label(f, px(0) + 2, py(mean(0)) - 14, "0.10", anchor="start", size=13)
    label(f, px(10.4), py(mean(10.4)) - 14, "e^η", anchor="end", size=14)
    return f


@mass("Linear Mixed Model", "A thick population line with three dashed group lines "
      "parallel to it, each group's points around its own line and each group's random "
      "intercept an arrow from the population line")
def linear_mixed_model():
    f = vcard()
    yb = 360
    px = lambda x: 50 + x * 26
    py = lambda y: yb - y * 4.6
    pop = lambda x: 20 + 2.6 * x
    u = _rng(88)
    offs = [11.0, 3.5, -10.0]
    for g, b in enumerate(offs):
        line = lambda x, b=b: pop(x) + b
        f.line(px(0), py(line(0)), px(10.2), py(line(10.2)), cls="", stroke=INK,
               stroke_width="2", stroke_dasharray="6 4")
        for k in range(4):
            x = 2.2 + k * 2.4 + (u() - 0.5)
            f.circle(px(x), py(line(x) + (u() - 0.5) * 5), 5.5, fill=INK)
        # the group's random intercept: its departure from the population line
        f.arrow(px(0.2), py(pop(0.2)), px(0.2), py(line(0.2)) + (4 if b > 0 else -4),
                colour=INK, width=2)
        label(f, px(0.2) - 10, py(pop(0.2) + b / 2) + 5, f"u_{g + 1}", anchor="end",
              size=13)
    f.line(px(0), py(pop(0)), px(10.2), py(pop(10.2)), cls="", stroke=INK,
           stroke_width="4.5", stroke_linecap="round")
    baseline(f, 30, 330, yb)
    return f


@mass("Model Structure", "The three choices of a model laid out in a row and joined by "
      "arrows: the terms stacked into the linear predictor, the link curve, and the "
      "distribution of the response as bars")
def model_structure():
    f = vcard()
    yb, cy = 300, 230
    # 1. the terms of the linear predictor, stacked
    terms = [("β₀", 58), ("x₁", 34), ("x₂", 26), ("x₁x₂", 18)]
    x0, w = 30, 62
    y = yb
    for name, h in terms:
        f.rect(x0, y - h, w, h, fill=INK)
        label(f, x0 + w / 2, y - h / 2 + 5, name, on_ink=True, size=11)
        y -= h
    knockout_lines(f, ys=[yb - 58, yb - 92, yb - 118], box=(x0, 0, x0 + w, 0))
    label(f, x0 + w / 2, yb - 136 - 12, "η", size=15)
    # 2. the link: the log link's inverse, a curve in a frame
    lx, lw = 128, 78
    f.rect(lx, cy - lw / 2 - 10, lw, lw, rx=6, **OUT)
    _curve(f, math.exp, -2.3, 1.2, lambda e: lx + 8 + (e + 2.3) * (lw - 16) / 3.5,
           lambda m: cy + lw / 2 - 18 - m * (lw - 26) / 3.32, width=3)
    label(f, lx + lw / 2, cy - lw / 2 - 22, "link", size=13)
    # 3. the distribution of the response: Poisson bars
    dx = 248
    ps = [0.37, 0.37, 0.18, 0.06]
    for k, p in enumerate(ps):
        f.rect(dx + k * 20, yb - p * 300, 14, p * 300, fill=INK)
    label(f, dx + 37, yb - 0.37 * 300 - 12, "Y", size=15)
    baseline(f, dx - 6, dx + 80, yb)
    for xa, xb in ((x0 + w + 6, lx - 6), (lx + lw + 6, dx - 12)):
        f.arrow(xa, cy - 10, xb, cy - 10, colour=INK, width=2.4)
    for x, s in ((x0 + w / 2, "terms"), (lx + lw / 2, "g"), (dx + 37, "family")):
        label(f, x, yb + 30, s, size=12)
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
    f.rect(px(lo), zero, px(hi) - px(lo), py(-1.3) - zero, fill=hatch(f), stroke="none")
    f.line(px(-1.3), py(-1.3), px(hi), py(hi), cls="", stroke=INK, stroke_width="2.4",
           stroke_dasharray="7 5")
    _curve(f, math.exp, lo, hi, px, py, width=4)
    baseline(f, px(lo), px(hi), zero)
    f.circle(px(-2.3), py(0.10), 7, fill=INK, stroke=SURF, stroke_width="2")
    label(f, px(-2.3), py(0.10) - 16, "0.10", size=13)
    label(f, px(0.92), py(math.exp(0.92)) + 4, "e^η", anchor="end", size=15)
    label(f, px(-0.05), py(-0.05) + 34, "η", anchor="start", size=15)
    label(f, BCX, py(-1.3) + 26, "μ < 0", size=13)
    return f


@mass("Exponential Family", "Four variance functions against the mean: the normal's "
      "flat line, the Poisson's straight line, the gamma's parabola and the inverse "
      "Gaussian's cubic, each named at its end")
def exponential_family():
    f = vcard()
    yb = 346
    px = lambda m: 44 + m * 92
    py = lambda v: yb - v * 25
    for p, end in ((0, 3.0), (1, 3.0), (2, 3.0), (3, 10 ** (1 / 3) * 0.995)):
        _curve(f, lambda m, p=p: m ** p, 0.0 if p else 0.0, end, px, py, width=3.4)
    baseline(f, 34, 330, yb)
    label(f, px(3.0), py(1) - 12, "Normal 1", anchor="end", size=12)
    label(f, px(3.0), py(3) - 12, "Poisson μ", anchor="end", size=12)
    label(f, px(3.0) - 4, py(9) + 4, "Gamma μ²", anchor="end", size=12)
    label(f, px(2.154) - 10, py(10) + 12, "inv. Gaussian μ³", anchor="end", size=12)
    for m in (0, 1, 2, 3):
        f.line(px(m), yb, px(m), yb + 6, cls="", stroke=INK, stroke_width="2")
        label(f, px(m), yb + 24, str(m), size=12)
    return f
