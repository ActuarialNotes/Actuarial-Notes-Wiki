"""Direction A, "Mass": Exam FM rates, and the level annuities.

The annuity pages are one family. Every one stands on the same time axis (0 to
5, the same x positions) with the same payments of 1 as solid bars of the same
size; each figure changes only what its concept is about: the immediate row
paid at the ends of the periods, the due row shifted one period earlier, the
perpetuity's row running off the edge, the term as the payments counted. A
value carried to a date is an outline bar there. Interest, added on or taken
on, is solid stacked on the value it grew from; hatched is only what is taken
off or owed (a discount, an outflow).
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, density, knockout_lines,
                      time_axis, payment, carry,
                      INK, SURF, BCX, vcard)

# ── the annuity family's one time axis ─────────────────────────────────────
AX0, AX1, AY, AN = 72, 292, 318, 5         # time 0 to 5, standing on y = AY
U = 38                                     # the height of a payment of 1
VW = 26                                    # a value bar's width (a payment's is 18)


def _ax(f, labels=None):
    return time_axis(f, AX0, AX1, AY, AN, labels=labels or [str(k) for k in range(AN + 1)])


def _a(n, i):
    return (1 - (1 + i) ** -n) / i


def _s(n, i):
    return ((1 + i) ** n - 1) / i


def _bar(f, x, y_base, h, w=18, solid=True):
    """A payment or a value bar with no motion of its own (the markup `payment`
    writes), for a piece whose builder says how it moves."""
    kw = {"fill": INK} if solid else {"fill": "none", "stroke": INK, "stroke_width": "2"}
    f.rect(x - w / 2, y_base - h, w, h, **kw)


def _value(f, x, y_base, h, w=VW, dashed=False, move=None):
    """A value carried to a date: an outline bar. `move` is where it travels
    from (the options of motion "M")."""
    if move is not None:
        with f.motion("M", **move):
            _bar(f, x, y_base, h, w, solid=False)
        return
    payment(f, x, y_base, h, width=w, solid=False, dashed=dashed)


def _divide(f, x, w, ys, frm=None):
    """Ink lines across an outline stack, between the pieces it is made of.
    `frm` gives, for each line, the point (the top of a payment) it comes from."""
    for n, y in enumerate(ys):
        if frm:
            sx, sy = frm[n]
            with f.motion("M", x=sx - x, y=sy - y, dur=0.7, gap=0.45):
                f.line(x - w / 2, y, x + w / 2, y, cls="", stroke=INK, stroke_width="2")
        else:
            f.line(x - w / 2, y, x + w / 2, y, cls="", stroke=INK, stroke_width="2")


def _grown(f, x, y_top, h, w=VW):
    """Interest stacked on a value: solid."""
    f.rect(x - w / 2, y_top, w, h, fill=INK, stroke=INK, stroke_width="2")


def _hatched(f, x, y_top, h, w=VW):
    f.rect(x - w / 2, y_top, w, h, fill=hatch(f), stroke=INK, stroke_width="2")


def _area(f, fn, lo, hi, px, py, y_base, dur, n=120):
    """`density`'s solid slice (the same markup), swept in over `dur` seconds."""
    pts = [(px(lo), y_base)]
    for k in range(n + 1):
        x = lo + (hi - lo) * k / n
        pts.append((px(x), py(fn(x))))
    pts.append((px(hi), y_base))
    with f.motion("W", dur=dur):
        f.polygon(pts, fill=INK, stroke="none")


# ═══════════════════════════════════════════════════════════════════════════
# Rates
# ═══════════════════════════════════════════════════════════════════════════

@mass("Nominal Discount Rate Convertible m-thly", "A payment of 1 at time 1 carried back a "
      "quarter at a time: at each quarter an outline bar of what it is worth, with the slice "
      "d⁽⁴⁾/4 of its value taken off the top hatched, stepping down to v at time 0")
