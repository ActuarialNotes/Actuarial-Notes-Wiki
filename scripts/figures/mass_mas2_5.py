"""Direction A, "Mass": Exam MAS-II figures, set 5 (time series).

One family. A series is the same quarterly loss index throughout
(`figures_exam_mas_ii._index_series`, seed 97, drift 0.9 a quarter, the
seasonal pattern −0.9, 0.4, 1.5, −1.0 × 2.2): solid dots joined by an ink line
over one time baseline. A correlogram is solid bars at each lag with the
significance band dashed. A forecast is the series continuing as outline dots,
its interval an ink bar through each. The worked numbers are the concept
pages' and the old builders' (ρ₁ = −0.52, AR μ = 0.80 at 0.7, MA 48.8 against
50, the AR(1) forecast 61 → 56.6 → 53.96)."""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, vcard, INK, SURF,
                      BX0, BY0, BX1, BY1, BCX, BCY)


# ── the running series (copied from figures_exam_mas_ii.py) ──────────────────
class _Rand:
    def __init__(self, seed: int):
        self.s = seed

    def u(self) -> float:
        self.s = (1103515245 * self.s + 12345) % 2147483648
        return self.s / 2147483648

    def n(self, mu=0.0, sd=1.0) -> float:
        u1, u2 = self.u() + 1e-9, self.u()
        return mu + sd * math.sqrt(-2 * math.log(u1)) * math.cos(2 * math.pi * u2)


_SEASON = [-0.9, 0.4, 1.5, -1.0]


def _index_series(n=40, drift=0.9, seed=97, season=True, noise=1.1):
    r = _Rand(seed)
    out, level = [], 10.0
    for t in range(n):
        level += drift + r.n(0, noise)
        out.append(level + (_SEASON[t % 4] * 2.2 if season else 0.0))
    return out


# ── drawing pieces ───────────────────────────────────────────────────────────
class _Plot:
    """Data → canvas for one panel."""

    def __init__(self, x0, x1, y0, y1, t0, t1, v0, v1):
        self.x0, self.x1, self.y0, self.y1 = x0, x1, y0, y1
        self.t0, self.t1, self.v0, self.v1 = t0, t1, v0, v1

    def px(self, t):
        return self.x0 + (self.x1 - self.x0) * (t - self.t0) / (self.t1 - self.t0)

    def py(self, v):
        return self.y1 - (self.y1 - self.y0) * (v - self.v0) / (self.v1 - self.v0)


def _line(f, x1, y1, x2, y2, width=2.0, dash=None):
    kw = {"stroke_dasharray": dash} if dash else {}
    f.line(x1, y1, x2, y2, cls="", stroke=INK, stroke_width=str(width),
           stroke_linecap="round", **kw)


def _series(f, p, pts, solid=True, r=4.2, width=2.4, dash=None, join=True, gap=None,
            moves=None):
    """Dots joined by an ink line: solid for what was observed, outline dots
    on a dashed line for what is forecast or the second series.

    With `gap` the series plays in through time: the dots land one at a time,
    `gap` seconds apart, as the line sweeps along under them (the sweep eases
    out, so it is given half as long again to keep it from running ahead of
    the dots). `moves` gives a
    dot (by its place in `pts`) a motion of its own, as `f.motion` options."""
    xy = [(p.px(t), p.py(v)) for t, v in pts]
    if join and len(xy) > 1:
        kw = {"stroke_dasharray": dash} if dash else {}
        how = f.motion() if gap is None else \
            f.motion("W", dur=min(2.4, max(0.6, 1.5 * gap * len(xy))), gap=0.0)
        with how:
            f.poly(xy, fill="none", stroke=INK, stroke_width=str(width),
                   stroke_linejoin="round", **kw)
    for i, (x, y) in enumerate(xy):
        if moves and i in moves:
            how = f.motion(**moves[i])
        else:
            how = f.motion() if gap is None else f.motion("P", gap=gap)
        with how:
            if solid:
                f.circle(x, y, r, fill=INK)
            else:
                f.circle(x, y, r, fill=SURF, stroke=INK, stroke_width="2")


def _ticks(f, p, y, ticks):
    """The one baseline with a few short ticks and their names."""
    baseline(f, p.x0 - 8, p.x1 + 8, y)
    for t, lab in ticks:
        x = p.px(t)
        f.line(x, y, x, y + 6, cls="", stroke=INK, stroke_width="2")
        if lab:
            label(f, x, y + 22, lab, size=11, bold=False)


def _grow(f, y_from, y_to, gap=0.09, dur=0.5):
    """A bar grows away from the line it is measured from: up, or down."""
    return f.motion("U" if y_to <= y_from else "T", gap=gap, dur=dur)


