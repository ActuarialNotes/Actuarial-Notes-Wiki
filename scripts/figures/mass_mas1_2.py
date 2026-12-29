"""Direction A, "Mass": Exam MAS-I, set 2 — summarizing a sample and estimation.

Two families share their objects.

* **Estimators.** One line, the target θ a solid triangle under it at the same
  place in every figure, and the estimates as solid dots piled on the line
  (a dot plot: each dot one sample's estimate). Their balance point E[θ̂] is an
  outline triangle; bias is the gap between the two triangles, variance the
  pile's width. Unbiasedness, Bias, Consistency, Efficiency, Minimum Variance
  and Mean Square Error each change only what their concept is about; where
  estimators are compared, each has its own copy of the line, stacked, with
  the target carried up as a dashed line.
* **Likelihood.** A likelihood is a solid shape on a baseline; the estimate is
  where it peaks, cut out of the shape by a line in the ground's colour.

Numbers are the existing builders' (scripts/figures_exam_mas_i.py) and the
concept pages' worked examples: the five claims 4, 6, 9, 11, 20; the six claim
counts 2, 0, 1, 3, 0, 1; 20 claims in 80 exposure-years; the Pareto with
α = 3 and mean 500; four unbiased estimators of a normal mean from five draws.
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, density, disc, square,  # noqa: F401
                      knockout_lines, vcard, INK, GREY, DIM, SURF, SOFT, EDGE,
                      BX0, BY0, BX1, BY1, BCX, BCY)

OUT = dict(fill="none", stroke=INK, stroke_width="2")
DASH = dict(cls="", stroke=INK, stroke_width="2", stroke_dasharray="4 4")


def _npdf(x, mu=0.0, sd=1.0):
    z = (x - mu) / sd
    return math.exp(-0.5 * z * z) / (sd * math.sqrt(2 * math.pi))


def _ncdf(x):
    return 0.5 * (1 + math.erf(x / math.sqrt(2)))


def _tick(f, x, y, s, size=12):
    f.line(x, y, x, y + 6, cls="", stroke=INK, stroke_width="2")
    label(f, x, y + 22, s, size=size, bold=False)


# ── a hat over a letter ──────────────────────────────────────────────────────
# A combining circumflex (θ̂) is set beside its letter, not over it, in the
# figure's sans face at these sizes, so a hatted symbol is drawn as its letter
# with a small chevron over it, and the text either side set around it.
# Advance widths (em) of the label face's semibold, for placing the pieces.
_W = {"E": .605, "[": .373, "]": .373, "θ": .625, "λ": .669, "=": .673, ".": .319,
      ",": .319, "/": .379, " ": .252, "X": .72, "(": .35, ")": .35}
_SUBS = "₀₁₂₃₄₅₆₇₈₉"


def _width(s, fs):
    return sum((0.45 * 0.72 if c in _SUBS else _W.get(c, 0.64)) for c in s) * fs


def hatted(f, x, y, sym, before="", after="", size=15, anchor="middle", on_ink=False):
    """`before` + sym with a hat + `after`, as one label placed by `anchor`."""
    fs = size * 1.2
    gap = 0.24 * fs if after.startswith("=") else 0.0
    gap_b = 0.24 * fs if before.endswith("=") else 0.0
    wb, ws, wa = _width(before, fs) + gap_b, _width(sym, fs), gap + _width(after, fs)
    total = wb + ws + wa
    left = {"middle": x - total / 2, "start": x, "end": x - total}[anchor]
    cx = left + wb + ws / 2
    if before:
        label(f, left + wb - gap_b, y, before, size=size, anchor="end", on_ink=on_ink)
    label(f, cx, y, sym, size=size, on_ink=on_ink)
    if after:
        label(f, cx + ws / 2 + gap, y, after, size=size, anchor="start", on_ink=on_ink)
    hw, top = 0.21 * fs, y - 0.99 * fs
    f.poly([(cx - hw, top + 0.15 * fs), (cx, top), (cx + hw, top + 0.15 * fs)],
           cls="", fill="none", stroke=SURF if on_ink else INK, stroke_width="2",
           stroke_linejoin="round", stroke_linecap="round")


# ── the estimators' line ─────────────────────────────────────────────────────
LX0, LX1 = 24, 336      # every estimator line runs this far
TX = BCX                # the target θ, the same place in every figure
TRI = 13                # half the base of a triangle under the line


def _line(f, y):
    baseline(f, LX0, LX1, y)


def _target(f, y, text="θ", size=15):
    """The target: a solid triangle under the line, its tip on it."""
    f.polygon([(TX, y + 3), (TX - TRI, y + 28), (TX + TRI, y + 28)], fill=INK)
    if text:
        label(f, TX, y + 50, text, size=size)


def _centre(f, x, y, text="E[θ̂]", size=15):
    """The estimates' balance point E[θ̂]: an outline triangle under the line."""
    f.polygon([(x, y + 5), (x - TRI + 2, y + 27), (x + TRI - 2, y + 27)], **OUT)
    if text:
        label(f, x, y + 50, text, size=size)


