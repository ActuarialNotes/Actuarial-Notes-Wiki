"""Direction A, "Mass": Exam FM figures, set 3 (non-level and continuous annuities,
then loans).

Conventions in this set (the brief's "money through time"):
- a payment is a solid bar standing on its date, its height the amount;
- a value carried to another date is an outline bar, dashed if hypothetical;
- what is owed (a loan's outstanding balance) or taken off (the discount in a
  present value) is hatched;
- on the loan pages a payment is split into its principal (solid) and its
  interest (an outline stacked on top), standing on the balance still owed
  after it (hatched). Each column is then the balance a period earlier grown by
  its interest, so the solid principal is the step the balance falls by.
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, vcard, time_axis, payment,
                      carry, knockout_lines, INK, SURF,
                      BX0, BY0, BX1, BY1, BCX, BCY)


def _ann(n, i):
    return (1 - (1 + i) ** -n) / i


AXY = 360          # the time axis's height on every card of this set


def _units(f, x, y, n, u, w=22, solid=True, cut_phase=None):
    """A bar of n unit blocks (height u each) cut apart by knockout lines.
    `cut_phase(k)` names the step in which the cut at height k plays in."""
    if n <= 0:
        return
    if solid:
        f.rect(x - w / 2, y - n * u, w, n * u, fill=INK)
        if cut_phase is None:
            knockout_lines(f, ys=[y - k * u for k in range(1, n)],
                           box=(x - w / 2, 0, x + w / 2, 0))
        else:
            for k in range(1, n):
                with f.phase(cut_phase(k)):
                    knockout_lines(f, ys=[y - k * u], box=(x - w / 2, 0, x + w / 2, 0))
    else:
        for k in range(n):
            f.rect(x - w / 2 + 1, y - (k + 1) * u + 1, w - 2, u - 2, fill="none",
                   stroke=INK, stroke_width="2")


# ── non-level annuities ─────────────────────────────────────────────────────


@mass("Arithmetic Increasing Annuity", "Six payments of 1, 2, 3, 4, 5 and 6 unit blocks "
      "on a time line, each one block taller than the last, so the blocks line up in "
      "layers that are level annuities starting one period apart")
def arithmetic_increasing():
    f = vcard()
    with f.together():
        xs = time_axis(f, 50, 314, AXY, 6)
    u = 40
    dx = xs[1] - xs[0]
    # a payment of 1; each later payment is the one before it carried a period on
    # and grown by one block; then the cuts run across layer by layer, each layer
    # a level annuity starting a period after the one beneath
    for j in range(1, 7):
        move = (f.motion("U", dur=0.5) if j == 1 else
                f.motion("M", x=-dx, sy=(j - 1) / j, dur=0.6, gap=0.42))
        with f.phase(1 if j == 1 else 2), move:
            _units(f, xs[j], AXY, j, u, w=26, cut_phase=lambda k: 2 + k)
    with f.phase(1):
        label(f, xs[1], AXY - u - 10, "1", size=13)
    with f.phase(2):
        label(f, xs[6], AXY - 6 * u - 10, "6", size=13)
    return f


@mass("Decreasing Annuity", "Solid payments of 5, 4, 3, 2 and 1 unit blocks with the "
      "increasing payments 1 to 5 stacked on them as outlines, every column reaching the "
      "same height n + 1")
def decreasing_annuity():
    f = vcard()
    n, u = 5, 40
    with f.together():
        xs = time_axis(f, 62, 300, AXY, n)
    # the decreasing payments 5, 4, 3, 2, 1; the increasing payments 1 to 5 are
    # stacked on them block by block; every column comes to the same n + 1
    for j in range(1, n + 1):
        dec = n - j + 1
        with f.phase(1), f.motion("U", dur=0.45, gap=0.22):
            _units(f, xs[j], AXY, dec, u, w=28)
        with f.phase(2), f.motion("U", dur=0.3, gap=0.1):
            f.beat(0.15)
            for k in range(j):
                y = AXY - (dec + k + 1) * u
                f.rect(xs[j] - 13, y + 1.5, 26, u - 3, fill="none", stroke=INK,
                       stroke_width="2")
    top = AXY - (n + 1) * u
    with f.phase(3):
        with f.motion("W", dur=0.8, gap=0.6):
            f.line(xs[1] - 20, top, xs[n] + 20, top, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="5 4")
        with f.emph(1.2):
            label(f, BCX + 6, top - 10, "n + 1", size=13)
    with f.phase(1):
        label(f, xs[1] - 20, AXY - 2.5 * u + 5, "(Da)", anchor="end", size=12)
    with f.phase(2):
        label(f, xs[1] - 20, AXY - 5.5 * u + 5, "(Ia)", anchor="end", size=12)
    return f


@mass("Arithmetic Progression", "Payments of 100 rising by 50 a period to 350: each bar a "
      "level block P of 100 with one more block Q of 50 on top than the bar before")
def arithmetic_progression():
    f = vcard()
    with f.together():
        xs = time_axis(f, 50, 314, AXY, 6)
    s = 0.72                       # px per unit of money: 350 → 252
    P, Q = 100, 50
    # the level P at every date; then date by date the blocks of Q are counted on,
    # one more than the date before, and the payment is named
    for j in range(1, 7):
        x = xs[j]
        with f.phase(1), f.motion("U", dur=0.4, gap=0.12):
            f.rect(x - 13, AXY - P * s, 26, P * s, fill=INK)
        with f.phase(j):
            with f.motion("U", dur=0.3, gap=0.13):
                for k in range(j - 1):
                    y0 = AXY - P * s - (k + 1) * Q * s
                    f.rect(x - 13, y0, 26, Q * s - 4, fill=INK)
            label(f, x, AXY - (P + (j - 1) * Q) * s - 12 - (4 if j > 1 else 0),
                  f"{P + (j - 1) * Q}", size=11)
    with f.phase(1):
        label(f, xs[1], AXY - P * s / 2 + 6, "P", on_ink=True, size=14)
    with f.phase(2):
        label(f, xs[2], AXY - P * s - Q * s / 2 + 4, "Q", on_ink=True, size=14)
    return f


@mass("Geometric Increasing Annuity", "Six payments, each 1.2 times the one before, "
      "rising from 1.00 to 2.49; each bar is cut where the bar before it stopped, so the "
      "piece on top is always a fifth of what it grew from")
def geometric_increasing():
    f = vcard()
    with f.together():
        xs = time_axis(f, 50, 314, AXY, 6)
    g, s = 0.20, 104               # 2.49 → 259 px
    dx = xs[1] - xs[0]
    # a payment of 1.00; each later payment starts as the one before it, is carried
    # a period on and grows by the factor 1.2, the cut marking where it grew from
    for j in range(1, 7):
        amt = (1 + g) ** (j - 1)
        move = (f.motion("U") if j == 1 else
                f.motion("M", x=-dx, sy=1 / (1 + g), dur=0.7, gap=0.5))
        with f.phase(1 if j == 1 else 2 if j <= 3 else 4), move:
            f.rect(xs[j] - 13, AXY - amt * s, 26, amt * s, fill=INK)
            if j > 1:
                prev = amt / (1 + g)
                knockout_lines(f, ys=[AXY - prev * s], box=(xs[j] - 13, 0, xs[j] + 13, 0),
                               width=3)
    with f.phase(1):
        label(f, xs[1], AXY - s - 12, "1.00", size=11)
    with f.phase(4):
        f.beat(0.3)
        label(f, xs[6], AXY - (1 + g) ** 5 * s - 12, "2.49", size=11)
    with f.phase(3), f.emph(1.2):
        label(f, xs[3], AXY - (1 + g) ** 2 * s - 34, "× 1.2", size=13)
    return f


@mass("Geometric Progression", "Ten payments growing 3% a period, each split into its "
      "present value at 8% (solid) and the discount taken off it (hatched); the payments "
      "rise while their present values fall")
def geometric_progression():
    f = vcard()
    i, g, n = 0.08, 0.03, 10
    with f.together():
        xs = time_axis(f, 34, 314, AXY, n, labels=["0", "1", "", "", "", "5", "", "", "", "", "10"])
    s = 200                         # 1.305 → 261 px
    # each payment arrives whole and is discounted where it stands: the solid sinks
    # from the payment to its present value and uncovers the discount taken off.
    # The payments climb from 1 to 1.30 while what is left of them falls
    for k in range(1, n + 1):
        amt = (1 + g) ** (k - 1)
        pv = amt * (1 + i) ** -k
        x = xs[k]
        with f.phase(1 if k == 1 else 2), f.together():
            with f.motion("F", dur=0.2, gap=0.42):
                f.rect(x - 9, AXY - amt * s, 18, (amt - pv) * s, fill=hatch(f), stroke=INK,
                       stroke_width="2")
            with f.motion("M", sy=amt / pv, dur=0.75, gap=0.42):
                f.rect(x - 9, AXY - pv * s, 18, pv * s, fill=INK)
    with f.phase(3), f.emph(1.2):
        label(f, xs[1] - 14, AXY - 0.5 * s + 5, "PV", anchor="end", size=13)
    with f.phase(2):
        f.beat(0.3)
        label(f, xs[n], AXY - (1 + g) ** (n - 1) * s - 12, "1.30", size=11)
    with f.phase(1):
        f.beat(0.2)
        label(f, xs[1], AXY - s - 12, "1", size=11)
    return f


@mass("Payable m-thly", "Four years on a time line: each year's 1 paid as four solid "
      "quarterly payments of a quarter, standing beside the dashed outline of the single "
      "year-end payment of 1 they replace")
def payable_m_thly():
    f = vcard()
    with f.together():
        xs = time_axis(f, 46, 306, AXY, 4)
    h, m = 200, 4
    step = (xs[1] - xs[0]) / m
    # the 1 due at each year end; then each 1 is cut into four quarters stacked in
    # its outline, and the quarters are handed back through the year to their dates
    for yr in range(4):
        with f.phase(1):
            payment(f, xs[yr + 1], AXY, h, width=26, dashed=True)
        for j in range(1, m + 1):
            x, width, height = xs[yr] + step * j, 10, h / m
            with f.phase(2 if yr == 0 else 3), f.motion(
                    "M", x=step * (m - j), y=-(j - 1) * height, sx=26 / width,
                    dur=0.7, gap=0.2):
                if j == 1:
                    f.beat(0.2)
                # mass_kit.payment's own bar, drawn here so that it can travel
                f.rect(x - width / 2, AXY - height, width, height, fill=INK)
    with f.phase(1):
        label(f, xs[1], AXY - h - 12, "1", size=14)
    with f.phase(2), f.emph(1.25):
        f.beat(0.3)
        label(f, xs[0] + step, AXY - h / m - 12, "¼", size=14)
    return f


@mass("Payable Continuously", "One year's payment of 1 drawn as area: four quarterly "
      "blocks, then twelve monthly blocks with thinner gaps, then one unbroken band, the "
      "same amount of ink in each row")
def payable_continuously():
    f = vcard()
    x0, x1 = 120, 318
    rows = [(4, "m = 4"), (12, "m = 12"), (None, "m → ∞")]
    hgt, gap = 56, 32
    ytop = 104
    # the year's 1 runs in and is cut into four payments; the same 1 is brought
    # down and cut into twelve; brought down again it is left whole, a flow
    for r, (m, name) in enumerate(rows):
        yb = ytop + r * (hgt + gap) + hgt
        with f.phase(r + 1):
            move = (f.motion("R", dur=0.7, gap=0.65) if r == 0 else
                    f.motion("M", y=-(hgt + gap), dur=0.8, gap=0.75))
            with move:
                f.rect(x0, yb - hgt, x1 - x0, hgt, fill=INK)
            if m:
                w = (x1 - x0) / m
                knockout_lines(f, xs=[x0 + w * k for k in range(1, m)],
                               box=(0, yb - hgt, 0, yb), width=10 if m == 4 else 4)
            with f.emph(1.15 if m is None else 0):
                label(f, x0 - 14, yb - hgt / 2 + 6, name, anchor="end", size=13)
    yax = ytop + 3 * (hgt + gap) - gap + 2
    with f.together():
        baseline(f, x0 - 4, x1 + 4, yax)
        for x, t in ((x0, "0"), (x1, "1")):
            f.line(x, yax, x, yax + 6, cls="", stroke=INK, stroke_width="2")
            label(f, x, yax + 22, t, size=12, bold=False)
    return f


@mass("Continuous Annuity", "A payment of 1 a year flowing from 0 to n drawn as a band; "
      "the part under the discount curve vᵗ is solid, the present value ā, and the part "
      "above it, the discount, is hatched")
def continuous_annuity():
    f = vcard()
    x0, x1, h = 64, 300, 250
    delta, n = math.log(1.06), 8
    # 1 a year flows from 0 to n, a band; the discount curve then runs along it,
    # and what lies under the curve is the present value, the rest the discount
    with f.together():
        baseline(f, x0 - 8, x1 + 8, AXY)
    top = AXY - h
    with f.phase(1), f.motion("W", dur=1.1):
        f.rect(x0, top, x1 - x0, h, fill=hatch(f), stroke=INK, stroke_width="2")
    pts = [(x0, AXY)]
    for k in range(121):
        t = n * k / 120
        pts.append((x0 + (x1 - x0) * t / n, AXY - h * math.exp(-delta * t)))
    pts.append((x1, AXY))
    with f.phase(2), f.motion("W", dur=1.4, gap=1.2):
        f.polygon(pts, fill=INK, stroke=INK, stroke_width="2", stroke_linejoin="round")
    with f.together():
        for x, t in ((x0, "0"), (x1, "n")):
            f.line(x, AXY, x, AXY + 6, cls="", stroke=INK, stroke_width="2")
            label(f, x, AXY + 22, t, size=12, bold=False)
        f.line(x0 - 6, top, x0, top, cls="", stroke=INK, stroke_width="2")
        label(f, x0 - 12, top + 5, "1", anchor="end", size=12)
    with f.phase(3), f.emph(1.2):
        label(f, x0 + (x1 - x0) * 0.42, AXY - 70, "ā_n", on_ink=True, size=20)
    with f.phase(2):
        label(f, x1 - 10, AXY - h * math.exp(-delta * n) - 14, "vᵗ", anchor="end", size=14)
    return f


# ── loans: one loan of 10,000 at 8% ─────────────────────────────────────────
LOAN_L, LOAN_I, LOAN_N = 10_000.0, 0.08, 8
LOAN_P = LOAN_L / _ann(LOAN_N, LOAN_I)          # 1,740.15


def _schedule(L=LOAN_L, i=LOAN_I, pays=None):
    """Rows (balance before, interest, principal, balance after) for the payments
    `pays` (default: the level payment over LOAN_N periods)."""
    pays = pays if pays is not None else [LOAN_P] * LOAN_N
    rows, bal = [], L
    for p in pays:
        intr = bal * i
        prin = min(p - intr, bal)
        rows.append((bal, intr, prin, bal - prin))
        bal -= prin
    return rows


S = 0.026           # px per unit of money on the loan cards: 10,800 → 281 px


def _column(f, x, w, bal, prin, intr, bal_style="hatch", prin_style="solid",
            int_style="outline", play=None):
    """One date of a loan: the balance still owed (bottom), the principal repaid
    (on it) and the interest paid (on top). Returns the column's top.
    `play` says how each part plays in: {"bal" | "prin" | "int": (kind, options)},
    with a third entry for the step it belongs to when that is not the column's."""
    y = AXY
    for amount, style, part in ((bal, bal_style, "bal"), (prin, prin_style, "prin"),
                                (intr, int_style, "int")):
        hgt = amount * S
        if hgt <= 0 or style == "none":
            y -= max(hgt, 0)
            continue
        if play and part in play:
            kind, opts, *step = play[part]
            with f.phase(step[0] if step else f._phase), f.motion(kind, **opts):
                _column_part(f, x, w, y, hgt, style)
        else:
            _column_part(f, x, w, y, hgt, style)
        y -= hgt
    return y