def _bar(f, x, y_from, y_to, w, solid=True, dash=None):
    y, h = min(y_from, y_to), abs(y_to - y_from)
    if solid:
        f.rect(x - w / 2, y, w, max(h, 2), fill=INK)
    else:
        kw = {"stroke_dasharray": dash} if dash else {}
        f.rect(x - w / 2, y, w, max(h, 2), fill="none", stroke=INK, stroke_width="2", **kw)


def _interval(f, x, y_lo, y_hi, cap=6):
    """A forecast interval: an ink bar with caps. It opens out from the
    forecast at its middle, and the caps close it."""
    with f.motion("U", origin="50% 50%", dur=0.4, gap=0.14):
        _line(f, x, y_lo, x, y_hi, width=2.4)
    with f.motion("F", gap=0.0):
        _line(f, x - cap, y_lo, x + cap, y_lo, width=2.4)
    with f.motion("F", gap=0.1):
        _line(f, x - cap, y_hi, x + cap, y_hi, width=2.4)


def _now(f, x, y0, y1):
    _line(f, x, y0, x, y1, width=2, dash="4 4")
    label(f, x, y0 - 8, "now", size=11)


# ── the series ───────────────────────────────────────────────────────────────

@mass("Time Series", "Twenty quarters of the loss index as solid dots joined by an ink "
      "line, climbing year by year with the same rise and dip inside each year")
def time_series():
    f = vcard()
    ys = _index_series(20)
    p = _Plot(BX0 + 22, BX1 - 14, BY0 + 30, BY1 - 56, 0, 19, 8, 37)
    # the quarters are laid out; the observations arrive one quarter at a time,
    # in order, and one of them is named
    with f.phase(1):
        _series(f, p, list(enumerate(ys)), r=5, gap=0.08)
    yb = BY1 - 36
    with f.together():
        _ticks(f, p, yb, [(t, "") for t in range(20)])
        for yr in range(5):
            label(f, (p.px(4 * yr) + p.px(4 * yr + 3)) / 2, yb + 22, f"year {yr + 1}",
                  size=11, bold=False)
    with f.phase(2):
        label(f, p.px(18), p.py(ys[18]) - 16, "x_t", size=15)
    return f


@mass("Stationarity", "A stationary series as solid dots moving about its mean inside "
      "two fixed dashed lines, and a random walk from the same start as outline dots "
      "wandering out through them")
def stationarity():
    f = vcard()
    r = _Rand(90)
    stat, walk, a, b = [], [], 0.0, 0.0
    for _ in range(24):
        a = 0.55 * a + r.n(0, 1)
        stat.append(a)
    for _ in range(24):
        b += r.n(0, 1)
        walk.append(b)
    lo, hi = min(stat + walk), max(stat + walk)
    p = _Plot(BX0 + 16, BX1 - 14, BY0 + 34, BY1 - 64, 0, 23, lo - 0.6, hi + 0.6)
    band = 2 / math.sqrt(1 - 0.55 ** 2)
    # two fixed lines; the stationary series runs its length between them; then
    # the random walk sets off from the same start and wanders out through them
    with f.together():
        for v in (band, -band):
            _line(f, p.x0 - 6, p.py(v), p.x1 + 6, p.py(v), width=2, dash="6 5")
    with f.phase(2):
        _series(f, p, list(enumerate(walk)), solid=False, r=4, width=2, gap=0.065)
    with f.phase(1):
        _series(f, p, list(enumerate(stat)), r=4.4, gap=0.065)
    with f.together():
        _ticks(f, p, BY1 - 14, [(0, ""), (23, "")])
    with f.phase(2):
        label(f, p.px(23), p.py(walk[-1]) - 16, "random walk", anchor="end", size=12)
    with f.phase(1):
        label(f, BX1 - 14, p.py(-band) + 24, "stationary", anchor="end", size=12)
    return f


@mass("White Noise", "Twenty-four uncorrelated draws as solid dots jumping about a zero "
      "line with the same spread throughout, inside the dashed ±1.96σ lines")
def white_noise():
    f = vcard()
    r = _Rand(17)
    ys = [max(-2.4, min(2.4, r.n(0, 1))) for _ in range(24)]
    p = _Plot(BX0 + 40, BX1 - 12, BY0 + 30, BY1 - 34, 0, 23, -3.0, 3.0)
    # the zero line and the ±2σ lines are fixed; the draws land one at a time,
    # each wherever it falls, never settling into a pattern or a wider spread
    with f.together():
        for v in (1.96, -1.96):
            _line(f, p.x0 - 4, p.py(v), p.x1 + 4, p.py(v), width=2, dash="6 5")
        _line(f, p.x0 - 8, p.py(0), p.x1 + 8, p.py(0), width=2)
    with f.phase(1):
        _series(f, p, list(enumerate(ys)), r=4.4, width=2, gap=0.07)
    with f.together():
        label(f, p.x0 - 12, p.py(0) + 6, "0", anchor="end", size=13)
        label(f, p.x0 - 12, p.py(1.96) + 6, "2σ", anchor="end", size=13)
        label(f, p.x0 - 12, p.py(-1.96) + 6, "−2σ", anchor="end", size=13)
    return f


