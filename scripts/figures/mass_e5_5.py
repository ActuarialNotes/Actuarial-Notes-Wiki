"""Direction A, "Mass": Exam 5 figures, set 5 (triangles and the first reserving
methods).

Conventions in this set (the brief's Exam 5 reserving picture):
- the running 5×5 cumulative reported triangle ($000) is one grid of cells,
  accident years 2020–2024 down, ages 12–60 across, drawn the same way in every
  figure that shows it (`_grid`). A reported cell that is the figure's subject
  is solid ink; a reported cell that is context is an outline; a cell still to
  develop is a dashed outline. So the grid never changes and the solid moves to
  whatever the concept is about: the whole reported triangle, two columns, one
  row, the latest diagonal, the last column.
- AY 2024's amounts are horizontal bars on one scale: what is known is solid,
  a case reserve is an outline (paid solid + case outline = reported), and what
  is still to come is dashed.
- development over time is a row of columns, each the whole ultimate as an
  outline, solid up to the share reported and hatched above it (the part still
  to come), so a long tail is hatch that runs far to the right.
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, knockout_lines, vcard, INK, SURF,
                      BX0, BY0, BX1, BY1, BCX, BCY)

# ── the running reserving triangle (scripts/figures_exam_5.py) ───────────────
AYS = ["2020", "2021", "2022", "2023", "2024"]
AGES = ["12", "24", "36", "48", "60"]
LDF = [1.500, 1.160, 1.060, 1.020]
TAIL = 1.010
TRI = [
    [1000, 1500, 1740, 1845, 1882],
    [1100, 1650, 1914, 2029],
    [1200, 1800, 2088],
    [1350, 2025],
    [1500],
]
PAID = [
    [400, 950, 1400, 1700, 1830],
    [440, 1045, 1540, 1870],
    [480, 1140, 1681],
    [540, 1282],
    [600],
]
CNT = [
    [620, 806, 858, 877, 886],
    [640, 832, 886, 906],
    [660, 858, 914],
    [680, 884],
    [700],
]
CNT_LDF = [1.300, 1.065, 1.022, 1.010]
EP = [3000, 3200, 3500, 3800, 4000]
ELR = 0.65


def _cdf(age: int) -> float:
    out = TAIL
    for x in LDF[age:]:
        out *= x
    return out


CDF = [_cdf(k) for k in range(5)]          # 1.900 … 1.010
PCT_RPT = 1 / CDF[0]                        # 52.6%
U_CL = TRI[4][0] * CDF[0]                   # 2,850
U_EL = ELR * EP[4]                          # 2,600
IBNR_BF = (1 - PCT_RPT) * U_EL              # 1,232
U_BF = TRI[4][0] + IBNR_BF                  # 2,732

LONG_P = [0.526, 0.789, 0.916, 0.971, 0.990]
SHORT_P = [0.94, 0.99, 1.0, 1.0, 1.0]


def _m(v: float) -> str:
    return f"{v:,.0f}"


# ── the one grid ─────────────────────────────────────────────────────────────

def _cell(f, x, y, w, h, kind):
    """One cell of the triangle: solid, outline or dashed (still to come)."""
    if kind == "solid":
        f.rect(x, y, w, h, rx=2, fill=INK)
    elif kind == "outline":
        f.rect(x, y, w, h, rx=2, fill="none", stroke=INK, stroke_width="2")
    elif kind == "dash":
        f.rect(x, y, w, h, rx=2, fill="none", stroke=INK, stroke_width="2",
               stroke_dasharray="4 3")


def _grid(f, x0, y0, cw, ch, kind, ages=True, years=True, gap=4, step=None):
    """The running triangle as a 5×5 grid. `kind(i, j, reported)` names each
    cell's look. Returns the cell centres, (i, j) → (cx, cy).

    `step(i, j, reported)` says when a cell plays in: the step of the idea it
    belongs to (0, the setting, when there is no `step`), or
    `(step, motion kind, options)`. The cells of one step arrive at once unless
    the options give a `gap`; the ages and years are always the setting."""
    at = {}
    for i in range(5):
        for j in range(5):
            x, y = x0 + cw * j, y0 + ch * i
            at[(i, j)] = (x + cw / 2, y + ch / 2)
            rep = j < len(TRI[i])
            st = step(i, j, rep) if step else 0
            ph, how, opts = st if isinstance(st, tuple) else (st, None, {})
            with f.phase(ph), f.motion(how, **{"gap": 0, **opts}):
                _cell(f, x + gap / 2, y + gap / 2, cw - gap, ch - gap,
                      kind(i, j, rep))
    with f.together():
        if ages:
            for j, a in enumerate(AGES):
                label(f, x0 + cw * (j + 0.5), y0 - 9, a, size=11, bold=False)
        if years:
            for i, ay in enumerate(AYS):
                label(f, x0 - 7, y0 + ch * (i + 0.5) + 5, ay, anchor="end", size=11,
                      bold=False)
    return at


def _rpt(solid_if):
    """A cell look: reported cells solid where `solid_if(i, j)`, else outline;
    cells still to come dashed."""
    def kind(i, j, rep):
        if not rep:
            return "dash"
        return "solid" if solid_if(i, j) else "outline"
    return kind


# ── types of insurance and the tail ──────────────────────────────────────────

@mass("Types of Insurance", "Three lines on one time line of years to settle: auto "
      "physical damage as many small discs all settled in the first year, general "
      "liability as fewer, larger discs spread over three years, and medical "
      "malpractice as two large discs out at four and five years")
def types_of_insurance():
    f = vcard()
    x0, x1 = 100, 330
    yr = (x1 - x0) / 5

    def px(t):
        return x0 + yr * t

    yb = 360
    rows = [("Auto PD", 128), ("CGL", 214), ("Med mal", 300)]
    # the three lines on one clock; then each line's claims settle in the order
    # time brings them: a burst of small ones inside the year, fewer and larger
    # ones over three years, two large ones only at four and five years
    with f.together():
        for name, cy in rows:
            f.line(x0, cy, x1, cy, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="2 5")
            label(f, x0 - 12, cy + 5, name, anchor="end", size=12)
    # many small claims, all settled within the year
    with f.phase(1), f.motion("P", dur=0.3, gap=0.07):
        for r in range(2):
            for k in range(4):
                f.circle(px(0.14 + 0.24 * k), 128 + (r - 0.5) * 15, 5.5, fill=INK,
                         stroke=SURF, stroke_width="2")
    with f.phase(2), f.motion("P", gap=0.3):
        for t, rad in ((0.55, 10), (1.35, 13), (2.15, 11), (2.95, 14)):
            f.circle(px(t), 214, rad, fill=INK)
    with f.phase(3), f.motion("P", dur=0.5, gap=0.5):
        for t, rad in ((3.4, 20), (4.5, 25)):
            f.circle(px(t), 300, rad, fill=INK)
    with f.together():
        baseline(f, x0, x1, yb)
        for t in range(6):
            f.line(px(t), yb, px(t), yb + 6, cls="", stroke=INK, stroke_width="2")
            label(f, px(t), yb + 22, str(t), size=11, bold=False)
        label(f, x0 - 12, yb + 22, "years", anchor="end", size=11, bold=False)
    return f


def _emergence(f, pattern, first_label):
    """A row of columns, one per age: the whole ultimate as an outline, solid up
    to the share reported, hatched above it for what is still to come."""
    x0, x1, yb, h = 40, 330, 350, 232
    n = len(pattern)
    step = (x1 - x0) / n
    w = step - 12
    cols = []
    # the same ultimate stands at every age; the reported part rises age by
    # age, as far as that age has got; what is left above it is still to come
    for k, p in enumerate(pattern):
        x = x0 + step * k + 6
        cols.append(x)
        with f.phase(1), f.motion("D", gap=0):
            f.rect(x, yb - h, w, h, fill="none", stroke=INK, stroke_width="2")
        if p < 1:
            with f.phase(3), f.motion("F", dur=0.5, gap=0):
                f.rect(x, yb - h, w, h * (1 - p), fill=hatch(f), stroke=INK,
                       stroke_width="2")
        with f.phase(2), f.motion("U", dur=0.6, gap=0.32):
            f.rect(x, yb - h * p, w, h * p, fill=INK)
        with f.motion("F", gap=0):
            label(f, x + w / 2, yb + 20, AGES[k], size=11, bold=False)
    with f.motion("D", gap=0):
        baseline(f, x0, x1, yb)
    with f.phase(2):
        label(f, cols[0] + w / 2, yb - h * pattern[0] + 22, first_label, size=11,
              on_ink=True)
    with f.phase(1):
        label(f, x0 + 6, yb - h - 12, "ultimate", anchor="start", size=12)
    with f.together():
        label(f, x1, yb + 40, "age in months", anchor="end", size=11, bold=False)
    return cols, w, yb, h


@mass("Long Tail Lines", "Five columns for ages 12 to 60 months, each the ultimate as "
      "an outline filled solid to the share reported: 52.6% at 12 months, the hatched "
      "unreported part still showing at every age out to 60 months")
def long_tail_lines():
    f = vcard()
    cols, w, yb, h = _emergence(f, LONG_P, "52.6%")
    # the unreported part named on a patch of ground cut into the hatch
    cx, cy = cols[0] + w / 2, yb - h + h * (1 - LONG_P[0]) / 2
    with f.phase(3):
        f.beat(0.3)
        f.rect(cx - 25, cy - 12, 50, 22, fill=SURF, stroke=INK, stroke_width="2")
        with f.emph(1.2):
            label(f, cx, cy + 5, "IBNR", size=11)
    return f


@mass("Short Tail Insurance", "Five columns for ages 12 to 60 months, each the ultimate "
      "as an outline filled solid to the share reported: 94% at 12 months and complete "
      "by 36, so the hatched unreported part is a sliver at the left")
def short_tail_insurance():
    f = vcard()
    _emergence(f, SHORT_P, "94%")
    return f


# ── triangles ────────────────────────────────────────────────────────────────
GX, GY, GW, GH = 84, 112, 50, 50          # the grid's place when it stands alone


@mass("Development Triangle", "The running reported triangle as a 5×5 grid, accident "
      "years 2020 to 2024 down and ages 12 to 60 across: the reported cells solid, the "
      "latest diagonal carrying its amounts, the cells still to come dashed")
def development_triangle():
    f = vcard()
    # each year-end adds one diagonal: a first valuation for the new accident
    # year and one more for every older one; the latest diagonal carries its
    # amounts, and the cells below it are still to come
    at = _grid(f, GX, GY, GW, GH, _rpt(lambda i, j: True),
               step=lambda i, j, rep: (i + j + 1, None, {"dur": 0.4}) if rep else 6)
    with f.phase(5), f.together():
        for i in range(5):
            j = 4 - i
            cx, cy = at[(i, j)]
            label(f, cx, cy + 5, _m(TRI[i][j]), size=10, on_ink=True)
    label(f, GX + GW * 2.5, GY - 30, "age in months", size=12)
    return f


@mass("Claim Count Triangle", "The running claim-count triangle as the same 5×5 grid, "
      "each reported cell solid with its number of claims, and AY 2024's 700 claims "
      "carried by 1.429 to 1,000 ultimate claims in a cell beyond the grid")
def claim_count_triangle():
    f = vcard()
    x0, y0, cw, ch = 64, 108, 44, 46
    # the counts fill the triangle a year at a time, oldest first; then AY
    # 2024's 700 is carried by its factor past the grid to 1,000 ultimate claims
    at = _grid(f, x0, y0, cw, ch, _rpt(lambda i, j: True),
               step=lambda i, j, rep: (1, None, {"dur": 0.35, "gap": 0.05}) if rep else 0)
    with f.phase(1), f.motion("F", gap=0.05):
        for i, row in enumerate(CNT):
            for j, v in enumerate(row):
                cx, cy = at[(i, j)]
                label(f, cx, cy + 5, str(v), size=10, on_ink=True)
    cdf = math.prod(CNT_LDF)
    ux = x0 + cw * 5 + 12
    uy = y0 + ch * 4
    with f.phase(3):
        label(f, ux + cw / 2, y0 - 9, "ult", size=11, bold=False)
        with f.motion("M", x=at[(4, 0)][0] - (ux + cw / 2), dur=1.0, gap=0.9):
            _cell(f, ux + 2, uy + 2, cw - 4, ch - 4, "solid")
        with f.emph(1.25):
            label(f, ux + cw / 2, uy + ch / 2 + 5, "1,000", size=10, on_ink=True)
    ay = y0 + ch * 5 + 14
    with f.phase(2):
        f.arrow(at[(4, 0)][0], ay, ux + cw / 2, ay, colour=INK, width=2)
        label(f, (at[(4, 0)][0] + ux + cw / 2) / 2, ay + 22, f"× {cdf:.3f}", size=12)
    return f


@mass("Age to Age Factor", "The running triangle with its 12 and 24-month columns "
      "solid and filled with their amounts, an arrow marked × 1.500 stepping from one "
      "column to the next, and AY 2024's 24-month cell dashed at the 2,250 it steps to")
def age_to_age_factor():
    f = vcard()
    # every year at 12 months; the same years step across to 24 months; the
    # step is × 1.500, which carries AY 2024's 1,500 into its empty cell
    def step(i, j, rep):
        if rep and j == 0:
            return 1
        if rep and j == 1:
            return 2, "M", {"x": -GW, "dur": 0.8}
        return 0

    at = _grid(f, GX, GY + 18, GW, GH, _rpt(lambda i, j: j < 2), step=step)
    for i, row in enumerate(TRI):
        for j in range(min(2, len(row))):
            cx, cy = at[(i, j)]
            if (i, j) == (0, 1):
                f.beat(0.75)             # the 24-month cells land, then their amounts
            with f.phase(j + 1), f.motion("F", gap=0):
                label(f, cx, cy + 5, _m(row[j]), size=10, on_ink=True)
    cx, cy = at[(4, 1)]
    with f.phase(4):
        label(f, cx, cy + 5, "2,250", size=10)
    ya = GY - 18
    # the factor is this concept's result, so it is what pulses; the 2,250 is
    # only the factor put to use
    with f.phase(3):
        f.arrow(at[(0, 0)][0] - 6, ya, at[(0, 1)][0] + 6, ya, colour=INK, width=2)
        with f.emph(1.2):
            label(f, (at[(0, 0)][0] + at[(0, 1)][0]) / 2, ya - 12, "× 1.500", size=13)
    return f


@mass("Cumulative Development Factor", "AY 2024's row of the running triangle: the "
      "1,500 reported at 12 months solid, then the dashed cells still to come, each "
      "marked × and the factor that steps into it, multiplied along the row to 1.900")
def cumulative_development_factor():
    f = vcard()
    x0, y0, cw, ch = 64, 100, 44, 44
    # AY 2024 has one cell, 1,500; the factors that step into each cell still
    # to come are counted along its row, out to ultimate; one bracket multiplies
    # them into the single factor
    at = _grid(f, x0, y0, cw, ch, _rpt(lambda i, j: i == 4),
               step=lambda i, j, rep: 1 if (i, j) == (4, 0) else 0)
    tx = x0 + cw * 5 + 10
    with f.together():
        label(f, tx + cw / 2, y0 - 9, "ult", size=11, bold=False)
        for i in range(5):
            _cell(f, tx + 2, y0 + ch * i + 2, cw - 4, ch - 4, "dash")
    cy = at[(4, 0)][1]
    with f.phase(1):
        label(f, at[(4, 0)][0], cy + 5, "1,500", size=11, on_ink=True)
    # each factor in the cell it steps into, under a × so it reads as a
    # multiplier and not as an amount like the 1,500 beside it
    facs = LDF + [TAIL]
    for k, fac in enumerate(facs):
        x = at[(4, k + 1)][0] if k < 4 else tx + cw / 2
        with f.phase(2), f.motion("F", gap=0.38), f.together():
            label(f, x, cy - 3, "×", size=12)
            label(f, x, cy + 14, f"{fac:.3f}", size=11)
    yb = y0 + ch * 5 + 10
    xl, xr = x0 + 2, tx + cw - 2
    with f.phase(3):
        with f.motion("D", dur=0.9, gap=0):
            f.line(xl, yb, xr, yb, cls="", stroke=INK, stroke_width="2")
        with f.together():
            for x in (xl, xr):
                f.line(x, yb - 8, x, yb, cls="", stroke=INK, stroke_width="2")
        f.beat(0.8)
        with f.emph(1.2):
            label(f, (xl + xr) / 2, yb + 24, "CDF × 1.900", size=13)
    return f


@mass("Tail Factor", "The running triangle with its cells as outlines and an ultimate "
      "column past the 60-month edge: AY 2020's 1,882 at 60 months solid, stepped by "
      "× 1.010 into a solid ultimate of 1,901, the other years' ultimates dashed")
def tail_factor():
    f = vcard()
    x0, y0, cw, ch = 60, 128, 44, 46
    # the triangle stops at 60 months, where the oldest year stands at 1,882;
    # the tail factor steps it past that edge to its ultimate, 1,901, and every
    # younger year will need the same last step
    at = _grid(f, x0, y0, cw, ch, _rpt(lambda i, j: i == 0 and j == 4),
               step=lambda i, j, rep: 1 if (i, j) == (0, 4) else 0)
    tx = x0 + cw * 5 + 16
    cx, cy = at[(0, 4)]
    with f.phase(3):
        label(f, tx + cw / 2, y0 - 9, "ult", size=11, bold=False)
    for i in range(5):
        if i == 0:
            with f.phase(3), f.motion("M", x=cx - (tx + cw / 2), dur=1.0, gap=0.9):
                _cell(f, tx + 2, y0 + ch * i + 2, cw - 4, ch - 4, "solid")
        else:
            with f.phase(4), f.motion("F", gap=0.18):
                _cell(f, tx + 2, y0 + ch * i + 2, cw - 4, ch - 4, "dash")
    with f.phase(1):
        label(f, cx, cy + 5, "1,882", size=10, on_ink=True)
    with f.phase(3), f.emph(1.25):
        label(f, tx + cw / 2, cy + 5, "1,901", size=10, on_ink=True)
    ya = y0 - 34
    with f.phase(2):
        f.arrow(cx, ya, tx + cw / 2, ya, colour=INK, width=2)
        label(f, (cx + tx + cw / 2) / 2, ya - 10, "× 1.010", size=13)
    return f


# ── paid, case and reported ─────────────────────────────────────────────────

def _px(v, x0=40, x1=320, top=U_CL):
    return x0 + (x1 - x0) * v / top


@mass("Paid Losses", "AY 2024's 2,850 ultimate as one bar: the 600 paid solid, the 900 "
      "of case reserves an outline and the 1,350 of IBNR dashed, a bracket over the "
      "last two marking the 2,250 still unpaid")
def paid_losses():
    f = vcard()
    y, h = 212, 64
    p, r = PAID[4][0], TRI[4][0]
    # what has been paid is the solid start of the bar; the case reserves and
    # then the IBNR extend it to the ultimate; one bracket gathers those two as
    # everything still unpaid
    with f.phase(1), f.motion("R", dur=0.7):
        f.rect(_px(0), y, _px(p) - _px(0), h, fill=INK)
    with f.phase(2), f.motion("R", dur=0.6, origin="0 50%"):
        f.rect(_px(p), y, _px(r) - _px(p), h, fill="none", stroke=INK, stroke_width="2")
    with f.phase(3), f.motion("R", dur=0.6, origin="0 50%"):
        f.rect(_px(r), y, _px(U_CL) - _px(r), h, fill="none", stroke=INK,
               stroke_width="2", stroke_dasharray="5 4")
    with f.phase(1), f.together():
        label(f, (_px(0) + _px(p)) / 2, y + h / 2 + 6, "paid", size=12, on_ink=True)
        label(f, (_px(0) + _px(p)) / 2, y + h + 26, "600", size=13)
    with f.phase(2), f.together():
        label(f, (_px(p) + _px(r)) / 2, y + h / 2 + 6, "case", size=12)
        label(f, (_px(p) + _px(r)) / 2, y + h + 26, "900", size=13)
    with f.phase(3), f.together():
        label(f, (_px(r) + _px(U_CL)) / 2, y + h / 2 + 6, "IBNR", size=12)
        label(f, (_px(r) + _px(U_CL)) / 2, y + h + 26, "1,350", size=13)
    yb = y - 16
    with f.phase(4):
        with f.motion("D", dur=0.8, gap=0):
            f.line(_px(p) + 2, yb, _px(U_CL), yb, cls="", stroke=INK, stroke_width="2")
        with f.together():
            for x in (_px(p) + 2, _px(U_CL)):
                f.line(x, yb, x, yb + 8, cls="", stroke=INK, stroke_width="2")
        f.beat(0.7)
        with f.emph(1.15):
            label(f, (_px(p) + _px(U_CL)) / 2, yb - 12, "unpaid 2,250", size=13)
    with f.phase(3):
        label(f, _px(U_CL), y + h + 62, "ultimate 2,850", anchor="end", size=12)
    return f


@mass("Incurred Losses", "Five accident years' reported losses as columns, each paid "
      "losses (solid) with the case reserves still outstanding stacked on top as an "
      "outline, the case part shrinking as the year ages")
def incurred_losses():
    f = vcard()
    yb, s = 350, 230 / 2100
    xs = [70 + 56 * k for k in range(5)]
    w = 38
    # each year's paid losses rise first; the case reserves still outstanding
    # are stacked on top, a sliver on the oldest year and most of the newest;
    # the two together are the reported (incurred) loss
    for k in range(5):
        p, r = PAID[k][-1], TRI[k][-1]
        with f.phase(2), f.motion("U", dur=0.55, gap=0.26):
            f.rect(xs[k] - w / 2, yb - r * s, w, (r - p) * s, fill="none", stroke=INK,
                   stroke_width="2")
        with f.phase(1), f.motion("U", dur=0.55, gap=0.2):
            f.rect(xs[k] - w / 2, yb - p * s, w, p * s, fill=INK)
        with f.together():
            label(f, xs[k], yb + 20, AYS[k], size=11, bold=False)
    with f.together():
        baseline(f, xs[0] - 30, xs[4] + 30, yb)
    with f.phase(1):
        label(f, xs[4], yb - PAID[4][-1] * s / 2 + 5, "paid", size=11, on_ink=True)
    with f.phase(2):
        label(f, xs[4], yb - (PAID[4][-1] + TRI[4][-1]) / 2 * s + 6, "case", size=12)
    with f.phase(3), f.emph(1.2):
        label(f, xs[0], yb - TRI[0][-1] * s - 12, "reported", size=12)
    return f


@mass("Allocated Loss Adjustment Expense", "Four columns at 12, 36, 60 and 84 months, "
      "each the same solid block of loss with its ALAE stacked on top as an outline, "
      "growing from 8.5% to 17% of loss as defence costs catch up")
def allocated_lae():
    f = vcard()
    yb, hl = 352, 200
    ratios = [(12, 0.085), (36, 0.135), (60, 0.163), (84, 0.170)]
    xs = [76 + 70 * k for k in range(4)]
    w = 46
    # the same block of loss at every age; the ALAE on top of it is named at
    # 12 months, then laid on an age at a time, each taller than the last, from
    # 8.5% to 17% of the loss
    for k, (x, (age, r)) in enumerate(zip(xs, ratios)):
        with f.phase(1), f.motion("U", gap=0):
            f.rect(x - w / 2, yb - hl, w, hl, fill=INK)
        top = yb - hl - hl * r
        with f.phase(2 if k == 0 else 3):
            with f.motion("U", dur=0.6, gap=0.35):
                f.rect(x - w / 2, top, w, hl * r, fill="none", stroke=INK,
                       stroke_width="2")
            with f.motion("F", gap=0.45), f.emph(1.25 if k == 3 else 0):
                label(f, x, top - 10, f"{r:.0%}" if r * 100 % 1 == 0 else f"{r:.1%}",
                      size=12)
        with f.together():
            label(f, x, yb + 20, str(age), size=11, bold=False)
    with f.together():
        baseline(f, xs[0] - 34, xs[-1] + 34, yb)
    with f.phase(1):
        label(f, xs[0], yb - hl / 2 + 6, "loss", size=12, on_ink=True)
    with f.phase(2):
        label(f, xs[0] - w / 2 - 6, yb - hl - hl * 0.085 / 2 + 5, "ALAE", anchor="end",
              size=11)
    with f.together():
        label(f, BCX, yb + 40, "age in months", size=11, bold=False)
    return f


@mass("Severity Analysis", "Average claim severity for accident years 2020 to 2024 as "
      "five solid columns rising from 2,380 to 2,850, their tops on a dashed 4.6% a "
      "year trend")
def severity_analysis():
    f = vcard()
    sev = [2380, 2470, 2600, 2705, 2850]
    yb, s = 352, 250 / 2850
    xs = [74 + 54 * k for k in range(5)]
    w = 38
    # each year's average severity rises in turn, a little taller every year;
    # then one trend is run across their tops and named
    for k, v in enumerate(sev):
        with f.phase(1), f.motion("U", dur=0.55, gap=0.3):
            f.rect(xs[k] - w / 2, yb - v * s, w, v * s, fill=INK)
        with f.together():
            label(f, xs[k], yb + 20, AYS[k], size=11, bold=False)
    pts = []
    for i in range(41):
        t = -0.4 + 4.8 * i / 40
        pts.append((xs[0] + 54 * t, yb - 2380 * 1.0455 ** t * s - 8))
    with f.phase(3), f.motion("W", dur=1.2, gap=1.0):
        f.poly(pts, fill="none", stroke=INK, stroke_width="2", stroke_dasharray="5 4")
    with f.phase(2), f.together():
        label(f, xs[0], yb - sev[0] * s - 22, "2,380", size=11)
        label(f, xs[4], yb - sev[4] * s - 22, "2,850", size=11)
    with f.phase(3), f.emph(1.2):
        label(f, xs[2], yb - sev[2] * s - 44, "+4.6% a year", size=12)
    with f.together():
        baseline(f, xs[0] - 30, xs[4] + 30, yb)
    return f


# ── the methods ─────────────────────────────────────────────────────────────

@mass("Chain Ladder Method", "The running triangle with its latest diagonal solid and "
      "every year carried to an ultimate column: AY 2024's 1,500 at 12 months multiplied "
      "by 1.900 to a solid 2,850")
def chain_ladder_method():
    f = vcard()
    x0, y0, cw, ch = 64, 100, 42, 46
    # the latest diagonal is what is known of each year; AY 2024's 1,500 is
    # multiplied by its factor and lands in the ultimate column as 2,850; every
    # older year is carried there from its own cell the same way
    at = _grid(f, x0, y0, cw, ch, _rpt(lambda i, j: i + j == 4),
               step=lambda i, j, rep: (1, None, {"gap": 0.16}) if i + j == 4 else 0)
    ux = x0 + cw * 5 + 12
    with f.phase(3):
        label(f, ux + cw / 2, y0 - 9, "ult", size=11, bold=False)
    for i in range(5):
        far = at[(i, 4 - i)][0] - (ux + cw / 2)
        if i == 4:
            with f.phase(3), f.motion("M", x=far, dur=1.1, gap=1.0):
                _cell(f, ux + 2, y0 + ch * i + 2, cw - 4, ch - 4, "solid")
        else:
            with f.phase(4), f.motion("M", x=far, dur=0.7, gap=0.22):
                _cell(f, ux + 2, y0 + ch * i + 2, cw - 4, ch - 4, "outline")
    cx, cy = at[(4, 0)]
    with f.phase(1):
        label(f, cx, cy + 5, "1,500", size=10, on_ink=True)
    with f.phase(3), f.emph(1.25):
        label(f, ux + cw / 2, cy + 5, "2,850", size=10, on_ink=True)
    ay = y0 + ch * 5 + 12
    with f.phase(2):
        f.arrow(cx, ay, ux + cw / 2, ay, colour=INK, width=2)
        label(f, (cx + ux + cw / 2) / 2, ay + 22, "× 1.900", size=13)
    return f


@mass("Case Outstanding Development Method", "AY 2024's 600 paid (solid) and 900 of "
      "case reserves (outline) above; the case fanned out by × 2.500 into 2,250 of "
      "future payments below, which with the 600 paid make the 2,850 ultimate")
def case_outstanding_development_method():
    f = vcard()
    top, bot, h = 124, 262, 48
    p, r = PAID[4][0], TRI[4][0]
    # paid and case are given; the case reserve fans out by its factor; the
    # bar comes down along the fan, its paid end staying put and its far end
    # running out to the ultimate, and splits into the 600 paid and the 2,250
    # the case becomes
    with f.phase(1):
        with f.motion("R", dur=0.6):
            f.rect(_px(0), top, _px(p) - _px(0), h, fill=INK)
        with f.motion("R", dur=0.6, origin="0 50%"):
            f.rect(_px(p), top, _px(r) - _px(p), h, fill="none", stroke=INK,
                   stroke_width="2")
        with f.together():
            label(f, (_px(0) + _px(p)) / 2, top - 12, "paid", size=12)
            label(f, (_px(p) + _px(r)) / 2, top + h / 2 + 6, "case 900", size=11)
    # the fan from the case reserve to the payments it becomes
    with f.phase(2):
        with f.motion("D", dur=0.7, gap=0):
            for xa, xb in ((_px(p), _px(p)), (_px(r), _px(U_CL))):
                f.line(xa, top + h, xb, bot, cls="", stroke=INK, stroke_width="2")
        f.beat(0.3)
        label(f, (_px(r) + _px(U_CL)) / 2 + 50, (top + h + bot) / 2 + 6, "× 2.500",
              size=13)
    with f.phase(3):
        with f.motion("M", y=top - bot, sx=r / U_CL, origin="0 100%", dur=1.3, gap=1.2):
            f.rect(_px(0), bot, _px(U_CL) - _px(0), h, fill=INK)
        knockout_lines(f, xs=[_px(p)], box=(0, bot, 0, bot + h), width=3)
        label(f, (_px(0) + _px(p)) / 2, bot + h / 2 + 6, "600", size=11, on_ink=True)
        with f.emph(1.15):
            label(f, (_px(p) + _px(U_CL)) / 2, bot + h / 2 + 6, "future 2,250", size=12,
                  on_ink=True)
    with f.phase(4):
        label(f, _px(U_CL), bot + h + 28, "ultimate 2,850", anchor="end", size=12)
    return f


@mass("Expected Loss Method", "AY 2024's 4,000 of earned premium as a tall outline "
      "column, solid to 65% of its height for the 2,600 expected loss, beside the 1,500 "
      "reported so far drawn dashed because the method does not use it")
def expected_loss_method():
    f = vcard()
    yb, s = 356, 260 / 4000
    xa, xr, w = 130, 262, 84
    # the premium is given; the solid starts as all of it and comes down to
    # 65% of it, the expected loss; the claims reported so far stand beside it,
    # dashed, and take no part
    with f.phase(1), f.motion("U", dur=0.7):
        f.rect(xa - w / 2, yb - EP[4] * s, w, EP[4] * s, fill="none", stroke=INK,
               stroke_width="2")
    with f.phase(2), f.motion("M", sy=EP[4] / U_EL, dur=1.3, gap=1.2):
        f.rect(xa - w / 2, yb - U_EL * s, w, U_EL * s, fill=INK)
    with f.phase(1):
        label(f, xa, yb - EP[4] * s - 12, "premium 4,000", size=12)
    with f.phase(2):
        with f.emph(1.2):
            label(f, xa, yb - U_EL * s / 2 - 6, "2,600", size=14, on_ink=True)
        label(f, xa, yb - U_EL * s / 2 + 16, "65%", size=11, on_ink=True)
    with f.phase(3):
        f.rect(xr - w / 2, yb - TRI[4][0] * s, w, TRI[4][0] * s, fill="none",
               stroke=INK, stroke_width="2", stroke_dasharray="5 4")
        with f.together():
            label(f, xr, yb - TRI[4][0] * s / 2 - 4, "reported", size=12)
            label(f, xr, yb - TRI[4][0] * s / 2 + 16, "1,500", size=12)
        f.beat(0.5)
        label(f, xr, yb - TRI[4][0] * s - 12, "not used", size=12)
    with f.together():
        baseline(f, xa - w / 2 - 20, xr + w / 2 + 20, yb)
    return f


@mass("Bornhuetter-Ferguson Method", "The a priori 2,600 as a bar whose first 52.6% is "
      "dashed and set aside and whose last 47.4% is carried down; below, AY 2024's 1,500 "
      "reported (solid) and that 1,232 expected unreported (outline) make one 2,732 bar")
def bornhuetter_ferguson_method():
    f = vcard()
    top, bot, h = 128, 268, 48
    c = TRI[4][0]
    xs = U_EL - IBNR_BF

    def px(v):
        return _px(v, top=U_BF)

    # the a priori 2,600 is split at the share that should be reported by now;
    # that 52.6% is set aside and the actual 1,500 reported stands in its place;
    # the 47.4% still expected is carried down onto the end of it: 2,732
    with f.phase(1):
        with f.together():
            f.rect(px(0), top, px(xs) - px(0), h, fill="none", stroke=INK,
                   stroke_width="2", stroke_dasharray="5 4")
            f.rect(px(xs), top, px(U_EL) - px(xs), h, fill="none", stroke=INK,
                   stroke_width="2")
            label(f, px(0), top - 14, "expected 2,600", anchor="start", size=12)
    with f.phase(2), f.motion("F", gap=0.4):
        label(f, (px(0) + px(xs)) / 2, top + h / 2 + 6, "52.6%", size=11)
        label(f, (px(xs) + px(U_EL)) / 2, top + h / 2 + 6, "47.4%", size=12)
    with f.phase(4), f.motion("D", dur=0.6, gap=0):
        for xa, xb in ((px(xs), px(c)), (px(U_EL), px(U_BF))):
            f.line(xa, top + h, xb, bot, cls="", stroke=INK, stroke_width="2")
    with f.phase(3), f.motion("R", dur=0.7):
        f.rect(px(0), bot, px(c) - px(0), h, fill=INK)
    with f.phase(4), f.motion("M", x=px(xs) - px(c), y=top - bot, dur=1.2, gap=1.1):
        f.rect(px(c), bot, px(U_BF) - px(c), h, fill="none", stroke=INK, stroke_width="2")
    with f.phase(3):
        label(f, (px(0) + px(c)) / 2, bot + h / 2 + 6, "reported 1,500", size=11,
              on_ink=True)
    with f.phase(4):
        label(f, (px(c) + px(U_BF)) / 2, bot + h / 2 + 6, "1,232", size=12)
    with f.phase(5), f.emph(1.2):
        label(f, px(U_BF), bot + h + 28, "BF 2,732", anchor="end", size=13)
    return f
