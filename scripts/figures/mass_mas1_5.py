"""Direction A, "Mass": Exam MAS-I figures, set 5 (model selection, diagnostic
plots and exploratory data analysis).

The plots share one picture: points are solid dots, the reference line (zero,
the 45° line, a fitted line) is ink, and the one thing the plot is used to spot
is drawn solid or ringed. Axes are one baseline at most."""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, vcard, INK, SURF,
                      BX0, BY0, BX1, BY1, BCX, BCY)


# ── helpers copied from figures_exam_mas_i.py ────────────────────────────────
def _rng(seed: int):
    """A tiny LCG, reproducible across Python builds (figures_exam_mas_i._rng)."""
    state = seed

    def nxt() -> float:
        nonlocal state
        state = (1103515245 * state + 12345) % 2147483648
        return state / 2147483648

    return nxt


def _normals(seed: int, n: int) -> list[tuple[float, float]]:
    u = _rng(seed)
    out = []
    for _ in range(n):
        r = math.sqrt(-2 * math.log(u() + 1e-9))
        t = 2 * math.pi * u()
        out.append((r * math.cos(t), r * math.sin(t)))
    return out


def _dot(f, x, y, r=5.0, rim=False):
    """A point, solid; with `rim`, edged in the ground's colour so it still
    shows where it lands on a solid shape."""
    kw = {"stroke": SURF, "stroke_width": "2"} if rim else {}
    f.circle(x, y, r, fill=INK, **kw)


def _ring(f, x, y, r=12.0):
    """The ring that marks what the plot is used to spot."""
    f.circle(x, y, r, fill="none", stroke=INK, stroke_width="2.4")


def _line(f, x1, y1, x2, y2, width=2.0, dash=None):
    kw = {"stroke_dasharray": dash} if dash else {}
    f.line(x1, y1, x2, y2, cls="", stroke=INK, stroke_width=str(width),
           stroke_linecap="round", **kw)


# ── model selection ──────────────────────────────────────────────────────────

# Forward stepwise on the frequency GLM (figures_exam_mas_i.variable_selection):
# AIC 4,172 for the intercept alone, then each predictor added in turn.
STEPS = [("territory", 4172, 4131), ("vehicle age", 4131, 4102),
         ("driver age", 4102, 4085), ("prior claim", 4085, 4089)]


@mass("Variable Selection", "Four candidate predictors in the order forward stepwise "
      "tries them, each a bar as long as the fall in AIC it brings: territory, vehicle "
      "age and driver age solid and kept, prior claim hatched, raising AIC, left out")
def variable_selection():
    f = vcard()
    x0, k = 104, 5.0              # the zero line; px per point of AIC
    top, row, bh = BY0 + 56, 74, 30
    off = hatch(f)
    # the starting AIC is the line; each predictor is tried in turn and its bar
    # runs out by the fall it brings; the last one runs the other way, AIC up,
    # and is left out; the AIC the search ends on is named last
    for i, (name, before, after) in enumerate(STEPS):
        y = top + i * row
        drop = before - after
        with f.phase(1 if drop > 0 else 2):
            if i and drop > 0:
                f.beat(0.25)
            label(f, x0 + 8, y - 10, name, anchor="start", size=13)
            if drop > 0:
                with f.motion("R", dur=0.6, gap=0.35):
                    f.rect(x0, y, drop * k, bh, fill=INK)
                label(f, x0 + drop * k - 8, y + bh / 2 + 6, f"−{drop}", anchor="end",
                      size=13, on_ink=True)
            else:
                with f.motion("L", dur=0.6, gap=0.35):
                    f.rect(x0 + drop * k, y, -drop * k, bh, fill=off, stroke=INK,
                           stroke_width="2")
                label(f, x0 + drop * k - 8, y + bh / 2 + 6, f"+{-drop}", anchor="end",
                      size=13)
    with f.together():
        _line(f, x0, top - 30, x0, top + 3 * row + bh + 8, width=2)
        label(f, x0, top - 38, "AIC 4,172", anchor="middle", size=13)
    with f.phase(3), f.emph(1.15):
        label(f, x0, top + 3 * row + bh + 32, "AIC 4,085", anchor="middle", size=13)
    return f


