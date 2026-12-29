"""Direction A, "Mass": Exam 5 figures, set 4 — territory, individual risk
rating, reinsurance and the start of reserving.

Three families share their objects.

* **A loss cut by the policy** (Loss Elimination Ratio, Deductible Rating,
  Increased Limits, Coinsurance Rating): Exam P's insurance family
  (`mass_p_3.py`). A loss is a bar; what the insured keeps (or loses to a
  penalty) is hatched; what the insurer pays is solid.
* **A manual premium adjusted** (Commercial Lines, Experience, Schedule and
  Retrospective Rating): the manual premium is an outline bar with a dashed
  line at its level; the premium charged is solid, a credit is hatched (taken
  off), a debit solid (added on).
* **Layers of a claim** (Self-Insured Retention, Reinsurance): claims as bars
  cut at the retention, each layer beside the kit's pictogram for who pays it,
  the party the concept is about solid.

The reserving pages start the running 5×5 cumulative reported triangle
(`_grid`): accident years 2020–2024 down, ages 12–60 across, the reported
cells solid and the cells still to develop hatched. The same grid, at the
same proportions, in every reserving figure.

Numbers are the existing builders' (scripts/figures_exam_5.py) and the concept
pages': territory relativities 0.72 to 1.45; an exponential with an LER of 34%
at a 500 deductible; the 250 deductible's relativity of 0.865; ILFs 1.00 to
1.97; 60% carried against an 80% requirement paying 75%; $100,000 manual
× 0.88 × 0.95 = $83,600; a mod of 0.40 × 0.70 + 0.60 = 0.88; the schedule
debits and credits netting to 0.95; the retrospective plan's 300 minimum and
800 maximum; claims cut at a 250 SIR and by a 1,500 xs 500 treaty; profits of
−34, 22, 30, 26, 21, 16 summing to a lifetime value of 81; AY 2024's 2,850
ultimate as paid 600, case 900, IBNR 1,350.
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, knockout_lines, vcard,  # noqa: F401
                      tower, building, INK, SURF, BX0, BY0, BX1, BY1, BCX, BCY)

OUT = dict(fill="none", stroke=INK, stroke_width="2")
DASH = dict(cls="", stroke=INK, stroke_width="2", stroke_dasharray="5 4")


def _tick(f, x, y, s, size=12):
    f.line(x, y, x, y + 6, cls="", stroke=INK, stroke_width="2")
    label(f, x, y + 21, s, size=size, bold=False)


def _hrect(f, x, y, w, h):
    """A hatched rectangle with its ink outline: what is taken off."""
    if w <= 0 or h <= 0:
        return
    with f.together():
        f.rect(x, y, w, h, fill=hatch(f, gap=4.5))
        f.rect(x, y, w, h, **OUT)


def _hole(f, cx, cy, w, h):
    """A hole in the ground's colour, for a label on a hatch."""
    f.rect(cx - w / 2, cy - h / 2, w, h, rx=3, fill=SURF)


# ═══════════════════════════════════════════════════════════════════════════
# Territory
# ═══════════════════════════════════════════════════════════════════════════

@mass("Territory Ratemaking", "A five-by-five map of territories, each holding a solid "
      "square whose side is its relativity: 1.45 in the city centre, shrinking toward 0.72 "
      "at the edge")
def territory_ratemaking():
    f = vcard()
    grid = [[0.72, 0.80, 0.86, 0.82, 0.75],
            [0.84, 1.02, 1.12, 1.05, 0.88],
            [0.90, 1.15, 1.45, 1.20, 0.92],
            [0.82, 1.00, 1.10, 1.04, 0.86],
            [0.74, 0.80, 0.88, 0.83, 0.78]]
    c = 60
    x0, y0 = BCX - 2.5 * c, BCY - 2.5 * c + 4
    full = c - 12
    # the map is given; each territory's relativity swells in its cell, the
    # city centre first and largest, then ring by ring out to the edge
    for i, row in enumerate(grid):
        for j, rel in enumerate(row):
            cx, cy = x0 + j * c + c / 2, y0 + i * c + c / 2
            ring = max(abs(i - 2), abs(j - 2))
            with f.motion("D", gap=0):
                f.rect(x0 + j * c, y0 + i * c, c, c, **OUT)
            s = full * rel / 1.45
            if rel == 0.72:
                # the corner's square sits low, its value above it in the cell
                cy += 8
                with f.phase(4):
                    label(f, cx, y0 + i * c + 14, "0.72", size=10)
            with f.phase(1 + ring), f.motion("S", dur=0.7 if ring == 0 else 0.5, gap=0.05):
                f.rect(cx - s / 2, cy - s / 2, s, s, fill=INK)
            if rel == 1.45:
                with f.phase(1):
                    label(f, cx, cy + 5, "1.45", size=12, on_ink=True)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# A loss cut by the policy
# ═══════════════════════════════════════════════════════════════════════════