def nominal_discount_convertible():
    f = vcard()
    m, y, h, bw = 4, 340, 236, 30
    q = 0.10                                   # d⁽⁴⁾/4, made large enough to see
    with f.together():
        xs = time_axis(f, 76, 284, y, m, labels=["0", "¼", "½", "¾", "1"])
    # the 1 at time 1 steps back one quarter and loses d⁽⁴⁾/4 of itself, named
    # once; the same step three more times leaves v at time 0
    with f.phase(1):
        payment(f, xs[m], y, h, width=bw)
        label(f, xs[m], y - h - 10, "1", size=14)
    due = h
    for k in range(m - 1, -1, -1):
        kept = due * (1 - q)
        with f.phase(2 if k == m - 1 else 3):
            if k < m - 2:
                f.beat(0.2)
            _value(f, xs[k], y, kept, w=bw,
                   move=dict(x=xs[k + 1] - xs[k], sy=due / kept, dur=0.7, gap=0.65))
            with f.motion("F"):
                _hatched(f, xs[k], y - due, due - kept, w=bw)
        due = kept
    with f.phase(2):
        label(f, xs[m - 1], y - h - 10, "d^{(4)}/4", size=13)
    with f.phase(4), f.emph(1.25):
        label(f, xs[0], y - due + 24, "v", size=14)
    return f


@mass("Effective Rate", "One unit at time 0 grows quarter by quarter; each bar is the 1 "
      "with the year's interest so far stacked on it, solid, a piece a quarter. At time 1 "
      "the four pieces together are i, the one credit a year that does the same")
def effective_rate():
    f = vcard()
    m, y, H, bw = 4, 336, 150, 30
    i = 0.40                                   # large enough that a quarter's interest shows
    g = (1 + i) ** (1 / m)
    with f.together():
        xs = time_axis(f, 76, 284, y, m, labels=["0", "¼", "½", "¾", "1"])
    # the 1 is carried forward a quarter at a time, its interest so far carried
    # with it and growing by a piece; the four pieces at time 1 are i, and one
    # credit of i does the same in a single step
    with f.phase(1):
        payment(f, xs[0], y, H, width=bw)
        label(f, xs[0], y - H / 2 + 6, "1", size=14, on_ink=True)
    for k in range(1, m + 1):
        dx = xs[k - 1] - xs[k]
        with f.phase(2):
            if k > 1:
                f.beat(0.15)
            with f.together():
                _value(f, xs[k], y, H, w=bw, move=dict(x=dx, dur=0.7, gap=0.65))
                top_k = H * g ** k
                with f.motion("M", x=dx, sy=(g ** (k - 1) - 1) / (g ** k - 1), dur=0.7,
                              gap=0.65):
                    _grown(f, xs[k], y - top_k, top_k - H, w=bw)
            with f.together():
                knockout_lines(f, ys=[y - H * g ** j for j in range(1, k)],
                               box=(xs[k] - bw / 2 + 1, 0, xs[k] + bw / 2 - 1, 0), width=2.5)
    top = y - H * (1 + i)
    with f.phase(3), f.emph(1.3):
        label(f, xs[m] + bw / 2 + 8, (top + y - H) / 2 + 6, "i", anchor="start", size=15)
    with f.phase(4):
        carry(f, xs[0], xs[m] - bw / 2 - 6, top - 26, "× (1 + i)")
    return f


@mass("Real Rate of Interest", "One unit at time 0, and at year 20 three bars: money grown "
      "at 7% to 3.87, prices grown at 4% to 2.19, hatched, and the solid real value, what "
      "the money buys, grown at only 2.88% to 1.77")