@mass("Cross-Validation", "The data cut into five blocks, drawn five times: in each "
      "fold one block is held out, solid, and the other four train the model; each "
      "fold's test error is written beside it and their average, 415, is the CV estimate")
def cross_validation():
    f = vcard()
    errs = [412, 380, 455, 398, 430]
    x0, cw, ch, gap = BX0 + 34, 40, 34, 6
    top, row = BY0 + 26, 56
    # the same five blocks, once per fold, the training blocks first; fold 1
    # holds its block out and gets its test error, then folds 2 to 5 do the
    # same one after another; last, the five errors are averaged
    for i in range(5):
        y = top + i * row
        fold = 2 if i == 0 else 3
        for j in range(5):
            x = x0 + j * (cw + gap)
            if j == i:
                with f.phase(fold), f.motion("P", dur=0.45, gap=0.25):
                    f.rect(x, y, cw, ch, fill=INK)
            else:
                with f.phase(1), f.motion("F", gap=0.04):
                    f.rect(x + 1, y + 1, cw - 2, ch - 2, fill="none", stroke=INK,
                           stroke_width="2")
        with f.phase(1), f.motion("F", gap=0.04):
            label(f, x0 - 12, y + ch / 2 + 6, str(i + 1), anchor="end", size=12)
        with f.phase(fold), f.motion("F", gap=0.3):
            label(f, BX1 - 6, y + ch / 2 + 6, str(errs[i]), anchor="end", size=13)
    yb = top + 5 * row + 4
    with f.phase(4):
        _line(f, BX1 - 52, yb - 8, BX1 - 6, yb - 8, width=2)
        with f.emph(1.15):
            label(f, BX1 - 6, yb + 16, "CV 415", anchor="end", size=13)
    with f.phase(2):
        label(f, x0 + cw / 2, top - 8, "test", size=11)
    return f


@mass("Bias-Variance Tradeoff", "Test error at eight levels of model complexity, each a "
      "bar standing on the irreducible error: squared bias solid and shrinking, variance "
      "outlined and growing, the shortest bar in the middle")
def bias_variance_tradeoff():
    f = vcard()
    bias2 = lambda c: 44 * math.exp(-0.55 * c)
    var = lambda c: 1.4 * math.exp(0.34 * c)
    floor = 8.0
    cs = list(range(1, 9))
    base, k = BY1 - 40, 6.6           # baseline; px per unit of error
    bw, gap = 28, 10
    xL = BCX - (len(cs) * bw + (len(cs) - 1) * gap) / 2
    xR = xL + len(cs) * bw + (len(cs) - 1) * gap
    # the floor every model stands on
    fl = floor * k
    # the floor is there whatever the model; squared bias falls as complexity
    # grows, then variance is stacked on it, growing; the marker drops on the
    # level where the two together are shortest
    with f.together():
        f.rect(xL - 6, base - fl, xR - xL + 12, fl, fill="none", stroke=INK,
               stroke_width="2")
        label(f, BCX, base - fl / 2 + 6, "Var(ε)", size=13)
    totals = [bias2(c) + var(c) for c in cs]
    best = totals.index(min(totals))
    for i, c in enumerate(cs):
        x = xL + i * (bw + gap)
        b, v = bias2(c) * k, var(c) * k
        y0 = base - fl
        with f.phase(1), f.motion("U", dur=0.45, gap=0.16):
            f.rect(x, y0 - b, bw, b, fill=INK)
        with f.phase(2), f.motion("U", dur=0.45, gap=0.16):
            f.rect(x + 1, y0 - b - v + 1, bw - 2, v - 2, fill="none", stroke=INK,
                   stroke_width="2")
    xb = xL + best * (bw + gap) + bw / 2
    yb = base - fl - totals[best] * k
    with f.phase(3), f.motion("M", y=-30, dur=0.6), f.emph(1.3):
        f.polygon([(xb - 9, yb - 22), (xb + 9, yb - 22), (xb, yb - 8)], fill=INK)
    with f.phase(1):
        label(f, xL + bw + 8, base - fl - bias2(cs[0]) * k + 16, "bias²", size=13,
              anchor="start")
    with f.phase(2):
        label(f, xR - bw / 2 + 4, base - fl - totals[-1] * k - 12, "variance", size=13,
              anchor="end")
    with f.together():
        baseline(f, xL - 10, xR + 10, base)
        label(f, BCX, base + 26, "complexity", size=12)
    return f