@mass("Loss Elimination Ratio", "Eight losses from an exponential of mean 1,200 as bars, "
      "smallest at the top, each cut at a 500 deductible: the first 500 of each hatched, "
      "three small ones hatched whole; the hatched share of all the loss is 34%")
def loss_elimination_ratio():
    f = vcard()
    losses = (77, 250, 450, 690, 995, 1395, 2010, 3740)
    d, top_v = 500, 3740
    x0, x1 = 34, 326
    px = lambda v: x0 + (x1 - x0) * v / top_v
    h, gap, y = 22, 9, BY0 + 46
    # the losses run out one at a time, smallest first; the deductible is drawn
    # down through them; the first 500 of each is struck out; then the share
    for v in losses:
        cut = min(v, d)
        with f.phase(3), f.motion("W", dur=0.5, gap=0.12):
            f.rect(px(0), y, px(cut) - px(0), h, fill=hatch(f, gap=4.5))
        with f.phase(1), f.together(), f.motion("R", dur=0.45, gap=0.2):
            f.rect(px(0), y, px(cut) - px(0), h, **OUT)
            if v > d:
                f.rect(px(d), y, px(v) - px(d), h, fill=INK)
        y += h + gap
    bottom = y - gap
    with f.phase(2):
        with f.motion("D", dur=0.7):
            f.line(px(d), BY0 + 34, px(d), bottom + 6, **DASH)
        label(f, px(d), BY0 + 27, "d", size=14)
    with f.phase(4), f.emph(1.15):
        label(f, px(d) + 18, BY0 + 27, "34% eliminated", anchor="start", size=13)
    with f.together():
        baseline(f, px(0), x1, bottom + 18)
        for v in (0, 500, 2000, 3740):
            _tick(f, px(v), bottom + 18, f"{v:,}")
    return f


@mass("Deductible Rating", "Two premiums on one scale: full coverage, a solid bar of 1.000, "
      "and a 250 deductible, the same bar with the 13.5% of losses the deductible "
      "eliminates hatched off its front, leaving a relativity of 0.865")
def deductible_rating():
    f = vcard()
    x0, x1 = 40, 320
    px = lambda v: x0 + (x1 - x0) * v
    h = 78
    y1, y2 = 118, 248
    # the full-coverage premium is given; the same bar comes down for the
    # deductible policy, the losses the deductible eliminates are struck off its
    # front, and what is left is the relativity
    with f.phase(1):
        with f.motion("R", dur=0.7):
            f.rect(px(0), y1, px(1) - px(0), h, fill=INK)
        label(f, px(0.5), y1 + h / 2 + 6, "1.000", size=15, on_ink=True)
        label(f, px(0), y1 - 12, "full coverage", anchor="start", size=13)
    ler = 0.135
    with f.phase(3), f.motion("W", dur=0.8):
        f.rect(px(0), y2, px(ler) - px(0), h, fill=hatch(f, gap=4.5))
    with f.phase(2), f.together(), f.motion("M", y=y1 - y2, dur=1.0):
        f.rect(px(0), y2, px(ler) - px(0), h, **OUT)
        f.rect(px(ler), y2, px(1) - px(ler), h, fill=INK)
    with f.phase(4), f.emph(1.2):
        label(f, (px(ler) + px(1)) / 2, y2 + h / 2 + 6, "0.865", size=15, on_ink=True)
    with f.phase(2):
        label(f, px(0), y2 - 12, "250 deductible", anchor="start", size=13)
    with f.phase(3):
        label(f, px(ler / 2), y2 + h + 28, "LER 0.135", anchor="start", size=13)
    return f


@mass("Increased Limits", "Six bars, one per limit from 100k to 5M, each the solid basic "
      "limit of 1.00 with the outlined layers above it: the factor rises to 1.97 but each "
      "higher limit adds less")
def increased_limits():
    f = vcard()
    pts = [("100k", 1.00), ("250k", 1.32), ("500k", 1.55), ("1M", 1.73), ("2M", 1.86),
           ("5M", 1.97)]
    base, k = 340, 120
    w, step = 36, 52
    x0 = BCX - (5 * step) / 2
    prev = 1.0
    # every limit holds the basic limit; then, limit by limit, the stack of
    # layers comes across from the limit before and grows by one more layer,
    # each new layer thinner than the last
    for i, (name, ilf) in enumerate(pts):
        cx = x0 + i * step
        with f.phase(1), f.motion("U", dur=0.45, gap=0.04):
            f.rect(cx - w / 2, base - k, w, k, fill=INK)
        if ilf > 1:
            with f.phase(2), f.motion("M", x=-step, sy=(prev - 1) / (ilf - 1), dur=0.7,
                                      gap=0.45):
                f.rect(cx - w / 2, base - k * ilf, w, k * (ilf - 1), **OUT)
            # the layers below this limit, cut where each lower limit stood
            with f.phase(2), f.motion("F", gap=0):
                for _, lower in pts[1:i]:
                    f.line(cx - w / 2, base - k * lower, cx + w / 2, base - k * lower,
                           cls="", stroke=INK, stroke_width="2")
        with f.phase(2 if ilf > 1 else 1), f.motion("F", gap=0.3):
            if i == len(pts) - 1:
                with f.emph(1.2):
                    label(f, cx, base - k * ilf - 10, f"{ilf:.2f}", size=12)
            else:
                label(f, cx, base - k * ilf - 10, f"{ilf:.2f}", size=12)
        with f.phase(1), f.motion("F", gap=0.04):
            label(f, cx, base + 22, name, size=12, bold=False)
        prev = ilf
    baseline(f, x0 - w / 2 - 6, x0 + 5 * step + w / 2 + 6, base)
    with f.phase(1):
        label(f, x0, base - k / 2 + 6, "basic", size=11, on_ink=True)
    return f