def real_rate_of_interest():
    f = vcard()
    i, r, years, H = 0.07, 0.04, 20, 56
    with f.together():
        xs = time_axis(f, 52, 230, 330, 2, labels=["0", "10", "20"])
    y = 330
    money, prices = (1 + i) ** years, (1 + r) ** years
    real = money / prices
    # the 1 grows as money at 7%; prices grow from the same 1 at 4%; the money
    # divided by the prices is what it buys, the real growth
    with f.phase(1):
        payment(f, xs[0], y, H, width=26)
        label(f, xs[0], y - H - 10, "1", size=14)
    bw, gap = 22, 50
    cols = ((xs[2] - gap, real, "real", "2.88%"), (xs[2], prices, "prices", "4%"),
            (xs[2] + gap, money, "money", "7%"))
    for x, v, name, rate in cols:
        h = H * v
        if name == "money":
            with f.phase(2):
                _value(f, x, y, h, w=bw, move=dict(x=xs[0] - x, sy=1 / v, dur=1.1, gap=1.0))
                label(f, x, y - h - 10, f"{name} {rate}", size=12)
        elif name == "prices":
            with f.phase(3):
                with f.motion("M", x=xs[0] - x, sy=1 / v, dur=1.0, gap=0.9):
                    _hatched(f, x, y - h, h, w=bw)
                label(f, x, y - h - 10, f"{name} {rate}", size=12)
        else:
            with f.phase(4):
                # the money bar, shrunk by the prices
                with f.motion("M", x=2 * gap, sy=prices, dur=1.2, gap=1.1):
                    _bar(f, x, y, h, bw)
                with f.emph(1.15):
                    label(f, x, y - h - 10, f"{name} {rate}", size=12)
    return f


@mass("Force of Interest", "The accumulation a(t) as an outlined shape growing over time, "
      "one solid bar of height a(t) at time t, and the tangent at its top with a step of one "
      "unit of time under it: the rise, δ times a(t), is the bar's height times the force δ")
def force_of_interest():
    f = vcard()
    delta, x0, x1, yb, H = 0.30, 44, 316, 340, 40      # δ drawn large so the curve bends
    px = lambda t: x0 + (x1 - x0) * t / 6
    py = lambda v: yb - H * v
    fn = lambda t: math.exp(delta * t)
    # the fund grows along a(t); stop at t, where it stands a(t) high; lay the
    # tangent there; one unit of time along it the rise is δ·a(t)
    with f.phase(1):
        density(f, fn, 0, 6, px, py, yb, fill="none", stroke=INK)
    t0, bw = 3.0, 40
    v0 = fn(t0)
    with f.phase(2):
        f.rect(px(t0) - bw / 2, py(v0), bw, yb - py(v0), fill=INK)
        label(f, px(t0), yb - 24, "a(t)", size=13, on_ink=True)
    slope = delta * v0                                  # a′(t), per unit of time
    with f.phase(3), f.motion("W", dur=0.9):
        f.line(px(t0 - 1.6), py(v0 - slope * 1.6), px(t0 + 2.2), py(v0 + slope * 2.2), cls="",
               stroke=INK, stroke_width="2.5", stroke_dasharray="6 4")
    # one unit of time along, and the rise it brings
    with f.phase(4), f.motion("D", dur=0.6, gap=0.6):
        f.line(px(t0), py(v0), px(t0 + 1), py(v0), cls="", stroke=INK, stroke_width="3")
        f.line(px(t0 + 1), py(v0), px(t0 + 1), py(v0 + slope), cls="", stroke=INK,
               stroke_width="3")
    with f.phase(2):
        f.circle(px(t0), py(v0), 5, fill=INK)
    with f.phase(4):
        label(f, px(t0) + 34, py(v0) + 20, "1", size=13)
        with f.emph(1.2):
            label(f, px(t0 + 1) + 8, py(v0 + slope / 2) + 6, "δ·a(t)", anchor="start", size=13)
    with f.together():
        baseline(f, x0, x1, yb)
        for t, s in ((0, "0"), (t0, "t"), (6, "6")):
            f.line(px(t), yb, px(t), yb + 6, cls="", stroke=INK, stroke_width="2")
            label(f, px(t), yb + 22, s, size=12, bold=False)
    return f