def _pays(prev, after, dur=0.6, gap=0.45):
    """How a payment plays on the balance it is made against: the balance stands
    at its old height and is pushed down to what is left by the principal, which
    grows down from that height, while the interest is added above it."""
    play = {"prin": ("T", {"dur": dur, "gap": gap}), "int": ("U", {"dur": dur, "gap": gap})}
    if after > 1e-6:
        play["bal"] = ("M", {"sy": prev / after, "dur": dur, "gap": gap})
    return play


def _column_part(f, x, w, y, hgt, style):
    if style == "solid":
        f.rect(x - w / 2, y - hgt, w, hgt, fill=INK)
    elif style == "hatch":
        f.rect(x - w / 2, y - hgt, w, hgt, fill=hatch(f), stroke=INK, stroke_width="2")
    elif style == "outline":
        f.rect(x - w / 2 + 1, y - hgt + 1, w - 2, max(hgt - 2, 1.5), fill="none",
               stroke=INK, stroke_width="2")
    elif style == "dashed":
        f.rect(x - w / 2 + 1, y - hgt + 1, w - 2, max(hgt - 2, 1.5), fill="none",
               stroke=INK, stroke_width="2", stroke_dasharray="4 3")


def _loan(f, rows, xs, w=20, **styles):
    """The loan at time 0 (step 1), then its payments one at a time (step 2)."""
    with f.phase(1):
        tops = [_column(f, xs[0], w, LOAN_L, 0, 0, **{k: v for k, v in styles.items()
                                                        if k == "bal_style"})]
    for k, (before, intr, prin, after) in enumerate(rows, start=1):
        with f.phase(2), f.together():
            tops.append(_column(f, xs[k], w, after, prin, intr, play=_pays(before, after),
                                **styles))
    return tops