def _counts(n, sd_cols, half):
    """n dots shared over columns −half..half like a normal of sd `sd_cols`
    columns, by largest remainder, kept symmetric."""
    ks = list(range(-half, half + 1))
    w = [math.exp(-0.5 * (k / sd_cols) ** 2) for k in ks]
    raw = [n * v / sum(w) for v in w]
    c = [int(v) for v in raw]
    order = sorted(range(len(ks)), key=lambda i: (-(raw[i] - c[i]), abs(ks[i])))
    i = 0
    while sum(c) < n:
        j = order[i % len(order)]
        c[j] += 1
        i += 1
    return dict(zip(ks, c))


def _pile(f, cx, y, counts, r=8, solid=True, gap=0.07):
    """Estimates as dots piled in columns on the line at y, centred on cx.
    Each estimate drops onto the line, one sample after another."""
    pitch = 2 * r + 2
    for k, c in counts.items():
        for j in range(c):
            kw = {"fill": INK} if solid else dict(fill="none", stroke=INK, stroke_width="2")
            with f.motion("M", y=-34, dur=0.4, gap=gap):
                f.circle(cx + k * pitch, y - r - 1 - j * pitch, r - (0 if solid else 1), **kw)


def _row(f, cx, y, offs, r=7, solid=True, frm=None, gap=0.1):
    """Estimates as one row of dots standing on the line (no stacking); dots
    closer than a diameter overlap, so a tight row reads as one mass.

    `frm=(offs0, y0)`: each dot starts where the same estimate stood in another
    row and travels to its place here; otherwise the dots land one at a time."""
    for i, o in enumerate(offs):
        if frm:
            how = f.motion("M", x=frm[0][i] - o, y=frm[1] - y, dur=0.9, gap=0.04)
        else:
            how = f.motion("P", gap=gap)
        with how:
            if solid:
                f.circle(cx + o, y - r - 1, r, fill=INK)
            else:
                f.circle(cx + o, y - r - 1, r - 1, fill="none", stroke=INK, stroke_width="2")


# nine estimates in standard units, mean 0
Z9 = [-1.7, -1.05, -0.65, -0.3, 0.05, 0.35, 0.7, 1.1, 1.5]


# ═══════════════════════════════════════════════════════════════════════════
# Summarizing a sample

@mass("Statistics", "A population's density as an outline with its unknown mean μ "
      "dashed, and a sample of eight drawn from it as solid dots on the baseline, "
      "balanced on a solid triangle at their mean X̄, the statistic")
def statistics():
    f = vcard()
    yb = 300
    px = lambda x: BCX + x * 42
    py = lambda v: yb - v * 470
    # the population and its unknown μ are given; eight values are drawn out of
    # it, each falling from under the curve; the sample then balances at X̄
    with f.phase(1):
        density(f, _npdf, -3.4, 3.4, px, py, yb, fill="none", stroke=INK)
        f.line(px(0), yb, px(0), py(_npdf(0)) - 6, **DASH)
        label(f, px(0), py(_npdf(0)) - 16, "μ", size=15)
    pts = [-1.6, -0.9, -0.4, 0.1, 0.35, 0.8, 1.1, 1.9]
    xs = sorted(px(v) for v in pts)
    placed: list[tuple[float, int]] = []
    r = 8
    for x, v in zip(xs, sorted(pts)):
        lvl = 0
        while any(abs(x - x2) < 2 * r + 1 and l2 == lvl for x2, l2 in placed):
            lvl += 1
        placed.append((x, lvl))
        cy = yb - r - 1 - lvl * (2 * r + 2)
        with f.phase(2), f.motion("M", y=min(0, py(_npdf(v) * 0.6) - cy), dur=0.5, gap=0.22):
            f.circle(x, cy, r, fill=INK)
    baseline(f, px(-3.5), px(3.5), yb)
    m = px(sum(pts) / len(pts))
    with f.phase(3):
        with f.motion("M", y=22, dur=0.5):
            f.polygon([(m, yb + 3), (m - TRI, yb + 28), (m + TRI, yb + 28)], fill=INK)
        with f.emph(1.25):
            label(f, m, yb + 50, "X̄", size=15)
    with f.phase(1):
        label(f, px(2.1), py(_npdf(2.1)) - 14, "population", size=12, anchor="start")
    return f