# ── diagnostic plots ─────────────────────────────────────────────────────────

@mass("Residual Plot", "Residuals as dots about the zero line, fanning out as the fitted "
      "value grows; the two solid lines of the funnel are what the plot shows, a variance "
      "that is not constant")
def residual_plot():
    f = vcard()
    x0, x1 = BX0 + 34, BX1 - 14
    ym, half = BCY - 4, 128            # the zero line; the largest residual in px
    sx = (x1 - x0) / 10
    spread = lambda x: 0.22 + 0.09 * x     # residual scale at fitted value x
    sy = half / 1.25
    u = _rng(90)
    pts = []
    for _ in range(28):
        x = 0.4 + u() * 9.2
        r = max(-1.2, min(1.2, (u() - 0.5) * 2 * spread(x)))
        pts.append((x, r))
    edge = lambda x: 0.26 + 0.095 * x
    # the residuals arrive by fitted value, small ones first: tight about zero,
    # then wider, then widest; only then are the funnel's two edges drawn
    # through what the dots have shown
    with f.phase(4), f.together(), f.motion("D", dur=1.1):
        for s in (1, -1):
            _line(f, x0 + 0.2 * sx, ym - s * edge(0.2) * sy, x0 + 9.8 * sx,
                  ym - s * edge(9.8) * sy, width=3.2)
    with f.together():
        _line(f, x0 - 6, ym, x1 + 4, ym, width=2)
    for x, r in pts:
        with f.phase(1 + min(2, int(x * 3 / 10))), f.motion("P", gap=0.07):
            _dot(f, x0 + x * sx, ym - r * sy, 4.6)
    with f.together():
        label(f, x0 - 12, ym + 6, "0", anchor="end", size=13)
        label(f, x1, BY1 - 8, "fitted ŷ", anchor="end", size=12)
        label(f, x0 - 6, BY0 + 14, "residual", anchor="start", size=12)
    return f


@mass("QQ Plot", "Sample quantiles against normal quantiles as dots on the 45° line: "
      "straight in the middle, and the dots at both ends, ringed, bending away from it, "
      "heavy tails")
def qq_plot():
    f = vcard()
    cx, cy, s = BCX + 6, BCY - 14, 40      # px per unit, both ways
    xL, xR = cx - 2.7 * s, cx + 2.7 * s
    # the 45° line is where a normal sample would lie; each sample quantile
    # starts on it, at its normal quantile, and moves to where it really is:
    # the middle stays put, both ends peel away, and those are ringed
    with f.phase(1), f.motion("D", dur=0.8):
        _line(f, xL, cy + 2.7 * s, xR, cy - 2.7 * s, width=2.4)
    n = 15
    for i in range(1, n + 1):
        q = -2.4 + 4.8 * (i - 0.5) / n
        y = q + 0.36 * q ** 3 / 4.4
        px, py = cx + q * s, cy - y * s
        with f.phase(2), f.motion("M", y=(y - q) * s, dur=1.1, gap=0.13):
            _dot(f, px, py, 5)
        if abs(q) > 1.7:
            with f.phase(3), f.together(), f.motion("P"):
                _ring(f, px, py, 11)
    with f.together():
        baseline(f, xL, xR, BY1 - 18)
        for t in (-2, 0, 2):
            f.line(cx + t * s, BY1 - 18, cx + t * s, BY1 - 12, cls="", stroke=INK,
                   stroke_width="2")
            label(f, cx + t * s, BY1 + 4, "−2" if t < 0 else str(t), size=11, bold=False)
    with f.phase(3), f.together():
        label(f, cx - 1.75 * s, cy + 3.1 * s, "heavy tail", anchor="start", size=12)
        label(f, cx + 1.75 * s, cy - 2.95 * s, "heavy tail", anchor="end", size=12)
    return f