def _loan_axis(f, n=LOAN_N, x0=50, x1=316):
    with f.together():
        return time_axis(f, x0, x1, AXY, n)


@mass("Loans", "The 10,000 loan, hatched as owed at time 0, repaid by eight solid "
      "payments of 1,740; each payment stands on the balance still owed after it, which "
      "shrinks to nothing")
def loans():
    f = vcard()
    xs = _loan_axis(f)
    rows = _schedule()
    tops = []
    # 10,000 is owed; each year a payment comes down on the balance and pushes it
    # lower, until the eighth payment of 1,740 stands on nothing
    with f.phase(1):
        tops.append(_column(f, xs[0], 20, LOAN_L, 0, 0))
    for k, (before, intr, prin, after) in enumerate(rows, start=1):
        with f.phase(2), f.together():
            _column(f, xs[k], 20, after, 0, 0, play=_pays(before, after))
            with f.motion("T", dur=0.6, gap=0.45):
                f.rect(xs[k] - 10, AXY - after * S - LOAN_P * S, 20, LOAN_P * S, fill=INK)
            if after > 0:
                knockout_lines(f, ys=[AXY - after * S], box=(xs[k] - 10, 0, xs[k] + 10, 0))
    with f.phase(1):
        label(f, xs[0] + 10, AXY - LOAN_L * S - 12, "10,000", anchor="end", size=11)
    with f.phase(3):
        label(f, xs[8], AXY - LOAN_P * S - 12, "1,740", size=11)
    return f