@mass("Random Walk", "A random walk from 100 as solid dots up to now, then its forecast "
      "flat at the last value as outline dots, each with an interval that widens with "
      "the square root of the horizon")
def random_walk():
    f = vcard()
    r = _Rand(29)
    ys, y = [100.0], 100.0
    for _ in range(13):
        y += r.n(0, 2)
        ys.append(y)
    last = ys[-1]
    p = _Plot(BX0 + 16, BX1 - 14, BY0 + 50, BY1 - 40, 0, 21, last - 14, last + 14)
    # the walk steps from 100 up to now; the forecast runs on flat at the last
    # value; then the interval opens about each forecast, wider at every step
    with f.phase(1):
        _series(f, p, list(enumerate(ys)), r=4.4, gap=0.09)
    nt = len(ys) - 1
    fut = [(nt + h, last) for h in range(1, 8)]
    with f.phase(4):
        for t, v in fut:
            sd = 2 * math.sqrt(t - nt)
            _interval(f, p.px(t), p.py(v - 1.96 * sd), p.py(v + 1.96 * sd), cap=5)
    with f.phase(3):
        _series(f, p, [(nt, last)] + fut, solid=False, r=4.2, width=2, dash="5 4", gap=0.12)
    with f.phase(2), f.together():
        f.circle(p.px(nt), p.py(last), 4.4, fill=INK)
        _now(f, p.px(nt), BY0 + 24, BY1 - 24)
    with f.together():
        _ticks(f, p, BY1 - 24, [(0, "0"), (nt, ""), (21, "")])
        label(f, p.px(0), p.py(100) - 16, "x₀ = 100", anchor="start", size=12)
    with f.phase(4), f.emph(1.2):
        label(f, p.px(nt + 7), p.py(last + 1.96 * 2 * math.sqrt(7)) - 14, "σ√h", anchor="end", size=14)
    return f


@mass("Differencing", "The loss index without its season as a staircase whose solid "
      "risers are its quarter-on-quarter changes; below, the same risers set down on one "
      "line, level with each other")
def differencing():
    f = vcard()
    ys = _index_series(n=12, season=False, seed=89, noise=0.55)
    n = len(ys)
    p = _Plot(BX0 + 26, BX1 - 14, BY0 + 26, BY0 + 196, 0, n - 1, ys[0] - 0.5, ys[-1] + 0.5)
    w = (p.px(1) - p.px(0)) * 0.42
    yb = BY1 - 40
    s = (p.py(0) - p.py(1)) * 2.6          # the lower panel's scale, px per unit
    # the climbing series; the rise from each quarter to the next is marked as a
    # riser; each riser then drops out of the staircase onto one line (drawn 2.6
    # times as tall there), where they stand level about their mean
    for t in range(1, n):
        x = p.px(t)
        rise = p.py(ys[t - 1]) - p.py(ys[t])
        with f.phase(2), f.motion("U", dur=0.4, gap=0.09):
            f.rect(x - w / 2, p.py(ys[t]), w, rise, fill=INK)
        with f.phase(2), f.motion("D", dur=0.3, gap=0.07):
            _line(f, p.px(t - 1), p.py(ys[t - 1]), x - w / 2, p.py(ys[t - 1]), width=2)
        d = ys[t] - ys[t - 1]
        low = max(d, 0.05) * s
        with f.phase(3), f.motion("M", y=p.py(ys[t - 1]) - yb, sy=rise / low, dur=0.8, gap=0.13):
            f.rect(x - w / 2, yb - low, w, low, fill=INK)
    with f.phase(1):
        _series(f, p, list(enumerate(ys)), r=4.2, join=False, gap=0.06)
    baseline(f, p.x0 - 8, p.x1 + 8, yb)
    mean = (ys[-1] - ys[0]) / (n - 1)
    with f.phase(4):
        _line(f, p.x0 - 8, yb - mean * s, p.x1 + 8, yb - mean * s, width=2, dash="6 5")
    with f.phase(1):
        label(f, p.px(n - 1), p.py(ys[-1]) - 16, "x_t", anchor="end", size=15)
    with f.phase(4), f.emph(1.2):
        label(f, p.x0 - 8, yb - mean * s - 30, "∇x_t", anchor="start", size=15)
    return f


# ── correlograms ─────────────────────────────────────────────────────────────

