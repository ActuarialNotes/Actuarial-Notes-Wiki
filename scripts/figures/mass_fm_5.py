"""Direction A, "Mass": Exam FM, set 5 — duration, the term structure and
immunization.

Three families share one set of objects.

* **The beam.** Duration is a balance point. The time axis is a beam, each
  cash flow's present value a solid bar standing on its date, and a solid
  fulcrum sits where they balance (Exam P's Expected Value, moved onto time).
  Duration, Macaulay Duration and Portfolio are beams; so is every immunization
  page, where what is owed (the liability) is hatched and stands on the
  fulcrum, and the assets are solid bars balanced around its date.
* **The price–yield curve.** Modified Duration, the linear approximation and
  Convexity draw the 1,000 par bond's price against its yield: the curve as an
  ink line, the tangent at 5%, and the part the concept is about solid.
* **Spans.** A spot rate is the rate for a whole span from now to n, drawn as a
  solid bar along time; a forward rate is the solid piece one span adds to the
  one before.

Numbers are the existing builders' (scripts/figures_exam_fm.py) and the
concept pages' worked examples. Interest added on top of a value would be
solid; only what is owed or taken off is hatched.
"""
from __future__ import annotations

import math
from contextlib import nullcontext

from mass_kit import (mass, label, hatch, baseline, density, disc, square,  # noqa: F401
                      knockout_lines, vcard, time_axis, payment, carry,
                      INK, GREY, DIM, SURF, SOFT, EDGE,
                      BX0, BY0, BX1, BY1, BCX, BCY)

OUT = dict(fill="none", stroke=INK, stroke_width="2")

# ── the running bond: 1,000 par, 5% annual coupons, 10 years ─────────────────
BOND_F = BOND_C = 1000.0
BOND_R = 0.05
BOND_N = 10


def _ann_imm(n, i):
    return (1 - (1 + i) ** -n) / i


def _bond_price(j, n=BOND_N):
    return BOND_F * BOND_R * _ann_imm(n, j) + BOND_C * (1 + j) ** -n


def _flows(n=BOND_N):
    return [(t, BOND_F * BOND_R + (BOND_C if t == n else 0.0)) for t in range(1, n + 1)]


def _macaulay(j, n=BOND_N):
    pv = [(t, c * (1 + j) ** -t) for t, c in _flows(n)]
    total = sum(v for _, v in pv)
    return sum(t * v for t, v in pv) / total, total


# ── the beam ─────────────────────────────────────────────────────────────────
def _beam(f, x0, x1, y):
    f.line(x0, y, x1, y, cls="", stroke=INK, stroke_width="4", stroke_linecap="round")


def _fulcrum(f, x, y, text=None, half=18, size=15, frm=None, ph=None, emph=True):
    """The balance point. In a story it is step `ph`: it starts at `frm`, where
    the weights before the last one balanced, and slides to its place while the
    last weight rises (`SLIDE`); its number is named in the step after."""
    if ph is None:
        f.polygon([(x, y + 3), (x - half, y + 38), (x + half, y + 38)], fill=INK)
        if text:
            label(f, x, y + 60, text, size=size)
        return
    with f.phase(ph), f.motion("M", x=frm - x, dur=SLIDE["dur"]):
        f.polygon([(x, y + 3), (x - half, y + 38), (x + half, y + 38)], fill=INK)
    if text:
        with f.phase(ph + 1), (f.emph(1.2) if emph else nullcontext()):
            label(f, x, y + 60, text, size=size)


# the last weight rises as the fulcrum slides: same length, started together
SLIDE = dict(dur=1.2, gap=0)


def _balance(weights):
    """Where (place, weight) pairs balance."""
    return sum(t * v for t, v in weights) / sum(v for _, v in weights)


def _tick(f, x, y, s, size=12):
    f.line(x, y, x, y + 7, cls="", stroke=INK, stroke_width="2")
    label(f, x, y + 24, s, size=size, bold=False)