@mass("Amortization", "Eight level payments on the 10,000 loan, each a solid principal "
      "part with an outlined interest part on top, standing on the hatched balance owed "
      "after it: the principal parts are the steps the balance falls by")
def amortization():
    f = vcard()
    xs = _loan_axis(f)
    rows = _schedule()
    # 10,000 is owed; each payment adds the year's interest above the balance and
    # its principal part pushes the balance down a step; the steps are then named
    tops = _loan(f, rows, xs)
    with f.phase(1):
        label(f, xs[0] + 10, tops[0] - 12, "10,000", anchor="end", size=11)
    with f.phase(3):
        label(f, xs[1] + 4, tops[1] - 12, "interest", size=12)
        f.beat(0.3)
        with f.emph(1.15):
            label(f, xs[8] - 8, tops[7] - 14, "principal", size=12)
        f.line(xs[8], tops[7] - 6, xs[8], tops[8] - 6, cls="", stroke=INK, stroke_width="2")
    return f


@mass("Principal", "The 10,000 borrowed drawn solid at time 0, and the principal part "
      "of each of the eight payments drawn solid as the step the hatched balance falls by, "
      "the steps adding back up to the 10,000")
def principal():
    f = vcard()
    xs = _loan_axis(f)
    rows = _schedule()
    # the 10,000 borrowed; it is cut into eight slices, and each slice leaves the
    # loan at its own height and slides along to the payment that repays it,
    # coming to rest on the balance still owed
    with f.phase(1):
        _column(f, xs[0], 20, 0, LOAN_L, 0)
    for k, (_, intr, prin, after) in enumerate(rows, start=1):
        with f.phase(2), f.together():
            _column(f, xs[k], 20, after, prin, intr, play={
                "bal": ("F", {"dur": 0.7, "gap": 0.48}),
                "prin": ("M", {"x": xs[0] - xs[k], "dur": 0.7, "gap": 0.48}),
                "int": ("F", {"dur": 0.7, "gap": 0.48})})
    with f.phase(1):
        label(f, xs[0], AXY - LOAN_L * S - 12, "L", size=14)
    with f.phase(3):
        label(f, xs[8], AXY - rows[7][2] * S - 16, "1,611", size=11)
    return f


