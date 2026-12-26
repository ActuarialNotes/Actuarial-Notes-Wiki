"""Direction A, "Mass": Exam MAS-I, specifying and evaluating a GLM.

Keeps the section's running examples: the 3-level territory variable (rural
base, suburban +0.17, urban +0.26 on the log scale) and the frequency GLM with
base rate e^(−2.3) = 0.10 claims per exposure-year. The evaluation figures
show a measure as a total split into pieces that add (TSS into explained and
residual, AIC and BIC into fit plus a penalty block); the subject is solid
ink, context an outline, what fails a test hatched.
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, density, knockout_lines, vcard,
                      INK, SURF, BX0, BY0, BX1, BY1, BCX, BCY)

AY = 344                      # the usual baseline


def _rng(seed: int):
    state = [seed]

    def u() -> float:
        state[0] = (state[0] * 1103515245 + 12345) % 2147483648
        return state[0] / 2147483648
    return u


def _ticks(f, xs, y, labels, size=12):
    for x, s in zip(xs, labels):
        f.line(x, y, x, y + 6, cls="", stroke=INK, stroke_width="2")
        label(f, x, y + 22, s, size=size, bold=False)


def _dot(f, x, y, r=4.5, solid=True):
    if solid:
        f.circle(x, y, r, fill=INK)
    else:
        f.circle(x, y, r, fill=SURF, stroke=INK, stroke_width="2")


def _gammapdf(x, a, s):
    if x <= 0:
        return 0.0
    return x ** (a - 1) * math.exp(-x / s) / (math.gamma(a) * s ** a)


# ═══════════════════════════════════════════════════════════════════════════
# specifying the model

@mass("Logistic Regression", "The probability of renewal as a solid falling S-shape "
      "standing between the floor at 0 and a dashed ceiling at 1, with the rest of each "
      "column, the chance of lapse, left open; at a 10% rate increase it is 0.71")
def logistic_regression():
    f = vcard()
    x0, x1, top = 52, 316, 112
    px = lambda r: x0 + (x1 - x0) * r / 120                 # rate 0% .. 120%
    pi = lambda r: 1 / (1 + math.exp(-(1.20 - 0.03 * r)))
    py = lambda p: AY - (AY - top) * p
    density(f, pi, 0, 120, px, py, AY)
    f.line(x0, top, x1, top, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="6 5")
    knockout_lines(f, xs=[px(10)], box=(0, py(pi(10)), 0, AY))
    baseline(f, x0 - 6, x1 + 6, AY)
    label(f, x0 - 10, top + 6, "1", anchor="end")
    label(f, x0 - 10, AY + 5, "0", anchor="end")
    label(f, px(10) + 6, py(pi(10)) - 10, "0.71", anchor="start")
    label(f, px(30), AY - 40, "renew", on_ink=True)
    label(f, px(98), top + 60, "lapse")
    _ticks(f, [px(10), px(50), px(100)], AY, ["10%", "50%", "100%"])
    label(f, BCX, AY + 44, "rate increase", size=11, bold=False)
    return f


@mass("Poisson Regression", "Expected claim frequency as three bars: the base 0.100, then "
      "0.130 and 0.196, each bar the one before it as an outline with the growth its "
      "relativity multiplies in solid on top")
def poisson_regression():
    f = vcard()
    u, w = 1150, 58                     # px per unit of frequency
    rows = [("base", 0.100, None), ("× urban", 0.130, "× 1.30"),
            ("× young", 0.196, "× 1.51")]
    xs = [80, 180, 280]
    baseline(f, 36, 324, AY)
    prev = None
    for x, (name, v, factor) in zip(xs, rows):
        if prev is None:
            f.rect(x - w / 2, AY - v * u, w, v * u, fill=INK)
            label(f, x, AY - v * u / 2 + 6, "0.10", on_ink=True)
        else:
            f.rect(x - w / 2, AY - prev * u, w, prev * u, fill="none", stroke=INK,
                   stroke_width="2")
            f.rect(x - w / 2, AY - v * u, w, (v - prev) * u - 2, fill=INK)
            label(f, x, AY - v * u - 12, f"{v:.3f}")
        label(f, x, AY + 24, name, size=12, bold=False)
        prev = v
    for k in (1, 2):
        ya = AY - rows[k - 1][1] * u - 44
        f.arrow(xs[k - 1] + 6, ya, xs[k] - 34, ya, colour=INK, width=2)
        label(f, (xs[k - 1] + xs[k]) / 2 - 12, ya - 12, rows[k][2], size=12)
    return f


@mass("Tweedie Distribution", "A tall solid spike at zero for the policies with no claim, "
      "and beside it a solid right-skewed shape for the cost of those that do claim")
def tweedie_distribution():
    f = vcard()
    x0, x1 = 56, 320
    px = lambda v: x0 + 22 + (x1 - x0 - 22) * v / 26
    dens = lambda v: _gammapdf(v, 1.9, 3.4) * 0.55
    py = lambda d: AY - d * 2300
    density(f, dens, 0.05, 26, px, py, AY)
    f.rect(x0 - 12, 112, 24, AY - 112, fill=INK)
    baseline(f, x0 - 26, x1 + 6, AY)
    _ticks(f, [x0], AY, ["0"])
    label(f, x0 + 22, 104, "no claim", anchor="start")
    label(f, px(9.5), py(dens(9.5)) - 34, "claim cost", anchor="start")
    label(f, BCX + 16, AY + 44, "pure premium", size=11, bold=False)
    return f


@mass("Dispersion Parameter", "Three solid bell shapes with the same mean, one above "
      "another, the spread widening as φ grows from 0.4 to 1 to 2.5")
def dispersion_parameter():
    f = vcard()
    cx, area = 196, 2600
    bases = [150, 246, 342]
    for phi, yb in zip((0.4, 1.0, 2.5), bases):
        s = 22 * math.sqrt(phi)
        fn = lambda v, s=s: area / (s * math.sqrt(2 * math.pi)) * math.exp(-v * v / (2 * s * s))
        density(f, fn, -110, 110,
                lambda v: cx + v, lambda d: yb - d, yb)
        baseline(f, 64, 316, yb)
        label(f, 26, yb - 10, f"φ = {phi:g}", anchor="start")
    f.line(cx, 70, cx, BY1 - 34, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    label(f, cx, BY1 - 12, "μ")
    return f


@mass("Categorical Predictor", "Territory's three levels as bars over a dashed base line: "
      "rural is the base, 1.00, and suburban and urban rise above it by their "
      "relativities, the part above the base solid")
def categorical_predictor():
    f = vcard()
    u, w = 170, 64
    levels = [("rural", 0.0), ("suburban", 0.17), ("urban", 0.26)]
    xs = [84, 180, 276]
    base_y = AY - u
    for x, (name, beta) in zip(xs, levels):
        rel = math.exp(beta)
        f.rect(x - w / 2, base_y, w, u, fill="none", stroke=INK, stroke_width="2")
        if beta:
            f.rect(x - w / 2, AY - rel * u, w, (rel - 1) * u, fill=INK)
            label(f, x, AY - rel * u - 12, f"× {rel:.2f}")
        else:
            label(f, x, base_y + u / 2 + 6, "base")
            label(f, x, base_y - 12, "1.00")
        label(f, x, AY + 24, name, size=12, bold=False)
    f.line(30, base_y, 330, base_y, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    baseline(f, 36, 324, AY)
    return f


@mass("Interaction", "Frequency across territory for mature and young drivers: without "
      "an interaction young drivers would rise along the dashed line parallel to mature; "
      "they rise less, and the hatched wedge between the dashed line and their real line "
      "is the interaction")
def interaction():
    f = vcard()
    x0, x1 = 52, 300
    px = lambda t: x0 + (x1 - x0) * t / 10
    py = lambda v: AY - 3.5 * v
    mature = lambda t: 8 + 3.0 * t
    young = lambda t: 34 + 1.0 * t
    para = lambda t: 34 + 3.0 * t
    f.polygon([(px(0), py(para(0))), (px(10), py(para(10))), (px(10), py(young(10)))],
              fill=hatch(f), stroke=INK, stroke_width="1.8")
    f.line(px(0), py(para(0)), px(10), py(para(10)), cls="", stroke=INK,
           stroke_width="2", stroke_dasharray="6 5")
    for fn in (mature, young):
        f.line(px(0), py(fn(0)), px(10), py(fn(10)), cls="", stroke=INK,
               stroke_width="4", stroke_linecap="round")
    baseline(f, x0 - 6, x1 + 6, AY)
    f.line(x0 - 6, AY, x0 - 6, py(70), cls="", stroke=INK, stroke_width="2")
    label(f, px(10) + 6, py(young(10)) + 5, "young", anchor="start", size=12)
    label(f, px(10) + 6, py(mature(10)) + 5, "mature", anchor="start", size=12)
    label(f, px(4.6), py(para(4.6)) - 12, "parallel", anchor="end", size=12)
    # named inside the wedge, on a patch of ground cut out of the hatching
    f.rect(px(7.9) - 42, py(50.5) - 12, 84, 20, rx=4, fill=SURF)
    label(f, px(7.9), py(50.5) + 4, "interaction", size=12)
    label(f, BCX, AY + 26, "territory", size=11, bold=False)
    label(f, x0 - 14, py(70) - 12, "frequency", anchor="start", size=11, bold=False)
    return f


@mass("Control Variable", "Frequency against vehicle age for low-mileage cars (solid dots) "
      "and high-mileage cars (open dots): each group rises gently, but the dashed line "
      "pooling them without the mileage control is far steeper")
def control_variable():
    f = vcard()
    x0, x1 = 40, 320
    px = lambda t: x0 + (x1 - x0) * t / 10
    py = lambda v: AY - 4.2 * v
    u = _rng(7)
    groups = ((10, True), (36, False))
    for b0, solid in groups:
        line = lambda t, b0=b0: b0 + 1.5 * t
        ta, tb = (0.4, 5.2) if solid else (4.6, 9.6)
        f.line(px(ta), py(line(ta)), px(tb), py(line(tb)), cls="", stroke=INK,
               stroke_width="3")
        for k in range(6):
            t = ta + 0.3 + k * (tb - ta - 0.6) / 5
            _dot(f, px(t), py(line(t) + (u() - 0.5) * 9), solid=solid)
    pooled = lambda t: 5 + 5.0 * t
    f.line(px(0.2), py(pooled(0.2)), px(9.8), py(pooled(9.8)), cls="", stroke=INK,
           stroke_width="2", stroke_dasharray="6 5")
    baseline(f, x0 - 6, x1 + 6, AY)
    label(f, px(5.4), py(10 + 1.5 * 5.4) + 8, "low mileage", anchor="start", size=12)
    label(f, px(4.4), py(36 + 1.5 * 4.4) - 4, "high mileage", anchor="end", size=12)
    label(f, px(6.5) + 10, py(pooled(6.5)) + 14, "pooled", anchor="start", size=12)
    label(f, BCX, AY + 26, "vehicle age", size=11, bold=False)
    return f


@mass("Offset Variable", "Four policies' exposure as solid bars along a time axis, each "
      "year of exposure one block of 0.10 expected claims, so expected claims grow in step "
      "with exposure: 0.025, 0.05, 0.10 and 0.20")
def offset_variable():
    f = vcard()
    x0, yr = 56, 104                    # px per exposure-year
    rows = [(0.25, "0.025"), (0.5, "0.05"), (1.0, "0.10"), (2.0, "0.20")]
    h, gap, y = 40, 20, 100
    for e, mu in rows:
        f.rect(x0, y, e * yr, h, fill=INK)
        if e > 1:
            knockout_lines(f, xs=[x0 + yr], box=(0, y, 0, y + h), width=3)
        label(f, x0 + e * yr + 10, y + h / 2 + 6, mu, anchor="start")
        y += h + gap
    baseline(f, x0, x0 + 2 * yr + 8, AY)
    _ticks(f, [x0, x0 + yr, x0 + 2 * yr], AY, ["0", "1", "2"])
    label(f, x0 + yr, AY + 44, "exposure (years)", size=11, bold=False)
    label(f, x0, 82, "expected claims", anchor="start", size=11, bold=False)
    return f


@mass("Multicollinearity", "Vehicle value against vehicle age: the points lie in a tight "
      "falling band, ringed, so the two predictors carry nearly the same information")
def multicollinearity():
    f = vcard()
    x0, x1, top = 48, 316, 96
    px = lambda t: x0 + (x1 - x0) * t / 10
    py = lambda v: AY - (AY - top) * v / 10
    cx, cy = px(5), py(4.85)
    ang = math.degrees(math.atan2(py(0) - py(0.95), px(1) - px(0)))
    f.ellipse(cx, cy, (x1 - x0) * 0.62, 30, fill="none", stroke=INK, stroke_width="2.5",
              transform=f"rotate({ang:.1f} {cx:.1f} {cy:.1f})")
    u = _rng(515)
    for _ in range(24):
        t = u() * 8.8 + 0.6
        _dot(f, px(t), py(9.6 - 0.95 * t + (u() - 0.5) * 1.2), r=4.2)
    baseline(f, x0 - 6, x1 + 6, AY)
    label(f, BCX, AY + 26, "vehicle age", size=11, bold=False)
    label(f, x0 + 4, top - 14, "vehicle value", anchor="start", size=11, bold=False)
    label(f, px(7.4), py(8.2), "R² = 0.92")
    return f


# ═══════════════════════════════════════════════════════════════════════════
# evaluating the model

FIT = {1: 4170, 2: 4127, 3: 4088, 4: 4084, 5: 4083, 6: 4082.5, 7: 4082}
FLOOR = 4060


def _criterion(f, per, name):
    """Seven models, p = 1..7: the fit −2l as an outline bar (cut at FLOOR, the
    cut shown as a gap) with the penalty stacked on it as a solid block."""
    u = 1.95
    xs = [52 + 42 * k for k in range(7)]
    w = 28
    tots = {p: FIT[p] + per * p for p in FIT}
    best = min(tots, key=tots.get)
    for p, x in zip(FIT, xs):
        fit_top = AY - (FIT[p] - FLOOR) * u
        top = AY - (tots[p] - FLOOR) * u
        f.rect(x - w / 2, fit_top, w, AY - fit_top, fill="none", stroke=INK,
               stroke_width="2")
        f.rect(x - w / 2 - 1, top - 1, w + 2, fit_top - top - 1, fill=INK)
        # the bars are cut: a break across their foot
        f.line(x - w / 2 - 4, AY - 12, x + w / 2 + 4, AY - 18, cls="", stroke=SURF,
               stroke_width="4")
    baseline(f, 24, 336, AY)
    _ticks(f, xs, AY, [str(p) for p in FIT])
    xb = xs[best - 1]
    label(f, xb, AY - (tots[best] - FLOOR) * u - 12, f"{tots[best]:,.0f}")
    f.arrow(xb, 92, xb, AY - (tots[best] - FLOOR) * u - 30, colour=INK, width=2)
    label(f, xb, 84, f"best {name}", size=12)
    label(f, xs[0], AY - (FIT[1] - FLOOR) * u / 2 + 5, "fit", size=11)
    return xs, tots, u


@mass("AIC", "Seven models from one to seven parameters, each a bar of fit (−2l) with a "
      "solid penalty block of 2 per parameter stacked on top; the lowest total, at four "
      "parameters, is the best AIC")
def aic():
    f = vcard()
    xs, tots, u = _criterion(f, 2.0, "AIC")
    label(f, xs[6], AY - (tots[7] - FLOOR) * u - 12, "2k", size=12)
    label(f, BCX, AY + 44, "parameters k", size=11, bold=False)
    return f


@mass("BIC", "The same seven models with BIC's penalty of ln n per parameter (n = 500) "
      "stacked on the fit: the solid blocks are three times AIC's, and the lowest total "
      "moves down to three parameters")
def bic():
    f = vcard()
    xs, tots, u = _criterion(f, math.log(500), "BIC")
    label(f, xs[6], AY - (tots[7] - FLOOR) * u - 12, "k ln n", size=12)
    label(f, BCX, AY + 44, "parameters k", size=11, bold=False)
    return f


@mass("Deviance", "Two bars standing on the saturated model's deviance of zero: the null "
      "model's outline reaching 45.2 and the fitted model's solid bar D = 30.8; the gap "
      "between their tops is the drop ΔD")
def deviance():
    f = vcard()
    u, w = 5.4, 82
    xn, xf = 110, 236
    f.rect(xn - w / 2, AY - 45.2 * u, w, 45.2 * u, fill="none", stroke=INK,
           stroke_width="2")
    f.rect(xf - w / 2, AY - 30.8 * u, w, 30.8 * u, fill=INK)
    f.line(xn + w / 2, AY - 45.2 * u, xf + w / 2, AY - 45.2 * u, cls="", stroke=INK,
           stroke_width="2", stroke_dasharray="5 4")
    f.rect(xf - w / 2, AY - 45.2 * u, w, 14.4 * u, fill=hatch(f), stroke=INK,
           stroke_width="2", stroke_dasharray="5 4")
    baseline(f, 30, 330, AY)
    label(f, xn, AY - 45.2 * u - 12, "45.2")
    label(f, xn, AY + 24, "null", size=12, bold=False)
    label(f, xf, AY - 30.8 * u / 2 + 6, "D = 30.8", on_ink=True)
    label(f, xf, AY + 24, "fitted", size=12, bold=False)
    label(f, xf, AY - 45.2 * u - 12, "ΔD = 14.4")
    label(f, BCX, AY + 46, "saturated = 0", size=11, bold=False)
    return f


@mass("R-Squared", "A square whose area is the total sum of squares, 10,000, cut into the "
      "65% the regression explains, solid, and the residual 3,500 left open: R² = 0.65")
def r_squared():
    f = vcard()
    s = 232
    x0, y0 = BCX - s / 2, 104
    f.rect(x0, y0, s, s, fill="none", stroke=INK, stroke_width="2")
    f.rect(x0, y0, s * 0.65, s, fill=INK)
    label(f, x0 + s * 0.325, y0 + s / 2 - 4, "explained", on_ink=True, size=12)
    label(f, x0 + s * 0.325, y0 + s / 2 + 16, "6,500", on_ink=True, size=12)
    label(f, x0 + s * 0.825, y0 + s / 2 - 4, "RSS", size=12)
    label(f, x0 + s * 0.825, y0 + s / 2 + 16, "3,500", size=12)
    label(f, BCX, y0 - 14, "TSS = 10,000")
    label(f, BCX, y0 + s + 30, "R² = 0.65", size=15)
    return f


@mass("Residual Sum of Squares", "Three residuals of 20, −10 and 10 off the fitted line, "
      "each drawn as a solid square on its residual, of areas 400, 100 and 100; together "
      "they are the RSS, 600")
def residual_sum_of_squares():
    f = vcard()
    u = 4.2
    line_y = 252
    pts = [(78, 20), (178, -10), (266, 10)]
    f.line(32, line_y, 328, line_y, cls="", stroke=INK, stroke_width="2.5")
    label(f, 328, line_y + 26, "ŷ", anchor="end")
    for x, e in pts:
        side = abs(e) * u
        top = line_y - side if e > 0 else line_y
        f.rect(x, top, side, side, fill=INK)
        f.line(x, line_y, x, line_y - e * u, cls="", stroke=INK, stroke_width="2.5")
        _dot(f, x, line_y - e * u, r=5, solid=False)
        lab_y = top - 12 if e > 0 else top + side + 24
        label(f, x + side / 2, lab_y, f"{e * e}", size=12)
        label(f, x - 8, line_y - e * u / 2 + 5, f"{e:+d}".replace("-", "−"),
              anchor="end", size=11, bold=False)
    label(f, BCX, 112, "RSS = 600", size=15)
    return f


@mass("ANOVA", "A column of the total sum of squares, 1,000, split into the regression's "
      "680 (solid, in its 2 slices of 340) and the residual's 320 (open, 47 slices of 6.8); "
      "one slice of each pulled out side by side, 340 against 6.8, is F = 50")
def anova():
    f = vcard()
    x0, w = 120, 66
    top, bot = 84, 364
    per = (bot - top) / 1000
    res_top = top
    reg_top = bot - 680 * per
    f.rect(x0, res_top, w, reg_top - res_top, fill="none", stroke=INK, stroke_width="2")
    f.rect(x0, reg_top, w, bot - reg_top, fill=INK)
    knockout_lines(f, ys=[bot - 340 * per], box=(x0, 0, x0 + w, 0), width=3)
    label(f, x0 + w / 2, (res_top + reg_top) / 2 + 6, "320", size=12)
    for k in range(2):
        label(f, x0 + w / 2, bot - (k + 0.5) * 340 * per + 6, "340", on_ink=True, size=12)
    label(f, x0 - 10, (res_top + reg_top) / 2 + 5, "residual", anchor="end", size=11)
    label(f, x0 - 10, bot - 170 * per + 5, "regression", anchor="end", size=11)
    # one slice of each, side by side on a shared floor
    xa, xr, sw = 236, 300, 34
    f.rect(xa - sw / 2, bot - 340 * per, sw, 340 * per, fill=INK)
    f.rect(xr - sw / 2, bot - 6.8 * per, sw, 6.8 * per, fill=INK)
    baseline(f, 210, 330, bot)
    label(f, xa, bot + 22, "340", size=12)
    label(f, xr, bot + 22, "6.8", size=12)
    f.arrow(xr, bot - 14, xr, bot - 340 * per + 4, colour=INK, width=2)
    label(f, xr + 2, bot - 340 * per - 12, "× 50", size=12)
    label(f, 268, 120, "F = 50", size=14)
    return f


@mass("Parameter Estimate Tables", "Three coefficient estimates as bars from zero, each with "
      "its two-standard-error interval drawn under it and its relativity at the end; prior "
      "claim's interval crosses zero, so its bar is hatched")
def parameter_estimate_tables():
    f = vcard()
    rows = [("urban", 0.26, 0.08), ("young", 0.41, 0.09), ("prior claim", 0.18, 0.10)]
    zx, u = 128, 262
    ys = [118, 204, 290]
    for (name, b, se), y in zip(rows, ys):
        crosses = b - 2 * se < 0
        h = 30
        if crosses:
            f.rect(zx, y - h / 2, b * u, h, fill=hatch(f), stroke=INK, stroke_width="2")
        else:
            f.rect(zx, y - h / 2, b * u, h, fill=INK)
        lo, hi = zx + (b - 2 * se) * u, zx + (b + 2 * se) * u
        yi = y + h / 2 + 14
        f.line(lo, yi, hi, yi, cls="", stroke=INK, stroke_width="3")
        for xe in (lo, hi):
            f.line(xe, yi - 7, xe, yi + 7, cls="", stroke=INK, stroke_width="3")
        label(f, zx - 14, y + 6, name, anchor="end", size=12)
        label(f, max(zx + b * u, hi) + 10, y + 6, f"× {math.exp(b):.2f}", anchor="start",
              size=12)
    f.line(zx, 88, zx, 334, cls="", stroke=INK, stroke_width="2")
    label(f, zx, 356, "0", size=12, bold=False)
    return f