@mass("Marginal Model Plot", "Observed average frequency by vehicle age as dots on the "
      "data smooth, rising then falling, and the model's straight smooth beside it; the "
      "gaps where the two separate are hatched")
def marginal_model_plot():
    f = vcard()
    x0, x1, yb, yt = BX0 + 20, BX1 - 14, BY1 - 34, BY0 + 20
    px = lambda v: x0 + (x1 - x0) * v / 10
    py = lambda v: yb - (yb - yt) * (v - 16) / 34
    obs = [(0.8, 20), (2.0, 24), (3.2, 31), (4.4, 40), (5.6, 46), (6.8, 47),
           (8.0, 44), (9.2, 38)]
    model = lambda v: 19 + 3.0 * v
    gap = [(px(x), py(y)) for x, y in obs] + [(px(x), py(model(x))) for x, _ in reversed(obs)]
    # the observed averages by age, then the smooth through them; the model's
    # smooth is laid beside it; last, the room between the two is hatched:
    # where the model misses the data
    with f.phase(4), f.motion("W", dur=1.2):
        f.polygon(gap, fill=hatch(f), stroke="none")
    with f.phase(3), f.motion("D", dur=0.9):
        _line(f, px(obs[0][0]), py(model(obs[0][0])), px(obs[-1][0]), py(model(obs[-1][0])),
              width=2.4)
    with f.phase(2), f.motion("D", dur=0.9):
        f.poly([(px(x), py(y)) for x, y in obs], fill="none", stroke=INK,
               stroke_width="3.2", stroke_linejoin="round")
    with f.phase(1), f.motion("P", gap=0.14):
        for x, y in obs:
            _dot(f, px(x), py(y), 6)
    with f.together():
        baseline(f, x0, x1, yb + 14)
        label(f, BCX, yb + 40, "vehicle age", size=12)
    with f.phase(2):
        label(f, px(5.9), py(47) - 16, "data", size=13)
    with f.phase(3):
        label(f, px(9.2) + 4, py(model(9.2)) - 14, "model", anchor="end", size=13)
    return f


@mass("Added Variable Plot", "The response's residuals against the new variable's "
      "residuals, both net of the other predictors, as dots about the two zero lines; the "
      "fitted line through the origin is solid, its slope the full model's β̂₄")