def _corr(f, vals, n, lo, hi, x0=BX0 + 44, solid=True, off=0.0, w=13, p=None, gap=0.16):
    """One bar a lag, in lag order, each growing off the zero line."""
    if p is None:
        p = _Plot(x0, BX1 - 14, BY0 + 30, BY1 - 50, 0.4, len(vals) + 0.6, lo, hi)
    for k, v in enumerate(vals, start=1):
        with _grow(f, p.py(0), p.py(v), gap=gap):
            _bar(f, p.px(k + off), p.py(0), p.py(v), w, solid=solid)
    return p


def _band(f, p, n):
    b = 1.96 / math.sqrt(n)
    for v in (b, -b):
        _line(f, p.x0, p.py(v), p.x1, p.py(v), width=2, dash="6 5")
    _line(f, p.x0 - 6, p.py(0), p.x1 + 4, p.py(0), width=2)
    return b


@mass("Autocorrelation Function", "The correlogram of the differenced index: a solid bar "
      "at each lag 1 to 10, one large negative bar at lag 1 and every later lag inside "
      "the dashed ±1.96/√n band")
def acf():
    f = vcard()
    ac = [-0.52, 0.06, -0.04, 0.09, -0.03, 0.05, 0.02, -0.06, 0.04, 0.01]
    p = _Plot(BX0 + 44, BX1 - 14, BY0 + 40, BY1 - 50, 0.4, 10.6, -0.7, 0.5)
    # the band a correlation must leave to count is there first; the bars grow
    # off zero lag by lag; only lag 1 breaks out, and it is named
    with f.together():
        _band(f, p, 144)
    with f.phase(1):
        _corr(f, ac, 144, -0.7, 0.5, p=p, w=14, gap=0.2)
    with f.together():
        for t in (-0.5, 0, 0.5):
            label(f, p.x0 - 10, p.py(t) + 5, "−0.5" if t < 0 else f"{t:g}", anchor="end",
                  size=11, bold=False)
    with f.phase(2), f.emph(1.2):
        label(f, p.px(1) + 14, p.py(-0.52) + 6, "ρ₁ = −0.52", anchor="start", size=13)
    with f.together():
        label(f, p.x1, p.py(0.163) - 10, "±1.96/√n", anchor="end", size=12)
        for k in (1, 5, 10):
            label(f, p.px(k), BY1 - 22, str(k), size=11, bold=False)
        label(f, BCX + 10, BY1 - 2, "lag k", size=12)
    return f


@mass("Partial Autocorrelation Function", "An AR(1) with coefficient 0.71: its ACF as "
      "outline bars tailing off lag by lag, its PACF as solid bars cutting off after lag "
      "1, the significance band dashed")
def pacf():
    f = vcard()
    phi = 0.71
    ac = [phi ** k for k in range(1, 9)]
    pac = [0.71, -0.05, 0.08, 0.02, -0.03, 0.05, -0.01, 0.03]
    p = _Plot(BX0 + 40, BX1 - 14, BY0 + 40, BY1 - 54, 0.4, 8.6, -0.25, 0.8)
    # the band first; the ACF's bars tail off lag by lag; then the PACF over the
    # same lags: one bar at lag 1 and nothing after it leaves the band
    with f.together():
        _band(f, p, 100)
    with f.phase(1):
        _corr(f, ac, 100, 0, 0, p=p, solid=False, off=-0.18, w=11, gap=0.16)
    with f.phase(2):
        _corr(f, pac, 100, 0, 0, p=p, solid=True, off=0.18, w=11, gap=0.16)
    with f.together():
        for t in (0, 0.5):
            label(f, p.x0 - 10, p.py(t) + 5, f"{t:g}", anchor="end", size=11, bold=False)
    with f.phase(1):
        label(f, p.px(3 - 0.18), p.py(ac[2]) - 10, "ACF", size=13)
    with f.phase(2), f.emph(1.2):
        label(f, p.px(1.18) + 10, p.py(0.71) + 8, "PACF", anchor="start", size=13)
    with f.together():
        for k in range(1, 9):
            label(f, p.px(k), BY1 - 26, str(k), size=11, bold=False)
        label(f, BCX + 10, BY1 - 4, "lag k", size=12)
    return f


# ── models ───────────────────────────────────────────────────────────────────

@mass("Autoregressive Model", "An AR(1) with mean 0.80: the series as solid dots up to "
      "now, then each forecast's gap from the mean drawn as a bar 0.7 times the one "
      "before it, shrinking back to the dashed mean line")