def _bar(f, x, y, h, w, owed=False):
    """A present value standing on the beam: solid, or hatched if it is owed."""
    if owed:
        f.rect(x - w / 2, y - 2 - h, w, h, fill=hatch(f), stroke=INK, stroke_width="2")
    else:
        f.rect(x - w / 2, y - 2 - h, w, h, fill=INK)


# ═══════════════════════════════════════════════════════════════════════════
# Duration

@mass("Duration", "The present values of the 1,000 par bond's ten cash flows standing as "
      "solid bars on a time beam, nine small coupons and one tall redemption, balanced on "
      "a solid fulcrum at 8.11 years")
def duration():
    f = vcard()
    j = 0.05
    pv = [(t, c * (1 + j) ** -t) for t, c in _flows()]
    dmac, _ = _macaulay(j)
    px = lambda t: 48 + t * 26
    y, hp = 290, 200 / 645
    # the nine coupons are stood on the beam year by year; then the redemption
    # rises at year 10 and pulls the balance point from where the coupons alone
    # balanced out to 8.11
    with f.together():
        _beam(f, px(0) - 6, px(10) + 18, y)
    with f.phase(1), f.motion("U", gap=0.16):
        for t, v in pv[:-1]:
            _bar(f, px(t), y, v * hp, 16)
    with f.phase(2), f.motion("U", **SLIDE):
        _bar(f, px(pv[-1][0]), y, pv[-1][1] * hp, 16)
    with f.phase(3):
        label(f, px(10), y - 2 - pv[-1][1] * hp - 10, "645")
    with f.phase(1):
        label(f, px(3), y - 2 - pv[2][1] * hp - 10, "43")
    with f.together():
        _tick(f, px(0), y, "0")
        _tick(f, px(5), y, "5")
    _fulcrum(f, px(dmac), y, f"{dmac:.2f}", frm=px(_balance(pv[:-1])), ph=2)
    return f


@mass("Macaulay Duration", "The 2-year bond's two present values, 95 at year 1 and 998 at "
      "year 2, as solid bars on a time beam that balances on a fulcrum at 1.91, close to "
      "the heavy payment")
def macaulay_duration():
    f = vcard()
    v1, v2 = 100 / 1.05, 1100 / 1.05 ** 2
    d = (v1 + 2 * v2) / (v1 + v2)
    px = lambda t: 50 + t * 118
    y, hp, w = 300, 210 / v2, 40
    # the small payment stands at year 1 and the beam would balance under it;
    # the heavy one rises at year 2 and drags the balance point almost to itself
    with f.together():
        _beam(f, px(0) - 8, px(2) + 26, y)
    with f.phase(1):
        _bar(f, px(1), y, v1 * hp, w)
    with f.phase(2), f.motion("U", **SLIDE):
        _bar(f, px(2), y, v2 * hp, w)
    with f.phase(1):
        label(f, px(1), y - 2 - v1 * hp - 10, f"{v1:.0f}")
    with f.phase(3):
        label(f, px(2), y - 2 - v2 * hp + 24, f"{v2:.0f}", on_ink=True)
    with f.together():
        _tick(f, px(0), y, "0")
        _tick(f, px(1), y, "1")
    _fulcrum(f, px(d), y, f"{d:.2f}", half=13, frm=px(1), ph=2)
    with f.together():
        f.line(px(2) + 16, y, px(2) + 16, y + 7, cls="", stroke=INK, stroke_width="2")
        label(f, px(2) + 16, y + 24, "2", size=12, bold=False)
    return f


@mass("Portfolio", "Three holdings of 300k, 500k and 200k as solid bars standing at their "
      "durations of 2.1, 6.4 and 14.2 on a beam, which balances on a fulcrum at the "
      "portfolio's 6.67")
