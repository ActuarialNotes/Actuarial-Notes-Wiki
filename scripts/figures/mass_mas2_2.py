"""Direction A, "Mass": Exam MAS-II, set 2 — linear mixed models and the
statistical-learning framework.

Conventions in this set:
- The mixed-model pages are one family, run on figures_exam_mas_ii.py's five
  grouped territories T1 to T5 (intercept offsets -0.26, -0.11, 0.02, 0.14,
  0.30; slope offsets 0.052, 0.030, 0.041, 0.024, 0.038). The territories
  stand in a row of five columns over one ink line, the overall level; a
  territory's own effect is a solid bar (or dot) standing on or hanging from
  that line. MAS-I's Linear Mixed Model (mass_mas1_3.py) is the reference.
- BLUP shrinks each territory's raw mean (a ring) toward the overall line to
  its prediction (a solid dot), by the weight n/(n + 4): T5 is the page's
  class C, raw 260 against 200, six policy-years, predicted 236.
- Variance Components and Intraclass Correlation use the pages' 250 between
  and 1,000 within (ICC 0.20).
- The learning pages: points are solid dots; what is not the subject (a test
  point, an unlabelled class) is a ring.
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


class _Rand:
    """figures_exam_mas_ii._Rand: a tiny LCG, identical on every machine."""

    def __init__(self, seed: int):
        self.s = seed

    def u(self) -> float:
        self.s = (1103515245 * self.s + 12345) % 2147483648
        return self.s / 2147483648

    def n(self, mu=0.0, sd=1.0) -> float:
        u1, u2 = self.u() + 1e-9, self.u()
        return mu + sd * math.sqrt(-2 * math.log(u1)) * math.cos(2 * math.pi * u2)


def _curve(f, fn, xa, xb, px, py, n=140, width=2.4, halo=False, **kw):
    pts = [(px(xa + (xb - xa) * i / n), py(fn(xa + (xb - xa) * i / n)))
           for i in range(n + 1)]
    d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts)
    if halo:
        f.path(d, cls="", fill="none", stroke=SURF, stroke_width=f"{width + 4:g}",
               stroke_linejoin="round", stroke_linecap="round")
    f.path(d, cls="", fill="none", stroke=INK, stroke_width=f"{width:g}",
           stroke_linejoin="round", stroke_linecap="round", **kw)


def _line(f, x1, y1, x2, y2, width=2, **kw):
    f.line(x1, y1, x2, y2, cls="", stroke=INK, stroke_width=f"{width:g}",
           stroke_linecap="round", **kw)


def _vbrace(f, x, y0, y1, text, size=13):
    """A bracket on the right of a span, with its value beside it."""
    f.path(f"M{x - 6:.1f},{y0:.1f} H{x:.1f} V{y1:.1f} H{x - 6:.1f}", cls="",
           fill="none", stroke=INK, stroke_width="2", stroke_linejoin="round")
    label(f, x + 8, (y0 + y1) / 2 + 5, text, anchor="start", size=size)


# ═══════════════════════════════════════════════════════════════════════════
# The mixed-model family: five territories
# ═══════════════════════════════════════════════════════════════════════════

TERR = [(-0.26, 0.052), (-0.11, 0.030), (0.02, 0.041), (0.14, 0.024),
        (0.30, 0.038)]   # (intercept offset, slope offset) per territory
T_Y = 374                # the territory names' line
T_ZERO = 226             # the zero line of the effect bars


def _tpy(v):
    return T_ZERO - v * 300


def _names(f, xs):
    with f.together():
        for i, x in enumerate(xs):
            label(f, x, T_Y, f"T{i + 1}", size=12, bold=False)


def _effect_bars(f, xs, py, zero, values, w=30):
    # a bar grows away from the zero line: up if positive, down if negative
    for x, v in zip(xs, values):
        y = py(v)
        with f.motion("U" if v > 0 else "T", dur=0.55, gap=0.3):
            f.rect(x - w / 2, min(y, zero), w, abs(y - zero), fill=INK)


@mass("Fixed Effects", "Five territory bars standing on or hanging from one zero line, "
      "each its own estimated constant beta-hat, with nothing tying them together")
def fixed_effects():
    f = vcard()
    xs = [72 + 54 * i for i in range(5)]
    zero, py = T_ZERO, _tpy
    # the zero line and the five territories are given; each territory's constant
    # is estimated by itself, one bar at a time, and only then named
    with f.phase(1):
        _effect_bars(f, xs, py, zero, [b for b, _ in TERR], w=34)
    baseline(f, 34, 326, zero, width=2.4)
    with f.phase(2), f.motion("F", gap=0.2):
        for i, (x, (b, _)) in enumerate(zip(xs, TERR)):
            y = py(b)
            label(f, x, y - 10 if b > 0 else y + 24, f"β̂{'₁₂₃₄₅'[i]}", size=14)
    _names(f, xs)
    return f


@mass("Random Effects", "Five territory bars on one zero line, with the normal density "
      "N(0, sigma_u^2) they are drawn from standing on its side beside them")
def random_effects():
    f = vcard()
    xs = [52 + 46 * i for i in range(5)]
    zero, py = T_ZERO, _tpy
    x0, sd, reach = 266, 0.17, 62
    # the one distribution comes first; then each territory's effect is drawn from
    # it, leaving the density at its own height and landing in its column
    with f.phase(2):
        for x, (b, _) in zip(xs, TERR):
            y = py(b)
            with f.motion("M", x=x0 + 16 - x, dur=0.9, gap=0.32):
                f.rect(x - 28 / 2, min(y, zero), 28, abs(y - zero), fill=INK)
    baseline(f, 28, 330, zero, width=2.4)
    with f.phase(3), f.motion("F", gap=0.15):
        for i, (x, (b, _)) in enumerate(zip(xs, TERR)):
            y = py(b)
            label(f, x, y - 10 if b > 0 else y + 24, f"u{'₁₂₃₄₅'[i]}", size=14)
    # the distribution every territory's effect is a draw from, on its side
    vs = [-0.42 + 0.84 * j / 90 for j in range(91)]
    pts = [(x0 + reach * math.exp(-(v / sd) ** 2 / 2), py(v)) for v in vs]
    with f.phase(1), f.motion("D", dur=1.0):
        f.polygon([(x0, py(vs[0]))] + pts + [(x0, py(vs[-1]))], fill="none", stroke=INK,
                  stroke_width="2.4", stroke_linejoin="round")
    with f.phase(1):
        _line(f, x0, py(0.42), x0, py(-0.42), width=2)
        label(f, x0 + 18, py(0.42) - 12, "N(0, σ²_u)", size=13)
    _names(f, xs)
    return f


@mass("Best Linear Unbiased Predictor", "Five territories over an overall line at 200: "
      "each raw mean a ring, its prediction a solid dot pulled from the ring toward the "
      "line, T5 from 260 to 236")
def blup():
    f = vcard()
    xs = [62 + 54 * i for i in range(5)]
    mean = 220
    py = lambda v: mean - (v - 200) * 2.3
    ns = [2, 3, 4, 3, 6]                   # policy-years; weight n / (n + 4)
    # the overall line and each territory's raw mean are given; then every
    # prediction starts on its raw mean and is pulled toward the line, the
    # territories with the fewest policy-years the largest share of the way
    with f.together():
        baseline(f, 30, 330, mean, width=4.5)
    for x, (b, _), n in zip(xs, TERR, ns):
        raw = 200 + 200 * b
        pred = 200 + 200 * b * n / (n + 4)
        yr, yp = py(raw), py(pred)
        if abs(yr - yp) > 8:           # else the prediction covers its raw mean
            with f.phase(1), f.motion("P", gap=0.2):
                f.circle(x, yr, 8, **OUT)
        if abs(yr - yp) > 26:
            sgn = 1 if yp > yr else -1
            with f.phase(2):
                f.arrow(x, yr + sgn * 10, x, yp - sgn * 11, colour=INK, width=2)
        with f.phase(3), f.motion("M", y=yr - yp, dur=1.0, gap=0.25,
                                  origin="50% 50%"):
            f.circle(x, yp, 8, fill=INK, stroke=SURF, stroke_width="2")
    x5 = xs[4]
    with f.phase(1):
        label(f, x5 - 14, py(260) + 5, "260", anchor="end", size=13)
    with f.phase(3), f.emph(1.2):
        label(f, x5 - 14, py(236) + 5, "236", anchor="end", size=13)
    with f.together():
        label(f, 330, mean - 12, "200", anchor="end", size=13)
    with f.phase(1):
        label(f, xs[0] + 14, py(200 + 200 * TERR[0][0]) + 5, "raw", anchor="start", size=12)
    _names(f, xs)
    return f


@mass("Hierarchical Model", "A tree in three levels: one solid population box, five "
      "territory boxes beneath it, and three observations under each, one path from the "
      "top to an observation drawn heavy")
def hierarchical_model():
    f = vcard()
    root = (BCX + 22, 112)
    xs = [104 + 52 * j for j in range(5)]
    ym, yo = 228, 336
    pick_t, pick_o = 2, 1
    # built from the top down, a level at a time: the population, the territories
    # that branch from it, the observations nested in each territory; last, one
    # observation is reached down its own path
    for j, x in enumerate(xs):
        with f.phase(2), f.motion("D", dur=0.5, gap=0.12):
            _line(f, root[0], root[1] + 14, x, ym - 13,
                  width=4.5 if j == pick_t else 2)
        for k, dx in enumerate((-16, 0, 16)):
            picked = j == pick_t and k == pick_o
            with f.phase(4 if picked else 3), f.motion("D", dur=0.5, gap=0.05):
                _line(f, x, ym + 13, x + dx, yo - 8, width=4.5 if picked else 2)
    with f.phase(1), f.motion("P"):
        f.rect(root[0] - 16, root[1] - 14, 32, 28, rx=3, fill=INK)
    for j, x in enumerate(xs):
        with f.phase(2), f.motion("P", gap=0.08):
            if j == pick_t:
                f.rect(x - 13, ym - 13, 26, 26, rx=3, fill=INK)
            else:
                f.rect(x - 13, ym - 13, 26, 26, rx=3, fill=SURF, stroke=INK,
                       stroke_width="2")
        for k, dx in enumerate((-16, 0, 16)):
            if j == pick_t and k == pick_o:
                with f.phase(4), f.motion("P"), f.emph(1.4):
                    f.circle(x + dx, yo, 6.5, fill=INK)
            else:
                with f.phase(3), f.motion("P", gap=0.04):
                    f.circle(x + dx, yo, 6, fill=SURF, stroke=INK, stroke_width="2")
    for n, (y, lab) in enumerate(((root[1], "β₀"), (ym, "u_i"), (yo, "ε_{ti}"))):
        with f.phase(n + 1):
            label(f, BX0 + 14, y + 6, lab, anchor="start", size=15)
    return f


@mass("Random Intercept and Slope", "Five territory lines starting at different heights "
      "and fanning at different slopes around the heavy population line, the spread of "
      "starts bracketed u0 and one line's extra slope marked u1")
def random_intercept_slope():
    f = vcard()
    px = lambda t: 74 + t * 58
    py = lambda v: 356 - (v - 0.55) * 235
    yb = 346
    lines = [(0.98 + b0, 0.06 + (b1 - 0.037) * 4.0) for b0, b1 in TERR]
    # the population line is given; each territory starts at its own height (u0),
    # then runs at its own slope, and one line's extra slope is measured (u1)
    for a, s in lines:
        with f.phase(3), f.motion("D", dur=0.8, gap=0.22):
            _line(f, px(0), py(a), px(4.3), py(a + 4.3 * s), width=2.2)
        with f.phase(2), f.motion("P", gap=0.2):
            f.circle(px(0), py(a), 4.5, fill=INK)
    with f.phase(1), f.motion("D", dur=0.9):
        _line(f, px(0), py(0.98), px(4.3), py(0.98 + 0.06 * 4.3), width=5)
    # T1's slope against a line parallel to the population's
    a, s = lines[0]
    with f.phase(4), f.motion("W", dur=0.7):
        _line(f, px(0), py(a), px(2.9), py(a + 0.06 * 2.9), width=2,
              stroke_dasharray="5 4")
    x0, y0 = px(0), py(a)
    r = 168
    t1 = math.atan2(py(a + 0.06) - y0, px(1) - x0)
    t2 = math.atan2(py(a + s) - y0, px(1) - x0)
    p1 = (x0 + r * math.cos(t1), y0 + r * math.sin(t1))
    p2 = (x0 + r * math.cos(t2), y0 + r * math.sin(t2))
    with f.phase(4):
        f.path(f"M{p1[0]:.1f},{p1[1]:.1f} A{r},{r} 0 0 0 {p2[0]:.1f},{p2[1]:.1f}", cls="",
               fill="none", stroke=INK, stroke_width="2")
        label(f, px(2.9) + 8, py(a + 0.06 * 2.9) + 10, "u_{1i}", anchor="start", size=14)
    # the starts' spread, bracketed on the left
    lo, hi = min(a for a, _ in lines), max(a for a, _ in lines)
    xb = px(0) - 14
    with f.phase(2):
        f.path(f"M{xb + 6:.1f},{py(hi):.1f} H{xb:.1f} V{py(lo):.1f} H{xb + 6:.1f}", cls="",
               fill="none", stroke=INK, stroke_width="2", stroke_linejoin="round")
        label(f, xb - 6, (py(lo) + py(hi)) / 2 + 6, "u_{0i}", anchor="end", size=14)
    with f.together():
        baseline(f, px(0) - 6, px(4.4), yb)
        for k in (1, 2, 3, 4):
            f.line(px(k), yb, px(k), yb + 6, cls="", stroke=INK, stroke_width="2")
            label(f, px(k), yb + 24, str(k), size=12, bold=False)
    return f


@mass("Variance Components", "One bar of total variance 1,250 split in two: a solid "
      "between-group piece of 250 on top of an outlined within-group piece of 1,000")
def variance_components():
    f = vcard()
    x0, w, top, h = 112, 116, 92, 272
    hb = h * 250 / 1250
    # the total variance rises as one bar and is measured, 1,250; then its two
    # pieces are named, the between-group 250 and the within-group 1,000
    with f.phase(1), f.together():
        with f.motion("U", dur=0.9, origin=f"50% {100 * h / hb:.1f}%"):
            f.rect(x0, top, w, hb, fill=INK)
        with f.motion("U", dur=0.9):
            f.rect(x0 + 1, top + hb + 5, w - 2, h - hb - 5, **OUT)
    with f.phase(3):
        label(f, x0 + w / 2, top + hb / 2 + 6, "250", on_ink=True, size=15)
    with f.phase(4):
        label(f, x0 + w / 2, top + hb + (h - hb) / 2 + 6, "1,000", size=15)
    with f.phase(3):
        label(f, x0 - 12, top + hb / 2 + 6, "between", anchor="end", size=13)
    with f.phase(4):
        label(f, x0 - 12, top + hb + (h - hb) / 2 + 6, "within", anchor="end", size=13)
    with f.phase(2):
        _vbrace(f, x0 + w + 16, top, top + h, "1,250", size=14)
    return f


@mass("Intraclass Correlation", "A disc of total variance with a fifth of it, the "
      "between-territory share, cut out as a solid slice and pulled a little away: ICC "
      "0.20")
def intraclass_correlation():
    f = vcard()
    cx, cy, r = BCX - 6, BCY + 22, 112
    share = 0.20
    a0, a1 = -math.pi / 2, -math.pi / 2 + 2 * math.pi * share
    # the within part, an outline
    p0 = (cx + r * math.cos(a1), cy + r * math.sin(a1))
    p1 = (cx + r * math.cos(a0), cy + r * math.sin(a0))
    # the disc is the total variance; the between-territory fifth starts in its
    # place in the disc and is pulled out, and that share is the correlation
    with f.phase(1), f.motion("D", dur=1.0):
        f.path(f"M{cx:.1f},{cy:.1f} L{p0[0]:.1f},{p0[1]:.1f} "
               f"A{r},{r} 0 1 1 {p1[0]:.1f},{p1[1]:.1f} Z", cls="", fill="none",
               stroke=INK, stroke_width="2.4", stroke_linejoin="round")
    # the between part, pulled out along its bisector
    am = (a0 + a1) / 2
    ox, oy = cx + 16 * math.cos(am), cy + 16 * math.sin(am)
    q0 = (ox + r * math.cos(a0), oy + r * math.sin(a0))
    q1 = (ox + r * math.cos(a1), oy + r * math.sin(a1))
    with f.phase(2), f.motion("M", x=cx - ox, y=cy - oy, dur=1.3):
        f.path(f"M{ox:.1f},{oy:.1f} L{q0[0]:.1f},{q0[1]:.1f} "
               f"A{r},{r} 0 0 1 {q1[0]:.1f},{q1[1]:.1f} Z", cls="", fill=INK)
    lx, ly = ox + 0.62 * r * math.cos(am), oy + 0.62 * r * math.sin(am)
    with f.phase(3), f.emph(1.25):
        label(f, lx, ly + 6, "0.20", on_ink=True, size=14)
    with f.phase(4), f.together():
        label(f, cx - 0.12 * r, cy + 0.42 * r, "within", size=13)
        label(f, cx - 0.12 * r, cy + 0.42 * r + 20, "0.80", size=13, bold=False)
    with f.phase(3):
        label(f, ox + 0.5 * r, oy - r - 12, "between", size=13)
    return f


@mass("Covariance Structure", "Two 4 by 4 correlation matrices as grids of solid "
      "squares, each square's area a correlation: compound symmetry with every "
      "off-diagonal square equal, AR(1) with the squares shrinking away from the diagonal")
def covariance_structure():
    f = vcard()
    cell, top = 36, 170
    # both matrices start from the diagonal of ones; then one lag at a time, each
    # off-diagonal square starts at full size and shrinks to its correlation:
    # the same at every lag on the left, further at every lag on the right
    for x0, name, corr in ((24, "symmetry", lambda k: 0.6),
                           (192, "AR(1)", lambda k: 0.6 ** k)):
        with f.together():
            f.rect(x0, top, 4 * cell, 4 * cell, rx=3, fill="none", stroke=INK,
                   stroke_width="2")
        for i in range(4):
            for j in range(4):
                k = abs(i - j)
                v = 1.0 if k == 0 else corr(k)
                s = (cell - 6) * math.sqrt(v)
                cx, cy = x0 + j * cell + cell / 2, top + i * cell + cell / 2
                if k == 0:
                    with f.phase(1), f.motion("P", gap=0.08):
                        f.rect(cx - s / 2, cy - s / 2, s, s, fill=INK)
                else:
                    with f.phase(1 + k), f.motion("M", sx=(cell - 6) / s,
                                                  sy=(cell - 6) / s, dur=0.9,
                                                  gap=0.04, origin="50% 50%"):
                        f.rect(cx - s / 2, cy - s / 2, s, s, fill=INK)
        with f.together():
            label(f, x0 + 2 * cell, top - 16, name, size=13)
    with f.together():
        label(f, 24 + 2 * cell, top - 38, "compound", size=13)
    return f


@mass("Restricted Maximum Likelihood", "Two sampling densities of a variance estimate on "
      "one baseline: ML's an outline centred below the true variance, REML's solid and "
      "centred on it")
def reml():
    f = vcard()
    yb = 316
    px = lambda s: 40 + (s - 0.2) * 210
    py = lambda d: yb - d * 92
    ml = lambda s: _npdf(s, 0.80, 0.19)
    re = lambda s: _npdf(s, 1.00, 0.21)
    # the true variance is marked; ML's estimates pile up below it; REML's density
    # starts as ML's and moves over until it is centred on the true value
    pts = [(px(0.25), yb)]
    for i in range(121):
        s = 0.25 + (1.7 - 0.25) * i / 120
        pts.append((px(s), py(re(s))))
    pts.append((px(1.7), yb))
    with f.phase(2), f.motion("M", x=px(0.80) - px(1.0), sx=0.19 / 0.21,
                              sy=0.21 / 0.19, dur=1.5,
                              origin=f"{100 * (1.0 - 0.25) / (1.7 - 0.25):.2f}% 100%"):
        f.polygon(pts, fill=INK, stroke="none")       # mass_kit.density's markup
    with f.phase(1), f.together(), f.motion("D", dur=1.0):
        _curve(f, ml, 0.22, 1.5, px, py, width=2.4, halo=True)
    with f.together():
        baseline(f, px(0.2), px(1.7), yb)
        f.line(px(1.0), yb, px(1.0), yb + 7, cls="", stroke=INK, stroke_width="2")
        label(f, px(1.0), yb + 26, "σ²", size=14)
    with f.phase(1):
        label(f, px(0.80) - 28, py(ml(0.8)) - 12, "ML", anchor="end", size=14)
    with f.phase(2), f.emph(1.2):
        label(f, px(1.0) + 30, py(re(1.0)) - 14, "REML", anchor="start", size=14)
    return f


@mass("Linear Algebra", "A 3 by 2 design matrix X times the 2 by 1 coefficient vector "
      "beta-hat giving the fitted values: the second row of X, all of beta-hat and the "
      "second fitted value 3.5 solid, the rest outlined cells")
def linear_algebra():
    f = vcard()
    cw, ch, top = 44, 44, 160
    X = [("1", "2"), ("1", "5"), ("1", "8")]
    beta = ["1.0", "0.5"]
    yhat = ["2.0", "3.5", "5.0"]
    pick = 1

    def cell(x, y, text, solid):
        if solid:
            f.rect(x + 2, y + 2, cw - 4, ch - 4, rx=3, fill=INK)
        else:
            f.rect(x + 2, y + 2, cw - 4, ch - 4, rx=3, **OUT)
        label(f, x + cw / 2, y + ch / 2 + 6, text, on_ink=solid, size=13)

    # X and beta-hat are given, a row at a time; the second row meets beta-hat
    # and their product, 3.5, leaves beta-hat for the second place of y-hat;
    # the other rows fill in the same way
    x = 30
    x2 = x + 2 * cw + 36
    x3 = x2 + cw + 36
    for i, row in enumerate(X):
        with f.phase(1), f.together():
            for j, v in enumerate(row):
                cell(x + j * cw, top + i * ch, v, i == pick)
    with f.phase(1):
        label(f, x + cw, top - 20, "X", size=16)
    mid = top + 1.5 * ch
    with f.phase(2):
        label(f, x + 2 * cw + 18, mid + 6, "×", size=16)
    by = top + ch / 2
    with f.phase(2), f.together():
        for i, v in enumerate(beta):
            cell(x2, by + i * ch, v, True)
    with f.phase(2):
        label(f, x2 + cw / 2, top - 20, "β̂", size=16)
    with f.phase(3):
        label(f, x2 + cw + 18, mid + 6, "=", size=16)
    for i, v in enumerate(yhat):
        if i == pick:
            with f.phase(3), f.together(), f.motion("M", x=x2 - x3, dur=1.1), \
                    f.emph(1.15):
                cell(x3, top + i * ch, v, True)
        else:
            with f.phase(4), f.together():
                cell(x3, top + i * ch, v, False)
    with f.phase(4):
        label(f, x3 + cw / 2, top - 20, "ŷ", size=16)
    for n, (xm, dims) in enumerate(((x + cw, "3 × 2"), (x2 + cw / 2, "2 × 1"),
                                    (x3 + cw / 2, "3 × 1"))):
        with f.phase((1, 2, 4)[n]):
            label(f, xm, top + 3 * ch + 30, dims, size=12, bold=False)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# Statistical learning
# ═══════════════════════════════════════════════════════════════════════════

@mass("Statistical Learning", "A heavy curve f-hat fitted through solid training points, "
      "judged by the gaps to ringed test points it never saw")
def statistical_learning():
    f = vcard()
    r = _Rand(5)
    true_f = lambda x: 2.2 + 0.55 * x + 1.5 * math.sin(0.85 * x)
    fit = lambda x: 2.35 + 0.53 * x + 1.35 * math.sin(0.85 * x - 0.05)
    px = lambda x: 36 + x * 29
    py = lambda y: 372 - (y - 1.0) * 30
    # the training points are given; f-hat is fitted through them; then test
    # points it never saw arrive, and each gap from the curve to one is measured
    with f.phase(1), f.motion("P", gap=0.07):
        for i in range(14):
            x = 0.5 + i * 0.68 + (r.u() - 0.5) * 0.4
            f.circle(px(x), py(true_f(x) + r.n(0, 0.6)), 5, fill=INK)
    with f.phase(2), f.together(), f.motion("D", dur=1.3):
        _curve(f, fit, 0.2, 9.8, px, py, width=4.5, halo=True)
    for x, e in ((1.0, 1.4), (2.9, -1.4), (5.0, 1.5), (6.9, -1.4), (8.7, -1.4)):
        y = fit(x) + e
        sgn = 1 if e > 0 else -1
        with f.phase(4), f.motion("D", dur=0.5, gap=0.22):
            _line(f, px(x), py(fit(x)) - sgn * 4, px(x), py(y) + sgn * 8, width=2)
        with f.phase(3), f.motion("P", gap=0.18):
            f.circle(px(x), py(y), 7, fill=SURF, stroke=INK, stroke_width="2.4")
    with f.phase(2):
        label(f, px(9.7) + 2, py(fit(9.7)) + 30, "f̂", anchor="start", size=16)
    with f.phase(3):
        label(f, px(5.0), py(fit(5.0) + 1.5) - 16, "test", size=13)
    with f.phase(1):
        label(f, px(2.0), py(1.6), "training", size=13)
    return f


def _field(f):
    f.rect(BX0 + 6, BY0 + 6, BX1 - BX0 - 12, BY1 - BY0 - 12, rx=8, fill="none",
           stroke=INK, stroke_width="1.8")


@mass("Supervised Learning", "Points in two labelled kinds, claim as solid dots and no "
      "claim as rings, on either side of a fitted boundary f-hat")
def supervised_learning():
    f = vcard()
    r = _Rand(11)
    px = lambda x: 40 + x * 28
    py = lambda y: 372 - y * 28
    with f.together():
        _field(f)
    pts = []
    while len(pts) < 26:
        x, y = 0.6 + 8.8 * r.u(), 0.6 + 8.8 * r.u()
        d = y - (0.85 * x + 1.1)
        if abs(d) < 0.55 or (x < 3.2 and y > 8.0) or (x > 6.3 and y < 1.6):
            continue
        if any(math.dist((x, y), (q[0], q[1])) < 0.6 for q in pts):
            continue
        pts.append((x, y, d > 0))
    # every point comes with its recorded response, first the claims, then the
    # no-claims; only then is the boundary f-hat fitted between the two kinds
    with f.phase(3), f.motion("D", dur=1.2), f.emph(1.04):
        _line(f, px(0.2), py(1.27), px(9.8), py(9.43), width=3.5)
    for x, y, pos in pts:
        if pos:
            with f.phase(1), f.motion("P", gap=0.07):
                f.circle(px(x), py(y), 6.5, fill=INK)
        else:
            with f.phase(2), f.motion("P", gap=0.07):
                f.circle(px(x), py(y), 6, fill=SURF, stroke=INK, stroke_width="2.4")
    with f.phase(3):
        label(f, px(9.8) - 10, py(9.43) + 30, "f̂", anchor="start", size=16)
    with f.phase(1):
        label(f, px(0.6), py(9.1), "claim", anchor="start", size=13)
    with f.phase(2):
        label(f, px(9.6), py(0.45), "no claim", anchor="end", size=13)
    return f


@mass("Unsupervised Learning", "The same kind of field with every point a plain solid "
      "dot and no labels at all, and the three groups found among them ringed with "
      "dashed circles")
def unsupervised_learning():
    f = vcard()
    r = _Rand(23)
    px = lambda x: 40 + x * 28
    py = lambda y: 372 - y * 28
    # the points arrive with nothing recorded about them; then the structure is
    # found in them, one group ringed at a time
    with f.together():
        _field(f)
    centres = ((2.8, 7.4), (7.4, 7.2), (5.0, 2.7))
    with f.phase(2), f.motion("P", dur=0.8, gap=0.5):
        for cx, cy in centres:
            f.circle(px(cx), py(cy), 52, **DASH)
    with f.phase(1), f.motion("P", gap=0.06):
        for cx, cy in centres:
            for _ in range(8):
                x, y = cx + r.n(0, 0.62), cy + r.n(0, 0.58)
                f.circle(px(x), py(y), 6, fill=INK)
    return f


@mass("Bootstrap", "One sample of six values as outlined cells, and three resamples "
      "drawn from it with replacement as rows of solid cells, a value often appearing "
      "twice")
def bootstrap():
    f = vcard()
    orig = [1, 2, 3, 4, 5, 6]
    draws = [("*1", [3, 1, 5, 3, 6, 2]), ("*2", [2, 2, 4, 6, 1, 4]),
             ("*3", [5, 3, 3, 1, 6, 6])]
    cw, ch = 40, 34
    x0 = BCX - 3 * cw + 16
    y0 = 92
    # the one sample is given; each resample is filled a cell at a time, every
    # cell a copy that leaves the sample cell holding its value and drops into
    # place, the sample staying whole, so a value can be drawn twice
    with f.phase(1):
        for j, v in enumerate(orig):
            with f.together(), f.motion("F", gap=0.08):
                f.rect(x0 + j * cw + 3, y0, cw - 6, ch, rx=3, **OUT)
                label(f, x0 + j * cw + cw / 2, y0 + ch / 2 + 6, str(v), size=14)
        label(f, x0 - 12, y0 + ch / 2 + 6, "x", anchor="end", size=15)
    with f.phase(2):
        f.arrow(x0 + 3 * cw, y0 + ch + 8, x0 + 3 * cw, y0 + ch + 40, colour=INK,
                width=2.4)
    for i, (name, row) in enumerate(draws):
        y = 184 + i * 62
        with f.phase(3 + i):
            for j, v in enumerate(row):
                with f.together(), f.motion("M", x=(orig.index(v) - j) * cw, y=y0 - y,
                                            dur=0.7, gap=0.2):
                    f.rect(x0 + j * cw + 3, y, cw - 6, ch, rx=3, fill=INK)
                    label(f, x0 + j * cw + cw / 2, y + ch / 2 + 6, str(v), on_ink=True,
                          size=14)
            label(f, x0 - 12, y + ch / 2 + 6, f"x^{{{name}}}", anchor="end", size=15)
    return f


@mass("Regularization", "Three coefficients as bars on a zero line, drawn again at four "
      "penalties lambda = 0, 10, 30, 90 and shrinking toward zero each time: the first "
      "from 1.3 to 0.65 to almost nothing")
def regularization():
    f = vcard()
    zero = 232
    scale = 92
    betas = [1.3, -0.8, 0.5]
    lams = [0, 10, 30, 90]
    gx = [56 + 82 * g for g in range(4)]
    w = 16
    hf = hatch(f)
    # the unpenalized coefficients stand first; then the penalty grows, and each
    # set starts as the set before it and shrinks toward the zero line by the
    # real ratio: 1.3 to 0.65 to 0.325 to 0.13
    for g, (lam, x) in enumerate(zip(lams, gx)):
        k = 10 / (10 + lam)
        grow = k_before / k if g else 1
        k_before = k
        for j, b in enumerate(betas):
            v = b * k
            bx = x - 1.5 * w - 3 + j * (w + 3)
            y = zero - v * scale
            # a bar stays on the zero line while it shrinks
            if g == 0:
                how = f.motion("U" if v >= 0 else "T", dur=0.6, gap=0.2)
            else:
                how = f.motion("M", x=gx[g - 1] - x, sy=grow, dur=1.0, gap=0.06,
                               origin="50% 100%" if v >= 0 else "50% 0")
            with f.phase(1 if g == 0 else 2 + g), how:
                if v >= 0:
                    f.rect(bx, y, w, zero - y, fill=INK)
                else:
                    f.rect(bx, zero, w, y - zero, fill=hf, stroke=INK, stroke_width="2")
        with f.phase(1 if g == 0 else 2 + g):
            label(f, x, 358, str(lam), size=13, bold=False)
    with f.together():
        baseline(f, 26, 334, zero, width=2.4)
    with f.phase(1):
        label(f, gx[0] - w - 3 + w / 2, zero - 1.3 * scale - 10, "1.3", size=13)
    with f.phase(3), f.emph(1.2):
        label(f, gx[1] - w - 3 + w / 2, zero - 0.65 * scale - 10, "0.65", size=13)
    with f.phase(2):
        f.arrow(gx[0] - 20, 384, gx[3] + 26, 384, colour=INK, width=2)
        label(f, gx[3] + 40, 389, "λ", size=15)
    return f
