"""Direction A, "Mass": Exam 5 figures, set 7 (recoveries, monitoring and
communication).

Conventions in this set:
- gross, ceded and net losses and the reinsurance recovery are one family: the
  same 2,250 of unpaid claims as one bar, net 1,610 solid and ceded 640 hatched,
  the ceded piece going to (or coming back from) the reinsurer, drawn with the
  kit's tower. The 2,250 and 640 are the old Reinsurance Recovery figure's; the
  net 1,610 is the old Net Losses figure's, and 2,250 − 640 = 1,610.
- reserving figures draw the running 5×5 triangle as cells, the diagonal (the
  latest calendar year) solid;
- what is paid off or short is hatched, what is added is solid, the context an
  outline;
- the reporting pages are pictograms (person, building, document, tower) joined
  by 2 px ink arrows.
"""
from __future__ import annotations

from mass_kit import (mass, label, hatch, baseline, vcard, knockout_lines,
                      person, building, tower, document, INK, SURF,
                      BX0, BY0, BX1, BY1, BCX, BCY)


def _bracket(f, x, y0, y1, side=-1, tick=8):
    """A square bracket from y0 to y1 at x, its ticks pointing to `side` × -1."""
    t = -side * tick
    f.path(f"M{x + t:.1f},{y0:.1f} H{x:.1f} V{y1:.1f} H{x + t:.1f}", cls="",
           fill="none", stroke=INK, stroke_width="2")


# ── gross, ceded, net: one bar ───────────────────────────────────────────────
GROSS, CEDED = 2250, 640
NET = GROSS - CEDED              # 1,610
BASE = 360
S = 270 / GROSS                  # px per $000
BXL, BW_ = 74, 80                # the bar's left edge and width
Y_TOP = BASE - GROSS * S         # 90
Y_CUT = BASE - NET * S           # 166.8
TX, TY = 272, 128                # the reinsurer


def _net_rect(f):
    f.rect(BXL, Y_CUT, BW_, NET * S, fill=INK)


def _net_name(f):
    label(f, BXL + BW_ / 2, Y_CUT + NET * S / 2 - 4, "net", on_ink=True, size=13)
    label(f, BXL + BW_ / 2, Y_CUT + NET * S / 2 + 16, "1,610", on_ink=True, size=13)