def portfolio():
    f = vcard()
    holdings = [(300_000, 2.1), (500_000, 6.4), (200_000, 14.2)]
    tot = sum(v for v, _ in holdings)
    pd = sum(v * d for v, d in holdings) / tot
    px = lambda d: 44 + d * 18
    y = 290
    # each holding is stood at its own duration; as the last one rises the
    # balance point slides from where the first two balanced to the portfolio's
    with f.together():
        _beam(f, px(0) - 6, px(15.5), y)
    for k, (v, d) in enumerate(holdings):
        h = 190 * v / 500_000
        last = k == len(holdings) - 1
        with f.phase(2 if last else 1), f.motion("U", **(SLIDE if last else dict(gap=0.2))):
            _bar(f, px(d), y, h, 36)
        with f.phase(3 if last else 1), f.motion("F", gap=0.3):
            label(f, px(d), y - 2 - h - 10, f"{v // 1000}k")
    with f.together():
        for t in (0, 10, 15):
            _tick(f, px(t), y, str(t))
    _fulcrum(f, px(pd), y, f"{pd:.2f}", ph=2,
             frm=px(_balance([(d, v) for v, d in holdings[:-1]])))
    return f


# ═══════════════════════════════════════════════════════════════════════════
# The price–yield curve

PY_Y = 348                      # the yield axis
PJ0, PJ1 = 0.02, 0.08


def _py_panel(f, lo, hi, plo, phi, n=BOND_N, top=96, ja=PJ0, jb=PJ1):
    px = lambda j: 46 + (j - ja) / (jb - ja) * 268
    py = lambda p: PY_Y - 22 - (p - plo) / (phi - plo) * (PY_Y - 22 - top)
    with f.together():
        baseline(f, 30, 330, PY_Y)
        for j in (ja, (ja + jb) / 2, jb):
            _tick(f, px(j), PY_Y, f"{j * 100:.0f}%")
    pts = [(px(lo + (hi - lo) * k / 80), py(_bond_price(lo + (hi - lo) * k / 80, n)))
           for k in range(81)]
    return px, py, pts


@mass("Modified Duration", "The 1,000 par bond's price falling as its yield rises, with "
      "the straight tangent at 5% and a solid triangle under it: one point more of yield, "
      "77 less price")
def modified_duration():
    f = vcard()
    j0 = 0.05
    p0 = _bond_price(j0)
    dmod = _macaulay(j0)[0] / (1 + j0)
    px, py, pts = _py_panel(f, PJ0, PJ1, 740, 1300)
    tan = lambda j: p0 - dmod * p0 * (j - j0)
    # the price falls along its curve as the yield rises; the bond is at 5%,
    # 1,000; the tangent there is laid on; one step of +1% along it drops 77
    with f.phase(1), f.motion("D", dur=1.1):
        f.poly(pts, cls="", fill="none", stroke=INK, stroke_width="2.5")
    with f.phase(3), f.motion("D", dur=0.9):
        f.line(px(0.025), py(tan(0.025)), px(0.078), py(tan(0.078)), cls="", stroke=INK,
               stroke_width="4", stroke_linecap="round")
    with f.phase(4):
        with f.motion("W", dur=0.8, gap=0.5):
            f.polygon([(px(j0), py(p0)), (px(j0 + 0.01), py(p0)),
                       (px(j0 + 0.01), py(tan(j0 + 0.01)))], fill=INK)
        label(f, (px(j0) + px(j0 + 0.01)) / 2, py(p0) - 10, "+1%")
        with f.emph(1.2):
            label(f, px(j0 + 0.01) + 8, (py(p0) + py(tan(j0 + 0.01))) / 2 + 6,
                  f"−{dmod * p0 * 0.01:.0f}", anchor="start")
    with f.phase(2):
        f.circle(px(j0), py(p0), 6, fill=INK)
        label(f, px(j0) - 12, py(p0) + 22, "1,000", anchor="end")
    return f


@mass("1st-Order Linear Approximation", "The 1,000 par bond's price–yield curve with its "
      "tangent at 5%: at 1% and 9% the tangent's estimate, a solid dot, falls short of the "
      "true price, a ring, by a hatched gap")