@mass("Sample Mean", "Five claims of 4, 6, 7, 9 and 9 thousand as solid dots on a beam, "
      "the two 9s stacked, balanced on a solid triangle at their mean 7")
def sample_mean():
    f = vcard()
    yb = 270
    px = lambda v: 40 + (v - 3) * 40
    f.line(px(3) - 4, yb, px(10) + 4, yb, cls="", stroke=INK, stroke_width="4",
           stroke_linecap="round")
    # the five claims are set on the beam one at a time, each where its size
    # puts it; the fulcrum then comes up under the one point where they balance
    r = 15
    for v, lvl in ((4, 0), (6, 0), (7, 0), (9, 0), (9, 1)):
        with f.phase(1), f.motion("M", y=-40, dur=0.45, gap=0.3):
            f.circle(px(v), yb - 2 - r - lvl * (2 * r + 2), r, fill=INK)
    with f.phase(1), f.together():
        for v in (4, 6, 7, 9):
            top = yb - 2 - (2 if v == 9 else 1) * (2 * r + 2)
            label(f, px(v), top - 8, str(v), size=13)
    m = px(7)
    with f.phase(2):
        with f.motion("M", y=30, dur=0.6):
            f.polygon([(m, yb + 3), (m - 20, yb + 40), (m + 20, yb + 40)], fill=INK)
        with f.emph(1.2):
            label(f, m, yb + 64, "x̄ = 7", size=15)
    return f


@mass("Sample Variance", "Five claims of 4, 6, 9, 11 and 20 as dots on a line around "
      "their mean of 10, each deviation from the mean drawn as an outlined square; the "
      "squares' areas, 36, 16, 1, 1 and 100, add to 154, and 154 over 4 is 38.5")
def sample_variance():
    f = vcard()
    yb = 318
    k = 16
    px = lambda v: 32 + (v - 3) * k
    m = px(10)
    data = [4, 6, 9, 11, 20]
    # the claims, then their mean; each deviation is squared, the square growing
    # out of the mean to its claim; the squares together, over n − 1, are s²
    for v in sorted(data, key=lambda v: -abs(v - 10)):
        side = abs(v - 10) * k
        with f.phase(3), f.motion("S", origin="100% 100%" if v < 10 else "0 100%",
                                  dur=0.7, gap=0.3):
            f.rect(min(px(v), m), yb - side, side, side, **OUT)
    baseline(f, px(3), px(21), yb)
    for v in data:
        with f.phase(1), f.motion("P", gap=0.2):
            f.circle(px(v), yb, 7, fill=INK)
    with f.phase(3), f.together():
        label(f, (px(4) + m) / 2, yb - 6 * k + 22, "36", size=13)
        label(f, (px(6) + m) / 2 + 10, yb - 4 * k + 22, "16", size=13)
        label(f, (px(20) + m) / 2, yb - 10 * k / 2 + 6, "100", size=15)
    with f.phase(2):
        with f.motion("M", y=20, dur=0.5):
            f.polygon([(m, yb + 9), (m - TRI, yb + 32), (m + TRI, yb + 32)], fill=INK)
        label(f, m, yb + 54, "x̄ = 10", size=13)
    with f.phase(1), f.together():
        for v in (4, 20):
            label(f, px(v), yb + 28, str(v), size=12, bold=False)
    with f.phase(4), f.emph(1.2):
        label(f, px(4), yb - 10 * k + 6, "s² = 38.5", size=15, anchor="start")
    return f


@mass("Sampling Distribution", "One sample as a row of outlined dots, its mean marked under "
      "it and sent down to a pile of sample means, one solid dot per sample, which stands "
      "as a bell around μ; the dot this sample adds is ringed")