@mass("Variable Force of Interest", "The force δ(t) = 0.04 + 0.016t rising over six years as "
      "an outlined shape, the part from 0 to 4 solid: that area, ln a(4) = 0.288, is what "
      "accumulates 1 to a(4)")
def variable_force():
    f = vcard()
    d = lambda t: 0.04 + 0.016 * t
    x0, x1, yb = 52, 308, 330
    px = lambda t: x0 + (x1 - x0) * t / 6
    py = lambda v: yb - 1700 * v
    # the force δ(t) over the six years; then the area under it builds up from
    # 0 to 4, slowly, as the force is added up; that area is ln a(4)
    with f.phase(1):
        density(f, d, 0, 6, px, py, yb, fill="none", stroke=INK)
    with f.phase(2):
        _area(f, d, 0, 4, px, py, yb, dur=1.6)
    with f.phase(3), f.emph(1.2):
        label(f, px(2), yb - 34, "ln a(4)", size=14, on_ink=True)
    with f.phase(1):
        label(f, px(5.2), py(d(6)) - 16, "δ(t)", size=14)
    with f.together():
        baseline(f, x0 - 4, x1 + 4, yb)
        for t in (0, 2, 4, 6):
            f.line(px(t), yb, px(t), yb + 6, cls="", stroke=INK, stroke_width="2")
            label(f, px(t), yb + 22, str(t), size=12, bold=False)
    return f


@mass("Equation of Value", "Inflows standing above the time axis at times 2, 4 and 6 and "
      "hatched outflows hanging below it at 1 and 3, each moved back to time 0, where the "
      "inflows' values stack up and the outflows' stack down to the same height")
def equation_of_value():
    f = vcard()
    y, v, u, bw = 228, 1 / 1.10, 50, 22
    out = (v ** 2 + v ** 4 + v ** 6) / (v + v ** 3)   # sized so the two sides balance
    with f.together():
        xs = time_axis(f, 84, 304, y, 6, labels=[""] * 7)
    # the inflows, then the outflows; the inflows are moved to time 0 and stack
    # up, the outflows are moved there and stack down, to the same length
    with f.phase(1):
        for k in (2, 4, 6):
            f.beat(0.12)
            with f.together():
                payment(f, xs[k], y, u)
                label(f, xs[k], y + 22, str(k), size=12, bold=False)
    with f.phase(2):
        for k in (1, 3):
            f.beat(0.12)
            with f.together():
                with f.motion("T"):
                    f.rect(xs[k] - 9, y, 18, u * out, fill=hatch(f), stroke=INK,
                           stroke_width="2")
                label(f, xs[k], y - 10, str(k), size=12, bold=False)
    label(f, xs[0] - bw / 2 - 8, y + 5, "0", anchor="end", size=12, bold=False)
    top, cuts = y, []
    for k in (2, 4, 6):
        top -= u * v ** k
        cuts.append(top)
    with f.phase(3):
        with f.motion("U", dur=0.8, gap=0.7):
            _bar(f, xs[0], y, y - top, bw, solid=False)
        _divide(f, xs[0], bw, cuts[:-1], frm=[(xs[2], y - u), (xs[4], y - u)])
    bot, cuts = y, []
    for k in (1, 3):
        bot += u * out * v ** k
        cuts.append(bot)
    with f.phase(4):
        with f.motion("T", dur=0.8, gap=0.7):
            f.rect(xs[0] - bw / 2, y, bw, bot - y, fill=hatch(f), stroke=INK, stroke_width="2")
        _divide(f, xs[0], bw, cuts[:-1], frm=[(xs[1], y + u * out)])
    # each arrow closes the step before it, so it moves before the stack it fills
    with f.phase(2):
        f.beat(0.3)
        carry(f, xs[6], xs[0] + bw / 2 + 6, top - 18)
    with f.phase(3):
        f.beat(0.3)
        carry(f, xs[3], xs[0] + bw / 2 + 6, bot + 18)
    with f.phase(5), f.together():
        label(f, xs[0] - bw / 2 - 8, (top + y) / 2 - 16, "in", anchor="end", size=13)
        label(f, xs[0] - bw / 2 - 8, (bot + y) / 2 + 22, "out", anchor="end", size=13)
    return f