def first_order_approximation():
    f = vcard()
    j0 = 0.05
    p0 = _bond_price(j0)
    dmod = _macaulay(j0)[0] / (1 + j0)
    px, py, pts = _py_panel(f, 0.01, 0.09, 680, 1380, top=80, ja=0.01, jb=0.09)
    tan = lambda j: p0 - dmod * p0 * (j - j0)
    # the true curve and the point at 5%; the tangent is laid on; far from 5% it
    # gives an estimate (dot), the true price (ring) is higher, and the gap
    # between them, hatched, grows up from the estimate
    with f.phase(1):
        with f.motion("D", dur=1.1):
            f.poly(pts, cls="", fill="none", stroke=INK, stroke_width="2.5")
    with f.phase(2), f.motion("D", dur=0.9):
        f.line(px(0.01), py(tan(0.01)), px(0.09), py(tan(0.09)), cls="", stroke=INK,
               stroke_width="4", stroke_linecap="round")
    with f.phase(1):
        f.circle(px(j0), py(p0), 6, fill=INK)
    for j in (0.01, 0.09):
        yt, ye = py(_bond_price(j)), py(tan(j))
        with f.phase(5), f.motion("U", dur=0.8, gap=0.3):
            f.rect(px(j) - 8, yt, 16, ye - yt, fill=hatch(f, gap=4), stroke=INK,
                   stroke_width="2")
        with f.phase(4), f.motion("P", gap=0.25):
            f.circle(px(j), yt - 6, 5, fill=SURF, stroke=INK, stroke_width="2.5")
        with f.phase(3), f.motion("P", gap=0.25):
            f.circle(px(j), ye + 6, 5, fill=INK)
    with f.phase(4):
        label(f, px(0.01) + 16, py(_bond_price(0.01)) - 4, "true price", anchor="start")
    with f.phase(3):
        label(f, px(0.09) - 14, py(tan(0.09)) + 16, "estimate", anchor="end")
    return f


@mass("Convexity", "A 30-year bond's price curve bending up away from its straight "
      "tangent at 5%, the solid region between them the convexity the tangent misses, "
      "widest at the far yields")
def convexity():
    f = vcard()
    n, j0 = 30, 0.05
    p0 = _bond_price(j0, n)
    dmod = _macaulay(j0, n)[0] / (1 + j0)
    lo, hi = 0.02, 0.08
    px, py, pts = _py_panel(f, lo, hi, 520, 1680, n=n, top=88)
    tan = lambda j: p0 - dmod * p0 * (j - j0)
    tpts = [(px(lo + (hi - lo) * k / 80), py(tan(lo + (hi - lo) * k / 80)))
            for k in range(80, -1, -1)]
    # the straight tangent at 5% is what duration alone predicts; the true price
    # curve bends up away from it; the space between them is then filled in
    with f.phase(3), f.motion("W", dur=1.3):
        f.polygon(pts + tpts, fill=INK)
    with f.phase(2), f.motion("D", dur=1.2):
        f.poly(pts, cls="", fill="none", stroke=INK, stroke_width="2.5")
    with f.phase(1), f.motion("W", dur=0.9):     # swept, so it runs left to right
        f.line(tpts[0][0], tpts[0][1], tpts[-1][0], tpts[-1][1], cls="", stroke=INK,
               stroke_width="2.5")
    with f.phase(1):
        label(f, px(0.0575), py(tan(0.0575)) + 30, "tangent", anchor="end")
    with f.phase(3), f.emph(1.2):
        label(f, px(0.075), py(tan(0.075)) + 30, "convexity", anchor="end")
    return f


# ═══════════════════════════════════════════════════════════════════════════
# The term structure: spans of time

SPOTS = {1: 0.030, 2: 0.035, 3: 0.039, 4: 0.042, 5: 0.044, 6: 0.045}


def _span(f, xa, xb, yc, h, text=None, solid=True, size=12, mo=None):
    """`mo`: (kind, options) for how the bar plays in; its label is left alone."""
    with (f.motion(mo[0], **mo[1]) if mo else nullcontext()):
        if solid:
            f.rect(xa, yc - h / 2, xb - xa, h, fill=INK)
        else:
            f.rect(xa + 1, yc - h / 2 + 1, xb - xa - 2, h - 2, **OUT)
    if text:
        label(f, (xa + xb) / 2, yc + 5.5, text, on_ink=solid, size=size)


@mass("Spot Rate", "Six solid spans along one time axis, each from now to a maturity of "
      "1 to 6 years and carrying its own spot rate, from 3.0% for the shortest to 4.5% "
      "for the longest")