@mass("Coinsurance Rating", "The home's value as an outline bar, 60% of it insured in solid "
      "against a dashed 80% requirement; below it a loss paid 60/80 = 75% in solid with the "
      "other 25% hatched as the penalty")
def coinsurance_rating():
    f = vcard()
    x0, x1 = 36, 324
    px = lambda v: x0 + (x1 - x0) * v
    h = 64
    yv = 120
    # the home's value and the 80% it must be insured to; the 60% carried falls
    # short; measured against the requirement (60 stretched as 80 is to the
    # whole) it becomes the 75% of a loss that is paid; the rest is the penalty
    with f.phase(1):
        f.rect(px(0), yv, px(1) - px(0), h, **OUT)
    with f.phase(2), f.motion("R", dur=0.8):
        f.rect(px(0), yv, px(0.6) - px(0), h, fill=INK)
    with f.phase(2):
        label(f, px(0.3), yv + h / 2 + 6, "carried 60%", size=13, on_ink=True)
    with f.phase(1):
        f.line(px(0.8), yv - 18, px(0.8), yv + h + 8, **DASH)
        label(f, px(0.8), yv - 26, "required 80%", size=13)
        label(f, px(1), yv + h + 24, "home value", anchor="end", size=12, bold=False)
    yl = 262
    with f.phase(3), f.motion("M", y=yv - yl, sx=0.6 / 0.75, origin="0 100%", dur=1.2):
        f.rect(px(0), yl, px(0.75) - px(0), h, fill=INK)
    with f.phase(4), f.motion("W", dur=0.7):
        _hrect(f, px(0.75), yl, px(1) - px(0.75), h)
    with f.phase(3), f.emph(1.15):
        label(f, px(0.375), yl + h / 2 + 6, "pays 75%", size=13, on_ink=True)
    with f.phase(3):
        label(f, px(0), yl - 12, "a loss", anchor="start", size=13)
    with f.phase(4):
        label(f, px(0.875), yl + h + 24, "25%", size=13)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# A manual premium adjusted
# ═══════════════════════════════════════════════════════════════════════════

def _manual_line(f, y, x0=BX0 + 8, x1=BX1 - 8):
    f.line(x0, y, x1, y, **DASH)


@mass("Commercial Lines Rating", "A $100,000 manual premium as an outline bar, then the "
      "premium after an experience mod of 0.88 and a schedule mod of 0.95, solid, with "
      "what each credit took off hatched: a standard premium of $83,600")
def commercial_lines_rating():
    f = vcard()
    base, k, w = 352, 200 / 100_000, 66
    top = base - 100_000 * k
    xs = [70, 180, 290]
    values = [100_000, 88_000, 83_600]
    # the manual premium stands; each modifier's arrow moves, then the premium
    # steps across at its old height and shrinks by the factor, the credit
    # opening above it; the second lands on the standard premium
    with f.phase(1):
        _manual_line(f, top)
        f.rect(xs[0] - w / 2, top, w, base - top, **OUT)
        label(f, xs[0], top + 26, "100,000", size=12)
    for n, (x, v) in enumerate(zip(xs[1:], values[1:])):
        h = v * k
        before = values[n]
        with f.phase(3 + 2 * n), f.together():
            with f.motion("M", x=xs[n] - x, sy=(100_000 - before) / (100_000 - v),
                          origin="50% 0", dur=1.1):
                _hrect(f, x - w / 2, top, w, base - h - top)
            with f.motion("M", x=xs[n] - x, sy=before / v, dur=1.1):
                f.rect(x - w / 2, base - h, w, h, fill=INK)
        with f.phase(3 + 2 * n):
            if n == 1:
                with f.emph(1.2):
                    label(f, x, base - h + 24, f"{v:,}", size=12, on_ink=True)
            else:
                label(f, x, base - h + 24, f"{v:,}", size=12, on_ink=True)
    baseline(f, BX0 + 14, BX1 - 14, base)
    with f.phase(1):
        label(f, xs[0], base + 22, "manual", size=12, bold=False)
    with f.phase(5):
        label(f, xs[2], base + 22, "standard", size=12, bold=False)
    for n, ((xa, xb), mod, name) in enumerate((((xs[0], xs[1]), "× 0.88", "experience"),
                                               ((xs[1], xs[2]), "× 0.95", "schedule"))):
        xm = (xa + xb) / 2
        with f.phase(2 + 2 * n):
            label(f, xm, BY0 + 26, name, size=12)
            label(f, xm, BY0 + 50, mod, size=13)
            f.arrow(xa + 6, BY0 + 62, xb - 6, BY0 + 62, colour=INK, width=2)
    return f