def sampling_distribution():
    f = vcard()
    yb = 342
    r, pitch = 7, 16
    counts = {-5: 1, -4: 1, -3: 2, -2: 4, -1: 5, 0: 6, 1: 5, 2: 4, 3: 2, 4: 1, 5: 1}
    # one sample is drawn and its mean marked; the means of many other samples
    # pile up as a bell around μ; this sample's mean travels down as one more dot
    y = 136
    for kk, c in counts.items():
        for j in range(c):
            if kk == -2 and j == c - 1:      # the dot this sample adds
                how = (f.phase(5), f.motion("M", y=(y + 22) - (yb - r - 1 - j * pitch),
                                            dur=1.1))
            else:
                how = (f.phase(3), f.motion("P", gap=0.05))
            with how[0], how[1]:
                f.circle(BCX + kk * pitch, yb - r - 1 - j * pitch, r, fill=INK)
    with f.together():
        baseline(f, LX0, LX1, yb)
        f.line(BCX, yb, BCX, yb + 6, cls="", stroke=INK, stroke_width="2")
        label(f, BCX, yb + 26, "μ", size=15)
    # one sample, and where its mean lands
    offs = [-140, -95, -70, -45, -20, 5, 35, 74]
    for o in offs:
        with f.phase(1), f.motion("P", gap=0.16):
            f.circle(BCX + o, y, 7, fill="none", stroke=INK, stroke_width="2")
    baseline(f, LX0, LX1, y + 9)
    mx = BCX + sum(offs) / len(offs)
    with f.phase(2):
        with f.motion("M", y=18, dur=0.5):
            f.polygon([(mx, y + 12), (mx - 11, y + 32), (mx + 11, y + 32)], fill=INK)
        label(f, mx - 16, y + 30, "x̄", size=14, anchor="end")
    top = yb - r - 1 - (counts[-2] - 1) * pitch
    with f.phase(5), f.emph(1.3):
        f.beat(0.8)
        f.circle(mx, top, r + 5, fill="none", stroke=INK, stroke_width="2")
    with f.phase(4):
        f.arrow(mx, y + 38, mx, top - r - 9, colour=INK, width=2)
    with f.phase(1):
        label(f, LX1, y - 18, "one sample", size=12, anchor="end")
    with f.phase(3):
        label(f, LX1, yb - 74, "many x̄", size=12, anchor="end")
    return f


# ── a sufficient statistic: counts as unit squares ───────────────────────────
def _counts_row(f, x0, yb, counts, s, gap):
    """Claim counts as columns of unit squares standing on yb."""
    pitch = s + gap
    for i, c in enumerate(counts):
        x = x0 + i * pitch
        # a policy's claims stack up one at a time, then its count is read off
        for j in range(c):
            with f.motion("U", dur=0.3, gap=0.14):
                f.rect(x, yb - (j + 1) * (s + 2) + 2, s, s, fill=INK)
        label(f, x + s / 2, yb + 18, str(c), size=12, bold=False)
    with f.phase(0):
        baseline(f, x0 - 6, x0 + len(counts) * pitch - gap + 6, yb)


def _units(x0, yb, counts, s, gap):
    """Where each unit square of `_counts_row` stands: (x, y) of its top-left."""
    return [(x0 + i * (s + gap), yb - (j + 1) * (s + 2) + 2)
            for i, c in enumerate(counts) for j in range(c)]


def _total_bar(f, cx, y, n, s, src=None, s_src=None):
    """A total as one row of n unit squares. `src` gives where each square
    comes from (top-left corners of squares of side `s_src`): it travels from
    there into the row."""
    w = n * (s + 2) - 2
    x0 = cx - w / 2
    for j in range(n):
        if src:
            k = (s_src or s) / s
            sx, sy = src[j]
            how = f.motion("M", x=sx - (x0 + j * (s + 2)), y=sy - y, sx=k, sy=k,
                           origin="0 0", dur=0.8, gap=0.22)
        else:
            how = f.motion("P", gap=0.14)
        with how:
            f.rect(x0 + j * (s + 2), y, s, s, fill=INK)
    return x0, w


@mass("Sufficient Statistic", "Six claim counts, 2, 0, 1, 3, 0 and 1, as columns of "
      "solid unit squares, poured into one row of seven squares, the total T = 7: which "
      "policy had which claim is gone, and nothing about λ goes with it")