def spot_rate():
    f = vcard()
    px = lambda t: 64 + t * 44
    y_axis, h, gap = 354, 30, 12
    # one span at a time, shortest first: each runs from now out to its own
    # maturity at the same speed, so a longer one takes longer, and has its rate
    with f.together():
        time_axis(f, px(0), px(6), y_axis, 6)
    with f.phase(1):
        for n, s in SPOTS.items():
            yc = y_axis - 20 - (6 - n) * (h + gap) - h / 2
            with f.together(), f.motion("F", gap=0.3 + 0.1 * n):
                _span(f, px(0), px(n), yc, h, f"{s * 100:.1f}%",
                      mo=("R", dict(dur=0.2 + 0.14 * n, gap=0.3 + 0.1 * n)))
                label(f, px(0) - 12, yc + 6, f"s_{n}", anchor="end")
    return f


@mass("Forward Rate", "Three spans from now to years 1, 2 and 3: each is the span before "
      "it, an outline at its spot rate, plus one solid piece, the forward rate for that "
      "year, 4.0% and then 4.7%")
def forward_rate():
    f = vcard()
    s1, s2, s3 = SPOTS[1], SPOTS[2], SPOTS[3]
    f12 = (1 + s2) ** 2 / (1 + s1) - 1
    f23 = (1 + s3) ** 3 / (1 + s2) ** 2 - 1
    px = lambda t: 70 + t * 82
    y_axis, h, gap = 340, 40, 26
    # the 1-year span at its spot rate; it drops a row as an outline and the
    # second year is added to it solid, the forward rate that makes up the
    # 2-year span; that whole span drops again and the third year is added
    with f.together():
        time_axis(f, px(0), px(3), y_axis, 3)
    drop = ("M", dict(y=-(h + gap), dur=0.8, gap=0.8))
    run = ("R", dict(dur=0.6, gap=0.3))
    rows = [  # (n, outline to, its label, solid piece label)
        (1, None, None, f"{s1 * 100:.1f}%"),
        (2, 1, f"{s1 * 100:.1f}%", f"{f12 * 100:.1f}%"),
        (3, 2, f"{s2 * 100:.1f}%", f"{f23 * 100:.1f}%"),
    ]
    for n, prev, plab, flab in rows:
        yc = y_axis - 26 - (3 - n) * (h + gap) - h / 2
        with f.phase(n):
            if prev is None:
                _span(f, px(0), px(1), yc, h, flab, size=13, mo=run)
            else:
                _span(f, px(0), px(prev), yc, h, plab, solid=False, size=13, mo=drop)
                _span(f, px(prev) + 3, px(n), yc, h, flab, size=13, mo=run)
            label(f, px(0) - 12, yc + 6, f"s_{n}", anchor="end")
    with f.phase(2), f.emph(1.2):
        label(f, (px(1) + px(2)) / 2, y_axis - 26 - 1 * (h + gap) - h - 10, "f₁,₂", size=13)
    with f.phase(3), f.emph(1.2):
        label(f, (px(2) + px(3)) / 2, y_axis - 26 - h - 10, "f₂,₃", size=13)
    return f


@mass("Yield Curve", "Spot rate against maturity for three term structures on one "
      "baseline of maturity: a thick normal curve rising, a dashed flat one, and an "
      "inverted one falling")