@mass("Time Value of Money Equations", "5,000 at time 0 and the same money at time n, "
      "doubled to 10,000 by the interest stacked on it, solid; one arrow carries it "
      "forward by (1 + i)ⁿ and one back by vⁿ")
def tvm_equations():
    f = vcard()
    y, H, bw = 336, 112, 62
    with f.together():
        xs = time_axis(f, 92, 268, y, 1, labels=["0", "n"])
    # 5,000 now; multiplied by (1 + i)ⁿ it is carried to time n and its interest
    # grows on it, 10,000; multiplied by vⁿ the 10,000 comes back
    with f.phase(1):
        payment(f, xs[0], y, H, width=bw)
        label(f, xs[0], y - H / 2 + 6, "5,000", size=13, on_ink=True)
    with f.phase(3):
        _value(f, xs[1], y, H, w=bw, move=dict(x=xs[0] - xs[1], dur=1.0, gap=0.9))
        with f.motion("U", dur=0.8, gap=0.7):
            _grown(f, xs[1], y - 2 * H, H, w=bw)
        label(f, xs[1], y - 2 * H - 12, "10,000", size=13)
        label(f, xs[1], y - H - H / 2 + 6, "interest", size=11, on_ink=True)
    gap = bw / 2 + 10
    with f.phase(2):
        carry(f, xs[0] + gap, xs[1] - gap, y - H - 54, "× (1 + i)ⁿ")
    with f.phase(4):
        carry(f, xs[1] - gap, xs[0] + gap, y - H - 6, "× vⁿ")
    return f


# ═══════════════════════════════════════════════════════════════════════════
# Cash flows and the level annuities
# ═══════════════════════════════════════════════════════════════════════════

@mass("Cash Flow", "A stream on one time axis: an outlay of 500 at time 0 and 80 at time 4 "
      "hanging below it, hatched, and inflows of 150 to 260 standing above it, solid")
def cash_flow():
    f = vcard()
    y, scale = 206, 0.29
    with f.together():
        xs = time_axis(f, 56, 306, y, 6, labels=[""] * 7)
    # the stream in the order it is paid, date by date: money out drops below
    # the axis, money in rises above it
    with f.phase(1):
        for k, c in enumerate((-500, 150, 150, 200, -80, 200, 260)):
            h = abs(c) * scale
            f.beat(0.3)
            with f.together():
                if c > 0:
                    payment(f, xs[k], y, h, width=20)
                    label(f, xs[k], y - h - 10, str(c), size=12)
                    label(f, xs[k], y + 22, str(k), size=12, bold=False)
                else:
                    with f.motion("T"):
                        f.rect(xs[k] - 10, y, 20, h, fill=hatch(f), stroke=INK,
                               stroke_width="2")
                    label(f, xs[k], y + h + 20, f"−{-c}", size=12)
                    label(f, xs[k], y - 10, str(k), size=12, bold=False)
    return f


@mass("Annuities", "Payments of 1 at equal intervals, times 1 to 5, each carried back to "
      "time 0 by v to the t, where the five shrinking pieces stack into one value")
def annuities():
    f = vcard()
    i = 0.06
    with f.together():
        xs = _ax(f)
    # the payments, one a period; each is carried back by vᵗ; their value stands
    # at time 0 and is cut into the five pieces, each smaller than the last
    with f.phase(1):
        for k in range(1, AN + 1):
            f.beat(0.2)
            payment(f, xs[k], AY, U)
    top, cuts = AY, []
    for k in range(1, AN + 1):
        top -= U * (1 + i) ** -k
        cuts.append(top)
    with f.phase(3):
        with f.motion("U", dur=0.8, gap=0.7):
            _bar(f, xs[0], AY, AY - top, VW, solid=False)
        _divide(f, xs[0], VW, cuts[:-1], frm=[(xs[k], AY - U) for k in range(1, AN)])
    with f.phase(2):
        carry(f, xs[AN], xs[0] + VW / 2 + 6, AY - U - 40, "× vᵗ")
    with f.phase(4), f.emph(1.2):
        label(f, xs[0], top - 12, "PV", size=14)
    return f