@mass("Experience Rating", "The manual premium of 1.00 as an outline bar, the risk's own "
      "actual-to-expected of 0.70 as a second outline, and the mod: 0.88 solid with the "
      "0.12 credit hatched, only 40% of the way to its own experience")
def experience_rating():
    f = vcard()
    base, k, w = 340, 230, 64
    top = base - k
    xs = [72, 180, 288]
    own, z = 0.70, 0.40
    mod = z * own + (1 - z)
    # the manual premium, then the risk's own experience and the level it
    # points to; the mod starts at the manual 1.00 and sinks toward that level,
    # stopping Z = 40% of the way, the credit opening above it
    with f.phase(1):
        _manual_line(f, top)
        f.rect(xs[0] - w / 2, top, w, k, **OUT)
    with f.phase(2), f.motion("U", dur=0.7):
        f.rect(xs[1] - w / 2, base - k * own, w, k * own, **OUT)
    with f.phase(4), f.together():
        with f.motion("M", sy=0, origin="50% 0", dur=1.4):
            _hrect(f, xs[2] - w / 2, top, w, k * (1 - mod))
        with f.motion("M", sy=1 / mod, dur=1.4):
            f.rect(xs[2] - w / 2, base - k * mod, w, k * mod, fill=INK)
    with f.phase(4), f.motion("F"):
        f.line(xs[1] + w / 2 + 4, base - k * own, xs[2] + w / 2, base - k * own,
               cls="", stroke=SURF, stroke_width="2", stroke_dasharray="5 4")
    with f.phase(3), f.motion("D", dur=0.7):
        f.line(xs[1] + w / 2 + 4, base - k * own, xs[2] - w / 2, base - k * own, **DASH)
    with f.phase(1):
        label(f, xs[0], top + 28, "1.00", size=14)
    with f.phase(2):
        label(f, xs[1], base - k * own + 28, "0.70", size=14)
    with f.phase(4), f.emph(1.2):
        label(f, xs[2], base - k * mod + 28, "0.88", size=14, on_ink=True)
    with f.phase(3):
        label(f, xs[2], top - 14, "Z = 0.40", size=13)
    baseline(f, BX0 + 14, BX1 - 14, base)
    for n, (x, s) in enumerate(zip(xs, ("manual", "own", "mod"))):
        with f.phase((1, 2, 4)[n]):
            label(f, x, base + 22, s, size=12, bold=False)
    return f


@mass("Schedule Rating", "Five underwriter debits and credits as steps from the manual "
      "1.00: credits hatched, stepping left, debits solid, stepping right, netting to a "
      "hatched 5% credit and a 0.95 schedule modifier")
def schedule_rating():
    f = vcard()
    items = [("premises", -10), ("class", -5), ("staff", 8), ("mgmt", -3),
             ("equipment", 5)]
    px = lambda p: 128 + (p - 82) * 10.5
    row_h, step = 26, 44
    y0 = BY0 + 44
    # from the manual 1.00, each judgment steps the level in turn: a credit
    # runs left, a debit runs right, each from where the last one stopped; then
    # the net credit is taken off 1.00 and the modifier is what is left
    with f.together():
        f.line(px(100), y0 - 18, px(100), y0 + 5 * step + row_h + 8, **DASH)
        label(f, px(100), y0 - 26, "1.00", size=13)
    level = 100
    for i, (name, pts) in enumerate(items):
        y = y0 + i * step
        lo, hi = sorted((level, level + pts))
        with f.phase(1):
            f.beat(0.25)
            if pts < 0:
                with f.motion("L", dur=0.5, gap=0.1):
                    _hrect(f, px(lo), y, px(hi) - px(lo), row_h)
            else:
                with f.motion("R", dur=0.5, gap=0.1):
                    f.rect(px(lo), y, px(hi) - px(lo), row_h, fill=INK)
            label(f, 116, y + row_h / 2 + 5, name, anchor="end", size=12, bold=False)
            level += pts
            with f.motion("D", dur=0.3):
                f.line(px(level), y + row_h, px(level), y + step, cls="", stroke=INK,
                       stroke_width="2")
    y = y0 + 5 * step
    with f.phase(2), f.motion("L", dur=0.7, gap=0.5):
        _hrect(f, px(level), y, px(100) - px(level), row_h)
    with f.phase(2), f.motion("R", dur=0.7):
        f.rect(px(83), y, px(level) - px(83), row_h, fill=INK)
    with f.phase(2):
        label(f, 116, y + row_h / 2 + 5, "modifier", anchor="end", size=12)
        with f.emph(1.2):
            label(f, (px(83) + px(level)) / 2, y + row_h / 2 + 5, "0.95", size=13, on_ink=True)
    return f