def autoregressive_model():
    f = vcard()
    r = _Rand(83)
    mu, phi = 0.80, 0.70
    ys, y = [], 0.92
    for _ in range(12):
        y = mu + phi * (y - mu) + r.n(0, 0.05)
        ys.append(y)
    ys[-1] = 0.92
    p = _Plot(BX0 + 14, BX1 - 14, BY0 + 40, BY1 - 40, 0, 19, 0.66, 0.98)
    nt = len(ys) - 1
    # the series runs about its mean up to now; its gap from the mean today is
    # marked; each forecast's gap is the one before it, moved on a step and
    # shrunk to 0.7 of its height, so the gaps die away onto the mean
    with f.together():
        _line(f, p.x0 - 6, p.py(mu), p.x1 + 6, p.py(mu), width=2, dash="6 5")
    w = (p.px(1) - p.px(0)) * 0.5
    with f.phase(2), _grow(f, p.py(mu), p.py(0.92)):
        _bar(f, p.px(nt), p.py(mu), p.py(0.92), w)
    with f.phase(4), f.motion("M", x=p.px(0) - p.px(1), sy=1 / phi, dur=0.7, gap=0.32):
        for h in range(1, 8):
            v = mu + phi ** h * (0.92 - mu)
            _bar(f, p.px(nt + h), p.py(mu), p.py(v), w, solid=False)
    with f.phase(1):
        _series(f, p, list(enumerate(ys)), r=4.4, gap=0.09)
    with f.phase(2):
        _now(f, p.px(nt), BY0 + 30, BY1 - 26)
    with f.together():
        _ticks(f, p, BY1 - 26, [(0, ""), (nt, ""), (19, "")])
    with f.phase(3), f.emph(1.2):
        label(f, p.px(nt + 1.6), p.py(0.92) - 4, "× 0.7", anchor="start", size=13)
    with f.together():
        label(f, p.x1, p.py(mu) + 26, "μ = 0.80", anchor="end", size=13)
    return f


@mass("Moving Average Model", "An MA(1) around its dashed mean of 50: the series as "
      "solid dots, the latest shock of −3 as a solid bar off the mean, and the forecast "
      "as outline dots moving once, to 48.8, then sitting on the mean")
def moving_average_model():
    f = vcard()
    r = _Rand(89)
    eps = [r.n(0, 2.2) for _ in range(14)]
    eps[13] = -3.0
    ys = [50 + eps[t] + 0.4 * eps[t - 1] for t in range(1, 14)]
    p = _Plot(BX0 + 64, BX1 - 14, BY0 + 40, BY1 - 40, 0, 17, 41, 59)
    nt = len(ys) - 1
    # the series about its mean up to now; the latest shock drops off the mean;
    # the one-step forecast comes off the end of that shock, carried a step on
    # and cut to 0.4 of it (48.8); every later forecast sits on the mean
    with f.together():
        _line(f, p.x0 - 6, p.py(50), p.x1 + 6, p.py(50), width=2, dash="6 5")
    w = (p.px(1) - p.px(0)) * 0.5
    with f.phase(2), f.motion("T", dur=0.6):
        f.rect(p.px(nt) - w / 2, p.py(50), w, p.py(47) - p.py(50), fill=hatch(f),
               stroke=INK, stroke_width="2")
    with f.phase(1):
        _series(f, p, list(enumerate(ys)), r=4.4, gap=0.09)
    fut = [(nt + 1, 48.8)] + [(nt + h, 50.0) for h in range(2, 8)]
    step = {"kind": "M", "x": p.px(0) - p.px(1), "y": p.py(47) - p.py(48.8),
            "origin": "50% 50%", "dur": 0.9, "gap": 0.5}
    with f.phase(3):
        _series(f, p, [(nt, ys[-1])] + fut, solid=False, r=4.6, width=2, dash="5 4",
                gap=0.16, moves={1: step})
    with f.phase(2), f.together():
        f.circle(p.px(nt), p.py(ys[-1]), 4.4, fill=INK)
        _now(f, p.px(nt), BY0 + 30, BY1 - 26)
    with f.together():
        _ticks(f, p, BY1 - 26, [(0, ""), (nt, ""), (17, "")])
    with f.phase(3), f.emph(1.2):
        label(f, p.px(nt + 1) + 2, p.py(48.8) + 30, "48.8", anchor="start", size=13)
    with f.phase(2):
        label(f, p.px(nt) - 12, p.py(47) + 34, "ŵ = −3", anchor="end", size=13)
    with f.together():
        label(f, p.x0 - 14, p.py(50) + 6, "μ = 50", anchor="end", size=13)
    return f


@mass("ARIMA", "The current value of the differenced series as a solid disc fed by "
      "arrows from its own past values (AR) and from past shocks (MA), the row of "
      "values framed as the d-th difference (I)")
