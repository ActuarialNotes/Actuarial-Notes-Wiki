"""Direction A, "Mass": Exam 5, losses, trend and expenses (batch 2).

The running personal-auto book of `figures_exam_5.py` throughout: pure premium
$360, fixed expense $25, variable expense 26%, profit 5%, so the permissible
loss ratio is 0.69 and the indicated rate $557.97 against a current $520.

- **The rate** is one column cut into its pieces, bottom up: losses $360, fixed
  $25, variable $145.07 (26% of the rate), profit $27.90 (5%). Each expense page
  draws the same column with its own piece solid and the rest in outline.
- **Trend** is the FM picture: a value carried forward along time, an outline bar
  at each later date with the growth **solid** stacked on top.
- **Development** still to come is **hatched** on top of what is reported, as in
  the reserving triangle.
- **Coverage triggers** share one plane of accident date against report date; the
  half where a claim would be reported before it happened is hatched.
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, knockout_lines, vcard,
                      time_axis, payment, carry, person, document, tower,
                      INK, SURF, BX0, BY0, BX1, BY1, BCX, BCY)

# ── the running ratemaking book ──────────────────────────────────────────────
PP = 360.0
FIXED = 25.0
VAR = 0.26
PROF = 0.05
PLR = 1 - VAR - PROF                     # 0.69
CUR_RATE = 520.0
IND_RATE = (PP + FIXED) / PLR            # 557.97

AY = 338                                 # the time axis the time figures share


def _rect(f, x, y, w, h, kind):
    """'solid' the subject, 'out' context, 'hatch' still to come or excluded,
    'dash' hypothetical, 'cut' solid with a gap of ground under it (a slice)."""
    if h <= 0:
        return
    if kind == "solid":
        f.rect(x, y, w, h, fill=INK)
    elif kind == "cut":
        f.rect(x, y, w, max(h - 2.5, 1.8), fill=INK)
    elif kind == "out":
        f.rect(x, y, w, h, fill="none", stroke=INK, stroke_width="2")
    elif kind == "hatch":
        f.rect(x, y, w, h, fill=hatch(f), stroke=INK, stroke_width="2")
    elif kind == "dash":
        f.rect(x, y, w, h, fill="none", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")


def _stack(f, x, base, blocks, w):
    """Blocks [(height, kind), ...] stacked up from `base` centred on x; returns the top."""
    y = base
    for h, kind in blocks:
        _rect(f, x - w / 2, y - h, w, h, kind)
        y -= h
    return y


# ── the rate column ──────────────────────────────────────────────────────────
RATE_PIECES = [("losses", PP, "losses $360"),
               ("fixed", FIXED, "fixed $25"),
               ("variable", VAR * IND_RATE, "variable 26%"),
               ("profit", PROF * IND_RATE, "profit 5%")]


def _rate_column(f, solid: set[str], short_losses: bool = False):
    """The indicated rate as one column cut into its four pieces; the pieces in
    `solid` are ink, the rest outline. Labels sit to the right of each piece.

    `short_losses` draws the $360 of losses shorter than its share, with a break
    across it, so the pieces above it are drawn larger: the $25 fixed expense is
    otherwise a sliver at phone width."""
    x0, w, base, top = 92, 92, 366, 104
    k = (base - top) / IND_RATE
    loss_h = PP * k
    if short_losses:
        loss_h = 104.0
        k = (base - top - loss_h) / (IND_RATE - PP)
    y = base
    mids = []
    for name, value, text in RATE_PIECES:
        h = loss_h if name == "losses" else value * k
        if name in solid:
            # a gap of ground between two solid pieces, so each reads alone
            f.rect(x0, y - h + 1.5, w, h - 3, fill=INK)
        else:
            f.rect(x0, y - h, w, h, fill="none", stroke=INK, stroke_width="2")
        mids.append((y - h / 2, text, name in solid))
        y -= h
    if short_losses:
        # the break: a band of ground across the losses, edged by two slants
        yb = base - loss_h * 0.34
        xa, xb = x0 - 5, x0 + w + 5
        f.polygon([(xa, yb + 5), (xb, yb - 5), (xb, yb + 3), (xa, yb + 13)], fill=SURF)
        for d in (0, 8):
            f.line(xa, yb + 5 + d, xb, yb - 5 + d, cls="", stroke=INK, stroke_width="2")
    label(f, x0 + w / 2, top - 14, "$557.97", size=15)
    for ym, text, on in mids:
        f.line(x0 + w + 6, ym, x0 + w + 20, ym, cls="", stroke=INK, stroke_width="2")
        label(f, x0 + w + 26, ym + 5, text, anchor="start", size=13 if on else 12,
              bold=on)
    return x0, w, base, top, k


@mass("Expense Provisions", "The $557.97 rate as one column cut into losses $360, fixed "
      "expense $25, variable expense 26% and profit 5%, with the two expense pieces solid")
def expense_provisions():
    f = vcard()
    _rate_column(f, {"fixed", "variable"})
    return f


@mass("Fixed Expenses", "The $557.97 rate as one column cut into losses, fixed expense, "
      "variable expense and profit, with only the $25 fixed expense piece solid; the "
      "losses piece is broken and drawn short so the fixed expense can be seen")
def fixed_expenses():
    f = vcard()
    _rate_column(f, {"fixed"}, short_losses=True)
    return f


@mass("Variable Expenses", "The $557.97 rate as one column cut into losses, fixed expense, "
      "variable expense and profit, with only the variable expense solid: 26% of the rate, "
      "$145.07")
def variable_expenses():
    f = vcard()
    _rate_column(f, {"variable"})
    return f


# ── losses ───────────────────────────────────────────────────────────────────
@mass("Loss and Loss Adjustment Expense", "The $360 pure premium as one solid column cut "
      "into $300 of indemnity to the claimant, $36 of ALAE tied to the claim file and $24 "
      "of ULAE for the claims department")
def loss_and_lae():
    f = vcard()
    x0, w, top, base = 64, 80, 96, 360
    k = (base - top) / PP
    rows = [(300, "indemnity", person, 160), (36, "ALAE", document, 262),
            (24, "ULAE", tower, 340)]
    y = top
    for amount, name, icon, ry in rows:
        h = amount * k
        f.rect(x0, y, w, h, fill=INK)
        ym = y + h / 2
        f.path(f"M{x0 + w + 6:.1f},{ym:.1f} H{x0 + w + 20:.1f} L{186:.1f},{ry:.1f} H{194:.1f}",
               cls="", fill="none", stroke=INK, stroke_width="2", stroke_linejoin="round")
        icon(f, 218, ry, 38)
        label(f, 246, ry - 2, name, anchor="start", size=13)
        label(f, 246, ry + 16, f"${amount}", anchor="start", size=12, bold=False)
        y += h
    knockout_lines(f, ys=[top + 300 * k, top + 336 * k], box=(x0, top, x0 + w, base), width=3)
    label(f, x0 + w / 2, top - 12, "$360", size=15)
    return f


@mass("Pure Premium", "$36,000 of losses drawn as a solid block of 100 cells, one per "
      "car-year; one cell lifted out of it is the $360 pure premium")
def pure_premium():
    f = vcard()
    side, n = 210, 10
    x0, y0 = 42, 112
    c = side / n
    f.rect(x0, y0, side, side, fill=INK)
    knockout_lines(f, xs=[x0 + k * c for k in range(1, n)],
                   ys=[y0 + k * c for k in range(1, n)],
                   box=(x0, y0, x0 + side, y0 + side), width=2)
    # the cell taken out: a hole in the block, and the cell set beside it
    hx, hy = x0 + side - c, y0 + side - c
    f.rect(hx, hy, c, c, fill=SURF, stroke=INK, stroke_width="2", stroke_dasharray="3 2")
    s = c * 1.9
    bx, by = 282, 170
    f.rect(bx, by, s, s, fill=INK)
    f.arrow(hx + c / 2 + 4, hy - 4, bx + s / 2, by + s + 8, colour=INK, width=2)
    label(f, bx + s / 2, by - 12, "$360", size=15)
    label(f, x0 + side / 2, y0 - 14, "losses $36,000", size=13)
    label(f, x0 + side / 2, y0 + side + 26, "100 car-years", size=13)
    return f


@mass("Loss Ratio", "A $520 premium column in outline, filled from the bottom by a solid "
      "$360 of losses, 69.2% of it; the outlined 30.8% above is left for expenses and profit")
def loss_ratio():
    f = vcard()
    x0, x1, top, base = 96, 196, 112, 360
    level = base - (base - top) * PP / CUR_RATE
    f.rect(x0, top, x1 - x0, base - top, fill="none", stroke=INK, stroke_width="2")
    f.rect(x0, level, x1 - x0, base - level, fill=INK)
    label(f, (x0 + x1) / 2, top - 14, "premium $520", size=13)
    label(f, (x0 + x1) / 2, (level + base) / 2 + 2, "losses", size=13, on_ink=True)
    label(f, (x0 + x1) / 2, (level + base) / 2 + 20, "$360", size=12, on_ink=True, bold=False)
    xd = x1 + 18
    for a, b, text, big in ((level, base, "69.2%", True), (top, level, "30.8%", False)):
        f.line(xd, a + 3, xd, b - 3, cls="", stroke=INK, stroke_width="2")
        for yy in (a + 3, b - 3):
            f.line(xd - 6, yy, xd + 6, yy, cls="", stroke=INK, stroke_width="2")
        label(f, xd + 14, (a + b) / 2 + 6, text, anchor="start", size=17 if big else 13,
              bold=big)
    return f


@mass("Loss Development", "AY 2024's losses drawn at each age as a column the height "
      "of the 2,850 ultimate: the part reported so far solid, growing from 1,500 at 12 "
      "months, and the development still to come hatched above it, shrinking to nothing "
      "at ultimate, a factor of 1.900")
def loss_development():
    f = vcard()
    xs = time_axis(f, 56, 304, AY, 5, labels=["12", "24", "36", "48", "60", "ult"])
    pattern = [1500, 2250, 2610, 2767, 2822, 2850]
    u, w = 196 / 2850, 38
    for j, rep in enumerate(pattern):
        _stack(f, xs[j], AY, [(rep * u, "solid"), ((2850 - rep) * u, "hatch")], w)
    label(f, xs[0], AY - 14, "1,500", size=10, on_ink=True)
    label(f, xs[5], AY - 14, "2,850", size=10, on_ink=True)
    carry(f, xs[0] + 20, xs[5] - 24, AY - 2850 * u - 22, "× 1.900")
    label(f, BCX, AY + 46, "months", size=12, bold=False)
    return f


# ── trend ────────────────────────────────────────────────────────────────────
@mass("Loss Trend", "The $360 pure premium carried forward a year at a time at 5%, an "
      "outline bar at each date with each year's growth solid on top, arriving at 411 "
      "after the 2.75-year trend period")
def loss_trend():
    f = vcard()
    ts = [0, 1, 2, 2.75]
    x = lambda t: 72 + t * 80            # noqa: E731
    baseline(f, 56, 312, AY)
    for t in ts:
        f.line(x(t), AY, x(t), AY + 6, cls="", stroke=INK, stroke_width="2")
        label(f, x(t), AY + 22, f"{t:g}", size=12, bold=False)
    label(f, BCX + 8, AY + 46, "years", size=12, bold=False)
    u, w = 0.56, 40
    payment(f, x(0), AY, PP * u, width=w)
    label(f, x(0), AY - PP * u / 2 + 6, "360", size=14, on_ink=True)
    for j, t in enumerate(ts[1:], start=1):
        blocks = [(PP * u, "out")]
        prev = 0.0
        for tt in ts[1:j + 1]:
            lo = ts[ts.index(tt) - 1]
            blocks.append((PP * (1.05 ** tt - 1.05 ** lo) * u, "cut"))
        top = _stack(f, x(t), AY, blocks, w)
    label(f, x(2.75), top - 12, "411", size=14)
    carry(f, x(0) + 26, x(2.75) - 28, AY - PP * u - 50, "× 1.05^{2.75}")
    return f


@mass("Premium Trend", "Average premium at the current rate level carried forward a year "
      "at a time: an outline bar of 496 at each date with the drift since then solid on "
      "top, 505, 512 and 520, and a dashed forecast of 529")
def premium_trend():
    f = vcard()
    xs = time_axis(f, 64, 256, AY, 4, labels=["0", "1", "2", "3", "4"])
    label(f, 160, AY + 46, "years", size=12, bold=False)
    vals = [496, 505, 512, 520, 529]
    u, w = 0.46, 36
    payment(f, xs[0], AY, vals[0] * u, width=w)
    label(f, xs[0], AY - vals[0] * u + 22, "496", size=12, on_ink=True)
    for j in range(1, 5):
        blocks = [(vals[0] * u, "out")]
        known = min(vals[j], 520)
        blocks.append(((known - vals[0]) * u, "solid"))
        if vals[j] > known:
            blocks.append(((vals[j] - known) * u, "dash"))
        top = _stack(f, xs[j], AY, blocks, w)
        label(f, xs[j], top - 10, str(vals[j]), size=12)
    # name the solid tops once, on the last bar's
    ym = AY - vals[0] * u - (520 - vals[0]) * u / 2
    f.line(xs[4] + w / 2 + 4, ym, xs[4] + w / 2 + 16, ym, cls="", stroke=INK, stroke_width="2")
    label(f, xs[4] + w / 2 + 20, ym + 5, "drift", anchor="start", size=12)
    return f


@mass("Exposure Trend", "Losses drawn as a rectangle whose width is payroll and whose "
      "height is the pure premium; over four years payroll widens it 3.5% a year (the "
      "solid strip on its right), and losses growing 6% a year raise its height only "
      "2.4% a year (the solid strip on top)")
def exposure_trend():
    f = vcard()
    x0, yb = 48, 330
    w, h = 176, 148
    wp, hp = w * 1.035 ** 4, h * (1.06 / 1.035) ** 4
    # today's losses in outline; the four years' growth solid, flush on its
    # right (payroll widening) and its top (the pure premium rising)
    f.rect(x0, yb - h, w, h, fill="none", stroke=INK, stroke_width="2")
    f.rect(x0 + w + 2, yb - hp, wp - w - 2, hp, fill=INK)
    f.rect(x0, yb - hp, w + 2, hp - h - 2, fill=INK)
    label(f, x0 + w / 2, yb - h / 2 - 2, "losses", size=14)
    label(f, x0 + w / 2, yb - h / 2 + 18, "+6% a year", size=12, bold=False)
    label(f, x0 + wp + 10, yb - h / 2 - 4, "payroll", anchor="start", size=13)
    label(f, x0 + wp + 10, yb - h / 2 + 16, "+3.5%", anchor="start", size=13)
    label(f, x0 + wp / 2, yb - hp - 12, "pure premium +2.4%", size=13)
    return f


# ── premium ──────────────────────────────────────────────────────────────────
@mass("On Level Premium", "Three years of earned premium as outline bars, the two older "
      "years raised to today's rate level by their on-level factors, the added premium "
      "solid on top")
def on_level_premium():
    f = vcard()
    rows = [("2023", 3800, 1.1034), ("2024", 3900, 1.0136), ("2025", 4000, 1.0)]
    xs = [90, 180, 270]
    u, w = 0.052, 60
    baseline(f, 48, 312, AY)
    for x, (year, ep, olf) in zip(xs, rows):
        label(f, x, AY + 22, year, size=12, bold=False)
        top = _stack(f, x, AY, [(ep * u, "out"), (ep * (olf - 1) * u, "solid")], w)
        label(f, x, AY - ep * u / 2 + 6, f"{ep:,}", size=12, bold=False)
        label(f, x, top - 12, f"× {olf:.4f}" if olf != 1 else "× 1", size=12)
    return f


@mass("On-Leveling", "The parallelogram method: calendar year 2023 as a square of earned "
      "premium, cut by the diagonal of a rate change on 7/1; the solid triangle, 0.125 of "
      "the year, is earned at the new rates and the outlined 0.875 at the old")
def on_leveling():
    f = vcard()
    x0, y0, s = 76, 100, 220
    f.rect(x0, y0, s, s, fill="none", stroke=INK, stroke_width="2")
    f.polygon([(x0 + s * 0.5 + 4, y0 + s), (x0 + s, y0 + s), (x0 + s, y0 + s * 0.5 + 4)],
              fill=INK)
    f.line(x0 + s * 0.5, y0 + s, x0 + s, y0 + s * 0.5, cls="", stroke=INK, stroke_width="2")
    label(f, x0 + s * 0.4, y0 + s * 0.42, "old rates", size=13)
    label(f, x0 + s * 0.4, y0 + s * 0.42 + 20, "0.875", size=13, bold=False)
    label(f, x0 + s * 0.84, y0 + s * 0.9, "0.125", size=12, on_ink=True)
    label(f, x0 + s * 0.98, y0 + s * 0.5 - 26, "new +12%", anchor="end", size=12)
    for frac, lab in ((0.0, "1/1"), (0.5, "7/1"), (1.0, "12/31")):
        f.line(x0 + s * frac, y0 + s, x0 + s * frac, y0 + s + 6, cls="", stroke=INK,
               stroke_width="2")
        label(f, x0 + s * frac, y0 + s + 22, lab, size=12, bold=False)
    label(f, x0 + s / 2, y0 - 14, "CY 2023", size=13)
    return f


@mass("Premium Audit", "A $9,000 deposit premium in outline beside the $12,400 audited "
      "premium: the same $9,000 with the $3,400 found at audit solid on top, billed once "
      "the actual exposure is known")
def premium_audit():
    f = vcard()
    k = 240 / 12_400
    deposit, audited = 9_000, 12_400
    xd, xa, w = 112, 248, 84
    baseline(f, 50, 310, AY)
    _rect(f, xd - w / 2, AY - deposit * k, w, deposit * k, "out")
    _stack(f, xa, AY, [(deposit * k, "out"), ((audited - deposit) * k, "solid")], w)
    f.line(xd + w / 2 + 4, AY - deposit * k, xa - w / 2 - 4, AY - deposit * k, cls="",
           stroke=INK, stroke_width="2", stroke_dasharray="5 4")
    label(f, xd, AY - deposit * k / 2 + 6, "9,000", size=13, bold=False)
    label(f, xa, AY - deposit * k / 2 + 6, "9,000", size=13, bold=False)
    label(f, xa, AY - deposit * k - (audited - deposit) * k / 2 + 6, "+3,400", size=13,
          on_ink=True)
    label(f, xa, AY - audited * k - 12, "12,400", size=13)
    label(f, xd, AY + 24, "deposit", size=13)
    label(f, xa, AY + 24, "audited", size=13)
    return f


# ── coverage triggers ────────────────────────────────────────────────────────
def _trigger_plane(f, x0=112, y0=92, size=204):
    """Accident date across, report date up; below the diagonal a claim would be
    reported before it happened, which is hatched."""
    f.polygon([(x0, y0 + size), (x0 + size, y0), (x0 + size, y0 + size)], fill=hatch(f),
              stroke="none")
    f.rect(x0, y0, size, size, fill="none", stroke=INK, stroke_width="2")
    f.line(x0, y0 + size, x0 + size, y0, cls="", stroke=INK, stroke_width="2")
    label(f, x0 + size, y0 + size + 50, "accident date", anchor="end", size=12, bold=False)
    label(f, x0 - 10, y0 + 12, "report", anchor="end", size=12, bold=False)
    label(f, x0 - 10, y0 + 30, "date", anchor="end", size=12, bold=False)
    return (lambda a: x0 + size * a), (lambda r: y0 + size * (1 - r))


def _period(f, a, b, at, vertical=False):
    """The policy period, a heavy ink bar along an edge of the plane."""
    if vertical:
        f.line(at, a, at, b, cls="", stroke=INK, stroke_width="6")
    else:
        f.line(a, at, b, at, cls="", stroke=INK, stroke_width="6")


@mass("Occurrence Coverage", "On a square of accident date against report date, the "
      "covered region is a solid column: accidents inside the policy period, reported at "
      "any later date")
def occurrence_coverage():
    f = vcard()
    px, py = _trigger_plane(f)
    f.polygon([(px(0.36), py(0.36)), (px(0.64), py(0.64)), (px(0.64), py(1.0)),
               (px(0.36), py(1.0))], fill=INK)
    label(f, (px(0.36) + px(0.64)) / 2, py(0.74), "covered", size=12, on_ink=True)
    _period(f, px(0.36), px(0.64), py(0) + 10)
    label(f, (px(0.36) + px(0.64)) / 2, py(0) + 30, "policy period", size=12)
    return f


@mass("Claims Made Coverage", "On a square of accident date against report date, the "
      "covered region is a solid band: claims reported inside the policy period for "
      "accidents on or after the retro date")
def claims_made_coverage():
    f = vcard()
    px, py = _trigger_plane(f)
    f.polygon([(px(0.18), py(0.42)), (px(0.42), py(0.42)), (px(0.68), py(0.68)),
               (px(0.18), py(0.68))], fill=INK)
    f.line(px(0.18), py(0.0), px(0.18), py(1.0), cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    label(f, px(0.18), py(1.0) - 10, "retro date", size=12)
    label(f, px(0.33), py(0.55) + 6, "covered", size=12, on_ink=True)
    _period(f, py(0.42), py(0.68), px(0) - 10, vertical=True)
    label(f, px(0) - 20, py(0.55) - 2, "policy", anchor="end", size=12)
    label(f, px(0) - 20, py(0.55) + 15, "period", anchor="end", size=12)
    return f


# ── credibility ──────────────────────────────────────────────────────────────
@mass("Credibility", "One bar split in two: Z = 0.40 of it solid, the territory's own "
      "+18%, and 1 − Z = 0.60 in outline, the statewide +7.3%; together they make the "
      "credibility-weighted +11.6%")
def credibility():
    f = vcard()
    z, own, comp = 0.40, 18.0, 7.3
    est = z * own + (1 - z) * comp
    x0, x1, y, h = 40, 320, 166, 64
    xz = x0 + (x1 - x0) * z
    f.rect(x0, y, xz - x0 - 2, h, fill=INK)
    f.rect(xz + 2, y, x1 - xz - 2, h, fill="none", stroke=INK, stroke_width="2")
    label(f, (x0 + xz) / 2, y + h / 2 + 6, "Z = 0.40", size=14, on_ink=True)
    label(f, (xz + x1) / 2, y + h / 2 + 6, "1 − Z = 0.60", size=14)
    label(f, (x0 + xz) / 2, y - 30, "territory", size=13)
    label(f, (x0 + xz) / 2, y - 12, "+18%", size=12, bold=False)
    label(f, (xz + x1) / 2, y - 30, "statewide", size=13)
    label(f, (xz + x1) / 2, y - 12, "+7.3%", size=12, bold=False)
    yr = 318
    for xc in ((x0 + xz) / 2, (xz + x1) / 2):
        f.arrow(xc, y + h + 8, BCX + (xc - BCX) * 0.18, yr - 26, colour=INK, width=2)
    label(f, BCX, yr + 4, f"+{est:.1f}%", size=20)
    return f