@mass("Retrospective Rating", "Three insureds' retrospective premiums rising with their "
      "own losses of 100, 350 and 800: the first lifted to the 300 minimum (outline), the "
      "second 500 as charged, the third cut at the 800 maximum with the rest hatched")
def retrospective_rating():
    f = vcard()
    bp, lcf, tm, lo, hi = 100, 1.10, 1.03, 300, 800
    base, k, w = 340, 0.235, 58
    xs = [62, 146, 230]
    # each insured's premium rises with its own losses, as the formula gives
    # it; then the plan's minimum and maximum are drawn; the first is lifted to
    # the minimum, the second stands as charged, the third is cut at the maximum
    for x, loss in zip(xs, (100, 350, 800)):
        r = (bp + loss * lcf) * tm
        charged = min(max(r, lo), hi)
        with f.phase(1), f.motion("U", dur=0.6, gap=0.3):
            f.rect(x - w / 2, base - k * min(r, hi), w, k * min(r, hi), fill=INK)
        if r < lo:
            with f.phase(3), f.motion("U", dur=0.7, gap=0.4):
                f.rect(x - w / 2, base - k * lo, w, k * (lo - r), **OUT)
        if r > hi:
            with f.phase(3), f.motion("W", dur=0.7, gap=0.4):
                f.rect(x - w / 2, base - k * r, w, k * (r - hi), fill=hatch(f, gap=4.5))
            with f.phase(1), f.motion("U", dur=0.25, gap=0.3):
                f.rect(x - w / 2, base - k * r, w, k * (r - hi), **OUT)
        label(f, x, base + 22, f"{loss}", size=12, bold=False)
        if lo < r < hi:
            with f.phase(3), f.motion("F", gap=0.4):
                label(f, x, base - k * charged + 24, f"{charged:,.0f}", size=12, on_ink=True)
    for v, s in ((lo, "min 300"), (hi, "max 800")):
        with f.phase(2):
            with f.motion("D", dur=0.6):
                f.line(BX0 + 10, base - k * v, BX1 - 4, base - k * v, **DASH)
            label(f, BX1 - 2, base - k * v - 9, s, anchor="end", size=12)
    with f.together():
        baseline(f, BX0 + 10, BX1 - 4, base)
        label(f, BX0 + 10, base + 44, "own losses", anchor="start", size=12, bold=False)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# Layers of a claim
# ═══════════════════════════════════════════════════════════════════════════

@mass("Self-Insured Retention", "Eight claims cut at a 250 retention: the part of each up to "
      "the line solid, kept by the entity (a building), and what rises above it outlined, "
      "paid by the excess insurer (an outline tower), each named")
def self_insured_retention():
    f = vcard()
    claims = [120, 340, 90, 780, 250, 60, 1150, 200]
    R = 250
    base, k = 344, 262 / 1150
    w, step, x0 = 20, 26, 38
    # the retention is drawn first; the claims come one at a time, each solid
    # up to the line and only then, if it is larger, outlined above it; then who
    # pays each part: the entity below the line, the excess insurer above
    for i, v in enumerate(claims):
        cx = x0 + i * step
        lo = min(v, R)
        with f.phase(2):
            with f.motion("U", dur=0.4, gap=0.2):
                f.rect(cx - w / 2, base - k * lo, w, k * lo, fill=INK)
            if v > R:
                with f.motion("U", dur=0.45, gap=0.2):
                    f.rect(cx - w / 2, base - k * v, w, k * (v - R), **OUT)
    yr = base - k * R
    with f.phase(1), f.motion("D", dur=0.7):
        f.line(BX0 + 6, yr, BX1 - 6, yr, **DASH)
    baseline(f, BX0 + 6, BX1 - 6, base)
    with f.phase(1):
        label(f, BX1 - 4, yr - 10, "SIR 250", anchor="end", size=12)
    with f.phase(3):
        building(f, 290, (yr + base) / 2 + 2, 40, solid=True)
        label(f, 290, base + 26, "entity keeps", size=12)
    with f.phase(4):
        tower(f, 290, yr - 120, 48, solid=False)
        with f.together():
            label(f, 290, yr - 76, "excess", size=12)
            label(f, 290, yr - 58, "insurer", size=12)
    return f


@mass("Reinsurance", "Seven claims cut by a 1,500 xs 500 excess-of-loss treaty: the "
      "cedant's 500 retention outlined beside an outline tower, the reinsured layer up to "
      "the 2,000 limit solid beside a solid tower, the reinsurer, and what tops the limit "
      "hatched")