def sufficient_statistic():
    f = vcard()
    s, gap = 22, 14
    counts = [2, 0, 1, 3, 0, 1]
    w = len(counts) * (s + gap) - gap
    x0 = BCX - w / 2
    yb = 196
    # the six policies' claims, column by column; then every claim leaves its
    # policy and joins one row: which policy it came from is gone, the 7 is kept
    with f.phase(1):
        _counts_row(f, x0, yb, counts, s, gap)
    with f.phase(2):
        f.arrow(BCX, yb + 34, BCX, yb + 82, colour=INK, width=2)
    with f.phase(3):
        bx, bw = _total_bar(f, BCX, yb + 98, 7, s, src=_units(x0, yb, counts, s, gap))
    with f.phase(4), f.emph(1.25):
        label(f, BCX, yb + 98 + s + 30, "T = 7", size=15)
    return f


@mass("Sufficiency", "Two different samples of six claim counts with the same total "
      "both poured into the same row of seven squares, T = 7, and so into the same "
      "estimate λ̂ = 7/6")
def sufficiency():
    f = vcard()
    s, gap = 12, 5
    a = [2, 0, 1, 3, 0, 1]
    b = [1, 1, 2, 0, 2, 1]
    w = len(a) * (s + gap) - gap
    yb = 150
    xa, xb = BCX - 76 - w / 2, BCX + 76 - w / 2
    # sample A, then a different sample B; both are sent to the total, and the
    # same seven squares are counted out for both; so the estimate is the same
    with f.phase(1):
        _counts_row(f, xa, yb, a, s, gap)
    with f.phase(2):
        _counts_row(f, xb, yb, b, s, gap)
    with f.phase(1):
        label(f, xa + w / 2, yb - 3 * (s + 2) - 16, "sample A", size=12)
    with f.phase(2):
        label(f, xb + w / 2, yb - 3 * (s + 2) - 16, "sample B", size=12)
    ty = 238
    S = 18
    with f.phase(4):
        bx, bw = _total_bar(f, BCX, ty, 7, S)
    with f.phase(3), f.together():
        f.arrow(xa + w / 2, yb + 30, bx + 22, ty - 8, colour=INK, width=2)
        f.arrow(xb + w / 2, yb + 30, bx + bw - 22, ty - 8, colour=INK, width=2)
    with f.phase(4):
        label(f, bx - 12, ty + S / 2 + 6, "T = 7", size=13, anchor="end")
    with f.phase(5):
        f.arrow(BCX, ty + S + 8, BCX, ty + S + 48, colour=INK, width=2)
        with f.emph(1.2):
            hatted(f, BCX, ty + S + 80, "λ", after="= 7/6", size=16)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# Methods of estimation

@mass("Maximum Likelihood Estimation", "The likelihood of a Poisson rate λ given 20 "
      "claims in 80 exposure-years as a solid shape on a baseline, cut at its peak, the "
      "estimate 0.25")
def maximum_likelihood_estimation():
    f = vcard()
    yb = 320
    lo, hi = 0.05, 0.55
    px = lambda lam: 40 + (lam - lo) / (hi - lo) * 280
    peak = 20 * math.log(0.25) - 80 * 0.25
    L = lambda lam: math.exp(20 * math.log(lam) - 80 * lam - peak)
    py = lambda v: yb - v * 200
    # the likelihood of every rate is laid out; its highest point is found and
    # named λ̂; the cut drops from the peak to the axis, where it reads 0.25
    with f.phase(1):
        density(f, L, lo, hi, px, py, yb)
    with f.phase(3), f.motion("T", dur=0.8):
        f.line(px(0.25), yb, px(0.25), py(1) - 1, cls="", stroke=SURF, stroke_width="3")
    with f.phase(2):
        f.circle(px(0.25), py(1) - 14, 6, fill=INK)
        hatted(f, px(0.25), py(1) - 32, "λ", size=16)
    with f.together():
        baseline(f, px(lo) - 4, px(hi) + 4, yb)
    for t in (0.1, 0.25, 0.4):
        if t == 0.25:
            with f.phase(4), f.emph(1.3):
                _tick(f, px(t), yb, f"{t:g}")
        else:
            with f.together():
                _tick(f, px(t), yb, f"{t:g}")
    with f.phase(1):
        label(f, px(0.43), yb - 62, "L(λ)", size=14, anchor="start")
    return f


@mass("Method of Moments", "Seven claims as solid dots on a line balanced at their mean "
      "500, and below them the fitted Pareto density as a solid shape balanced at the "
      "same point: its mean θ/2 set equal to 500, so θ is 1,000")