def arima():
    f = vcard()
    xs = [100, 196, 292]
    yy, ye, ry, re_ = 186, 318, 21, 16
    # the past values of the differenced series, framed (I), with the place at
    # time t still empty; its own past feeds it (AR); the shocks feed it (MA);
    # and the value at t lands
    with f.phase(1):
        f.rect(xs[0] - 36, yy - 34, xs[-1] - xs[0] + 72, 68, rx=34, fill="none",
               stroke=INK, stroke_width="2", stroke_dasharray="6 5")
    # AR: the series' own past
    q = lambda t: ((1 - t) ** 2 * xs[0] + 2 * t * (1 - t) * xs[1] + t * t * xs[2],
                   (1 - t) ** 2 * (yy - ry) + 2 * t * (1 - t) * (yy - 104) + t * t * (yy - ry))
    with f.phase(2):
        f.arrow(xs[1] + ry + 3, yy, xs[2] - ry - 4, yy, colour=INK, width=2.4)
        with f.motion("D", dur=0.7, gap=0.6):
            f.poly([q(i / 40) for i in range(36)], fill="none", stroke=INK, stroke_width="2.4")
        f.arrow(*q(0.86), *q(0.975), colour=INK, width=2.4)
    # MA: past and present shocks
    with f.phase(4):
        f.arrow(xs[1] + 12, ye - 12, xs[2] - 16, yy + 16, colour=INK, width=2.4)
        f.arrow(xs[2], ye - re_ - 3, xs[2], yy + ry + 4, colour=INK, width=2.4)
    for x in xs:
        if x == xs[2]:
            with f.phase(5), f.emph(1.15), f.motion("S"):
                f.circle(x, yy, ry, fill=INK)
        else:
            with f.phase(1):
                f.circle(x, yy, ry, fill=SURF, stroke=INK, stroke_width="2.4")
        with f.phase(3):
            f.circle(x, ye, re_, fill=SURF, stroke=INK, stroke_width="2", stroke_dasharray="4 3")
    with f.together():
        for x, lab in zip(xs, ("t − 2", "t − 1", "t")):
            label(f, x, ye + 40, lab, size=12, bold=False)
    with f.phase(1):
        label(f, BX0 + 2, yy - 42, "∇ᵈx", anchor="start", size=15)
    with f.phase(3):
        label(f, BX0 + 4, ye + 6, "w", anchor="start", size=15)
    with f.phase(2):
        label(f, xs[1], yy - 84, "AR(p)", size=14)
    with f.phase(4):
        label(f, xs[2] - 34, (yy + ye) / 2 + 26, "MA(q)", anchor="end", size=14)
    with f.phase(1):
        label(f, (xs[0] + xs[1]) / 2, yy + 62, "I(d)", size=14)
    return f


# ── trend and season ─────────────────────────────────────────────────────────

@mass("Seasonality", "Sixteen quarters of the loss index with the third quarter of "
      "every year a large solid dot at the top of each rise, the same pattern repeating "
      "every s = 4 quarters")
def seasonality():
    f = vcard()
    ys = _index_series(16)
    p = _Plot(BX0 + 18, BX1 - 14, BY0 + 56, BY1 - 56, 0, 15, 8, 32)
    # the series runs through four years; the third quarter of each year is
    # picked out, one year after another; the distance from one to the next is 4
    with f.phase(1):
        _series(f, p, list(enumerate(ys)), solid=False, r=4.2, gap=0.1)
    with f.phase(2):
        for t in range(2, 16, 4):
            with f.motion("S", dur=0.45, gap=0.1):
                f.circle(p.px(t), p.py(ys[t]), 7.5, fill=INK)
            with f.motion("F", gap=0.3):
                label(f, p.px(t), p.py(ys[t]) - 16, "Q3", size=12)
    yb = BY1 - 36
    with f.together():
        _ticks(f, p, yb, [(t, "") for t in range(16)])
        for yr in range(4):
            label(f, (p.px(4 * yr) + p.px(4 * yr + 3)) / 2, yb + 22, f"year {yr + 1}",
                  size=11, bold=False)
    # s = 4 between two peaks
    ya = BY0 + 10
    x1, x2 = p.px(2), p.px(6)
    with f.phase(3):
        with f.motion("D", dur=0.7, gap=0.0):
            _line(f, x1, ya + 10, x2, ya + 10, width=2)
        with f.motion("F", gap=0.6):
            _line(f, x1, ya + 4, x1, ya + 16, width=2)
        with f.motion("F", gap=0.2):
            _line(f, x2, ya + 4, x2, ya + 16, width=2)
        with f.emph(1.2):
            label(f, (x1 + x2) / 2, ya + 2, "s = 4", size=13)
    return f


@mass("Deterministic and Stochastic Trend", "Two series along the same dashed trend line "
      "hit by the same shock: the deterministic one as solid dots returning to the "
      "line, the stochastic one as outline dots shifted up for good")