def yield_curve():
    f = vcard()
    mats = [1, 2, 3, 5, 7, 10, 20, 30]
    shapes = (
        ("normal", [4.2, 4.35, 4.5, 4.75, 4.95, 5.1, 5.3, 5.4],
         dict(stroke_width="5")),
        ("flat", [4.7] * len(mats), dict(stroke_width="3", stroke_dasharray="9 7")),
        ("inverted", [5.1, 4.9, 4.7, 4.4, 4.2, 4.0, 3.7, 3.6],
         dict(stroke_width="3", stroke_dasharray="1 7", stroke_linecap="round")),
    )
    yb = 350
    px = lambda t: 36 + t * 9.4
    py = lambda r: 340 - (r - 3.3) * 120
    # three term structures, one after another, each traced out from the short
    # maturities to the long and then named: rising, level, falling
    with f.together():
        baseline(f, 28, 332, yb)
        for t in (1, 10, 20, 30):
            _tick(f, px(t), yb, str(t))
    for k, (name, series, style) in enumerate(shapes):
        with f.phase(k + 1), f.motion("W", dur=1.1):
            f.poly([(px(t), py(r)) for t, r in zip(mats, series)], cls="", fill="none",
                   stroke=INK, stroke_linejoin="round", **style)
    with f.phase(1):
        label(f, px(30), py(5.4) - 16, "normal", anchor="end")
    with f.phase(2):
        label(f, px(30), py(4.7) - 14, "flat", anchor="end")
    with f.phase(3):
        label(f, px(30), py(3.6) + 28, "inverted", anchor="end")
    return f


# ═══════════════════════════════════════════════════════════════════════════
# Immunization: assets (solid) balanced around what is owed (hatched)

def _imm_beam(f, assets, liabs, d, t_max, y=292, u=190, x0=50, x1=310, w=28,
              ticks=(), fulcrum=None, emph=True):
    """assets/liabs: (time, share of the liability's present value).

    The story every immunization figure shares: (1) what is owed stands on its
    date; (2) the assets are stood on the beam, all but the last; (3) the last
    asset rises and the assets' balance point slides from where the others
    balanced to the liability's date; (4) that date is named."""
    px = lambda t: x0 + (x1 - x0) * t / t_max
    with f.together():
        _beam(f, px(0) - 8, px(t_max) + 8, y)
    with f.phase(1), f.motion("U", gap=0.3):
        for t, s in liabs:
            _bar(f, px(t), y, u * s, w, owed=True)
    with f.phase(2), f.motion("U", gap=0.3):
        for t, s in assets[:-1]:
            _bar(f, px(t), y, u * s, w)
    with f.phase(3), f.motion("U", **SLIDE):
        for t, s in assets[-1:]:
            _bar(f, px(t), y, u * s, w)
    with f.together():
        for t in ticks:
            _tick(f, px(t), y, str(t))
    _fulcrum(f, px(d), y, fulcrum if fulcrum is not None else str(d),
             frm=px(_balance(assets[:-1])), ph=3, emph=emph)
    return px


@mass("Immunization", "Assets of 0.4 at year 2 and 0.6 at year 7 as solid bars on a time "
      "beam, the liability of 1 at year 5 hatched and standing on the fulcrum: equal in "
      "value, and balanced about the liability's date")
def immunization():
    f = vcard()
    y, u = 292, 190
    px = _imm_beam(f, [(2, 0.4), (7, 0.6)], [(5, 1.0)], 5, 8, y=y, u=u, ticks=(0, 2, 7))
    # the liability at year 5; one asset before it, then one after, whose weight
    # brings the assets' balance point under the liability
    with f.phase(2):
        label(f, px(2), y - 2 - u * 0.4 - 10, "asset")
    with f.phase(4):
        label(f, px(7), y - 2 - u * 0.6 - 10, "asset")
    with f.phase(1):
        label(f, px(5), y - 2 - u - 10, "liability")
    return f


@mass("Duration Matching", "Three asset present values, 0.25 at year 2, 0.25 at year 4 and "
      "0.5 at year 7, as solid bars whose balance point falls at year 5, under the hatched "
      "liability: the durations match")
def duration_matching():
    f = vcard()
    y, u = 292, 190
    px = _imm_beam(f, [(2, 0.25), (4, 0.25), (7, 0.5)], [(5, 1.0)], 5, 8, y=y, u=u,
                   ticks=(0, 2, 4, 7), fulcrum="D = 5")
    # the liability at year 5; assets at years 2 and 4 balance at 3, too early;
    # the asset at year 7 moves their balance point to 5, the liability's
    with f.phase(4):
        label(f, px(7), y - 2 - u * 0.5 - 10, "assets")
    with f.phase(1):
        label(f, px(5), y - 2 - u - 10, "liability")
    return f