@mass("Interest", "The 10,000 loan's eight payments with the interest part solid on top "
      "of each column, 8% of the balance beneath it: 800 on the full balance at first, "
      "129 by the last")
def interest():
    f = vcard()
    xs = _loan_axis(f)
    rows = _schedule()
    # the balance each payment is made against (what is still owed after it, and
    # the principal in it); then 8% of each balance is taken: the solid starts as
    # the whole balance and shrinks to the interest on top of it, 800 down to 129
    with f.phase(1):
        tops = [_column(f, xs[0], 20, LOAN_L, 0, 0)]
    for k, (before, intr, prin, after) in enumerate(rows, start=1):
        fast = {"dur": 0.4, "gap": 0.15}
        with f.phase(1), f.together():
            tops.append(_column(
                f, xs[k], 20, after, prin, intr, prin_style="outline", int_style="solid",
                play={"bal": ("F", fast), "prin": ("F", fast),
                      "int": ("M", {"y": before * S, "sy": before / intr,
                                    "dur": 0.75, "gap": 0.42}, 2 if k == 1 else 4)}))
    with f.phase(3), f.emph(1.2):
        label(f, xs[1], tops[1] - 12, "800", size=11)
    with f.phase(4):
        f.beat(0.3)
        label(f, xs[8], tops[8] - 12, "129", size=11)
    return f