def added_variable_plot():
    f = vcard()
    cx, cy, s = BCX, BCY + 4, 44
    # both sets of residuals have mean zero: the two zero lines; the dots are
    # plotted, the line is fitted through the origin, and its rise over its run
    # is swept out from the origin and named
    with f.together():
        _line(f, BX0 + 10, cy, BX1 - 10, cy, width=2)
        _line(f, cx, BY0 + 10, cx, BY1 - 10, width=2)
    b = 0.62
    # the slope as a solid step from the origin: across on the axis, β̂₄ up
    with f.phase(3), f.motion("W", dur=1.0):
        f.polygon([(cx, cy), (cx + 2.5 * s, cy), (cx + 2.5 * s, cy - 2.5 * b * s)], fill=INK)
    with f.phase(2), f.motion("D", dur=1.0):
        _line(f, cx - 3.4 * s, cy + 3.4 * b * s, cx + 3.4 * s, cy - 3.4 * b * s, width=3.6)
    u = _rng(909)
    for _ in range(22):
        x = (u() - 0.5) * 6
        y = max(-3.2, min(3.2, 0.62 * x + (u() - 0.5) * 2.4))
        with f.phase(1), f.motion("P", gap=0.06):
            _dot(f, cx + x * s, cy - y * s, 4.6, rim=True)
    # β₄ with its hat drawn: a combining circumflex lands off the letter
    hx, hy = cx + 1.45 * s, cy - 8
    with f.phase(4), f.together(), f.motion("F", dur=0.5):
        label(f, hx, hy, "β₄", size=14, on_ink=True)
        f.poly([(hx - 9, hy - 17), (hx - 5.5, hy - 21), (hx - 2, hy - 17)], fill="none",
               stroke=SURF, stroke_width="1.8", stroke_linejoin="round",
               stroke_linecap="round")
    with f.together():
        label(f, BX1 - 8, cy + 50, "x₄ residual", anchor="end", size=12)
        label(f, cx + 10, BY0 + 20, "y residual", anchor="start", size=12)
    return f


# ── exploratory data analysis ────────────────────────────────────────────────

@mass("Exploratory Data Analysis", "Two variables before any model: each one's "
      "distribution as solid bars along its edge, their covariation as dots between, and "
      "one outlier ringed")
def exploratory_data_analysis():
    f = vcard()
    sx0, sx1, sy0, sy1 = BX0 + 14, BX1 - 64, BY0 + 66, BY1 - 14
    lo, hi = -3.0, 3.0
    px = lambda v: sx0 + (sx1 - sx0) * (v - lo) / (hi - lo)
    py = lambda v: sy1 - (sy1 - sy0) * (v - lo) / (hi - lo)
    pts = []
    for z1, z2 in _normals(77, 34):
        x = max(-2.7, min(2.7, z1))
        pts.append((x, max(-2.7, min(2.7, 0.75 * x + 0.62 * z2))))
    out = (-2.2, 2.4)
    width = 0.75
    for axis, (a0, a1) in ((0, (sy0 - 56, sy0 - 10)), (1, (sx1 + 10, sx1 + 56))):
        counts: dict[int, int] = {}
        for p in pts + [out]:
            kk = math.floor(p[axis] / width)
            counts[kk] = counts.get(kk, 0) + 1
        top = max(counts.values())
        for kk, c in counts.items():
            a, b = kk * width, (kk + 1) * width
            size = (a1 - a0) * c / top
            # the data come first, as dots; each variable's own distribution
            # then piles up along its edge, one variable and then the other;
            # last, the one point that sits apart from the rest is ringed
            if axis == 0:
                with f.phase(2), f.together(), f.motion("U", dur=0.8):
                    f.rect(px(a) + 1.5, a1 - size, px(b) - px(a) - 3, size, fill=INK)
            else:
                with f.phase(3), f.together(), f.motion("R", dur=0.8):
                    f.rect(a0, py(b) + 1.5, size, py(a) - py(b) - 3, fill=INK)
    with f.together():
        baseline(f, sx0 - 4, sx1 + 4, sy0 - 8)
        f.line(sx1 + 8, sy0 - 4, sx1 + 8, sy1 + 4, cls="", stroke=INK, stroke_width="2")
    with f.phase(1), f.motion("P", gap=0.05):
        for x, y in pts:
            _dot(f, px(x), py(y), 4.4)
        _dot(f, px(out[0]), py(out[1]), 4.4)
    with f.phase(4):
        with f.motion("P"), f.emph(1.25):
            _ring(f, px(out[0]), py(out[1]), 12)
        label(f, px(out[0]) + 18, py(out[1]) + 5, "outlier", anchor="start", size=12)
    return f


# The histogram page's worked example: 500 claims, bins of width 2 (thousands),
# 180 of them in the first bin, a density-scale height of 0.18 and area 0.36.
HIST = [180, 130, 85, 50, 30, 15, 10]