@mass("Annuity Immediate", "Payments of 1 at the end of each of five periods, times 1 to 5, "
      "valued as one outline bar a₅ at time 0, one period before the first payment")
def annuity_immediate():
    f = vcard()
    i = 0.06
    with f.together():
        xs = _ax(f)
    # the first period is marked out; the first payment lands at its end, then
    # one at the end of each period after; their value stands at time 0
    with f.phase(2):
        payment(f, xs[1], AY, U)
    with f.phase(3):
        for k in range(2, AN + 1):
            f.beat(0.2)
            payment(f, xs[k], AY, U)
    h = U * _a(AN, i)
    with f.phase(4):
        _value(f, xs[0], AY, h)
        with f.emph(1.2):
            label(f, xs[0], AY - h - 12, "a_5", size=15)
    with f.phase(2):
        label(f, xs[1], AY - U - 12, "1", size=14)
    # the first period, paid for at its end
    yb = 368
    with f.phase(1):
        with f.motion("D", dur=0.5, gap=0.3):
            f.line(xs[0], yb, xs[1], yb, cls="", stroke=INK, stroke_width="2")
        with f.together():
            for x in (xs[0], xs[1]):
                f.line(x, yb - 7, x, yb + 7, cls="", stroke=INK, stroke_width="2")
            label(f, (xs[0] + xs[1]) / 2 + 30, yb + 5, "1 period", anchor="start", size=12)
    return f


@mass("Annuity Due", "The same five payments of 1, each shifted one period earlier to the "
      "start of its period, times 0 to 4, leaving a dashed outline where the "
      "annuity-immediate paid at time 5")
def annuity_due():
    f = vcard()
    with f.together():
        xs = _ax(f)
    # each payment in turn slides from the end of its period to the start, the
    # first to time 0; what is left at time 5 is an empty outline
    with f.phase(2):
        payment(f, xs[AN], AY, U, dashed=True)
    step = xs[1] - xs[0]
    with f.phase(1):
        for k in range(AN):
            f.beat(0.15)
            with f.together():
                with f.motion("M", x=step, dur=0.8, gap=0.7):
                    _bar(f, xs[k], AY, U)
                f.arrow(xs[k + 1] - 4, AY - U - 16, xs[k] + 8, AY - U - 16, colour=INK, width=2)
    with f.phase(2):
        label(f, (xs[0] + xs[AN]) / 2, AY - U - 40, "one period earlier", size=13)
    return f


@mass("Level Annuity", "Five equal payments P at times 1 to 5, valued as one outline bar "
      "P·a₅ at time 0 and one P·s₅ at time 5, around the last payment")
def level_annuity():
    f = vcard()
    i = 0.08
    with f.together():
        xs = _ax(f)
    # five payments of P; their value at time 0 is P·a₅; that value carried
    # forward five periods, growing as it goes, is P·s₅ at time 5
    with f.phase(1):
        for k in range(1, AN + 1):
            f.beat(0.2)
            with f.together():
                payment(f, xs[k], AY, U)
                label(f, xs[k], AY - U / 2 + 6, "P", size=13, on_ink=True)
    ha, hs = U * _a(AN, i), U * _s(AN, i)
    with f.phase(2):
        with f.motion("U", dur=0.8, gap=0.7):
            _bar(f, xs[0], AY, ha, VW, solid=False)
    with f.phase(3):
        _value(f, xs[AN], AY, hs, w=VW + 8,
               move=dict(x=xs[0] - xs[AN], sx=VW / (VW + 8), sy=ha / hs, dur=1.4, gap=1.3))
    with f.phase(2):
        label(f, xs[0], AY - ha - 12, "P·a_5", size=14)
    with f.phase(3):
        label(f, xs[AN] - 6, AY - hs - 12, "P·s_5", size=14)
    return f


