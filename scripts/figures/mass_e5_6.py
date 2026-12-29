"""Direction A, "Mass": Exam 5 figures, set 6 (the later reserving methods, the
operational changes that distort a triangle, and recoveries).

The running reserving example of `scripts/figures_exam_5.py`: one 5×5 cumulative
reported triangle (AY 2020–2024 down, ages 12–60 across), factors 1.500, 1.160,
1.060, 1.020 with a 1.010 tail, CDF(12) = 1.900; AY 2024 reported 1,500 and its
ultimates 2,600 (expected loss), 2,732 (BF), 2,794 (Benktander), 2,850 (chain
ladder).

Conventions in this set:
- the triangle is always the same grid of square cells (`_grid`). On a method's
  page the reported cells are solid and the cells still to develop are hatched.
  On an operational change's page the expected pattern is outlined, the cells
  still to develop are dashed, and the cells the change distorts are solid: a
  diagonal (a calendar-year effect), a row (accident years written after the
  change) or a column (one age compared down the years);
- IBNR, the part still to come, is hatched wherever it is a piece of a bar;
- a recovery is money flowing back: an arrow from the party who pays it into the
  loss bar, the recovered part hatched (taken off).
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, knockout_lines, vcard,
                      person, car, INK, SURF,
                      BX0, BY0, BX1, BY1, BCX, BCY)

# ── the running triangle ─────────────────────────────────────────────────────
AYS = ["2020", "2021", "2022", "2023", "2024"]
LDF = [1.500, 1.160, 1.060, 1.020]
TAIL = 1.010
TRI = [
    [1000, 1500, 1740, 1845, 1882],
    [1100, 1650, 1914, 2029],
    [1200, 1800, 2088],
    [1350, 2025],
    [1500],
]
EP = [3000, 3200, 3500, 3800, 4000]
ELR = 0.65


def _cdf(age: int) -> float:
    out = TAIL
    for x in LDF[age:]:
        out *= x
    return out


CDF = [_cdf(k) for k in range(5)]               # 1.900 … 1.010
PCT_RPT = 1 / CDF[0]
U_CL = TRI[4][0] * CDF[0]                        # 2,850
U_EL = ELR * EP[4]                               # 2,600
U_BF = TRI[4][0] + (1 - PCT_RPT) * U_EL          # 2,732
U_GB = TRI[4][0] + (1 - PCT_RPT) * U_BF          # 2,794

# ── the grid every triangle figure shares ────────────────────────────────────
GX0, GY0 = 68, 96        # top-left of the grid
P = 54                   # pitch, cell to cell
S = 42                   # a cell's side


def _c(i, j):
    """Centre of the cell for accident year i (row) at age j (column)."""
    return GX0 + P * j + P / 2, GY0 + P * i + P / 2


def _reported(i, j):
    return j <= 4 - i


def _sq(f, cx, cy, side=S, **kw):
    f.rect(cx - side / 2, cy - side / 2, side, side, **kw)


def _outline(f, cx, cy, side=S, dashed=False):
    kw = dict(fill="none", stroke=INK, stroke_width="2")
    if dashed:
        kw["stroke_dasharray"] = "4 3"
    _sq(f, cx, cy, side, **kw)


def _ay_labels(f, rows=range(5)):
    for i in rows:
        _, cy = _c(i, 0)
        label(f, GX0 - 4, cy + 5, AYS[i], anchor="end", size=11, bold=False)


def _grid(f, draw=None, labels=True):
    """The triangle as an operational page draws it: the expected pattern
    outlined, the cells still to develop dashed. `draw(i, j, cx, cy)` returns
    True when it has drawn the cell itself (a distorted cell)."""
    for i in range(5):
        for j in range(5):
            cx, cy = _c(i, j)
            if draw and draw(i, j, cx, cy):
                continue
            with f.motion(None, gap=0):      # the expected triangle: the setting, at once
                _outline(f, cx, cy, dashed=not _reported(i, j))
    if labels:
        with f.motion("F", gap=0):
            _ay_labels(f)


def _method_grid(f, labels=True):
    """The triangle as a method's page draws it: reported solid, the
    development still to come hatched."""
    # what is reported is there, a year at a time; then each year is carried
    # on to ultimate, cell by cell, through the ages it has not reached
    h = hatch(f)
    for i in range(5):
        for j in range(5):
            cx, cy = _c(i, j)
            if _reported(i, j):
                with f.phase(1), f.motion("P", dur=0.3, gap=0.25 if j == 4 - i else 0):
                    _sq(f, cx, cy, fill=INK)
            else:
                with f.phase(2), f.motion("R", dur=0.3, gap=0.13):
                    _sq(f, cx, cy, fill=h, stroke=INK, stroke_width="2")
    if labels:
        with f.motion("F", gap=0):
            _ay_labels(f)


# ═══════════════════════════════════════════════════════════════════════════
# The later reserving methods
# ═══════════════════════════════════════════════════════════════════════════

@mass("Cape Cod Method", "Earned premium stacked by accident year 2020 to 2024 with its "
      "used-up share solid, beside the five years' reported claims standing inside a "
      "dashed outline as tall as the used-up premium, filling 66.2% of it: reported over "
      "used-up premium, the one expected claim ratio")
def cape_cod_method():
    f = vcard()
    base, k, w = 372, 270 / sum(EP), 76
    used = [ep / cdf for ep, cdf in zip(EP, reversed(CDF))]
    rpt = [row[-1] for row in TRI]
    xa, xb = 112, 252
    # the premium, and the share of it each year has used up; the years' reported
    # claims beside it; the used-up premium is carried across as the measure, and
    # the claims fill 66.2% of it
    # premium: the used-up share solid (cut by year), the rest outlined above it
    hu = sum(used) * k
    hp = sum(EP) * k
    with f.phase(1), f.motion("U", dur=0.7, gap=0.45):
        f.rect(xa - w / 2, base - hu, w, hu, fill=INK)
    y, cuts = base, []
    for v in used[:-1]:
        y -= v * k
        cuts.append(y)
    with f.phase(2):
        knockout_lines(f, ys=cuts, box=(xa - w / 2, 0, xa + w / 2, 0))
    with f.phase(1), f.motion("U", dur=0.5):
        f.rect(xa - w / 2, base - hp, w, hp - hu, fill="none", stroke=INK, stroke_width="2")
    with f.phase(2):
        label(f, xa, base - hu + used[-1] * k / 2 + 5, "used up", size=12, on_ink=True)
    with f.phase(1):
        label(f, xa, base - hp - 10, "premium", size=12)
    # reported claims, inside an outline the height of the used-up premium
    hr = sum(rpt) * k
    with f.phase(4), f.motion("M", x=xa - xb, dur=1.1):
        f.rect(xb - w / 2, base - hu, w, hu, fill="none", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
    with f.phase(3), f.motion("U", dur=0.8):
        f.rect(xb - w / 2, base - hr, w, hr, fill=INK)
    y, cuts = base, []
    for v in rpt[:-1]:
        y -= v * k
        cuts.append(y)
    with f.phase(3):
        knockout_lines(f, ys=cuts, box=(xb - w / 2, 0, xb + w / 2, 0))
    with f.phase(4), f.motion("W", dur=0.6, gap=0):
        f.line(xa + w / 2 + 4, base - hu, xb - w / 2 - 4, base - hu, cls="", stroke=INK,
               stroke_width="2", stroke_dasharray="5 4")
    with f.phase(5):
        with f.emph(1.2):
            label(f, xb, base - hr - (hu - hr) / 2 + 7, f"{sum(rpt) / sum(used):.1%}", size=15)
        label(f, xb, base - hu - 10, "reported ÷ used up", size=12)
    baseline(f, xa - w / 2 - 14, xb + w / 2 + 14, base)
    # each year's piece named beside both stacks
    yu, yr = base, base
    for ay, u_, r_ in zip(AYS, used, rpt):
        with f.phase(2), f.motion("F", gap=0.12):
            label(f, xa - w / 2 - 6, yu - u_ * k / 2 + 5, ay, anchor="end", size=11, bold=False)
        with f.phase(3), f.motion("F", gap=0.12):
            label(f, xb + w / 2 + 6, yr - r_ * k / 2 + 5, ay, anchor="start", size=11, bold=False)
        yu -= u_ * k
        yr -= r_ * k
    return f


@mass("Benktander Method", "AY 2024's ultimates as four bars from 2,500: expected loss "
      "dashed, BF, Benktander solid and chain ladder, each step of the iteration an arrow "
      "from one bar's end to the next, Benktander landing between BF and chain ladder")
def benktander_method():
    f = vcard()
    x0, lo, k = 132, 2500, 188 / 350
    rows = [("expected", U_EL, "dash"), ("BF", U_BF, "line"),
            ("Benktander", U_GB, "solid"), ("chain ladder", U_CL, "line")]
    h, gap, top = 40, 30, 108
    ends = []
    # the two estimates there are to begin with, expected and chain ladder; one
    # step of the iteration carries expected to BF, a second carries BF to
    # Benktander, and more steps would carry it on to chain ladder
    step = [1, 3, 5, 1]
    prev = lo
    for r, (name, v, style) in enumerate(rows):
        y = top + r * (h + gap)
        x1 = x0 + (v - lo) * k
        if r in (1, 2):
            # the bar starts as the one above it, at that bar's length
            how = f.motion("M", y=-(h + gap), sx=(prev - lo) / (v - lo), origin="0 50%",
                           dur=1.0)
        else:
            how = f.motion("R", dur=0.6)
        with f.phase(step[r]), how:
            if style == "solid":
                f.rect(x0, y, x1 - x0, h, fill=INK)
            else:
                kw = dict(fill="none", stroke=INK, stroke_width="2")
                if style == "dash":
                    kw["stroke_dasharray"] = "5 4"
                f.rect(x0, y, x1 - x0, h, **kw)
        with f.phase(step[r]):
            if r == 2:
                with f.emph(1.2):
                    label(f, x1 - 8, y + h / 2 + 6, f"{v:,.0f}", anchor="end", size=12,
                          on_ink=style == "solid")
            else:
                label(f, x1 - 8, y + h / 2 + 6, f"{v:,.0f}", anchor="end", size=12,
                      on_ink=style == "solid")
            label(f, x0 - 10, y + h / 2 + 6, name, anchor="end", size=12)
        ends.append((x1, y))
        prev = v
    for r in range(2):
        (xa, ya), (xb, yb) = ends[r], ends[r + 1]
        with f.phase(2 + 2 * r):
            f.arrow(xa + 6, ya + h - 6, xb + 6, yb + 8, colour=INK, width=2)
    (xa, ya), (xb, yb) = ends[2], ends[3]
    with f.phase(6):
        f.arrow(xa + 6, ya + h - 6, xb + 6, yb + 8, colour=INK, width=2, dash=True)
    with f.together():
        f.line(x0, top - 10, x0, top + 4 * h + 3 * gap + 10, cls="", stroke=INK,
               stroke_width="2")
        label(f, x0, top + 4 * h + 3 * gap + 30, "2,500", size=11, bold=False)
    return f


@mass("Frequency-Severity Method", "Ultimate claims as a rectangle 1,000 claims wide and "
      "$2,850 of severity tall, the 700 claims reported so far solid and the 300 still to "
      "come hatched")
def frequency_severity_method():
    f = vcard()
    x0, x1, y0, y1 = 96, 324, 106, 334
    xr = x0 + (x1 - x0) * 0.7
    # the two projections are the sides: the count of claims, then the severity;
    # their product is the area, the reported claims and then the ones to come
    with f.phase(3), f.motion("R", dur=0.9, gap=0.9):
        f.rect(x0, y0, xr - x0, y1 - y0, fill=INK)
    with f.phase(4), f.motion("R", dur=0.6):
        f.rect(xr, y0, x1 - xr, y1 - y0, fill=hatch(f), stroke=INK, stroke_width="2")
    with f.phase(3):
        label(f, (x0 + xr) / 2, (y0 + y1) / 2 + 6, "700 reported", size=13, on_ink=True)
    with f.phase(4):
        label(f, (xr + x1) / 2, y0 - 12, "300 to come", size=12)
    # the two sides of the rectangle, measured
    with f.phase(1):
        f.line(x0, y1 + 14, x1, y1 + 14, cls="", stroke=INK, stroke_width="2")
        with f.together():
            for x in (x0, x1):
                f.line(x, y1 + 8, x, y1 + 20, cls="", stroke=INK, stroke_width="2")
            label(f, (x0 + x1) / 2, y1 + 40, "1,000 claims", size=13)
    with f.phase(2):
        f.line(x0 - 14, y0, x0 - 14, y1, cls="", stroke=INK, stroke_width="2")
        with f.together():
            for y in (y0, y1):
                f.line(x0 - 20, y, x0 - 8, y, cls="", stroke=INK, stroke_width="2")
            label(f, x0 - 22, (y0 + y1) / 2 + 6, "$2,850", anchor="end", size=13)
    return f


@mass("Berquist-Sherman Method", "The reported triangle with its latest diagonal solid, "
      "the older reported cells outlined and an arrow up each column from the diagonal, "
      "restating the older years to the latest level of case adequacy")
def berquist_sherman_method():
    f = vcard()
    h = hatch(f)
    # the triangle as it was recorded; the latest diagonal is today's level of
    # case adequacy; that level is carried back up each column over the older years
    for i in range(5):
        for j in range(5):
            cx, cy = _c(i, j)
            if not _reported(i, j):
                with f.motion("F", gap=0):
                    _sq(f, cx, cy, fill=h, stroke=INK, stroke_width="2")
            elif i + j == 4:
                with f.phase(1), f.motion("P", gap=0.2):
                    _sq(f, cx, cy, fill=INK)
            else:
                with f.motion("D", gap=0):
                    _outline(f, cx, cy)
    with f.phase(2), f.motion("M", sx=0.05, sy=0.05, origin="50% 100%", dur=0.8, gap=0.3):
        for j in range(4):
            cx, cy = _c(4 - j, j)
            _, ytop = _c(0, j)
            f.arrow(cx, cy - S / 2 - 3, cx, ytop - S / 2 + 6, colour=INK, width=2)
    with f.motion("F", gap=0):
        _ay_labels(f)
    return f


@mass("IBNR", "The reported triangle, every cell reported so far solid and the cells "
      "still to develop hatched: the hatched part, ultimate less reported, is the IBNR")
def ibnr():
    f = vcard()
    _method_grid(f)
    with f.phase(3), f.emph(1.25):
        label(f, (_c(4, 1)[0] + _c(4, 4)[0]) / 2, GY0 + 5 * P + 18, "IBNR", size=14)
    return f


@mass("Ultimate Loss", "AY 2024's 2,850 ultimate as one bar: paid 600 and case 900 solid "
      "below, together the 1,500 reported, and 1,350 of IBNR hatched on top")
def ultimate_loss():
    f = vcard()
    base, k, w, cx = 372, 268 / U_CL, 92, 170
    paid, case = 600, 900
    ibnr_v = U_CL - paid - case
    yp, yc, yt = base - paid * k, base - (paid + case) * k, base - U_CL * k
    # what is known stands first, paid and case, together the reported claims;
    # the IBNR is added on top, and the whole bar is the ultimate
    with f.phase(1), f.motion("U", dur=0.9, gap=0.7):
        f.rect(cx - w / 2, yc, w, base - yc, fill=INK)
    with f.phase(1):
        knockout_lines(f, ys=[yp], box=(cx - w / 2, 0, cx + w / 2, 0), width=3)
    with f.phase(3), f.motion("U", dur=0.9, gap=0.6):
        f.rect(cx - w / 2, yt, w, yc - yt, fill=hatch(f), stroke=INK, stroke_width="2")
    xr = cx + w / 2 + 12
    with f.phase(1):
        with f.motion("F", gap=0.2):
            label(f, cx, (yp + base) / 2 + 6, "600", size=13, on_ink=True)
            label(f, cx, (yc + yp) / 2 + 6, "900", size=13, on_ink=True)
            label(f, xr, (yp + base) / 2 + 6, "paid", anchor="start", size=13)
            label(f, xr, (yc + yp) / 2 + 6, "case", anchor="start", size=13)
    with f.phase(3):
        label(f, xr, (yt + yc) / 2 + 6, "IBNR 1,350", anchor="start", size=13)
    with f.phase(4), f.emph(1.25):
        label(f, cx, yt - 12, "2,850", size=14)
    # the reported part, measured on the left
    xl = cx - w / 2 - 12
    with f.phase(2):
        f.line(xl, yc, xl, base, cls="", stroke=INK, stroke_width="2")
        with f.together():
            for y in (yc, base):
                f.line(xl - 6, y, xl + 4, y, cls="", stroke=INK, stroke_width="2")
            label(f, xl - 10, (yc + base) / 2 + 6, "reported", anchor="end", size=12)
    baseline(f, cx - w / 2 - 20, cx + w / 2 + 20, base)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# Operational changes: the expected pattern outlined, the change solid
# ═══════════════════════════════════════════════════════════════════════════

@mass("Claims Coding Changes", "The triangle with its latest diagonal solid and each of "
      "its cells cut into three pieces: the same claims, the same cost, counted as more "
      "claims once the coding changed")
def claims_coding_changes():
    f = vcard()

    def draw(i, j, cx, cy):
        if i + j != 4:
            return False
        with f.phase(1), f.motion("P", gap=0.15):
            _sq(f, cx, cy, fill=INK)
        with f.phase(2), f.motion("F", gap=0.2):
            with f.together():
                knockout_lines(f, xs=[cx - S / 6, cx + S / 6],
                               box=(0, cy - S / 2, 0, cy + S / 2), width=3)
        return True

    # the latest calendar year's claims, one cell a year; then the coding
    # changes and each is cut in three: the same cost, counted as more claims
    _grid(f, draw)
    with f.phase(2):
        label(f, BX1 - 10, GY0 - 10, "recoded", anchor="end", size=12)
    return f


@mass("Claims Processing Changes", "The triangle with its latest diagonal solid inside an "
      "outlined band: a change in how claims are handled reaches every open accident year "
      "at once, along a calendar-year diagonal")
def claims_processing_changes():
    f = vcard()

    def draw(i, j, cx, cy):
        if i + j != 4:
            return False
        with f.phase(2), f.motion("P", dur=0.5, gap=0):
            _sq(f, cx, cy, fill=INK)
        return True

    # the change comes in on a date: one calendar year, drawn across the
    # triangle; every accident year's cell on that diagonal changes at once
    _grid(f, draw)
    (ax, ay), (bx, by) = _c(0, 4), _c(4, 0)
    with f.phase(1):
        with f.motion("D", dur=1.1):
            f.line(ax, ay, bx, by, cls="", stroke=INK, stroke_width="7",
                   stroke_linecap="round")
        label(f, BX1 - 6, GY0 - 12, "calendar year", anchor="end", size=12)
    return f


@mass("Underwriting Changes", "The triangle with accident years 2022 to 2024 drawn as "
      "smaller solid cells inside the solid outline of the expected cell, labelled new "
      "guidelines: a book written under them runs at a lower claim level")
def underwriting_changes():
    f = vcard()

    def draw(i, j, cx, cy):
        if i < 2 or not _reported(i, j):
            return False
        with f.motion("D", gap=0):
            _outline(f, cx, cy)
        # the cell starts at the expected size and settles at the lower level
        with f.phase(2), f.motion("M", sx=1 / 0.62, sy=1 / 0.62, origin="50% 50%",
                                  dur=0.9, gap=0.4 if j == 4 - i else 0.1):
            _sq(f, cx, cy, side=S * 0.62, fill=INK)
        return True

    # the expected triangle; the guidelines change; each accident year written
    # under them, 2022 then 2023 then 2024, comes in below the expected level
    _grid(f, draw)
    with f.phase(1):
        label(f, _c(4, 0)[0] - S / 2, GY0 + 5 * P + 16, "new guidelines", anchor="start",
              size=12)
    return f


@mass("Policy Provision Changes", "The triangle with accident years 2023 and 2024 solid, "
      "the bottom quarter of each of their cells hatched: the losses a new deductible "
      "takes off claims the old terms paid")
def policy_provision_changes():
    f = vcard()
    h = hatch(f, gap=4)

    def draw(i, j, cx, cy):
        if i < 3 or not _reported(i, j):
            return False
        y0, y1 = cy - S / 2, cy + S / 2
        cut = y1 - S * 0.25
        # the cell starts whole, as the old terms paid it, and loses its foot
        # as the hatch comes in over it
        with f.phase(2), f.motion("M", sy=S / (cut - y0), origin="50% 0", dur=1.3, gap=0):
            f.rect(cx - S / 2, y0, S, cut - y0, fill=INK)
        with f.phase(2), f.motion("F", dur=0.9, gap=0.5):
            f.rect(cx - S / 2, cut, S, y1 - cut, fill=h, stroke=INK, stroke_width="2")
        return True

    # the expected triangle; a deductible comes in; each cell of the years
    # written with it, whole at first, has the part the deductible takes hatched off
    _grid(f, draw)
    with f.phase(1):
        label(f, _c(4, 0)[0] - S / 2, GY0 + 5 * P + 16, "deductible", anchor="start",
              size=12)
    return f


@mass("Case Adequacy", "The triangle with its latest diagonal drawn as larger solid "
      "cells: strengthening the case reserves raises every accident year's reported "
      "claims at once, on one calendar diagonal")
def case_adequacy():
    f = vcard()

    def draw(i, j, cx, cy):
        if i + j != 4:
            return False
        # each cell starts at the expected size and grows; all five at once
        with f.phase(2), f.motion("M", sx=S / (S + 10), sy=S / (S + 10),
                                  origin="50% 50%", dur=1.2, gap=0):
            _sq(f, cx, cy, side=S + 10, fill=INK)
        return True

    # the expected triangle; case reserves are strengthened; every accident
    # year's latest cell grows past its expected size at the same moment
    _grid(f, draw)
    with f.phase(1):
        label(f, BX1 - 6, GY0 - 14, "strengthened", anchor="end", size=12)
    return f


@mass("Settlement Rate", "The 12-month column of the triangle drawn large, each cell "
      "filled to its share of claims closed, printed in it: level near 35% for 2020 to "
      "2022, then 47% and 52%, above the old level dashed across each cell")
def settlement_rate():
    f = vcard()
    rates = [0.34, 0.35, 0.36, 0.47, 0.52]
    old = 0.35
    side, pitch = 54, 60
    cx, y0 = 186, BY0 + 34
    # one cell a year, and the level claims used to close at; each year's cell
    # fills to its own share, the first three to the old level, 2023 and 2024 past it
    with f.motion("F", gap=0):
        label(f, cx, y0 - 12, "closed at 12 months", size=12)
    for i, r in enumerate(rates):
        top = y0 + i * pitch
        bot = top + side
        with f.phase(2), f.motion("U", dur=0.7, gap=0.1):
            f.rect(cx - side / 2, bot - side * r, side, side * r, fill=INK)
        with f.motion(None, gap=0):
            f.rect(cx - side / 2, top, side, side, fill="none", stroke=INK, stroke_width="2")
            label(f, cx - side / 2 - 52, top + side / 2 + 5, AYS[i], anchor="end", size=11,
                  bold=False)
        with f.phase(2), f.motion("F", gap=0.35):
            if i == 4:
                with f.emph(1.2):
                    label(f, cx - side / 2 - 8, top + side / 2 + 5, f"{r:.0%}", anchor="end",
                          size=13 if r > 0.4 else 12, bold=r > 0.4)
            else:
                label(f, cx - side / 2 - 8, top + side / 2 + 5, f"{r:.0%}", anchor="end",
                      size=13 if r > 0.4 else 12, bold=r > 0.4)
        # the old level, inside the cell: ground over the solid, ink above it
        y = bot - side * old
        with f.phase(1), f.motion("F", gap=0):
            f.line(cx - side / 2, y, cx + side / 2, y, cls="", stroke=SURF if r > old + 0.02 else INK,
                   stroke_width="2", stroke_dasharray="4 3")
    yo = y0 + side - side * old
    with f.phase(1), f.motion("F", gap=0):
        f.line(cx + side / 2 + 4, yo, cx + side / 2 + 16, yo, cls="", stroke=INK, stroke_width="2")
        label(f, cx + side / 2 + 20, yo + 5, "old level", anchor="start", size=12)
    return f


@mass("Mix of Business", "The triangle with each reported cell part solid, the share of "
      "the 91% loss ratio territory, marked as such: 20% of the book for 2020 to 2022, "
      "then 30% and 40%, so the combined results move with no territory changing")
def mix_of_business():
    f = vcard()
    share = [0.20, 0.20, 0.20, 0.30, 0.40]

    def draw(i, j, cx, cy):
        if not _reported(i, j):
            return True                  # the cells to come play no part here
        x0 = cx - S / 2
        if i < 3:
            how = f.motion("R", dur=0.4, gap=0.3 if j == 4 - i else 0.04)
        else:
            # the strip starts at the old 20% and widens to the year's share
            how = f.motion("M", sx=share[0] / share[i], origin="0 50%", dur=1.0, gap=0.05)
        with f.phase(max(1, i - 1)), how:
            f.rect(x0, cy - S / 2, S * share[i], S, fill=INK)
        with f.motion("D", gap=0):
            _outline(f, cx, cy)
        return True

    # the book, a cell a year; the high-LR territory is 20% of it for three
    # years; then its strip widens to 30% in 2023 and 40% in 2024
    _grid(f, draw)
    # each row's share beside its last cell; row 2020 is full, so its share
    # rides the name of the strip above it
    for i in range(1, 5):
        cx, cy = _c(i, 4 - i)
        with f.phase(max(1, i - 1)), f.emph(1.2 if i == 4 else 0):
            label(f, cx + S / 2 + 8, cy + 5, f"{share[i]:.0%}", anchor="start",
                  size=13 if i >= 3 else 12, bold=i >= 3)
    sx, sy = _c(0, 0)
    sx = sx - S / 2 + S * 0.1
    with f.phase(1), f.together():
        f.line(sx, sy - S / 2 - 2, sx, GY0 - 8, cls="", stroke=INK, stroke_width="2")
        label(f, sx - 2, GY0 - 14, "high-LR territory 20%", anchor="start", size=12)
    return f


@mass("Rate Level Change", "The cumulative rate level above 1.000 by year, each rate "
      "change a solid block stacked on the ones before, rising to 1.278; 2020's premium "
      "is carried up to that level by an arrow, × 1.278")
def rate_level_change():
    f = vcard()
    base, k, w = 352, 230 / 0.278, 36
    idx = [1.000, 1.060, 1.156, 1.214, 1.278]
    xs = [96 + 56 * n for n in range(5)]
    # each year's level starts from the year before's and its rate change is
    # stacked on, up to 1.278; then 2020's premium is carried up to that level
    for n in range(1, 5):
        h = (idx[n] - 1) * k
        with f.phase(1), f.motion("M", sy=(idx[n - 1] - 1) / (idx[n] - 1), dur=0.8, gap=0.2):
            f.rect(xs[n] - w / 2, base - h, w, h, fill=INK)
        with f.phase(1), f.motion("F", gap=0.35):
            with f.together():
                knockout_lines(f, ys=[base - (idx[m] - 1) * k for m in range(1, n)],
                               box=(xs[n] - w / 2, 0, xs[n] + w / 2, 0), width=3)
    top = base - 0.278 * k
    with f.phase(3), f.motion("U", dur=1.0):
        f.rect(xs[0] - w / 2, top, w, base - top, fill="none", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
    with f.phase(2):
        with f.motion("M", sx=0.05, sy=0.05, origin="50% 100%", dur=0.9, gap=0.5):
            f.arrow(xs[0], base - 8, xs[0], top + 10, colour=INK, width=2)
        with f.emph(1.2):
            label(f, xs[0] + w / 2 + 8, base - 0.16 * k, "× 1.278", anchor="start", size=13)
    with f.phase(1):
        label(f, xs[4], top - 12, "1.278", size=12)
    with f.together():
        baseline(f, xs[0] - w / 2 - 12, xs[4] + w / 2 + 8, base)
        label(f, xs[0] - w / 2 - 16, base + 5, "1.000", anchor="end", size=11, bold=False)
        for n in range(5):
            label(f, xs[n], base + 24, AYS[n], size=11, bold=False)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# Recoveries: money flowing back
# ═══════════════════════════════════════════════════════════════════════════

@mass("Deductible Recovery", "The insurer's 700 claim payment as a bar, the 250 inside "
      "the insured's deductible hatched at its foot, with an arrow from the insured back "
      "into it: the recovery leaves a net loss of 450")
def deductible_recovery():
    f = vcard()
    base, k, w, cx = 366, 262 / 700, 82, 132
    yd, yt = base - 250 * k, base - 700 * k
    # the insurer pays the whole 700; the insured owes the 250 inside the
    # deductible and pays it back into the foot of the bar; 450 is left
    # (the two pieces rise as one bar: the upper one rides on the lower)
    with f.phase(1), f.motion("M", y=base - yd, sy=0, dur=0.9, gap=0):
        f.rect(cx - w / 2, yt, w, yd - yt, fill=INK)
    with f.phase(1), f.motion("M", sy=0, dur=0.9, gap=0.6):   # "M" as above, to keep step
        f.rect(cx - w / 2, yd, w, base - yd, fill=hatch(f), stroke=INK, stroke_width="2")
    with f.phase(3), f.emph(1.2):
        label(f, cx, (yt + yd) / 2 + 6, "net 450", size=13, on_ink=True)
    with f.phase(1):
        label(f, cx, yt - 12, "paid 700", size=13)
    baseline(f, cx - w / 2 - 16, cx + w / 2 + 16, base)
    px, py = 288, 300
    with f.phase(2):
        person(f, px, py, 64)
        label(f, px, py + 54, "insured", size=12)
        ya = (yd + base) / 2
        with f.motion("M", sx=0.05, sy=0.05, origin="100% 50%", dur=0.9, gap=0.5):
            f.arrow(px - 30, ya, cx + w / 2 + 8, ya, colour=INK, width=2)
        label(f, (px - 30 + cx + w / 2) / 2 + 2, ya - 14, "repays 250", size=12)
    return f


@mass("Salvage and Subrogation", "A 2,850 claim payment as a bar, its top 250 hatched "
      "where money flows back into it: 90 of salvage from the wreck and 160 of "
      "subrogation from the party at fault, leaving 2,600 net")
def salvage_and_subrogation():
    f = vcard()
    base, k, w, cx = 372, 262 / 2850, 82, 104
    yt = base - 2850 * k
    ys = yt + 90 * k
    yn = base - 2600 * k
    # the claim is paid, 2,850; the wreck is sold and 90 flows back; the party
    # at fault pays 160 back; what the claim cost in the end is 2,600
    # (the three pieces rise as one bar: the upper ones ride on the solid)
    with f.phase(1), f.motion("M", sy=0, dur=0.9, gap=0):     # "M" as below, to keep step
        f.rect(cx - w / 2, yn, w, base - yn, fill=INK)
    h = hatch(f, gap=4)
    with f.phase(1), f.motion("M", y=base - ys, sy=0, dur=0.9, gap=0):
        f.rect(cx - w / 2, yt, w, ys - yt, fill=h, stroke=INK, stroke_width="2")
    with f.phase(1), f.motion("M", y=base - yn, sy=0, dur=0.9, gap=0.6):
        f.rect(cx - w / 2, ys, w, yn - ys, fill=h, stroke=INK, stroke_width="2")
    with f.phase(4), f.emph(1.2):
        label(f, cx, (yn + base) / 2 + 6, "net 2,600", size=13, on_ink=True)
    with f.phase(1):
        label(f, cx, yt - 12, "paid 2,850", size=13)
    baseline(f, cx - w / 2 - 16, cx + w / 2 + 16, base)
    # salvage: the wreck sold
    with f.phase(2):
        car(f, 270, 150, 84)
        label(f, 270, 196, "salvage", size=12)
        with f.motion("M", sx=0.05, sy=0.05, origin="100% 100%", dur=0.8, gap=0.45):
            f.arrow(226, 140, cx + w / 2 + 8, (yt + ys) / 2, colour=INK, width=2)
        label(f, 192, 112, "+90", size=12)
    # subrogation: the party at fault pays back
    with f.phase(3):
        person(f, 270, 268, 62)
        label(f, 270, 320, "subrogation", size=12)
        with f.motion("M", sx=0.05, sy=0.05, origin="100% 100%", dur=0.8, gap=0.45):
            f.arrow(236, 262, cx + w / 2 + 8, (ys + yn) / 2, colour=INK, width=2)
        label(f, 208, 238, "+160", anchor="end", size=12)
    return f