@mass("Histogram", "500 claim sizes in bins of width 2 as bars on the density scale; "
      "the first bin's bar, height 0.18, is solid and its area, 0.36, is the share of "
      "claims in it")
def histogram():
    f = vcard()
    n, w = sum(HIST), 2
    base, k = BY1 - 40, 1300          # px per unit of density
    bw = 42
    x0 = BCX - len(HIST) * bw / 2
    for j, c in enumerate(HIST):
        h = c / (n * w) * k
        x = x0 + j * bw
        # the bins are on the axis; each bin's bar rises to its density, one
        # bin after another; the first bar's height is read off, 0.18, and
        # then its area, height times the width of 2: the share of claims
        if j == 0:
            with f.phase(1), f.motion("U", dur=0.5, gap=0.2):
                f.rect(x, base - h, bw, h, fill=INK)
            with f.phase(3), f.emph(1.25):
                label(f, x + bw / 2, base - h / 2 + 6, "0.36", size=12, on_ink=True)
            with f.phase(2):
                label(f, x + bw / 2, base - h - 10, "0.18", size=12)
        else:
            with f.phase(1), f.motion("U", dur=0.5, gap=0.2):
                f.rect(x + 1, base - h + 1, bw - 2, h - 2, fill="none", stroke=INK,
                       stroke_width="2")
    with f.together():
        baseline(f, x0 - 8, x0 + len(HIST) * bw + 8, base)
        for j in range(0, len(HIST) + 1, 2):
            x = x0 + j * bw
            f.line(x, base, x, base + 6, cls="", stroke=INK, stroke_width="2")
            label(f, x, base + 24, str(j * w), size=11, bold=False)
        label(f, x0 + len(HIST) * bw, BY0 + 20, "claim size", anchor="end", size=12)
    return f


@mass("Box Plot", "Eleven claim sizes as a solid box from Q₁ = 4 to Q₃ = 11 cut at the "
      "median 7, whiskers to 2 and 14, the upper fence at 21.5 dashed, and the one outlier, "
      "40, ringed beyond it")
def box_plot():
    f = vcard()
    q1, med, q3, lo, hi, out, fence = 4, 7, 11, 2, 14, 40, 21.5
    xa, xb = BX0 + 16, BX1 - 22
    px = lambda v: xa + (xb - xa) * v / 42
    yc, half = BCY + 4, 56
    # the box spreads from the median out to the quartiles, the middle half,
    # and is cut at the median; the whiskers run out from the box to 2 and 14;
    # the fence is set past the box; the one value beyond it is ringed
    with f.phase(1), f.motion("R", dur=0.8,
                              origin=f"{100 * (med - q1) / (q3 - q1):.1f}% 50%"):
        f.rect(px(q1), yc - half, px(q3) - px(q1), 2 * half, fill=INK)
    with f.phase(2):
        f.line(px(med), yc - half, px(med), yc + half, cls="", stroke=SURF, stroke_width="3")
    with f.phase(3), f.together():
        for (a, b), kind in (((lo, q1), "L"), ((q3, hi), "R")):
            with f.motion(kind, dur=0.6):
                _line(f, px(a), yc, px(b), yc, width=2.4)
    with f.phase(3), f.together(), f.motion("F"):
        f.beat(0.5)
        for x in (lo, hi):
            _line(f, px(x), yc - 20, px(x), yc + 20, width=2.4)
    with f.phase(4), f.together(), f.motion("F", dur=0.5):
        _line(f, px(fence), yc - 84, px(fence), yc + 84, width=2, dash="6 4")
    with f.phase(5):
        with f.motion("P"):
            _dot(f, px(out), yc, 7)
        with f.motion("P"), f.emph(1.25):
            _ring(f, px(out), yc, 16)
    for v in (q1, med, q3):
        with f.phase(2 if v == med else 1):
            label(f, px(v), yc - half - 12, str(v), size=13)
    with f.phase(3), f.together():
        for v in (lo, hi):
            label(f, px(v), yc + 44, str(v), size=13)
    with f.phase(4), f.together():
        label(f, px(fence), yc - 96, "21.5", size=13)
        label(f, px(fence), yc + 108, "fence", size=12)
    with f.phase(5):
        label(f, px(out), yc + 44, "40", size=13)
    return f