def method_of_moments():
    f = vcard()
    px = lambda x: 44 + x * 0.175
    ya, yb = 170, 326
    sample = [60, 150, 250, 380, 520, 800, 1340]
    # the seven claims balance at 500; that balance point is carried down to the
    # model's line and its mean set there; the Pareto with that mean is the fit, θ̂
    with f.together():
        baseline(f, px(0) - 6, px(1600), ya)
    for v in sample:
        with f.phase(1), f.motion("P", gap=0.16):
            f.circle(px(v), ya - 9, 8, fill=INK)
    m = px(500)
    with f.phase(1):
        with f.motion("M", y=20, dur=0.5):
            f.polygon([(m, ya + 3), (m - TRI, ya + 28), (m + TRI, ya + 28)], fill=INK)
        label(f, m + 20, ya + 24, "x̄ = 500", size=13, anchor="start")
    pdf = lambda x: 3 * 1000 ** 3 / (x + 1000) ** 4
    py = lambda v: yb - v / pdf(0) * 92
    with f.phase(3):
        density(f, pdf, 0, 1600, px, py, yb)
    with f.together():
        baseline(f, px(0) - 6, px(1600), yb)
    with f.phase(2):
        with f.motion("M", y=ya - yb, dur=1.1):
            f.polygon([(m, yb + 3), (m - TRI, yb + 28), (m + TRI, yb + 28)], fill=INK)
        label(f, m + 20, yb + 24, "E[X] = 500", size=13, anchor="start")
    with f.phase(3), f.motion("F"):
        f.line(m, ya + 34, m, yb - 2, cls="", stroke=SURF, stroke_width="2")
    with f.phase(2), f.motion("T", dur=1.0):
        f.line(m, ya + 34, m, py(pdf(500)) - 2, **DASH)
    with f.phase(4), f.emph(1.2):
        hatted(f, px(820), yb - 58, "θ", after="= 1,000", size=14, anchor="start")
    return f


@mass("Fisher Information", "Two likelihoods of a Poisson rate, each scaled to area one, "
      "peaking at the same estimate 0.25: from 80 exposure-years a narrow tall solid "
      "shape, from 20 an outlined low wide one; the sharper peak is the larger information")
def fisher_information():
    f = vcard()
    yb = 322
    lo, hi = 0.0, 0.6
    px = lambda lam: 40 + (lam - lo) / (hi - lo) * 280
    py = lambda v: yb - v * 224

    def lik(n_claims, years, height):
        pk = n_claims * math.log(0.25) - years * 0.25
        return lambda lam: height * math.exp(n_claims * math.log(max(lam, 1e-9))
                                             - years * lam - pk)
    # scaled to equal area: half the width, twice the height
    wide, narrow = lik(5, 20, 0.5), lik(20, 80, 1.0)
    # 20 years of data give a low, wide likelihood; four times the data squeezes
    # the same area to half the width and twice the height about the same peak
    with f.phase(1):
        density(f, wide, 0.001, hi, px, py, yb, fill="none", stroke=INK)
    # the narrow one as `density` draws it, but starting as wide and low as the other
    a, b, n = 0.05, 0.55, 120
    pts = ([(px(a), yb)] + [(px(a + (b - a) * i / n), py(narrow(a + (b - a) * i / n)))
                            for i in range(n + 1)] + [(px(b), yb)])
    with f.phase(2):
        with f.motion("M", sx=2, sy=0.5, origin=f"{(0.25 - a) / (b - a) * 100:g}% 100%",
                      dur=1.5):
            f.polygon(pts, fill=INK, stroke="none")
        f.line(px(0.25), yb, px(0.25), py(1) - 1, cls="", stroke=SURF, stroke_width="3")
    with f.together():
        baseline(f, px(lo) - 4, px(hi) + 4, yb)
        f.line(px(0.25), yb, px(0.25), yb + 6, cls="", stroke=INK, stroke_width="2")
        hatted(f, px(0.25), yb + 26, "λ", after="= 0.25", size=13)
    with f.phase(2), f.emph(1.2):
        label(f, px(0.25) + 18, py(1) + 8, "80 years", size=12, anchor="start")
    with f.phase(1):
        label(f, px(0.44), py(wide(0.44)) - 12, "20 years", size=12, anchor="start")
    return f


@mass("Unbiasedness", "Estimates from repeated samples as solid dots piled on a line, "
      "spread either side of the target θ, a solid triangle, and balanced exactly on it")