def det_stoch_trend():
    f = vcard()
    r = _Rand(165)
    n, ts = 24, 9
    det, sto, z, y = [], [], 0.0, 0.0
    for t in range(n):
        shock = 7.0 if t == ts else 0.0
        z = 0.45 * z + r.n(0, 0.6) + shock
        det.append(4 + 0.9 * t + z)
        y += 0.9 + r.n(0, 0.6) + shock
        sto.append(4 + y)
    lo, hi = min(det + sto), max(det + sto)
    p = _Plot(BX0 + 14, BX1 - 14, BY0 + 34, BY1 - 40, 0, n - 1, lo - 1, hi + 1)
    # the trend line, and the quarter the shock will hit; the deterministic
    # series runs along the line, jumps at the shock and comes back to it; the
    # stochastic one takes the same jump and never gives it back
    with f.together():
        _line(f, p.px(0), p.py(4), p.px(n - 1), p.py(4 + 0.9 * (n - 1)), width=2, dash="7 5")
    with f.phase(3):
        _series(f, p, list(enumerate(sto)), solid=False, r=4, width=2, gap=0.065)
    with f.phase(2):
        _series(f, p, list(enumerate(det)), r=4.4, gap=0.065)
    with f.together():
        _ticks(f, p, BY1 - 24, [(0, ""), (n - 1, "")])
    xs_ = p.px(ts)
    with f.phase(1):
        f.arrow(xs_, BY0 + 30, xs_, min(p.py(det[ts]), p.py(sto[ts])) - 10, colour=INK, width=2.4)
        label(f, xs_, BY0 + 20, "shock", size=12)
    with f.phase(3):
        label(f, p.px(n - 1), p.py(sto[-1]) - 16, "stochastic", anchor="end", size=12)
    with f.phase(2):
        label(f, p.px(n - 1), p.py(4 + 0.9 * (n - 1)) + 96, "deterministic", anchor="end", size=12)
    return f


@mass("Time Series Decomposition", "Sixteen quarters of the loss index stacked over its "
      "three pieces: the trend as a line, the seasonal effect as solid bars repeating "
      "every year, and the small remainder as outline bars")
def decomposition():
    f = vcard()
    n = 16
    ys = _index_series(n)
    season = [_SEASON[t % 4] * 2.2 for t in range(n)]
    des = [a - b for a, b in zip(ys, season)]
    tm = (n - 1) / 2
    mx = sum(des) / n
    b1 = sum((t - tm) * (v - mx) for t, v in enumerate(des)) / sum((t - tm) ** 2 for t in range(n))
    trend = [mx + b1 * (t - tm) for t in range(n)]
    rem = [d - m for d, m in zip(des, trend)]
    x0, x1 = BX0 + 18, BX1 - 14
    s = 3.0                                     # px per index point, every row
    w = (x1 - x0) / (n - 1) * 0.5
    pt = lambda t: x0 + (x1 - x0) * t / (n - 1)

    # the series
    y_lo = BY0 + 104
    p = _Plot(x0, x1, y_lo - (max(ys) - min(ys)) * s, y_lo, 0, n - 1, min(ys), max(ys))
    # the whole series first; then what it is made of, taken out one piece at a
    # time: the straight trend, the pattern that repeats each year, what is left
    with f.phase(1):
        _series(f, p, list(enumerate(ys)), r=4, gap=0.07)
        label(f, BX0 + 2, BY0 + 8, "series", anchor="start", size=11)
    # trend
    yt = BY0 + 194
    pt_ = _Plot(x0, x1, yt - (max(trend) - min(trend)) * s, yt, 0, n - 1, min(trend), max(trend))
    with f.phase(2):
        with f.motion("D", dur=0.9):
            _line(f, pt_.px(0), pt_.py(trend[0]), pt_.px(n - 1), pt_.py(trend[-1]), width=3.4)
        label(f, BX0 + 2, BY0 + 132, "trend", anchor="start", size=11)
    # seasonal
    ys0 = BY0 + 248
    with f.phase(3):
        with f.together():
            label(f, BX0 + 2, BY0 + 216, "seasonal", anchor="start", size=11)
            _line(f, x0 - 8, ys0, x1 + 8, ys0, width=2)
        for t in range(n):
            with _grow(f, ys0, ys0 - season[t] * s * 1.6, gap=0.08, dur=0.4):
                _bar(f, pt(t), ys0, ys0 - season[t] * s * 1.6, w)
    # remainder
    yr0 = BY1 - 20
    with f.phase(4):
        with f.together():
            label(f, BX0 + 2, BY0 + 290, "remainder", anchor="start", size=11)
            _line(f, x0 - 8, yr0, x1 + 8, yr0, width=2)
        for t in range(n):
            with _grow(f, yr0, yr0 - rem[t] * s * 1.6, gap=0.06, dur=0.4):
                _bar(f, pt(t), yr0, yr0 - rem[t] * s * 1.6, w, solid=False)
    return f