# One right-skewed sample of 30 claims (thousands), stacked as dots over their
# bins, and one value far past the rest.
UNI = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8, 9, 9, 10, 11,
       12, 13, 15]
UNI_OUT = 23


@mass("Univariate Plot", "One variable alone: thirty claim sizes stacked as dots in bins "
      "of 2, piled high at the left and trailing off to the right, with the one value far "
      "past the rest ringed")
def univariate_plot():
    f = vcard()
    xa, xb = BX0 + 20, BX1 - 20
    px = lambda v: xa + (xb - xa) * v / 24
    base, d, r = BY1 - 84, 19.0, 7.5      # baseline; dot spacing; dot radius
    piles: dict[int, int] = {}
    # the claims are dropped on the axis in order of size, each landing on its
    # bin's pile: high at the left, thinning to the right; the last one lands
    # far past the rest and is ringed
    for v in UNI + [UNI_OUT]:
        b = v // 2
        h = piles.get(b, 0)
        piles[b] = h + 1
        with f.phase(2 if v == UNI_OUT else 1), f.motion("M", y=-46, dur=0.4, gap=0.11):
            _dot(f, px(2 * b + 1), base - 12 - h * d, r)
    xo, yo = px(2 * (UNI_OUT // 2) + 1), base - 12
    with f.phase(3), f.motion("P"), f.emph(1.25):
        _ring(f, xo, yo, 16)
    with f.together():
        baseline(f, xa - 8, xb + 8, base)
        for t in (0, 10, 20):
            f.line(px(t), base, px(t), base + 6, cls="", stroke=INK, stroke_width="2")
            label(f, px(t), base + 24, str(t), size=11, bold=False)
    with f.phase(3):
        label(f, xo, yo - 28, "outlier", size=12)
    with f.together():
        label(f, BCX, base + 50, "claim size", size=12)
    return f


@mass("Scatter Plot", "Pure premium against driver age as dots falling then rising in a "
      "U, the curve drawn solid, and the best straight line through them dashed and nearly "
      "flat")
def scatter_plot():
    f = vcard()
    x0, x1, yb, yt = BX0 + 14, BX1 - 14, BY1 - 40, BY0 + 14
    px = lambda a: x0 + (x1 - x0) * (a - 16) / 68
    py = lambda v: yb - (yb - yt) * v / 100
    u = _rng(3131)
    curve = lambda a: 20 + 0.038 * (a - 46) ** 2
    pts = []
    for _ in range(24):
        a = 18 + u() * 64
        pts.append((a, max(4, min(96, curve(a) + (u() - 0.5) * 26))))
    abar = sum(a for a, _ in pts) / len(pts)
    ybar = sum(y for _, y in pts) / len(pts)
    slope = (sum((a - abar) * (y - ybar) for a, y in pts)
             / sum((a - abar) ** 2 for a, _ in pts))
    lin = lambda a: ybar + slope * (a - abar)
    # the pairs are plotted; the best straight line is laid through them and
    # comes out nearly flat, saying nothing; then the curve the dots really
    # follow is drawn, down and up again
    with f.phase(2), f.motion("W", dur=0.9):
        _line(f, px(18), py(lin(18)), px(82), py(lin(82)), width=2.2, dash="7 5")
    with f.phase(3), f.motion("D", dur=1.4):
        f.poly([(px(a), py(curve(a))) for a in [18 + i * 0.5 for i in range(0, 130)]
                if curve(a) <= 100], fill="none", stroke=INK, stroke_width="3.6",
               stroke_linecap="round")
    with f.phase(1), f.motion("P", gap=0.07):
        for a, y in pts:
            _dot(f, px(a), py(y), 4.8)
    with f.together():
        baseline(f, x0 - 4, x1 + 4, yb + 12)
        for t in (20, 40, 60, 80):
            f.line(px(t), yb + 12, px(t), yb + 18, cls="", stroke=INK, stroke_width="2")
            label(f, px(t), yb + 34, str(t), size=11, bold=False)
    with f.phase(2):
        label(f, px(54), py(lin(54)) - 10, "linear fit", size=12)
    with f.together():
        label(f, px(46), yb + 52, "driver age", size=12)
    return f


# Correlation: the Exam P covariance picture (mass_p_examples.covariance,
# mass_p_4.correlation_coefficient), drawn for the page's own worked example —
# the pairs (1, 2), (2, 4), (3, 5), (4, 4), (5, 5) — in standard units.
CORR_PTS = [(1, 2), (2, 4), (3, 5), (4, 4), (5, 5)]


@mass("Correlation", "Five pairs measured in standard deviations from their means, each "
      "making a rectangle with the means; the rectangles are solid where both deviations "
      "share a sign, and their average area set against the dashed unit square is r = 0.77")
def correlation():
    f = vcard()
    n = len(CORR_PTS)
    mx = sum(x for x, _ in CORR_PTS) / n
    my = sum(y for _, y in CORR_PTS) / n
    sx = math.sqrt(sum((x - mx) ** 2 for x, _ in CORR_PTS) / n)
    sy = math.sqrt(sum((y - my) ** 2 for _, y in CORR_PTS) / n)
    pts = [((x - mx) / sx, (y - my) / sy) for x, y in CORR_PTS]
    cx, cy, s = BCX, BCY + 14, 62
    off = hatch(f)
    for x, y in sorted(pts, key=lambda p: -abs(p[0] * p[1])):
        if abs(x * y) < 1e-9:
            continue
        px, py = cx + x * s, cy - y * s
        pos = x * y > 0
        # the means are the axes and the pairs are plotted in standard units;
        # each pair's rectangle grows from the means out to its point, the
        # product of its two deviations; the unit square is the yardstick
        # they are averaged against, and the average is r
        with f.phase(2), f.motion("S", dur=0.7, gap=0.3,
                                  origin=f"{0 if px > cx else 100}% {100 if py < cy else 0}%"):
            f.rect(min(cx, px), min(cy, py), abs(px - cx), abs(py - cy),
                   fill=INK if pos else off, stroke=INK if not pos else SURF,
                   stroke_width="1.4" if not pos else "2")
    with f.together():
        f.line(BX0 + 10, cy, BX1 - 10, cy, cls="", stroke=INK, stroke_width="2")
        f.line(cx, BY0 + 8, cx, BY1 - 8, cls="", stroke=INK, stroke_width="2")
    with f.phase(1), f.motion("P", gap=0.14):
        for x, y in pts:
            f.circle(cx + x * s, cy - y * s, 6.5, fill=SURF, stroke=INK, stroke_width="2.4")
    r = sum(x * y for x, y in pts) / n
    # the unit square, one standard deviation each way, cut out of the
    # lower-left rectangle it sits inside (a positive product, so it reads as
    # a share of one, never as a negative piece)
    with f.phase(3), f.together(), f.motion("F", dur=0.5):
        f.rect(cx - s, cy, s, s, fill="none", stroke=SURF, stroke_width="2.4",
               stroke_dasharray="6 4")
        label(f, cx - s / 2, cy + s / 2 + 6, "σ_X σ_Y", on_ink=True, size=12)
    with f.phase(4), f.emph(1.2):
        label(f, cx + 1.35 * s, cy + 1.2 * s, f"r = {r:.2f}", size=14)
    with f.together():
        label(f, BX1 - 8, cy - 10, "X", anchor="end")
        label(f, cx + 10, BY0 + 18, "Y", anchor="start")
    return f