def unbiasedness():
    f = vcard()
    y = 276
    # the target is fixed; estimates from sample after sample drop onto the
    # line, some low, some high; their pile balances on the target itself
    _line(f, y)
    with f.phase(2):
        _pile(f, TX, y, _counts(21, 1.8, 4), r=9)
    with f.phase(1), f.motion("P"):
        _target(f, y, text=None)
    with f.phase(3), f.emph(1.15):
        hatted(f, TX, y + 54, "θ", before="E[", after="] = θ", size=15)
    with f.phase(2):
        hatted(f, TX, y - 126, "θ", size=15)
    return f


@mass("Bias", "The same pile of estimates moved left of the target θ: its balance point "
      "E[θ̂], an outline triangle, sits off the solid triangle at θ, and the gap between "
      "them, a solid bar, is the bias")
def bias():
    f = vcard()
    y = 262
    shift = 64
    cx = TX - shift
    # the target is fixed; the estimates pile up to its left; their balance
    # point is marked, and the bar from the target out to it is the bias
    _line(f, y)
    with f.phase(2):
        _pile(f, cx, y, _counts(21, 1.8, 4), r=9)
    with f.phase(1), f.motion("P"):
        _target(f, y)
    with f.phase(3):
        with f.motion("M", y=20, dur=0.5):
            _centre(f, cx, y, text=None)
        hatted(f, cx, y + 50, "θ", before="E[", after="]", size=15)
    with f.phase(4):
        with f.motion("L", dur=0.9):
            f.rect(cx, y + 68, shift, 9, fill=INK)
        with f.together():
            f.line(cx, y + 62, cx, y + 83, cls="", stroke=INK, stroke_width="2")
            f.line(TX, y + 62, TX, y + 83, cls="", stroke=INK, stroke_width="2")
        with f.emph(1.25):
            label(f, cx + shift / 2, y + 106, "bias", size=14)
    return f


def _rows(f, ys, specs, r=7, order=None, carry=False, gap=0.1):
    """Estimators compared: one copy of the line per estimator, the target
    triangle under the lowest and carried up through the others as a dashed
    line.

    The lines and the target are the setting; row i's estimates are step
    `order[i]` (1, 2, ... down the figure by default). With `carry`, each row's
    dots start as the row above's and travel down to their own places."""
    f.line(TX, ys[-1], TX, ys[0] - 46, **DASH)
    order = order or range(1, len(ys) + 1)
    for i, (y, (offs, solid)) in enumerate(zip(ys, specs)):
        with f.motion("D", dur=0.4, gap=0.04):
            _line(f, y)
        with f.phase(order[i]):
            _row(f, TX, y, offs, r=r, solid=solid, gap=gap,
                 frm=(specs[i - 1][0], ys[i - 1]) if carry and i else None)
    with f.motion("P"):
        _target(f, ys[-1])


@mass("Consistency", "The estimates for samples of 10, 100 and 1,000 as rows of solid "
      "dots on three copies of the line, the rows narrowing onto the target θ as n grows")
def consistency():
    f = vcard()
    ys = [146, 222, 298]
    specs = [([z * 52 for z in Z9], True), ([z * 17 for z in Z9], True),
             ([z * 5 for z in Z9], True)]
    # nine estimates from samples of 10, spread wide; the same nine with ten
    # times the data move in toward θ, and with ten times more close onto it
    _rows(f, ys, specs, r=8, carry=True)
    for i, (y, t) in enumerate(zip(ys, ("n = 10", "n = 100", "n = 1,000"))):
        with f.phase(i + 1):
            label(f, LX1, y - 26, t, size=12, anchor="end")
    return f


@mass("Efficiency", "Two unbiased estimators as rows of dots both centred on the target "
      "θ: the efficient one solid and tight, the other outlined and twice as wide")
def efficiency():
    f = vcard()
    ys = [190, 290]
    specs = [([z * 24 for z in Z9], True), ([z * 52 for z in Z9], False)]
    # one unbiased estimator's estimates land wide about θ; a second one's land
    # in half the width about the same θ: that one is the efficient one
    _rows(f, ys, specs, r=8, order=[2, 1], gap=0.14)
    with f.phase(2):
        hatted(f, LX0, ys[0] - 24, "θ", after="₁", size=14, anchor="start")
    with f.phase(1):
        hatted(f, LX0, ys[1] - 24, "θ", after="₂", size=14, anchor="start")
    with f.phase(3), f.emph(1.25):
        label(f, LX1, ys[0] - 26, "efficient", size=12, anchor="end")
    return f