@mass("Exponential Smoothing", "The last ten quarters of the loss index as solid dots, "
      "and under each the weight it gets in the smoothed value as a solid bar, 0.3 on "
      "the newest and 0.7 times less on each step back")
def exponential_smoothing():
    f = vcard()
    ys = _index_series(20)[10:]
    n = len(ys)
    p = _Plot(BX0 + 18, BX1 - 14, BY0 + 30, BY0 + 160, 0, n - 1, min(ys) - 1, max(ys) + 1)
    # the observations; the newest gets a weight of 0.3; then, stepping back a
    # quarter at a time, each weight is the one after it moved back a step and
    # shrunk to 0.7 of its height
    with f.phase(1):
        _series(f, p, list(enumerate(ys)), r=4.4, gap=0.09)
    yb = BY1 - 40
    s = 400                                      # px per unit of weight
    w = (p.px(1) - p.px(0)) * 0.55
    for j in range(n):
        t = n - 1 - j
        if j == 0:
            how = f.motion("U", dur=0.6)
        else:
            how = f.motion("M", x=p.px(1) - p.px(0), sy=1 / 0.7, dur=0.7, gap=0.26)
        with f.phase(min(j + 2, 4)), how:
            _bar(f, p.px(t), yb, yb - 0.3 * 0.7 ** j * s, w)
    with f.together():
        baseline(f, p.x0 - 10, p.x1 + 10, yb)
    with f.phase(2):
        label(f, p.px(n - 1), yb - 0.3 * s - 10, "0.3", size=13)
    with f.phase(3):
        label(f, p.px(n - 2), yb - 0.21 * s - 10, "0.21", size=13)
    with f.together():
        for j, lab in ((0, "t"), (3, "t − 3"), (6, "t − 6"), (9, "t − 9")):
            label(f, p.px(n - 1 - j), yb + 22, lab, size=11, bold=False)
        label(f, p.x0 - 2, yb - 62, "weight", anchor="start", size=12)
    return f


@mass("Time Series Forecast", "An AR(1) series as solid dots up to its last value of 61, "
      "then the forecast as outline dots easing back to the mean of 50 (56.6, then "
      "53.96), each with an interval that widens and then levels off")
def ts_forecast():
    f = vcard()
    r = _Rand(113)
    mu, phi, sig = 50.0, 0.6, 4.0
    ys, y = [], 61.0
    for _ in range(12):
        y = mu + phi * (y - mu) + r.n(0, sig)
        ys.append(y)
    ys[-1] = 61.0
    p = _Plot(BX0 + 64, BX1 - 14, BY0 + 34, BY1 - 40, 0, 18, 34, 70)
    nt = len(ys) - 1
    # what was observed, ending at 61; each forecast steps on from the one before
    # it, part of the way back to the mean; then the interval opens about each,
    # widening at first and then levelling off
    with f.together():
        _line(f, p.x0 - 6, p.py(mu), p.x1 + 6, p.py(mu), width=2, dash="6 5")
    var = lambda h: sig ** 2 * sum(phi ** (2 * j) for j in range(h))
    fut = [(nt + h, mu + phi ** h * (61 - mu)) for h in range(1, 8)]
    with f.phase(4):
        for t, v in fut:
            e = 1.96 * math.sqrt(var(t - nt))
            _interval(f, p.px(t), p.py(v - e), p.py(v + e), cap=5)
    with f.phase(1):
        _series(f, p, list(enumerate(ys)), r=4.4, gap=0.09)
    path = [(nt, 61.0)] + fut
    steps = {i: {"kind": "M", "x": p.px(0) - p.px(1),
                 "y": p.py(path[i - 1][1]) - p.py(path[i][1]),
                 "origin": "50% 50%", "dur": 0.5, "gap": 0.22}
             for i in range(1, len(path))}
    with f.phase(3):
        _series(f, p, path, solid=False, r=4.6, width=2, dash="5 4", gap=0.22, moves=steps)
    with f.phase(2), f.together():
        f.circle(p.px(nt), p.py(61), 4.4, fill=INK)
        _now(f, p.px(nt), BY0 + 26, BY1 - 26)
    with f.together():
        _ticks(f, p, BY1 - 26, [(0, ""), (nt, ""), (18, "")])
    with f.phase(1):
        label(f, p.px(nt) - 10, p.py(61) - 4, "61", anchor="end", size=13)
    e2 = 1.96 * math.sqrt(var(2))
    with f.phase(3):
        label(f, p.px(nt + 2), p.py(36.5), "53.96", size=13)
    with f.together():
        label(f, p.x0 - 14, p.py(mu) + 6, "μ = 50", anchor="end", size=13)
    return f