def reinsurance():
    f = vcard()
    claims = [180, 620, 300, 1400, 2600, 240, 900]
    R, L = 500, 1500
    base, k = 344, 262 / 2600
    w, step, x0 = 22, 30, 36
    # the treaty's two lines are drawn first; the claims come one at a time,
    # each climbing through the layers: outlined up to the retention, solid
    # through the reinsured layer, hatched past the limit; then who holds each
    for i, v in enumerate(claims):
        cx = x0 + i * step
        a = min(v, R)
        with f.phase(2), f.motion("U", dur=0.4, gap=0.2):
            f.rect(cx - w / 2, base - k * a, w, k * a, **OUT)
            if v > R:
                b = min(v, R + L)
                f.rect(cx - w / 2, base - k * b, w, k * (b - R), fill=INK)
            if v > R + L:
                _hrect(f, cx - w / 2, base - k * v, w, k * (v - R - L))
    with f.phase(1), f.motion("D", dur=0.7, gap=0.3):
        for v in (R, R + L):
            f.line(BX0 + 6, base - k * v, BX1 - 6, base - k * v, **DASH)
    baseline(f, BX0 + 6, BX1 - 6, base)
    with f.phase(1):
        label(f, BX1 - 4, base - k * R - 9, "retention 500", anchor="end", size=12)
        label(f, BX1 - 4, base - k * (R + L) - 9, "limit 2,000", anchor="end", size=12)
    with f.phase(3):
        tower(f, 292, base - k * R / 2 + 2, 40, solid=False)
        label(f, 292, base + 26, "cedant", size=12)
    yt = base - k * (R + L / 2) - 12
    with f.phase(4):
        tower(f, 292, yt, 52, solid=True)
        label(f, 292, yt + 46, "reinsurer", size=12)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# Lifetime value
# ═══════════════════════════════════════════════════════════════════════════

@mass("Lifetime Value", "A customer's discounted profit by policy year: a hatched loss of "
      "34 in year 1 below the line, then five solid profits; stacked into one column, the "
      "first year's loss takes 34 off the 115 that follows, leaving a lifetime value of 81")
def lifetime_value():
    f = vcard()
    profit = [-34, 22, 30, 26, 21, 16]
    base, k = 300, 1.7
    w, step, x0 = 20, 30, 46
    # year 1's loss drops below the line, then the five profits rise year by
    # year; the profits are stacked into one column of 115; the first year's
    # loss travels across and takes 34 off its top, leaving the lifetime value
    for i, v in enumerate(profit):
        cx = x0 + i * step
        if v < 0:
            with f.phase(1), f.motion("T", dur=0.6):
                _hrect(f, cx - w / 2, base, w, -v * k)
        else:
            with f.phase(2):
                with f.motion("U", dur=0.45, gap=0.05):
                    f.rect(cx - w / 2, base - v * k, w, v * k, fill=INK)
                with f.motion("F", gap=0.13):
                    label(f, cx, base + 20, str(i + 1), size=12, bold=False)
    with f.phase(1):
        label(f, x0, base - 9, "1", size=12, bold=False)
        label(f, x0, base - profit[0] * k + 20, "−34", size=12)
    label(f, (x0 + x0 + 5 * step) / 2, base + 44, "policy year", size=11, bold=False)
    # the lifetime column: the later profits stacked solid, and the first
    # year's loss cut off their top, hatched, leaving the lifetime value
    cx, cw = 272, 50
    pos = [v for v in profit if v > 0]
    total = sum(pos)
    life = total + profit[0]
    with f.phase(3), f.motion("U", dur=0.8, gap=0.55):
        f.rect(cx - cw / 2, base - life * k, cw, life * k, fill=INK)
    with f.phase(4), f.motion("M", x=x0 - cx, y=total * k, sx=w / cw, dur=1.3):
        f.rect(cx - cw / 2, base - total * k, cw, -profit[0] * k, fill=hatch(f, gap=4.5))
    with f.phase(3), f.motion("U", dur=0.4, gap=0.3):
        f.rect(cx - cw / 2, base - total * k, cw, -profit[0] * k, **OUT)
    acc, cuts = 0, []
    for v in pos[:-1]:
        acc += v
        if acc < life:
            cuts.append(base - acc * k)
    with f.phase(3):
        knockout_lines(f, ys=cuts, box=(cx - cw / 2, 0, cx + cw / 2, 0))
    with f.phase(4):
        f.line(cx - cw / 2 - 8, base - life * k, cx + cw / 2 + 8, base - life * k, cls="",
               stroke=INK, stroke_width="2.4", stroke_dasharray="5 4")
        label(f, cx + cw / 2 + 6, base - total * k - profit[0] * k / 2 + 5, "−34",
              anchor="start", size=12)
        with f.emph(1.25):
            label(f, cx + cw / 2 + 6, base - life * k + 22, "81", anchor="start", size=15)
    with f.phase(3):
        label(f, cx, base - total * k - 12, "lifetime", size=12)
    baseline(f, BX0 + 8, BX1 - 8, base)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# Reserving: the running triangle