def _ceded_piece(f, x=BXL, y=Y_TOP, dashed=False):
    if dashed:
        f.rect(x, y, BW_, CEDED * S, fill="none", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
    else:
        f.rect(x, y, BW_, CEDED * S, fill=hatch(f), stroke=INK, stroke_width="2")


def _gross_rise(f, top=False):
    """The 2,250 rising as one bar: the solid part, then (`top`) the hatched
    part carrying on from where it stopped."""
    return f.motion("U", dur=0.3) if top else f.motion("U", dur=0.45, gap=0.4)


def _reinsurer(f, solid=True):
    tower(f, TX, TY, 72, solid=solid)
    label(f, TX, TY + 58, "reinsurer", size=12)


@mass("Gross Losses", "One bar of 2,250 of claims before reinsurance: the 1,610 the "
      "insurer keeps solid and the 640 ceded to the reinsurer hatched on top, the "
      "whole bar bracketed as gross")
def gross_losses():
    f = vcard()
    # all the claims rise as one bar and the bracket names the whole of it gross;
    # only then is it split, into the net kept and the 640 that goes to the reinsurer
    with f.phase(1), _gross_rise(f):
        _net_rect(f)
    with f.phase(3):
        _net_name(f)
    with f.phase(1), _gross_rise(f, top=True):
        _ceded_piece(f)
    with f.phase(2):
        _bracket(f, BXL - 10, Y_TOP, BASE, side=-1)
        with f.emph(1.15):
            label(f, BXL - 22, (Y_TOP + BASE) / 2 - 4, "gross", anchor="end", size=13)
            label(f, BXL - 22, (Y_TOP + BASE) / 2 + 16, "2,250", anchor="end", size=13)
    with f.phase(3):
        f.arrow(BXL + BW_ + 8, TY, TX - 32, TY, colour=INK, width=2)
        label(f, (BXL + BW_ + TX - 24) / 2, TY - 12, "640", size=12)
        _reinsurer(f, solid=False)
    return f


@mass("Ceded Losses", "The same 2,250 bar of gross claims with its top 640 hatched and "
      "bracketed as ceded, an arrow carrying it to the reinsurer's tower")
def ceded_losses():
    f = vcard()
    # the gross bar and the reinsurer are given; the arrow then carries the
    # hatched top of the bar across, and that part is named: ceded 640
    with f.phase(1), _gross_rise(f):
        _net_rect(f)
    with f.phase(4):
        _net_name(f)
    with f.phase(1), _gross_rise(f, top=True):
        _ceded_piece(f)
    with f.phase(3):
        f.arrow(BXL + BW_ + 8, TY, TX - 32, TY, colour=INK, width=2)
        with f.emph(1.15):
            label(f, (BXL + BW_ + TX - 32) / 2, TY - 12, "ceded 640", size=12)
    with f.phase(2):
        _reinsurer(f)
    with f.phase(1):
        label(f, BXL + BW_ / 2, Y_TOP - 10, "gross 2,250", size=12)
    return f


@mass("Net Losses", "The 640 ceded piece lifted off the top of the 2,250 bar of gross "
      "claims and carried to the reinsurer, leaving a dashed gap and the 1,610 the "
      "insurer keeps as a solid bar")
def net_losses():
    f = vcard()
    # the gross bar stands whole; its top 640 is lifted off and travels to the
    # reinsurer, and what stays behind is the net 1,610
    px = 196
    with f.phase(1):
        with f.motion("U", dur=0.45, gap=0.4):
            _net_rect(f)
    with f.phase(4), f.emph(1.15):
        _net_name(f)
    with f.phase(1):
        _ceded_piece(f, dashed=True)
    with f.phase(2):
        f.arrow(BXL + BW_ + 8, Y_TOP + CEDED * S / 2, px - 8, Y_TOP + CEDED * S / 2,
                colour=INK, width=2)
        with f.motion("M", x=BXL - px, dur=1.3):
            _ceded_piece(f, x=px)
    with f.phase(3):
        label(f, px + BW_ / 2, Y_TOP - 10, "ceded 640", size=12)
    with f.together():
        tower(f, px + BW_ / 2, Y_CUT + 50, 72)
        label(f, px + BW_ / 2, Y_CUT + 108, "reinsurer", size=12)
    return f


@mass("Reinsurance Recovery", "The insurer's 2,250 bar of gross unpaid claims, its "
      "top 640 hatched, with an arrow from the reinsurer's tower back to that piece: "
      "the 640 recoverable that leaves 1,610 net")
def reinsurance_recovery():
    f = vcard()
    # the insurer owes the whole gross bar; the reinsurer stands beside it, and
    # the arrow comes back from it to the hatched top: 640 recoverable, 1,610 net
    with f.phase(1), _gross_rise(f):
        _net_rect(f)
    with f.phase(4):
        _net_name(f)
    with f.phase(1), _gross_rise(f, top=True):
        _ceded_piece(f)
    with f.phase(3):
        f.arrow(TX - 32, TY, BXL + BW_ + 8, TY, colour=INK, width=2)
        with f.emph(1.15):
            label(f, (BXL + BW_ + TX - 24) / 2, TY - 12, "640", size=13)
        label(f, (BXL + BW_ + TX - 24) / 2, TY + 26, "recoverable", size=11)
    with f.phase(2):
        _reinsurer(f)
    with f.phase(1):
        label(f, BXL + BW_ / 2, Y_TOP - 10, "gross 2,250", size=12)
    return f


# ── ULAE ─────────────────────────────────────────────────────────────────────

@mass("Unallocated Loss Adjustment Expenses ULAE", "Two outline bars, case reserves of "
      "900 with only half of it solid and IBNR of 1,350 solid in full; the counted "
      "amount times the 6.0% ULAE ratio gives the small solid ULAE reserve of 108")
def ulae():
    f = vcard()
    # the two reserves as outlines; then what counts of each fills in, half of
    # case and all of IBNR; the ratio is applied and the small ULAE bar rises
    base, s = 338, 0.18
    for x, amount, weight, name, mult in ((44, 900, 0.5, "case 900", "× ½"),
                                          (128, 1350, 1.0, "IBNR 1,350", "× 1")):
        w = 64
        with f.phase(1), f.motion("U", gap=0.1):
            f.rect(x, base - amount * s, w, amount * s, fill="none", stroke=INK,
                   stroke_width="2")
        h = amount * weight * s
        with f.phase(2):
            with f.motion("U", dur=0.7, gap=0.2):
                f.rect(x, base - h, w, h, fill=INK)
            with f.motion(gap=0.3):
                label(f, x + w / 2, base - h / 2 + 6, mult, on_ink=True, size=14)
        with f.phase(1), f.motion(gap=0.3):
            label(f, x + w / 2, base + 24, name, size=11)
    baseline(f, 34, 330, base)
    uh = 108 * s
    with f.phase(3):
        f.arrow(204, base - 30, 254, base - 30, colour=INK, width=2)
        label(f, 229, base - 42, "× 6%", size=13)
    with f.phase(4):
        f.rect(264, base - uh, 50, uh, fill=INK)
        with f.emph(1.2):
            label(f, 289, base - uh - 12, "108", size=13)
        label(f, 289, base + 24, "ULAE", size=11)
    return f


# ── monitoring ───────────────────────────────────────────────────────────────

@mass("Reserve Adequacy", "A number line with the 2,050 to 2,440 reasonable range "
      "outlined, the indicated 2,250 as an ink line and the carried 2,180 as a solid "
      "bar inside the range, the 70 shortfall between them hatched")
def reserve_adequacy():
    f = vcard()
    # the reasonable range, then the indicated estimate as the line to measure
    # against, then the carried amount; the gap up to the line sweeps in last
    def px(v):
        return 56 + (v - 2000) * 248 / 500

    y = 300
    with f.phase(1):
        f.rect(px(2050), 150, px(2440) - px(2050), y - 150, fill="none", stroke=INK,
               stroke_width="2")
        label(f, px(2440) - 8, 174, "range", anchor="end", size=12)
    baseline(f, 40, 320, y)
    with f.phase(1), f.together():
        for v, t in ((2050, "2,050"), (2440, "2,440")):
            label(f, px(v), y + 24, t, size=11, bold=False)
    top = 200
    with f.phase(4), f.motion("W", dur=0.9):
        f.rect(px(2180), top, px(2250) - px(2180), y - top, fill=hatch(f), stroke=INK,
               stroke_width="2")
    with f.phase(3):
        f.rect(px(2180) - 16, top, 16, y - top, fill=INK)
    with f.phase(2):
        f.line(px(2250), 118, px(2250), y, cls="", stroke=INK, stroke_width="3")
        label(f, px(2250), 106, "indicated 2,250", size=12)
    with f.phase(4), f.emph(1.25):
        label(f, (px(2180) + px(2250)) / 2, top - 10, "−70", size=12)
    with f.phase(3), f.together():
        label(f, px(2180) - 8, y + 50, "carried 2,180", size=12)
        f.line(px(2180) - 8, y + 4, px(2180) - 8, y + 32, cls="", stroke=INK,
               stroke_width="2")
    return f


@mass("Pure Premium Analysis", "Pure premium as a rectangle's area, frequency its "
      "width and severity its height: the 2020 square outlined beside the 2024 "
      "rectangle drawn solid, 5% narrower and 20% taller, so 14% larger")
def pure_premium_analysis():
    f = vcard()
    # the 2020 square is the base; a solid copy of it steps out, 5% narrower and
    # 20% taller as it goes; the old height is ruled across it and the two
    # factors named, and the area that results is 1.14
    s, base = 128, 316
    x0 = 44
    w, h = 0.953 * s, 1.196 * s
    x1 = x0 + s + 26
    with f.phase(1):
        f.rect(x0, base - s, s, s, fill="none", stroke=INK, stroke_width="2")
        label(f, x0 + s / 2, base - s / 2 - 4, "2020", size=13)
        label(f, x0 + s / 2, base - s / 2 + 18, "1.00", size=13)
    with f.phase(2), f.motion("M", x=(x0 + s / 2) - (x1 + w / 2), sx=s / w, sy=s / h,
                              dur=1.4):
        f.rect(x1, base - h, w, h, fill=INK)
    with f.phase(4):
        label(f, x1 + w / 2, base - h / 2 - 4, "2024", on_ink=True, size=13)
        with f.emph(1.2):
            label(f, x1 + w / 2, base - h / 2 + 18, "1.14", on_ink=True, size=13)
    with f.phase(3):
        with f.motion("D", dur=0.7):
            f.line(x0, base - s, x1 + w, base - s, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="5 4")
        knockout_lines(f, ys=[base - s], box=(x1, 0, x1 + w, 0))
        with f.motion(gap=0.3):
            label(f, x1 + w / 2, base - h - 12, "severity × 1.20", size=11)
        label(f, x1 + w / 2, base + 26, "frequency × 0.95", size=11)
    return f


AYS = ["2020", "2021", "2022", "2023", "2024"]


@mass("Actual vs Expected Analysis", "The 5×5 triangle with its 2024 diagonal solid "
      "and, joined to each diagonal cell, the claims expected to emerge in 2024 as an "
      "outline bar over what did emerge as a solid bar; 2022 and 2023 ran over at "
      "1.17 and 1.24")
def actual_vs_expected_analysis():
    f = vcard()
    # the triangle as it stood before 2024; the claims expected to emerge, year
    # by year; then 2024's diagonal arrives and the actual is laid under each
    # expected bar; the two years that ran over get their ratios
    expected = [40, 90, 180, 340, 640]
    actual = [36, 84, 210, 420, 610]
    c, x0, y0, rh = 24, 64, 92, 58
    bx, bs, bh = x0 + 5 * c + 14, 124 / 640, 16
    for r in range(5):
        yc = y0 + r * rh + rh / 2
        n = 5 - r
        for k in range(n):
            x = x0 + k * c
            last = k == n - 1
            if last:
                with f.phase(2), f.motion("P", gap=0.2):
                    f.rect(x + 1, yc - c / 2 + 1, c - 2, c - 2, fill=INK,
                           stroke=INK, stroke_width="2")
            else:
                with f.motion("F", gap=0.02):
                    f.rect(x + 1, yc - c / 2 + 1, c - 2, c - 2, fill="none",
                           stroke=INK, stroke_width="2")
        # the diagonal cell joined to its pair of bars
        with f.phase(3), f.motion("D", dur=0.25, gap=0.1):
            f.line(x0 + n * c + 2, yc, bx - 4, yc, cls="", stroke=INK, stroke_width="2")
        with f.motion("F", gap=0.02):
            label(f, x0 - 8, yc + 5, AYS[r], anchor="end", size=10, bold=False)
        with f.phase(1), f.motion("R", gap=0.2):
            f.rect(bx, yc - bh - 1.5, expected[r] * bs, bh, fill="none", stroke=INK,
                   stroke_width="2")
        with f.phase(3), f.motion("R", gap=0.2):
            f.rect(bx, yc + 1.5, actual[r] * bs, bh, fill=INK)
        if actual[r] > expected[r] * 1.05:
            with f.phase(4), f.emph(1.25), f.motion(gap=0.3):
                label(f, bx + max(actual[r], expected[r]) * bs + 8, yc + 6,
                      f"{actual[r] / expected[r]:.2f}", anchor="start", size=12)
    # the 2024 pair, the longest, names the two bars
    yc = y0 + 4 * rh + rh / 2
    with f.phase(1):
        label(f, bx + 6, yc - 5.5, "expected", anchor="start", size=10)
    with f.phase(3):
        label(f, bx + 6, yc + 14, "actual", anchor="start", size=10, on_ink=True)
    return f


@mass("Roll Forward Analysis", "Last year's 5,200 reserve as a bar with the 2,400 paid "
      "during the year hatched off its top; the 2,800 left is carried to this year "
      "and the new accident year's 2,850 and 180 of development stacked on it solid, "
      "reaching 5,830")
def roll_forward_analysis():
    f = vcard()
    # last year's 5,200; the hatched top is named as the 2,400 paid, leaving 2,800;
    # that 2,800 travels across to this year, and the year's incurred claims are
    # stacked on it to reach 5,830
    base, s, w = 350, 262 / 5830, 64
    xa, xb = 84, 214
    left = 5200 - 2400
    with f.phase(1):
        with f.motion("U", dur=0.45, gap=0.4):
            f.rect(xa, base - left * s, w, left * s, fill="none", stroke=INK,
                   stroke_width="2")
        with f.motion("U", dur=0.4):
            f.rect(xa, base - 5200 * s, w, 2400 * s, fill=hatch(f), stroke=INK,
               stroke_width="2")
        label(f, xa + w / 2, base - 5200 * s - 12, "5,200", size=13)
    with f.phase(2):
        label(f, xa - 8, base - (left + 1200) * s + 5, "paid", anchor="end", size=11)
        label(f, xa - 8, base - (left + 1200) * s + 23, "−2,400", anchor="end", size=11)
    with f.phase(3), f.motion("M", x=xa - xb, dur=1.0):
        f.rect(xb, base - left * s, w, left * s, fill="none", stroke=INK, stroke_width="2")
    add = 2850 + 180
    with f.phase(4):
        with f.motion("U", dur=0.8):
            f.rect(xb, base - (left + add) * s, w, add * s, fill=INK)
        knockout_lines(f, ys=[base - (left + 2850) * s], box=(xb, 0, xb + w, 0))
        label(f, xb + w / 2, base - (left + 1425) * s - 4, "new AY", on_ink=True, size=11)
        label(f, xb + w / 2, base - (left + 1425) * s + 14, "+2,850", on_ink=True, size=11)
        label(f, xb + w + 8, base - (left + 2940) * s + 12, "+180", anchor="start", size=11)
        f.beat()
        with f.emph(1.2):
            label(f, xb + w / 2, base - (left + add) * s - 12, "5,830", size=13)
    ym = base - left * s / 2
    with f.phase(3):
        f.arrow(xa + w + 6, ym, xb - 6, ym, colour=INK, width=2)
    with f.phase(2):
        f.beat(0.2)
        label(f, xa + w / 2, ym + 6, "2,800", size=12)
    with f.together():
        baseline(f, xa - 12, xb + w + 12, base)
        label(f, xa + w / 2, base + 22, "2023", size=11, bold=False)
        label(f, xb + w / 2, base + 22, "2024", size=11, bold=False)
    return f


# ── communication and reporting ─────────────────────────────────────────────

@mass("Reserve Communication", "The actuary passing one estimate to the person who "
      "uses it: a solid 2,250 point inside an outlined range from low to high, so "
      "the estimate travels with its uncertainty")
def reserve_communication():
    f = vcard()
    # the actuary and the user; the actuary's one figure, 2,250; the range from
    # low to high is drawn round it; and the two are passed across together
    y = 230
    with f.together():
        person(f, 52, y, 70)
        label(f, 52, y + 58, "actuary", size=12)
        person(f, 308, y, 70, solid=False)
        label(f, 308, y + 58, "user", size=12)
    x0, x1 = 100, 260
    with f.phase(2), f.emph(1.06), f.motion("D", dur=0.9):
        f.rect(x0, y - 14, x1 - x0, 28, fill="none", stroke=INK, stroke_width="2")
    xm = x0 + (2250 - 1950) / (2560 - 1950) * (x1 - x0)
    with f.phase(1):
        f.rect(xm - 6, y - 26, 12, 52, fill=INK)
        label(f, xm, y - 36, "2,250", size=13)
    with f.phase(2):
        label(f, x0 + 4, y + 46, "low", anchor="start", size=11)
        label(f, x1 - 4, y + 46, "high", anchor="end", size=11)
    with f.phase(3), f.motion("W", dur=0.9):
        f.arrow(x0, y + 80, x1, y + 80, colour=INK, width=2)
    return f


@mass("Stakeholder Reporting", "One reserve estimate, a document at the top, with "
      "arrows to the three who rely on it: management, the regulator and investors")
def stakeholder_reporting():
    f = vcard()
    # one estimate; the three who rely on it, counted off; then the same
    # estimate goes out to each of them in turn
    dx, dy = BCX, 118
    with f.phase(1):
        document(f, dx, dy, 72)
        label(f, dx + 42, dy + 6, "2,250", anchor="start", size=13)
    yb = 300
    for x, name, draw, solid in ((62, "management", person, True),
                                 (BCX, "regulator", building, True),
                                 (298, "investors", person, False)):
        with f.phase(2):
            draw(f, x, yb, 58, solid=solid)
            with f.motion(gap=0.3):
                label(f, x, yb + 50, name, size=11)
        sx = dx + (x - dx) * 0.18
        with f.phase(3), f.motion(gap=0.35):
            f.arrow(sx, dy + 44, dx + (x - dx) * 0.86, yb - 40, colour=INK, width=2)
    return f


@mass("Regulatory Reporting", "Schedule P and the actuarial opinion as two documents "
      "with arrows to the regulator's building, the actuarial report drawn in "
      "outline behind the opinion")
def regulatory_reporting():
    f = vcard()
    # the regulator waits; Schedule P is filed with it, then the actuarial
    # opinion; last, the report that stands behind the opinion and supports it
    with f.phase(1):
        document(f, 70, 120, 60)
        label(f, 70, 172, "Schedule P", size=11)
    with f.phase(3):
        document(f, 96, 240, 60, solid=False)
    with f.phase(2):
        document(f, 70, 262, 60)
        label(f, 70, 314, "opinion", size=11)
    with f.phase(3):
        label(f, 130, 230, "report", anchor="start", size=11)
    with f.together():
        building(f, 270, 196, 86)
        label(f, 270, 264, "regulator", size=12)
    with f.phase(1):
        f.arrow(108, 132, 218, 180, colour=INK, width=2)
    with f.phase(2):
        f.arrow(132, 268, 218, 214, colour=INK, width=2)
    return f


@mass("External Information in Reserving", "One insurer's own thin data as an outline "
      "tower and the industry as a row of solid towers, both feeding one selected "
      "pattern drawn as a bar 30% outline from its own data and 70% solid from the "
      "industry")
def external_information_in_reserving():
    f = vcard()
    # the insurer's own thin data, one outline tower; the industry, counted in
    # beside it; both feed down, and the selection is 30% own and 70% industry
    ty = 140
    with f.phase(1):
        tower(f, 70, ty, 64, solid=False)
        label(f, 70, ty + 54, "own data", size=11)
    with f.phase(2):
        for k in range(4):
            tower(f, 168 + k * 44, ty, 52)
        label(f, 168 + 1.5 * 44, ty + 54, "industry", size=11)
    x0, x1, yb, h = 40, 320, 264, 56
    xm = x0 + 0.30 * (x1 - x0)
    with f.phase(4):
        with f.motion("R", dur=0.5, gap=0.5):
            f.rect(x0, yb, xm - x0, h, fill="none", stroke=INK, stroke_width="2")
        with f.motion("R", dur=0.7):
            f.rect(xm, yb, x1 - xm, h, fill=INK)
        label(f, (x0 + xm) / 2, yb + h / 2 + 6, "30%", size=14)
        label(f, (xm + x1) / 2, yb + h / 2 + 6, "70%", on_ink=True, size=14)
        with f.emph(1.15):
            label(f, BCX, yb + h + 26, "selected", size=12)
    with f.phase(3):
        f.arrow(70, ty + 64, (x0 + xm) / 2, yb - 8, colour=INK, width=2)
        f.arrow(168 + 1.5 * 44, ty + 64, (xm + x1) / 2, yb - 8, colour=INK, width=2)
    return f