@mass("Outstanding Balance", "The 10,000 loan's balance, hatched, after each payment; "
      "after three payments it is 6,948, the present value of the five payments still "
      "to come, which are drawn solid and carried back to time 3")
def outstanding_balance():
    f = vcard()
    xs = _loan_axis(f)
    rows = _schedule()
    # the balance falls with each of the first three payments; the five payments
    # still to come are then set out, and carried back to time 3 they are worth
    # exactly what is owed there
    with f.phase(1):
        _column(f, xs[0], 20, LOAN_L, 0, 0, play={"bal": ("U", {"gap": 0.6})})
    k0 = 3
    for k, (before, intr, prin, after) in enumerate(rows, start=1):
        if k <= k0:
            with f.phase(1):
                _column(f, xs[k], 20, after, 0, 0,
                        play={"bal": ("M", {"sy": before / after, "dur": 0.6, "gap": 0.45})})
        else:
            with f.phase(2), f.together():
                _column(f, xs[k], 20, after, prin, intr,
                        play=_pays(before, after, dur=0.5, gap=0.3))
    ob = rows[k0 - 1][3]
    with f.phase(4), f.emph(1.25):
        label(f, xs[k0], AXY - ob * S - 10, f"{ob:,.0f}", size=11)
    ya = AXY - rows[k0][0] * (1 + LOAN_I) * S - 22
    with f.phase(3):
        carry(f, xs[8] + 6, xs[k0] + 4, ya, "PV", size=12)
    return f


@mass("Term of Loan", "The same 10,000 at 8% repaid over 5, 8 and 20 years, each row a "
      "run of solid payments that touch: 5 of 2,505, 8 of 1,740, or 20 of 1,019, a longer "
      "term giving lower payments")