@mass("Level Payment Annuity", "Payments of 1 at times 1 to 5 at 6%: one outline bar of "
      "4.2124 at time 0, and at time 5 the five payments stacked with their interest "
      "solid on top, 5.6371")
def level_payment_annuity():
    f = vcard()
    i = 0.06
    with f.together():
        xs = _ax(f)
    # five payments of 1; discounted to time 0 they are worth less than 5,
    # a₅ = 4.2124; piled up at time 5 they are the 5 and the interest on top, s₅
    with f.phase(1):
        for k in range(1, AN + 1):
            f.beat(0.2)
            payment(f, xs[k], AY, U)
    ha, hs = U * _a(AN, i), U * _s(AN, i)
    with f.phase(2):
        with f.motion("U", dur=0.8, gap=0.7):
            _bar(f, xs[0], AY, ha, VW, solid=False)
    w = VW + 8
    with f.phase(3):
        with f.motion("U", dur=0.9, gap=0.8):
            _bar(f, xs[AN], AY, AN * U, w, solid=False)
        with f.motion("F", gap=0.14):
            _divide(f, xs[AN], w, [AY - U * k for k in range(1, AN)])
    with f.phase(4), f.motion("U", dur=0.7, gap=0.6):
        _grown(f, xs[AN], AY - hs, hs - AN * U, w=w)
    for x, h, name, val in ((xs[0], ha, "a_5", "4.2124"), (xs[AN], hs, "s_5", "5.6371")):
        with f.phase(2 if x == xs[0] else 4):
            label(f, x, AY - h - 12, val, size=13)
            label(f, x, AY - h - 34, name, size=15)
    return f


# the perpetuities: the same axis, the payments drawn small enough that a value
# of 20 of them fits on the card
PU = 11


def _perp_axis(f, clip_id):
    with f.together():
        baseline(f, AX0 - 8, 360, AY)
        step = (AX1 - AX0) / AN
        xs = [AX0 + step * k for k in range(8)]
        for k, x in enumerate(xs):
            if x > 350:
                break
            f.line(x, AY, x, AY + 6, cls="", stroke=INK, stroke_width="2")
            if k <= AN:
                label(f, x, AY + 22, str(k), size=12, bold=False)
    f.defs.append(f'<clipPath id="{clip_id}"><rect x="0" y="0" width="342" height="420"/>'
                  '</clipPath>')
    return xs


@mass("Perpetuity", "Payments of 1 at times 1, 2, 3 and on past the edge of the card, "
      "carried back to time 0 into a value that is finite: 1/i = 20 payments at 5%")
def perpetuity():
    f = vcard()
    i = 0.05
    xs = _perp_axis(f, "perpclip")
    # a payment of 1 every period, on past the edge without end; all of them
    # carried back by vᵗ; their value at time 0 stops at 1/i = 20
    f.raw('<g clip-path="url(#perpclip)">')
    with f.phase(1):
        for x in xs[1:]:
            f.beat(0.18)
            payment(f, x, AY, PU * 1.6)
    f.raw("</g>")
    h = PU / i
    with f.phase(3):
        with f.motion("U", dur=1.3, gap=1.2):
            _bar(f, xs[0], AY, h, VW, solid=False)
        with f.emph(1.2):
            label(f, xs[0], AY - h - 12, "1/i = 20", size=14)
    with f.phase(2):
        carry(f, 336, xs[0] + VW / 2 + 6, AY - 70, "× vᵗ")
    with f.phase(1):
        label(f, xs[1], AY - PU * 1.6 - 10, "1", size=13)
    return f