# ═══════════════════════════════════════════════════════════════════════════

AYS = ["2020", "2021", "2022", "2023", "2024"]
AGES = ["12", "24", "36", "48", "60"]


def _grid(f, x0, y0, c, labels=True, cell=None, future=True):
    """The running 5×5 triangle: reported cells solid, cells to come hatched.
    `cell(f, x, y, s, i, j)` draws a reported cell another way."""
    s = c - 4
    # step 1: each accident year is reported across its ages as far as the
    # valuation date, oldest year first; step 2: the ages still to come
    for i in range(5):
        for j in range(5):
            x, y = x0 + j * c + 2, y0 + i * c + 2
            if i + j <= 4:
                with f.phase(1), f.motion("R", dur=0.3, gap=0.13):
                    if j == 0:
                        f.beat(0.2)
                    if cell:
                        cell(f, x, y, s, i, j)
                    else:
                        f.rect(x, y, s, s, fill=INK)
            elif future:
                with f.phase(2), f.motion("W", dur=0.35, gap=0.1):
                    _hrect(f, x, y, s, s)
    if labels:
        with f.together():
            for j, a in enumerate(AGES):
                label(f, x0 + j * c + c / 2, y0 - 10, a, size=12, bold=False)
            for i, a in enumerate(AYS):
                label(f, x0 - 8, y0 + i * c + c / 2 + 5, a, anchor="end", size=12, bold=False)


@mass("Loss Reserving", "The running 5×5 reported triangle: accident years down, ages "
      "across, what has been reported by the valuation date solid and the development "
      "still to come hatched; reserving estimates the hatched part")
def loss_reserving():
    f = vcard()
    c = 52
    x0, y0 = BCX - 2.5 * c + 22, BY0 + 34
    # the years and ages; what each accident year has reported so far, year by
    # year; then the development still to come, which is what reserving estimates
    _grid(f, x0, y0, c)
    with f.phase(3), f.emph(1.15):
        label(f, x0 + 5 * c, y0 + 5 * c + 22, "to estimate", anchor="end", size=13)
    return f


@mass("Unpaid Claims", "AY 2024's 2,850 ultimate as one column: paid 600 outlined at the "
      "bottom, case 900 solid, IBNR 1,350 hatched on top; reported 1,500 bracketed on one "
      "side and unpaid 2,250 on the other")
def unpaid_claims():
    f = vcard()
    x0, x1, base = 140, 220, 370
    k = 280 / 2850
    paid, case, ibnr = 600, 900, 1350
    y_paid = base - paid * k
    y_case = y_paid - case * k
    y_top = y_case - ibnr * k
    cx = (x0 + x1) / 2
    # the ultimate is built from the bottom: paid, then case, then IBNR; the
    # first two are bracketed as reported, and then the last two as unpaid
    with f.phase(1), f.motion("U", dur=0.6, gap=0.5):
        f.rect(x0, y_paid, x1 - x0, paid * k, **OUT)
    with f.phase(2), f.motion("U", dur=0.6, gap=0.5):
        f.rect(x0, y_case, x1 - x0, case * k, fill=INK)
    with f.phase(3), f.motion("U", dur=0.7, gap=0.6):
        _hrect(f, x0, y_top, x1 - x0, ibnr * k)
    with f.phase(1):
        label(f, cx, (y_paid + base) / 2 + 5, "paid", size=12)
    with f.phase(2):
        label(f, cx, (y_case + y_paid) / 2 + 5, "case", size=12, on_ink=True)
    with f.phase(3):
        with f.together():
            _hole(f, cx, (y_top + y_case) / 2, 58, 24)
            label(f, cx, (y_top + y_case) / 2 + 5, "IBNR", size=12)
        label(f, cx, y_top - 10, "2,850", size=13)

    def bracket(x, ya, yb, tick):
        f.path(f"M{x + tick:.1f},{ya:.1f} H{x:.1f} V{yb:.1f} H{x + tick:.1f}", cls="",
               fill="none", stroke=INK, stroke_width="2")

    with f.phase(4):
        with f.motion("D", dur=0.7):
            bracket(128, base, y_case, 7)
        label(f, 120, (base + y_case) / 2 - 2, "reported", anchor="end", size=12)
        label(f, 120, (base + y_case) / 2 + 16, "1,500", anchor="end", size=12, bold=False)
    with f.phase(5):
        with f.motion("D", dur=0.7):
            bracket(232, y_paid, y_top, -7)
        with f.emph(1.15):
            label(f, 240, (y_paid + y_top) / 2 - 2, "unpaid", anchor="start", size=12)
        label(f, 240, (y_paid + y_top) / 2 + 16, "2,250", anchor="start", size=12, bold=False)
    return f