def term_of_loan():
    f = vcard()
    x0, x1 = 42, 318
    unit = (x1 - x0) / 20
    s = 0.024                       # 2,505 → 60 px
    yb = 136
    yax = AXY
    # the loan repaid in 5 payments; the same run is brought down and stretched to
    # 8 years, each payment lower; and again to 20, lower still
    was = None
    for step, n in enumerate((5, 8, 20), start=1):
        p = LOAN_L / _ann(n, LOAN_I)
        h = p * s
        xe = x0 + n * unit
        with f.phase(step):
            move = (f.motion("R", dur=0.7, gap=0.65) if was is None else
                    f.motion("M", y=-84, sx=was[0] / n, sy=was[1] / p, origin="0 100%",
                             dur=0.9, gap=0.85))
            with move:
                f.rect(x0, yb - h, xe - x0, h, fill=INK)
            knockout_lines(f, xs=[x0 + unit * k for k in range(1, n)],
                           box=(0, yb - h, 0, yb), width=2)
            with f.emph(1.2 if n == 20 else 0):
                label(f, x0, yb - h - 10, f"{p:,.0f}", anchor="start", size=11)
        was = (n, p)
        yb += 84 if n < 20 else 0
    with f.together():
        baseline(f, x0 - 6, x1 + 6, yax)
        for n in (0, 5, 8, 20):
            x = x0 + n * unit
            f.line(x, yax, x, yax + 6, cls="", stroke=INK, stroke_width="2")
            label(f, x, yax + 22, str(n), size=12, bold=False)
    return f


# a loan of 10,000 at 8% repaid by 2,000 a year for as long as necessary:
# six full payments leave 1,197, paid with the sixth (a balloon of 3,197) or a
# year later grown to 1,293 (a drop payment)
DROP_P = 2000.0


def _drop_rows():
    rows = _schedule(pays=[DROP_P] * 6)
    b6 = rows[-1][3]
    rows.append((b6, b6 * LOAN_I, b6, 0.0))
    return rows


def _played_out(f, rows, xs, w, last, first=None, gap=0.42):
    """A loan whose last payment clears it: the loan (step 1), the regular
    payments (step 2, or the first of them in step `first` and the rest in the
    step after), and in step `last` the balance left, carried on from the date
    before as the last payment's principal, with its interest added on top."""
    with f.phase(1):
        _column(f, xs[0], w, LOAN_L, 0, 0)
    tops = [0.0]
    n = len(rows)
    for k, (before, intr, prin, after) in enumerate(rows, start=1):
        if k == n:
            step = last
            play = {"prin": ("M", {"x": xs[k - 1] - xs[k], "dur": 0.9, "gap": 0.85}),
                    "int": ("U", {"dur": 0.5})}
            with f.phase(step):
                tops.append(_column(f, xs[k], w, after, prin, intr, play=play))
            continue
        step = 2 if first is None else first if k == 1 else first + 1
        with f.phase(step), f.together():
            tops.append(_column(f, xs[k], w, after, prin, intr,
                                play=_pays(before, after, dur=0.55, gap=gap)))
    return tops


@mass("Final Payment", "The 10,000 loan repaid by 2,000 a year: six full payments leave "
      "1,197 owed, paid either on top of the sixth payment as a balloon (dashed) or a year "
      "later, grown by 8%, as a drop payment of 1,293")
def final_payment():
    f = vcard()
    with f.together():
        xs = time_axis(f, 50, 300, AXY, 7)
    rows = _drop_rows()
    # six payments of 2,000 leave 1,197 owed. Either it is lifted onto the sixth
    # payment (a balloon), or it is carried a year on, where 8% is added (a drop)
    tops = _played_out(f, rows, xs, 22, last=4)
    rem = rows[5][3]
    with f.phase(3):
        with f.motion("M", y=AXY - tops[6], dur=0.9, gap=0.8):
            f.rect(xs[6] - 10, tops[6] - rem * S, 20, rem * S, fill="none", stroke=INK,
                   stroke_width="2", stroke_dasharray="4 3")
        label(f, xs[6], tops[6] - rem * S - 12, "balloon", size=12)
    with f.phase(4):
        label(f, xs[7] + 6, tops[7] - 12, "drop", size=12)
    return f