@mass("Level Perpetuity", "A deposit of 1/i = 20 at time 0, and at every date after it, on "
      "past the edge of the card, the same 20 still there with the payment of 1 standing "
      "on it: each payment is the deposit's interest, so it never runs down")
def level_perpetuity():
    f = vcard()
    i = 0.05
    xs = _perp_axis(f, "lperpclip")
    h = PU / i
    # the deposit of 1/i; carried one period on it is the same 20, and the
    # interest it earned stands on it as the payment of 1; and so on, for ever
    with f.phase(1):
        payment(f, xs[0], AY, h, width=VW)
        label(f, xs[0], AY - h - 12, "1/i", size=14)
    f.raw('<g clip-path="url(#lperpclip)">')
    for n, x in enumerate(xs[1:], start=1):
        with f.phase(2 if n == 1 else 3):
            if n > 2:
                f.beat(0.1)
            _value(f, x, AY, h, w=22,
                   move=dict(x=xs[n - 1] - x, sx=VW / 22 if n == 1 else 1, dur=0.6, gap=0.5))
            payment(f, x, AY - h, PU * 1.6, width=22)
    f.raw("</g>")
    with f.phase(2), f.emph(1.25):
        label(f, xs[1], AY - h - PU * 1.6 - 10, "1", size=13)
    return f


@mass("Term of Annuity", "The five payments of 1 numbered 1 to 5 on the bars themselves, "
      "and a bracket under the axis from 0 to 5: the term n is the count of payment periods")
def term_of_annuity():
    f = vcard()
    with f.together():
        xs = _ax(f)
    hh = U * 2.4
    # the payments are counted as they are made, one to five; the bracket then
    # spans the periods they took, and that count is the term
    with f.phase(1):
        for k in range(1, AN + 1):
            f.beat(0.3)
            with f.together():
                payment(f, xs[k], AY, hh, width=26)
                label(f, xs[k], AY - hh + 22, str(k), size=13, on_ink=True)
    yb = 366
    with f.phase(2):
        with f.motion("D", dur=1.1, gap=0.9):
            f.line(xs[0], yb, xs[AN], yb, cls="", stroke=INK, stroke_width="2")
        with f.together():
            for x in (xs[0], xs[AN]):
                f.line(x, yb - 8, x, yb + 8, cls="", stroke=INK, stroke_width="2")
    with f.phase(3):
        with f.together():
            f.rect(BCX - 30, yb - 12, 60, 24, fill=SURF)
            with f.emph(1.2):
                label(f, BCX, yb + 6, "n = 5", size=14)
    return f


@mass("Non-level Annuities", "Payments of 3, 1, 4, 2 and 5 at times 1 to 5, each "
      "discounted back to time 0 at 10%, where the five pieces stack into the present value")
def non_level_annuities():
    f = vcard()
    i, u = 0.10, 20
    with f.together():
        xs = _ax(f)
    # the unequal payments, one a period; each is carried back by its own vᵗ;
    # the value stands at time 0, cut into the five pieces they became
    top, cuts = AY, []
    with f.phase(1):
        for k, c in enumerate((3, 1, 4, 2, 5), start=1):
            f.beat(0.2)
            with f.together():
                payment(f, xs[k], AY, u * c)
                label(f, xs[k], AY - u * c - 10, str(c), size=12)
            top -= u * c * (1 + i) ** -k
            cuts.append(top)
    with f.phase(3):
        with f.motion("U", dur=0.8, gap=0.7):
            _bar(f, xs[0], AY, AY - top, VW, solid=False)
        _divide(f, xs[0], VW, cuts[:-1],
                frm=[(xs[k], AY - u * c) for k, c in enumerate((3, 1, 4, 2), start=1)])
    with f.phase(2):
        carry(f, xs[AN] - 14, xs[0] + VW / 2 + 6, AY - 5 * u - 40, "× vᵗ")
    with f.phase(4), f.emph(1.2):
        label(f, xs[0], top - 12, "PV", size=14)
    return f