# four coverages told apart without a hue: solid, outline, hatched, solid
# with a hole
def _cov(f, x, y, s, kind):
    if kind == 0:
        f.rect(x, y, s, s, fill=INK)
    elif kind == 1:
        f.rect(x + 1, y + 1, s - 2, s - 2, **OUT)
    elif kind == 2:
        f.rect(x + 1, y + 1, s - 2, s - 2, fill=hatch(f, gap=4), stroke=INK, stroke_width="2")
    else:
        f.rect(x, y, s, s, fill=INK)
        f.rect(x + s * 0.3, y + s * 0.3, s * 0.4, s * 0.4, fill=SURF)


def _mixed(f, x, y, s):
    """A reported cell holding all four coverages: its four quarters, one each."""
    q = (s - 2) / 2
    for kk in range(4):
        _cov(f, x + (kk % 2) * (q + 2), y + (kk // 2) * (q + 2), q, kk)


@mass("Reserving Data Organization", "The running triangle with every reported cell split "
      "into four quarters, one per coverage, and below it the same claims split into four "
      "triangles, each a single coverage: BI, PD, Coll and Comp")
def reserving_data_organization():
    f = vcard()
    c = 38
    x0, y0 = BCX - 2.5 * c + 14, BY0 + 22
    s = c - 4
    # the combined triangle fills cell by cell, every cell a mix of the four
    # coverages; then one coverage at a time is drawn off along its arrow into
    # a triangle of its own, and named
    for i in range(5):
        for j in range(5):
            x, y = x0 + j * c + 2, y0 + i * c + 2
            if i + j <= 4:
                with f.phase(1), f.together(), f.motion("P", dur=0.35, gap=0.09):
                    _mixed(f, x, y, s)
            else:
                with f.motion("F", gap=0):
                    f.rect(x + 1, y + 1, s - 2, s - 2, **OUT, stroke_dasharray="4 3")
    with f.together():
        for j, a in enumerate(AGES):
            label(f, x0 + j * c + c / 2, y0 - 8, a, size=11, bold=False)
        for i, a in enumerate(AYS):
            label(f, x0 - 6, y0 + i * c + c / 2 + 5, a, anchor="end", size=11, bold=False)
    sc = 20
    ys = 306
    for kk, name in enumerate(["BI", "PD", "Coll", "Comp"]):
        cx = 60 + 80 * kk
        with f.phase(2 + kk):
            ax = BCX + 14 + (kk - 1.5) * 30
            with f.motion("A", x=(ax - cx) * 0.5, y=(y0 + 5 * c + 6 - ys + 10) * 0.5,
                          dur=0.5, gap=0.35):
                f.arrow(ax, y0 + 5 * c + 6, cx, ys - 10, colour=INK, width=2)
            tx = cx - 1.5 * sc
            with f.together(), f.motion("P", dur=0.4, gap=0.2):
                for i in range(3):
                    for j in range(3 - i):
                        _cov(f, tx + j * sc + 2, ys + i * sc + 2, sc - 4, kk)
            label(f, cx, ys + 3 * sc + 18, name, size=12)
    return f


@mass("Underwriting Year", "The square of time for 2024 and 2025, each policy a diagonal "
      "from its start to its end a year later: the policies attaching to a treaty bound "
      "1/1/2024 fill a solid parallelogram that runs 24 months")
def underwriting_year():
    f = vcard()
    s = 136
    x0 = BCX - s
    yb, yt = 300, 300 - s
    # two calendar years; the treaty is bound at the start of the first; the
    # policies attaching to it through that year sweep in, each running a year
    # on from its start; the exposure they cover is measured: 24 months
    with f.together():
        for k in range(2):
            f.rect(x0 + k * s, yt, s, s, **OUT)
    with f.phase(2), f.motion("W", dur=1.5):
        f.polygon([(x0, yb), (x0 + s, yb), (x0 + 2 * s, yt), (x0 + s, yt)], fill=INK)
    # policies attaching through the year: knocked out of the solid
    with f.phase(2), f.motion("F", gap=0.05):
        for t in (0.2, 0.4, 0.6, 0.8):
            f.line(x0 + t * s, yb, x0 + (t + 1) * s, yt, cls="", stroke=SURF, stroke_width="2")
    with f.together():
        for k, y in enumerate(("2024", "2025")):
            label(f, x0 + (k + 0.5) * s, yb + 22, y, size=12, bold=False)
    with f.phase(3):
        with f.motion("D", dur=0.9):
            f.line(x0, yb + 40, x0 + 2 * s, yb + 40, cls="", stroke=INK, stroke_width="2")
        with f.together():
            for x in (x0, x0 + 2 * s):
                f.line(x, yb + 32, x, yb + 48, cls="", stroke=INK, stroke_width="2")
        with f.emph(1.2):
            label(f, BCX, yb + 66, "24 months", size=13)
    with f.phase(1):
        label(f, x0, yt - 14, "treaty 1/1/2024", anchor="start", size=12)
        with f.motion("D", dur=0.6):
            f.line(x0, yt - 6, x0, yb, cls="", stroke=INK, stroke_width="3")
    return f