def _normal_median_midrange_var(n, h=0.02, lim=7.0):
    """Var of the median and of the midrange of n (odd) draws from N(θ, 1)
    (copied from scripts/figures_exam_mas_i.py)."""
    xs = [-lim + i * h for i in range(round(2 * lim / h) + 1)]
    fx_ = [_npdf(x) for x in xs]
    F = [_ncdf(x) for x in xs]
    m = (n - 1) // 2
    c = math.factorial(n) / math.factorial(m) ** 2
    med = h * c * sum(x * x * (Fx * (1 - Fx)) ** m * fx for x, fx, Fx in zip(xs, fx_, F))
    mid = 0.0
    for i, (x, fx, Fx) in enumerate(zip(xs, fx_, F)):
        for y, fy, Fy in zip(xs[i + 1:], fx_[i + 1:], F[i + 1:]):
            mid += (x + y) ** 2 / 4 * fx * fy * (Fy - Fx) ** (n - 2)
    return med, mid * n * (n - 1) * h * h


@mass("Minimum Variance", "Four unbiased estimators of a normal mean from five draws as "
      "rows of dots centred on the target θ, each as wide as its standard deviation: X₁ "
      "widest at variance 1, the median 0.29, the midrange 0.26, and the sample mean "
      "solid and narrowest at 0.20")
def minimum_variance():
    f = vcard()
    n = 5
    med, mid = _normal_median_midrange_var(n)
    ests = [("X₁", 1.0), ("median", med), ("midrange", mid), ("X̄", 1 / n)]
    ys = [128, 190, 252, 314]
    k = 58
    specs = [([z * k * math.sqrt(v) for z in Z9], name == "X̄") for name, v in ests]
    # four unbiased estimators in turn, each named, its estimates laid out and
    # its variance read off: 1, 0.29, 0.26, and last the narrowest, X̄ at 0.20
    _rows(f, ys, specs, r=6, gap=0.07)
    for i, (y, (name, v)) in enumerate(zip(ys, ests)):
        with f.phase(i + 1):
            label(f, LX0, y - 18, name, size=12, anchor="start")
            if name == "X̄":
                with f.emph(1.3):
                    label(f, LX1, y - 18, f"{v:.2f}", size=12, anchor="end", bold=True)
            else:
                label(f, LX1, y - 18, f"{v:.2f}", size=12, anchor="end", bold=False)
    return f


@mass("Mean Square Error", "Estimator B's estimates piled left of the target θ: a square "
      "on the bias, side 4, holds 16, a square on the spread, side √50, holds 50, and "
      "the two side by side make the mean square error, 66")
def mean_square_error():
    f = vcard()
    y = 330
    k = 11                       # px per unit of θ
    b, var = 4, 50
    cx = TX - b * k
    sd = math.sqrt(var) * k
    # the estimates pile up left of θ; the gap from their balance point to θ is
    # carried up and squared, 16; the spread is squared beside it, 50; together 66
    _line(f, y)
    with f.phase(1):
        _pile(f, cx, y, _counts(15, 1.9, 4), r=8)
    with f.motion("P"):
        _target(f, y, text=None)
    with f.phase(1), f.motion("M", y=20, dur=0.5):
        _centre(f, cx, y, text=None)
    label(f, TX, y + 50, "θ", size=14)
    # bias² on the gap, Var beside it, on one shelf above the pile
    shelf = 196
    with f.phase(3), f.motion("U", dur=0.7):
        f.rect(cx, shelf - b * k, b * k, b * k, fill=INK)
    with f.phase(4):
        with f.motion("S", origin="0 100%", dur=0.8):
            f.rect(TX, shelf - sd, sd, sd, fill=INK)
        f.line(TX, shelf - b * k, TX, shelf, cls="", stroke=SURF, stroke_width="2")
    with f.phase(3):
        label(f, cx + b * k / 2, shelf - b * k / 2 + 6, "16", size=12, on_ink=True)
    with f.phase(4):
        label(f, TX + sd / 2, shelf - sd / 2 + 6, "50", size=14, on_ink=True)
    with f.phase(3):
        label(f, cx + b * k / 2, shelf - b * k - 12, "bias²", size=12)
    with f.phase(4):
        label(f, TX + sd / 2, shelf - sd - 12, "Var", size=13)
    with f.phase(5), f.emph(1.2):
        label(f, LX0 + 2, shelf - sd - 12, "MSE = 66", size=14, anchor="start")
    with f.phase(2), f.motion("U", dur=0.6), f.together():
        f.line(cx, shelf + 10, cx, y - 30, **DASH)
        f.line(TX, shelf + 10, TX, y + 2, **DASH)
    return f