@mass("Redington Immunization", "Liabilities at years 4 and 6, hatched, and assets of the "
      "same value at years 2 and 8, solid, on one time beam balanced at year 5: the "
      "assets spread wider than the liabilities")
def redington_immunization():
    f = vcard()
    y, u, w = 300, 190, 30
    px = _imm_beam(f, [(2, 0.5), (8, 0.5)], [(4, 0.5), (6, 0.5)], 5, 10, y=y, u=u, w=w,
                   ticks=(0, 2, 4, 6, 8), x0=46, x1=318, emph=False)
    top = y - 2 - u * 0.5
    # equal value and one balance point, as in the other immunization figures;
    # then the liabilities' spread is measured, and the assets' spread starts as
    # that measure and widens to its own: the assets are the more spread out
    widen = ("M", dict(y=48, sx=(6 - 4) / (8 - 2), dur=1.1, gap=1.1))
    grow = ("R", dict(origin="50% 50%", gap=0.5))
    for (a, b, yy, text, ph, mo) in ((2, 8, top - 70, "assets", 5, widen),
                                     (4, 6, top - 22, "liabilities", 4, grow)):
        with f.phase(ph):
            with f.motion(mo[0], **mo[1]):
                f.line(px(a), yy, px(b), yy, cls="", stroke=INK, stroke_width="2.5")
            with f.together():
                for t in (a, b):
                    f.line(px(t), yy - 7, px(t), yy + 7, cls="", stroke=INK,
                           stroke_width="2.5")
            with (f.emph(1.2) if ph == 5 else nullcontext()):
                label(f, (px(a) + px(b)) / 2, yy - 12, text)
    return f


@mass("Full Immunization", "A liability of 1,000 due at year 15, hatched, on a time beam "
      "between two solid assets, one at year 10 and one at year 20, each worth half of it "
      "at that date: one before, one after")
def full_immunization():
    f = vcard()
    y, u = 292, 190
    px = _imm_beam(f, [(10, 0.5), (20, 0.5)], [(15, 1.0)], 15, 20, y=y, u=u, w=30,
                   ticks=(0, 10, 20))
    # 1,000 owed at year 15; an asset before it, at year 10, and then one after,
    # at year 20, which brings the balance point under the liability
    with f.phase(2):
        label(f, px(10), y - 2 - u * 0.5 - 10, "before")
    with f.phase(4):
        label(f, px(20), y - 2 - u * 0.5 - 10, "after")
    with f.phase(1):
        label(f, px(15), y - 2 - u - 10, "1,000")
    return f


@mass("Asset-Liability Portfolio", "One timeline: asset cash flows as solid bars standing "
      "above it in every year, and the liability outflows they fund as hatched bars "
      "hanging below it in years 2, 4, 6 and 8")
def asset_liability_portfolio():
    f = vcard()
    y, k = 226, 1.95
    px = lambda t: 48 + t * 32
    assets = {1: 28, 2: 36, 3: 32, 4: 44, 5: 32, 6: 36, 7: 28, 8: 66}
    liabs = {2: 32, 4: 40, 6: 32, 8: 54}
    # one timeline; the assets' cash flows come in above it year by year; then
    # the outflows they are held to fund hang below it in the years they fall due
    with f.phase(2), f.motion("T", gap=0.25):
        for t, h in liabs.items():
            f.rect(px(t) - 12, y + 1, 24, h * k, fill=hatch(f), stroke=INK, stroke_width="2")
    with f.phase(1), f.motion("U", gap=0.16):
        for t, h in assets.items():
            f.rect(px(t) - 12, y - h * k, 24, h * k, fill=INK)
    with f.together():
        baseline(f, px(0) - 8, px(8) + 18, y)
        f.line(px(0), y - 7, px(0), y + 7, cls="", stroke=INK, stroke_width="2")
        label(f, px(0) - 12, y + 6, "0", anchor="end", size=12, bold=False)
    with f.phase(1):
        label(f, px(4), y - 44 * k - 12, "assets")
    with f.phase(2):
        label(f, px(4), y + 40 * k + 24, "liabilities")
    return f