@mass("Drop Payment", "The 10,000 loan repaid by 2,000 a year: six full payments, then "
      "a seventh of only 1,293 filling part of the dashed outline a full payment would have")
def drop_payment():
    f = vcard()
    with f.together():
        xs = time_axis(f, 50, 290, AXY, 7)
    rows = _drop_rows()
    # six payments of 2,000; a seventh would be too much (its outline); what is
    # still owed is carried a year on, 8% is added, and that smaller sum is paid
    tops = _played_out(f, rows, xs, 22, last=5, first=2)
    with f.phase(4):
        payment(f, xs[7], AXY, DROP_P * S, width=30, dashed=True)
    with f.phase(2):
        label(f, xs[1], tops[1] - 12, "2,000", size=11)
    with f.phase(5), f.emph(1.2):
        label(f, xs[7] + 19, AXY - 1293 * S / 2 + 5, "1,293", anchor="start", size=11)
    return f


@mass("Balloon Payment", "The 10,000 loan at 8% repaid by nine small payments of 1,200 "
      "that leave the hatched balance high, then a balloon payment of 5,405 in year 10 that "
      "clears it")
def balloon_payment():
    f = vcard()
    with f.together():
        xs = time_axis(f, 40, 296, AXY, 10,
                       labels=["0", "1", "", "", "", "5", "", "", "", "9", "10"])
    rows = _schedule(pays=[1200.0] * 9)
    b9 = rows[-1][3]
    rows.append((b9, b9 * LOAN_I, b9, 0.0))
    # nine payments of 1,200, mostly interest, push the balance down only a little;
    # all that is still owed is carried to year 10 and paid at once with its interest
    tops = _played_out(f, rows, xs, 18, last=4, first=2, gap=0.3)
    with f.phase(2):
        label(f, xs[1] + 4, tops[1] - 12, "1,200", size=11)
    with f.phase(4), f.emph(1.2):
        label(f, xs[10] + 13, (tops[10] + AXY) / 2 + 5, "5,405", anchor="start", size=11)
    return f


@mass("Loan Repayment Comparison", "The 10,000 loan repaid two ways, side by side at "
      "each date: level payments of 1,740 and constant principal of 1,250 plus interest "
      "on what is left, each bar solid principal with outlined interest on top")
def loan_repayment_comparison():
    f = vcard()
    with f.together():
        xs = time_axis(f, 50, 314, AXY, LOAN_N)
    rows = _schedule()
    s = 0.118                         # 2,050 → 242 px
    w = 11
    # one way: eight payments all the same height, the principal in them growing;
    # the other way beside it: the same principal every year with interest on what
    # is left, so the payments start higher and step down
    for t in range(1, LOAN_N + 1):
        _, intr, prin, _ = rows[t - 1]
        cp = LOAN_L / LOAN_N
        ci = LOAN_I * LOAN_L * (LOAN_N - t + 1) / LOAN_N
        # level: the family's bar; constant principal: the same shape dashed
        x = xs[t] - w / 2 - 1
        with f.phase(1), f.motion("U", dur=0.3, gap=0.14):
            f.rect(x - w / 2, AXY - prin * s, w, prin * s, fill=INK)
            f.rect(x - w / 2 + 1, AXY - (prin + intr) * s + 1, w - 2, intr * s - 2,
                   fill="none", stroke=INK, stroke_width="2")
        x = xs[t] + w / 2 + 1
        with f.phase(2), f.motion("U", dur=0.3, gap=0.14):
            for lo, amt in ((0, cp), (cp, ci)):
                f.rect(x - w / 2 + 1, AXY - (lo + amt) * s + 1, w - 2, amt * s - 2,
                       fill="none", stroke=INK, stroke_width="2", stroke_dasharray="4 3")
    with f.phase(2):
        label(f, xs[1] + w / 2 + 1, AXY - 2050 * s - 12, "constant", size=12)
    with f.phase(1):
        label(f, xs[8] - w / 2 - 1, AXY - LOAN_P * s - 12, "level", size=12)
    return f
