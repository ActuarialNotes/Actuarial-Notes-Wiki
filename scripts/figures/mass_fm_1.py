"""Direction A, "Mass": Exam FM interest theory, money through time.

Every figure is the same picture of time: one ink baseline (`time_axis`), a
payment a solid bar standing on its date, a value carried to another date an
outline bar there with the arrow that moved it (`carry`). Interest is always
**solid, stacked on top** of the outline of the value it grew from, each slice
cut from the next by a thin gap of ground; hatched is only what is taken off
or owed (the discount d taken off the front, the NPV's outlay). The rate figures share one exaggerated rate so every slice can be seen:
i = 25%, so d = 20% and v = 0.8 (Interest Rate, Discount Factor, Discount Rate,
Effective Discount Rate); the growth figures share 20% a year (Simple, Compound
Interest, Accumulation Function); the m-thly figures a quoted 40% credited
quarterly (10% a quarter). The worked-value figures keep their pages' numbers.
"""
from __future__ import annotations

import contextlib
import math

from mass_kit import (mass, label, hatch, baseline, knockout_lines, vcard,
                      time_axis, payment, carry, INK, SURF, BCX)

AY = 338                     # the time axis, shared by every figure
TL0, TL1 = 64, 296           # its usual ends


def _block(f, x, top, h, kind, w):
    """One piece of a value standing at x: 'solid' a payment, 'out' a value
    carried here, 'int' interest (solid), 'dash' a hypothetical value."""
    if h <= 0:
        return
    if kind == "solid":
        f.rect(x - w / 2, top, w, h, fill=INK)
    elif kind == "out":
        f.rect(x - w / 2, top, w, h, fill="none", stroke=INK, stroke_width="2")
    elif kind == "int":
        # solid, with a 2.5 px cut of ground below it so stacked slices count
        f.rect(x - w / 2 - 1, top - 1, w + 2, h - 1.5, fill=INK)
    elif kind == "dash":
        f.rect(x - w / 2, top, w, h, fill="none", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
    elif kind == "dashint":
        f.rect(x - w / 2, top, w, h, fill=hatch(f), stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")


def _stack(f, x, base, blocks, w=26, frm=None, dur=0.4, gap=0.3):
    """Blocks [(height, kind), ...] stacked upward from `base`; returns the top.

    How they play in: interest rises from the block below it (`dur`, `gap`
    seconds), and `frm` says, block by block, where a value travels in from:
    None, or the options of a move, with `x0` the date it comes from (it
    starts standing on the axis there unless `y` says otherwise)."""
    y = base
    for n, (h, kind) in enumerate(blocks):
        src = dict(frm[n]) if frm and frm[n] else None
        if src:
            src.setdefault("gap", src.get("dur", 0.65))
            how = f.motion("M", x=src.pop("x0", x) - x, y=src.pop("y", AY - y), **src)
        elif kind == "int":
            how = f.motion("U", dur=dur, gap=gap)
        elif kind == "dash":
            how = f.motion("F", gap=gap)
        else:
            how = contextlib.nullcontext()
        with how:
            _block(f, x, y - h, h, kind, w)
        y -= h
    return y


# ═══════════════════════════════════════════════════════════════════════════

@mass("Present Value", "A solid payment of 1,000 at time 5 carried back to time 0 by v to "
      "the fifth, where it is an outline bar of 747.26; a dashed outline above it shows the "
      "interest still to come")
def present_value():
    f = vcard()
    with f.together():
        xs = time_axis(f, TL0, TL1, AY, 5)
    u = 0.21                                   # px per unit
    fv, pv = 1000, 1000 / 1.06 ** 5
    # the payment stands at time 5; its value travels back five years, shrinking
    # as it goes, and what it lost on the way is the interest still to come
    with f.phase(1):
        payment(f, xs[5], AY, fv * u, width=34)
    with f.phase(3), f.motion("M", x=xs[5] - xs[0], sy=fv / pv, dur=1.5):
        payment(f, xs[0], AY, pv * u, width=34, solid=False)
    with f.phase(4):
        payment(f, xs[0], AY - pv * u, (fv - pv) * u, width=34, dashed=True)
    with f.phase(1):
        label(f, xs[5], AY - fv * u - 12, "1,000")
    with f.phase(4), f.emph(1.2):
        label(f, xs[0] + 26, AY - pv * u / 2 + 6, "747.26", anchor="start")
    with f.phase(2):
        carry(f, xs[5] - 24, xs[0] + 24, AY - fv * u - 40, "× v^5")
    with f.phase(4):
        label(f, xs[0], AY + 46, "PV", size=12)
    return f


@mass("Future Value", "Payments of 100 at times 0, 1 and 2 piled up at time 4, each "
      "carried forward as an outline bar with the interest it earned solid on top, the "
      "largest on the payment made first")
def future_value():
    f = vcard()
    with f.together():
        xs = time_axis(f, TL0, TL1, AY, 4)
    u, i = 56, 0.10
    top = AY
    # three payments are made; each in turn is carried to time 4 and lands on the
    # pile, where the interest it earned on the way rises on it; the pile is FV
    for k in range(3):
        if k:
            f.beat(0.2)
        with f.phase(1), f.together():
            payment(f, xs[k], AY, u, width=28)
            label(f, xs[k], AY - u - 10, "100", size=12)
        grown = u * (1 + i) ** (4 - k)
        with f.phase(3):
            top = _stack(f, xs[4], top, [(u, "out"), (grown - u, "int")], w=34,
                         frm=[dict(x0=xs[k], sx=28 / 34, dur=0.6), None], gap=0.25)
    with f.phase(2):
        carry(f, xs[2] + 24, xs[4] - 26, AY - u - 26, "grow")
    with f.phase(4), f.emph():
        label(f, xs[4], top - 12, "FV₄")
    return f


@mass("Accumulated Value", "Deposits of 500 at time 0 and 800 at time 2 carried to time 4 "
      "at 5%, stacked there as outline bars each topped by its solid interest: 1,489.75")
def accumulated_value():
    f = vcard()
    with f.together():
        xs = time_axis(f, TL0, TL1, AY, 4)
    u, i = 0.115, 0.05
    # two deposits; the 500 travels four years and earns its interest, the 800
    # travels two, lands on top and earns less; the pile is the accumulated value
    with f.phase(1):
        payment(f, xs[0], AY, 500 * u, width=30)
        f.beat(0.2)
        payment(f, xs[2], AY, 800 * u, width=30)
        label(f, xs[0], AY - 500 * u - 10, "500", size=12)
        label(f, xs[2], AY - 800 * u - 10, "800", size=12)
    with f.phase(3):
        top = _stack(f, xs[4], AY, [(500 * u, "out"), (500 * u * (1.05 ** 4 - 1), "int"),
                                    (800 * u, "out"), (800 * u * (1.05 ** 2 - 1), "int")], w=36,
                     frm=[dict(x0=xs[0], sx=30 / 36, dur=0.8), None,
                          dict(x0=xs[2], sx=30 / 36, dur=0.8), None], gap=0.4)
    with f.phase(4), f.emph():
        label(f, xs[4], top - 12, "1,489.75")
    with f.phase(2):
        carry(f, xs[2] + 22, xs[4] - 28, AY - 800 * u - 28)
    return f


@mass("Current Value", "Payments of 1,000 at times 0 and 4 moved to time 2 at 5%: the first "
      "grown, with its interest solid on top, the second discounted to 907.03, stacked "
      "into 2,009.53")
def current_value():
    f = vcard()
    with f.together():
        xs = time_axis(f, TL0, TL1, AY, 4)
    u = 0.11
    # a payment either side of time 2; both are sent there: the later one comes
    # back and shrinks, the earlier one goes forward and earns interest on top
    with f.phase(1):
        payment(f, xs[0], AY, 1000 * u, width=30)
        payment(f, xs[4], AY, 1000 * u, width=30)
        label(f, xs[0], AY - 1000 * u - 10, "1,000", size=12)
        label(f, xs[4], AY - 1000 * u - 10, "1,000", size=12)
    back = 1000 / 1.05 ** 2
    with f.phase(3):
        top = _stack(f, xs[2], AY, [(back * u, "out"), (1000 * u, "out"),
                                    (1000 * u * (1.05 ** 2 - 1), "int")], w=36,
                     frm=[dict(x0=xs[4], sx=30 / 36, sy=1000 / back, dur=0.8),
                          dict(x0=xs[0], sx=30 / 36, dur=0.8), None])
    ya = AY - 1000 * u - 40
    with f.phase(2):
        carry(f, xs[0] + 18, xs[2] - 24, ya, "× 1.05²")
        carry(f, xs[4] - 18, xs[2] + 24, ya, "× v²")
    with f.phase(4), f.emph():
        label(f, xs[2], top - 12, "2,009.53")
    return f


@mass("Interest Rate", "One unit at time 0 carried to time 1, where it stands as an outline "
      "bar of 1 with the interest i solid on top")
def interest_rate():
    f = vcard()
    with f.together():
        xs = time_axis(f, 104, 256, AY, 1)
    h, i = 176, 0.25
    # one unit is lent at time 0; a year on the same unit is there, and the
    # interest it earned, i, has grown on top of it
    with f.phase(1):
        payment(f, xs[0], AY, h, width=56)
    with f.phase(3):
        _stack(f, xs[1], AY, [(h, "out")], w=56, frm=[dict(x0=xs[0], dur=0.9)])
    with f.phase(4):
        _stack(f, xs[1], AY - h, [(h * i, "int")], w=56, dur=0.7)
    with f.phase(1):
        label(f, xs[0], AY - h / 2 + 6, "1", size=15, on_ink=True)
    with f.phase(3):
        label(f, xs[1], AY - h / 2 + 6, "1", size=15)
    with f.phase(4), f.emph(1.3):
        label(f, xs[1] + 40, AY - h - h * i / 2 + 6, "i", size=15, anchor="start")
    with f.phase(2):
        carry(f, xs[0] + 34, xs[1] - 34, AY - h - h * i - 26, "× (1 + i)")
    return f


def _year(f, x, x_prev, p, adds, w, dur=0.4, gap=0.25):
    """A period's bar at x: the outline principal with the blocks `adds` on it.
    It plays in as last period's bar carried over from `x_prev` (the principal
    and every block but the last), and then the period's own interest rises."""
    over = dict(x=x_prev - x, dur=dur, gap=0)
    with f.motion("M", **over):
        _block(f, x, AY - p, p, "out", w)
    y = AY - p
    for n, add in enumerate(adds):
        if n < len(adds) - 1:
            with f.motion("M", **over):
                _block(f, x, y - add, add, "int", w)
        else:
            f.beat(dur)
            with f.motion("U", dur=0.4, gap=gap):
                _block(f, x, y - add, add, "int", w)
        y -= add
    return y


def _growth(f, compound):
    """Years 0 to 5 at 20%: an outline principal with one solid block of
    interest per year stacked on it. The principal is step 1; each year's bar
    is step 2, last year's bar carried over and one more block risen on it."""
    with f.together():
        xs = time_axis(f, 60, 300, AY, 5)
    p, i, w = 96, 0.20, 28
    tops = []
    for t, x in enumerate(xs):
        if t == 0:
            with f.phase(1):
                payment(f, x, AY, p, width=w)
            tops.append(AY - p)
            continue
        adds = []
        bal = p
        for _ in range(t):
            add = bal * i if compound else p * i
            adds.append(add)
            bal += add
        with f.phase(2):
            tops.append(_year(f, x, xs[t - 1], p, adds, w))
    return xs, p, i, tops


@mass("Simple Interest", "A principal at each year from 0 to 5 with one equal solid block "
      "of interest stacked on it per year, so the tops rise in a straight line")
def simple_interest():
    f = vcard()
    # the principal; each year last year's bar is carried over and the same
    # block of interest is added, so five years on it is P and five equal blocks
    xs, p, i, tops = _growth(f, compound=False)
    with f.phase(1):
        label(f, xs[0], AY - p - 12, "P", size=14)
    with f.phase(3), f.emph():
        label(f, xs[5], tops[5] - 12, "P(1 + 5i)", size=12)
    return f


@mass("Compound Interest", "A principal at each year from 0 to 5 with a solid block of "
      "interest stacked per year, each block a fifth of the bar below it, so the blocks "
      "grow and the bars climb above the dashed straight line of simple interest")
def compound_interest():
    f = vcard()
    # the principal and the straight line simple interest would follow; each
    # year last year's whole bar is carried over and earns a block a fifth of
    # itself, so the blocks grow and the bars leave the line
    xs, p, i, tops = _growth(f, compound=True)
    # simple interest's straight line, which compound growth climbs above
    with f.phase(1), f.motion("W", dur=0.8):
        f.line(xs[0], AY - p, xs[5] + 22, AY - p - p * i * (5 + 22 / (xs[1] - xs[0])),
               cls="", stroke=INK, stroke_width="2", stroke_dasharray="5 4")
    with f.phase(1):
        label(f, xs[0], AY - p - 12, "P", size=14)
    with f.phase(3), f.emph():
        label(f, xs[5], tops[5] - 12, "P(1 + i)⁵", size=12)
    return f


@mass("Accumulation Function", "One unit at time 0 and its value at each later date as an "
      "outline bar with the growth solid on top; the tops trace a(t), which starts at 1 "
      "and never falls")
def accumulation_function():
    f = vcard()
    with f.together():
        xs = time_axis(f, 60, 300, AY, 5, labels=["0", "", "", "", "", "t"])
    p, i, w = 92, 0.20, 30
    # one unit at time 0; date by date it is carried on, the growth on top of
    # it starting at what it was a date earlier and stretching: a(t) never falls
    with f.phase(1):
        payment(f, xs[0], AY, p, width=w)
        label(f, xs[0], AY - p / 2 + 6, "1", size=15, on_ink=True)
    for t in range(1, 6):
        a = (1 + i) ** t
        was = (1 + i) ** (t - 1) - 1
        with f.phase(2):
            top = _stack(f, xs[t], AY, [(p, "out"), (p * (a - 1), "int")], w=w,
                         frm=[dict(x0=xs[t - 1], dur=0.6, gap=0),
                              dict(x0=xs[t - 1], y=0, sy=was / (a - 1), dur=0.6)])
    with f.phase(3), f.emph():
        label(f, xs[5], top - 12, "a(t)", size=14)
    return f


@mass("Fund Accumulation", "A fund of 1,000 at 8% a year: each year's bar is last year's "
      "balance in outline, its interest solid on top and the year's deposit solid above "
      "that, or a withdrawal of 200 as a dashed block taken away")
def fund_accumulation():
    f = vcard()
    with f.together():
        xs = time_axis(f, 56, 304, AY, 5)
    u, i, w = 0.105, 0.08, 30
    flows = [0, 300, 300, -200, 300]
    bal = 1000.0
    # the fund starts at 1,000; every year last year's balance is carried over,
    # its interest rises on it, and then the deposit lands on top or the
    # withdrawal is cut out of the top
    payment(f, xs[0], AY, bal * u, width=w, solid=False)
    label(f, xs[0], AY - bal * u - 10, "1,000", size=12)
    for k in range(1, 6):
        c = flows[k - 1]
        blocks = [(bal * u, "out"), (bal * i * u, "int")]
        frm = [dict(x0=xs[k - 1], dur=0.35), None]
        if c > 0:
            blocks.append((c * u, "solid"))
            frm.append(dict(y=-30, dur=0.35))
        with f.phase(1):
            top = _stack(f, xs[k], AY, blocks, w=w, frm=frm, dur=0.3, gap=0.25)
            if c < 0:
                # the withdrawal: the top of the balance removed, left as a dashed block
                with f.together():
                    f.rect(xs[k] - w / 2, top, w, -c * u, fill=SURF, stroke="none")
                    f.rect(xs[k] - w / 2, top, w, -c * u, fill="none", stroke=INK,
                           stroke_width="2", stroke_dasharray="5 4")
                    label(f, xs[k], top - 10, "−200", size=12)
            elif c > 0:
                label(f, xs[k], top - 10, "+300", size=12)
        bal = bal * (1 + i) + c
    return f


@mass("Net Present Value", "Inflows of 300, 400, 400 and 300 at times 1 to 4 carried back "
      "to time 0 at 10% and stacked beside the hatched outlay of 1,000; the solid top of the "
      "stack above the outlay is the NPV, 109")
def net_present_value():
    f = vcard()
    with f.together():
        xs = time_axis(f, 80, 300, AY, 4)
    u, i, w = 0.2, 0.10, 26
    flows = [300, 400, 400, 300]
    # the outlay is paid at time 0 and the inflows come later; each inflow is
    # carried back, shrinking, onto a pile beside the outlay; what the pile
    # has above the outlay is the NPV
    # time 0: the outlay (hatched, what is paid out) beside the inflows' values
    xo, xp = xs[0] - 15, xs[0] + 15
    f.rect(xo - w / 2, AY - 1000 * u, w, 1000 * u, fill=hatch(f), stroke=INK,
           stroke_width="2")
    label(f, xo - w / 2 - 6, AY - 1000 * u / 2 + 6, "1,000", anchor="end", size=12)
    y = AY
    pvs = [c / (1 + i) ** (t + 1) for t, c in enumerate(flows)]
    for t, (c, pv) in enumerate(zip(flows, pvs)):
        if t:
            f.beat(0.15)
        with f.phase(1):
            payment(f, xs[t + 1], AY, c * u, width=w)
    total = sum(pvs)
    # the part of the stack the outlay uses up in outline, the rest solid: the NPV
    for t, pv in enumerate(pvs):
        with f.phase(3), f.motion("M", x=xs[t + 1] - xp, y=AY - y, sy=flows[t] / pv,
                                  dur=0.55, gap=0.55):
            f.rect(xp - w / 2, y - pv * u, w, pv * u, fill="none", stroke=INK,
                   stroke_width="2")
        y -= pv * u
    with f.phase(4), f.motion("U", dur=0.6):
        f.rect(xp - w / 2, AY - total * u, w, (total - 1000) * u, fill=INK)
    with f.phase(4), f.emph(1.25):
        label(f, xp + w / 2 + 6, AY - total * u + 10, "NPV", anchor="start", size=12)
    with f.phase(2):
        carry(f, xs[4] - 18, xp + w / 2 + 8, AY - 400 * u - 30, "× vᵗ")
    return f


@mass("Discount Factor", "A payment of 1 at time 4 valued at each earlier date as an outline "
      "bar, each step back a period multiplying it by v, down to v⁴ at time 0")
def discount_factor():
    f = vcard()
    with f.together():
        xs = time_axis(f, TL0, TL1, AY, 4)
    h, v, w = 210, 0.8, 22
    tops = [AY - h * v ** (4 - k) for k in range(5)]
    # a payment of 1 at time 4; it steps back one period at a time, each step
    # shrinking it by v, and four steps leave v⁴ at time 0
    with f.phase(1):
        payment(f, xs[4], AY, h, width=w)
    for k in range(4):     # the value a step later, moved back and shrunk by v
        with f.phase(5 - k), f.motion("M", x=xs[k + 1] - xs[k], sy=1 / v, dur=0.55, gap=0):
            _block(f, xs[k], AY - (AY - tops[k]), AY - tops[k], "out", w)
    for k in range(4):     # each step back a period, low in the gap between bars
        with f.phase(5 - k):
            carry(f, xs[k + 1] - w / 2 - 3, xs[k] + w / 2 + 4, AY - 40)
            label(f, (xs[k] + xs[k + 1]) / 2, AY - 56, "× v", size=12)
    with f.phase(1):
        label(f, xs[4], tops[4] - 12, "1")
    with f.phase(6), f.emph(1.25):
        label(f, xs[0], tops[0] - 12, "v⁴")
    return f


@mass("Discount Rate", "A loan of 1 repaid at time 1; at time 0 the lender takes the "
      "interest d off the front, a hatched slice on top of a dashed outline of the 1, and "
      "advances only the solid 1 − d")
def discount_rate():
    f = vcard()
    with f.together():
        xs = time_axis(f, 104, 256, AY, 1)
    h, d, w = 220, 0.20, 56
    # 1 is to be repaid at time 1; brought to time 0 it shrinks to the 1 − d that
    # is advanced, and the slice it lost is d, the interest taken off the front
    with f.phase(1):
        payment(f, xs[1], AY, h, width=w)
    with f.phase(2), f.motion("M", x=xs[1] - xs[0], sy=1 / (1 - d), dur=1.2, gap=1.2):
        _block(f, xs[0], AY - h * (1 - d), h * (1 - d), "solid", w)
    with f.phase(3), f.motion("F", dur=0.6):
        _block(f, xs[0], AY - h, h * d, "dashint", w)
    with f.phase(1):
        label(f, xs[1], AY - h / 2 + 6, "1", size=15, on_ink=True)
    with f.phase(3), f.emph(1.3):
        label(f, xs[0] - w / 2 - 8, AY - h + h * d / 2 + 6, "d", anchor="end", size=15)
    with f.phase(2):
        label(f, xs[0], AY - h * (1 - d) / 2 + 6, "1 − d", size=13, on_ink=True)
    return f


@mass("Effective Discount Rate", "The 1 − d advanced at time 0 grows to 1 at time 1: an "
      "outline bar of 1 − d with the interest d solid on top, d a slice of the end value")
def effective_discount_rate():
    f = vcard()
    with f.together():
        xs = time_axis(f, 104, 256, AY, 1)
    h, d, w = 220, 0.20, 56
    # 1 − d is advanced at time 0; a year on it is still there and interest has
    # grown on it to make 1; that interest is d, a slice of the end value
    with f.phase(1):
        payment(f, xs[0], AY, h * (1 - d), width=w)
    with f.phase(3):
        _stack(f, xs[1], AY, [(h * (1 - d), "out")], w=w, frm=[dict(x0=xs[0], dur=0.9)])
    with f.phase(4):
        _stack(f, xs[1], AY - h * (1 - d), [(h * d, "int")], w=w, dur=0.7)
    with f.phase(1):
        label(f, xs[0], AY - h * (1 - d) / 2 + 6, "1 − d", size=13, on_ink=True)
    with f.phase(3):
        label(f, xs[1], AY - h * (1 - d) / 2 + 6, "1 − d", size=13)
    with f.phase(5), f.emph(1.3):
        label(f, xs[1] + w / 2 + 8, AY - h + h * d / 2 + 6, "d", anchor="start", size=15)
    with f.phase(4):
        label(f, xs[1], AY - h - 12, "1", size=15)
    with f.phase(2):
        carry(f, xs[0] + w / 2 + 6, xs[1] - w / 2 - 6, AY - h * (1 - d) - 24)
    return f


QUARTERS = ["0", "¼", "½", "¾", "1"]


@mass("Convertible m-thly", "A year cut into four quarters; one unit at time 0 and its "
      "balance at the end of each quarter, every quarter adding a solid block of 10% of "
      "what is there, to 1.4641")
def convertible_m_thly():
    f = vcard()
    with f.together():
        xs = time_axis(f, 64, 296, AY, 4, labels=QUARTERS)
    p, j, w = 140, 0.10, 30
    # one unit; after a quarter it has earned a quarter of the quoted rate; each
    # later quarter the whole balance is carried over and earns 10% of itself
    with f.phase(1):
        payment(f, xs[0], AY, p, width=w)
        label(f, xs[0], AY - p / 2 + 6, "1", size=15, on_ink=True)
    for k in range(1, 5):
        adds, bal = [], p
        for _ in range(k):
            adds.append(bal * j)
            bal *= 1 + j
        with f.phase(2 if k == 1 else 4):
            top = _year(f, xs[k], xs[k - 1], p, adds, w, dur=0.45, gap=0.3)
    with f.phase(3):
        label(f, xs[1], AY - p - p * j - 12, "i^{(4)}/4", size=12)
    with f.phase(5), f.emph():
        label(f, xs[4], top - 12, "1.4641", size=12)
    return f


@mass("Nominal Interest Rate", "For one effective rate, the nominal rate quoted for m = 1, 2, "
      "4 and 12: a solid bar cut into m equal pieces, shorter as m grows, down toward the "
      "dashed line at δ")
def nominal_interest_rate():
    f = vcard()
    ms = [1, 2, 4, 12]
    with f.together():
        xs = time_axis(f, 82, 278, AY, 3, labels=["m = 1", "2", "4", "12"])
    i_eff, s, w = 1.0, 228, 40               # i = 100%, exaggerated so the gaps show
    # the effective rate i, credited once; quoted for 2, 4, 12 periods the same
    # year's growth needs a smaller rate each time (the bar starts at the last
    # one's height and shrinks, then is cut into m), never below δ
    was = None
    for x, m in zip(xs, ms):
        r = m * ((1 + i_eff) ** (1 / m) - 1)
        if was is None:
            with f.phase(1):
                payment(f, x, AY, r * s, width=w)
        else:
            with f.phase(2), f.motion("M", x=was[0] - x, sy=was[1] / r, dur=0.6, gap=0.6):
                _block(f, x, AY - r * s, r * s, "solid", w)
        with f.phase(2):
            knockout_lines(f, ys=[AY - r * s * k / m for k in range(1, m)],
                           box=(x - w / 2, 0, x + w / 2, 0), width=2.5)
        was = (x, r)
    delta = math.log(1 + i_eff)
    with f.phase(3):
        with f.motion("W", dur=0.8):
            f.line(xs[0] - 30, AY - delta * s, xs[3] + 34, AY - delta * s, cls="", stroke=INK,
                   stroke_width="2", stroke_dasharray="5 4")
        label(f, xs[3] + 38, AY - delta * s + 6, "δ", anchor="start", size=14)
    with f.phase(1):
        label(f, xs[0], AY - s - 12, "i", size=14)
    with f.phase(2):
        label(f, xs[3], AY - 12 * (2 ** (1 / 12) - 1) * s - 26, "i^{(12)}", size=13)
    return f


@mass("Nominal Interest Rate Convertible m-thly", "One unit at time 0 and, at time 1, the "
      "quoted 1 + i⁽⁴⁾ as a dashed bar beside what it earns: 1 with four quarterly blocks of "
      "interest stacked solid, each 10% of the balance, ending above the quote")
def nominal_convertible():
    f = vcard()
    with f.together():
        xs = time_axis(f, 70, 250, AY, 4, labels=QUARTERS)
    p, j, w = 150, 0.10, 32
    # one unit; the quote is that unit with four equal quarters of interest
    # counted on it; what it earns is the unit with four quarters each paid on
    # the balance so far, each block bigger, ending above the quote
    with f.phase(1):
        payment(f, xs[0], AY, p, width=w)
        label(f, xs[0], AY - p / 2 + 6, "1", size=15, on_ink=True)
    # the quote: four equal quarters of 10% of the original 1, as if credited once
    xq, xe = xs[4] - 20, xs[4] + 20
    with f.phase(2):
        _stack(f, xq, AY, [(p, "dash")] + [(p * j, "dash")] * 4, w=w,
               frm=[dict(x0=xs[0], dur=0.6)] + [None] * 4, gap=0.2)
    blocks, bal = [(p, "out")], p
    for _ in range(4):
        blocks.append((bal * j, "int"))
        bal *= 1 + j
    with f.phase(3):
        top = _stack(f, xe, AY, blocks, w=w, frm=[dict(x0=xs[0], dur=0.6)] + [None] * 4,
                     gap=0.25)
    with f.phase(2):
        label(f, xq - w / 2 - 6, AY - p * (1 + 4 * j) + 12, "1 + i^{(4)}", anchor="end", size=12)
    with f.phase(4), f.emph():
        label(f, xe, top - 12, "1 + i", size=12)
    return f
