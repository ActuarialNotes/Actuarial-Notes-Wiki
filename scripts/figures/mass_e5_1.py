"""Direction A, "Mass": Exam 5 ratemaking, the data and the premium.

Two families share one picture each, so a student paging through sees the same
objects doing different things.

*The square of time* (Calendar, Policy, Accident, Report, Close Year, Ratemaking
Data Organization, In-Force): calendar time runs left to right across 2024 and
2025 (with the end of 2023 at the left), and up the side runs the share of a
policy's term that has expired, so each annual policy is a diagonal line from
its effective date to its expiry a year later. The year a concept is about is
solid, the policies' lines cut through it in the ground's colour; claims are
dots (accidents) carried right to their report or closing date.

*One policy's premium* (Written, Earned, Unearned Premium, Earned Exposure):
one $600 annual policy written on 1 May 2024, drawn as one bar on the calendar,
split at 31 December into the eight months earned in 2024 ($400, solid) and the
four months still unearned ($200, outline; hatched where the unearned premium
is the liability the concept is about). The same policy insures one car, so
its exposure splits 0.67 / 0.33 car-years.

The ratemaking figures price the running personal-auto book of
`figures_exam_5.py`: pure premium $360, fixed expense $25, variable expense
26%, profit 5%, indicated rate $557.97.
"""
from __future__ import annotations

from mass_kit import (mass, label, hatch, baseline, knockout_lines, vcard,
                      person, tower, house, car, INK, SURF, BCX)

# ── the running ratemaking book ──────────────────────────────────────────────
PP, FIXED, VAR, PROF = 360.0, 25.0, 0.26, 0.05
IND_RATE = (PP + FIXED) / (1 - VAR - PROF)          # 557.97
EXPENSES = FIXED + VAR * IND_RATE                    # 170.07
PROFIT = PROF * IND_RATE                             # 27.90


# ═══════════════════════════════════════════════════════════════════════════
# The square of time
# ═══════════════════════════════════════════════════════════════════════════
T0 = 2023.5                  # the left edge of the grid
GX0, GX1 = 30, 330           # 2023.5 to 2026.0
SIDE = 120                   # one year across
HEIGHT = 170                 # the whole term, up the side
GB, GT = 326, 326 - HEIGHT   # term expired 0 (bottom) and 1 (top)
POLICIES = [2022.5 + 0.5 * k for k in range(7)]   # effective dates, half-yearly


def tx(t):
    return GX0 + (t - T0) * SIDE


def ty(frac):
    return GB - frac * HEIGHT


def _diagonals(f, colour, width=2):
    for a in POLICIES:
        f.line(tx(a), ty(0), tx(a + 1), ty(1), cls="", stroke=colour,
               stroke_width=str(width))


def _grid(f, cid, region=None, inside=None, outside=None, knock=True,
          policies=0, year=1, cut=None, sweep=0.9):
    """The square of time. `region` is the solid polygon the concept is about;
    `outside(colour)` draws marks in ink under it and `inside(colour)` the same
    marks again in the ground's colour clipped to it, so they read on both.

    How it plays: the frame and the year names are the setting. The policies'
    lines are too when `policies` is 0, and otherwise are drawn one at a time,
    each from its effective date to its expiry, in that step. The year sweeps
    in from the left, the way calendar time runs, in step `year`, and the lines
    that cut through it show in step `cut` (with the year if not given)."""
    f.defs.append(f'<clipPath id="{cid}g"><rect x="{GX0}" y="{GT}" '
                  f'width="{GX1 - GX0}" height="{HEIGHT}"/></clipPath>')
    f.raw(f'<g clip-path="url(#{cid}g)">')
    if policies:
        with f.phase(policies), f.motion("D", dur=0.5, gap=0.14):
            _diagonals(f, INK)
    else:
        with f.together():
            _diagonals(f, INK)
    f.raw('</g>')
    # the frame: bottom and top rules, a wall at each year end, open on the left
    with f.together():
        for y in (GB, GT):
            baseline(f, GX0, GX1, y)
        for t in (2024, 2025, 2026):
            f.line(tx(t), GT, tx(t), GB, cls="", stroke=INK, stroke_width="2")
    if outside:
        outside(INK)
    if region:
        with f.phase(year), f.motion("W", dur=sweep):
            f.polygon(region, fill=INK, stroke=INK, stroke_width="2",
                      stroke_linejoin="round")
        pts = " ".join(f"{x:.1f},{y:.1f}" for x, y in region)
        f.defs.append(f'<clipPath id="{cid}r"><polygon points="{pts}"/></clipPath>')
        f.raw(f'<g clip-path="url(#{cid}r)">')
        if knock:
            with f.phase(cut or year), f.together(), f.motion("F", dur=0.5):
                _diagonals(f, SURF)
        if inside:
            inside(SURF)
        f.raw('</g>')
    with f.together():
        for t, name in ((2023.75, "2023"), (2024.5, "2024"), (2025.5, "2025")):
            label(f, tx(t), GB + 24, name, size=12, bold=False)


def _tag(f, x, y, text, anchor="middle"):
    """A small label over the policy lines, on a plate of the ground."""
    w = 7.4 * len(text) + 8
    x0 = {"middle": x - w / 2, "start": x - 4, "end": x - w + 4}[anchor]
    with f.together():
        f.rect(x0, y - 14, w, 19, fill=SURF)
        label(f, x, y, text, size=11, anchor=anchor)


def _year_square(year):
    return [(tx(year), GB), (tx(year + 1), GB), (tx(year + 1), GT), (tx(year), GT)]


def _on_policy(a, t):
    """The point of policy `a`'s line at calendar time t."""
    return tx(t), ty(t - a)


@mass("Calendar Year", "The square of time: 2024 as a solid square, every policy line "
      "crossing it cut through, whatever year the policy was written")
def calendar_year():
    f = vcard()
    # the policies run their terms, one after another; the calendar year is a
    # fixed twelve months swept across them; every line it crosses is cut by it
    _grid(f, "e5cy", region=_year_square(2024), policies=1, year=2, cut=3)
    with f.phase(2):
        label(f, tx(2024.5), GT - 16, "CY 2024")
    return f


@mass("Policy Year", "The square of time: the policies written in 2024 as one solid "
      "diagonal band, starting in 2024 and running on to the end of 2025")
def policy_year():
    f = vcard()
    band = [(tx(2024), GB), (tx(2025), GB), (tx(2026), GT), (tx(2025), GT)]
    # the policies run their terms, one after another; the policy year takes the
    # ones written in 2024 and follows them, out past the year end to the end
    # of 2025; those lines, and only those, lie in the band
    _grid(f, "e5py", region=band, policies=1, year=2, cut=3, sweep=1.5)
    with f.phase(2):
        label(f, tx(2025.5), GT - 16, "PY 2024")
    return f


# accidents: (policy effective date, accident date)
ACCIDENTS = [(2023.0, 2023.65), (2023.5, 2024.1), (2023.5, 2024.35),
             (2024.0, 2024.5), (2024.5, 2024.75), (2024.5, 2025.3),
             (2025.0, 2025.6)]


@mass("Accident Year", "The square of time with accidents as dots on the policy lines: "
      "2024 is solid and holds the four accidents that happened in it, whichever "
      "policy they fall on")
def accident_year():
    f = vcard()

    # the accidents happen one by one, in date order, on whichever policy; the
    # year sweeps across; the ones that happened in it are counted, four
    def dots(colour):
        for a, t in ACCIDENTS:
            x, y = _on_policy(a, t)
            if colour == INK:
                with f.phase(1), f.motion("P", gap=0.22):
                    f.circle(x, y, 6.5, fill=SURF, stroke=INK, stroke_width="2.5")
            else:
                with f.phase(3), f.motion("P", gap=0.3):
                    f.circle(x, y, 6.5, fill=SURF)
    _grid(f, "e5ay", region=_year_square(2024), inside=dots, outside=dots, knock=False,
          year=2)
    with f.phase(2):
        label(f, tx(2024.5), GT - 16, "AY 2024")
    return f


def _claims(f, cid, claims, end_mark, name):
    """Claims as an accident dot carried right to a later date; the 2024 square
    solid holds the ones whose end date falls in it."""
    # how it plays: the accidents happen (1); each claim is carried right to
    # its later date (2); the year sweeps across (3); the claims whose later
    # date falls in it are counted, whatever year their accident was (4)
    def marks(colour):
        for a, acc, end in claims:
            x0, y = _on_policy(a, acc)
            x1 = tx(end)
            if colour == INK:
                with f.phase(2), f.motion("D", dur=0.45, gap=0.32):
                    f.line(x0 + 7, y, x1 - 7, y, cls="", stroke=colour, stroke_width="2.5")
                with f.phase(1), f.motion("P", gap=0.2):
                    f.circle(x0, y, 5.5, fill=SURF, stroke=INK, stroke_width="2.5")
                with f.phase(2), f.motion("P", gap=0.15):
                    end_mark(x1, y, colour)
            else:
                with f.phase(4):
                    with f.motion("F", gap=0):
                        f.line(x0 + 7, y, x1 - 7, y, cls="", stroke=colour,
                               stroke_width="2.5")
                        f.circle(x0, y, 5.5, fill="none", stroke=SURF, stroke_width="2.5")
                    with f.motion("P", gap=0.3):
                        end_mark(x1, y, colour)
    _grid(f, cid, region=_year_square(2024), inside=marks, outside=marks, knock=False,
          year=3)
    with f.phase(3):
        label(f, tx(2024.5), GT - 16, name)


@mass("Report Year", "The square of time with each claim carried from its accident to "
      "its report date: 2024 is solid and holds the three claims reported in it, one "
      "of them from a 2023 accident")
def report_year():
    f = vcard()

    def end(x, y, colour):
        f.circle(x, y, 7, fill=colour)
    claims = [(2023.0, 2023.7, 2024.25), (2024.0, 2024.2, 2024.6),
              (2023.5, 2024.4, 2025.2), (2025.0, 2025.35, 2025.8),
              (2024.5, 2024.6, 2024.9)]
    _claims(f, "e5ry", claims, end, "RY 2024")
    with f.phase(1):
        _tag(f, tx(2025.35), ty(0.35) - 14, "accident")
    with f.phase(2):
        _tag(f, tx(2025.8) + 6, ty(0.35) + 28, "report", anchor="end")
    return f


@mass("Close Year", "The square of time with each claim carried from its accident to "
      "the day it closed, marked by a bar: 2024 is solid and holds the three claims "
      "closed in it, two from 2023 accidents")
def close_year():
    f = vcard()

    def end(x, y, colour):
        f.rect(x - 3.5, y - 11, 7, 22, fill=colour)
    claims = [(2022.5, 2023.3, 2024.3), (2023.5, 2023.9, 2024.7),
              (2024.0, 2024.75, 2025.45), (2024.0, 2024.15, 2024.85),
              (2025.0, 2025.3, 2025.85)]
    _claims(f, "e5cl", claims, end, "Close Year 2024")
    with f.phase(1):
        _tag(f, tx(2025.3) + 2, ty(0.3) - 16, "accident")
    with f.phase(2):
        _tag(f, tx(2025.85) + 6, ty(0.3) + 30, "closed", anchor="end")
    return f


@mass("Ratemaking Data Organization", "The square of time cut two ways: calendar or "
      "accident year 2024 a solid square closed at year end, policy year 2024 a "
      "hatched band that runs on to the end of 2025")
def ratemaking_data_organization():
    f = vcard()
    band = [(tx(2024), GB), (tx(2025), GB), (tx(2026), GT), (tx(2025), GT)]

    # the calendar or accident year is the square, swept across 2024; it closes
    # at 31 December; the policy year starts on the same day but follows its
    # policies' terms, so its band runs on through the year end to the end of 2025
    def py_band(colour):
        if colour == INK:
            with f.phase(3), f.motion("W", dur=1.5, gap=0):
                f.polygon(band, fill=hatch(f), stroke=INK, stroke_width="2.5",
                          stroke_linejoin="round")
    def py_edge(colour):
        with f.phase(3), f.motion("D", dur=0.75):
            f.line(tx(2024), GB, tx(2025), GT, cls="", stroke=colour, stroke_width="3")
    _grid(f, "e5rdo", region=_year_square(2024), outside=py_band, inside=py_edge,
          year=1)
    with f.phase(1):
        label(f, tx(2024.5), GT - 16, "CY · AY 2024")
    with f.phase(3):
        label(f, tx(2025.62), GT - 16, "PY 2024")
    with f.phase(2):
        label(f, tx(2025), GB + 50, "Dec 31, 2024", size=11)
        f.line(tx(2025), GB + 4, tx(2025), GB + 34, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="4 3")
    return f


@mass("In-Force", "The square of time cut by a valuation date: the policies whose "
      "lines cross it are in force, drawn solid and heavy, the rest dashed")
def in_force():
    f = vcard()
    t = 2025.1
    cid = "e5if"
    f.defs.append(f'<clipPath id="{cid}g"><rect x="{GX0}" y="{GT}" '
                  f'width="{GX1 - GX0}" height="{HEIGHT}"/></clipPath>')
    # the valuation date is one instant, cut down through the square; the
    # policies run their terms in order, dashed if they miss it and heavy if
    # they cross it; the crossings are counted
    f.raw(f'<g clip-path="url(#{cid}g)">')
    with f.phase(2):
        for a in POLICIES:
            live = a <= t < a + 1
            with f.motion("D" if live else "F", dur=0.6, gap=0.3 if live else 0.2):
                f.line(tx(a), ty(0), tx(a + 1), ty(1), cls="", stroke=INK,
                       stroke_width="6" if live else "2",
                       **({} if live else {"stroke_dasharray": "4 4"}))
    f.raw('</g>')
    with f.together():
        for y in (GB, GT):
            baseline(f, GX0, GX1, y)
        for yr in (2024, 2025, 2026):
            f.line(tx(yr), GT, tx(yr), GB, cls="", stroke=INK, stroke_width="2")
    x = tx(t)
    with f.phase(1), f.motion("D", dur=0.8):
        f.line(x, GT - 26, x, GB + 8, cls="", stroke=INK, stroke_width="3")
    with f.phase(3), f.motion("P", gap=0.35):
        for a in POLICIES:
            if a <= t < a + 1:
                f.circle(x, ty(t - a), 6, fill=SURF, stroke=INK, stroke_width="3")
    with f.phase(1):
        label(f, x, GT - 36, "valuation date")
    with f.together():
        for tt, name in ((2023.75, "2023"), (2024.5, "2024"), (2025.5, "2025")):
            label(f, tx(tt), GB + 24, name, size=12, bold=False)
    n = sum(1 for a in POLICIES if a <= t < a + 1)
    with f.phase(3), f.emph(1.2):
        label(f, x, GB + 46, f"{n} in force", size=12)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# One policy's premium: $600 annual, written 1 May 2024
# ═══════════════════════════════════════════════════════════════════════════
PX0, PX1 = 36, 324           # 1 Jan 2024 to 1 Jan 2026, 24 months
AXY = 318                    # the calendar's baseline
BAR_H = 128                  # the policy's bar stands on it
BAR_TOP = AXY - BAR_H


def mx(month):
    """x of a month counted from 1 Jan 2024."""
    return PX0 + (PX1 - PX0) * month / 24


START, YE, END = mx(4), mx(12), mx(16)
MID_E, MID_U = (START + YE) / 2, (YE + END) / 2
MID_Y = BAR_TOP + BAR_H / 2


def _calendar(f, date_row=BAR_TOP - 16, written=1, year_end=1):
    """The two years, as the setting; the day the policy was written and the
    year end that cuts it arrive in the steps `written` and `year_end`."""
    with f.together():
        baseline(f, PX0, PX1, AXY)
        for m in (0, 12, 24):
            f.line(mx(m), AXY, mx(m), AXY + 7, cls="", stroke=INK, stroke_width="2")
        label(f, mx(6), AXY + 24, "2024", size=12, bold=False)
        label(f, mx(18), AXY + 24, "2025", size=12, bold=False)
    # the year end, through the policy, and the day it was written
    with f.phase(year_end):
        f.line(YE, date_row + 6, YE, AXY, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
        label(f, YE + 4, date_row, "Dec 31", size=11, anchor="start")
    with f.phase(written):
        label(f, START, date_row, "May 1", size=11)


def _policy(f, earned="solid", unearned="out", play=((2, "R", {}), (3, None, {})),
            cut=2):
    """`play` is (step, motion, options) for the earned part and for the rest."""
    y, h = BAR_TOP, BAR_H
    for (x0, x1, kind), (step, how, opts) in zip(
            ((START, YE, earned), (YE, END, unearned)), play):
        with f.phase(step), f.motion(how, **opts):
            if kind == "solid":
                f.rect(x0, y, x1 - x0, h, fill=INK)
            elif kind == "hatch":
                f.rect(x0, y, x1 - x0, h, fill=hatch(f), stroke=INK, stroke_width="2.5")
            else:
                f.rect(x0, y, x1 - x0, h, fill="none", stroke=INK, stroke_width="2.5")
    if earned == "solid" and unearned == "solid":
        with f.phase(cut):
            knockout_lines(f, xs=[YE], box=(START, y, END, y + h), width=3)


@mass("Written Premium", "A $600 annual policy written on 1 May 2024 as one solid bar: "
      "the whole $600 is written in 2024, though four months of its term fall in 2025")
def written_premium():
    f = vcard()
    # on 1 May the whole policy is there at once; the year end cuts its term
    # into 400 and 200; the bracket still takes both: all 600 is written in 2024
    _calendar(f, written=1, year_end=2)
    _policy(f, earned="solid", unearned="solid",
            play=((1, "U", dict(dur=0.7, gap=0)), (1, "U", dict(dur=0.7))), cut=2)
    with f.phase(2):
        label(f, MID_E, MID_Y + 6, "400", on_ink=True)
        label(f, MID_U, MID_Y + 6, "200", on_ink=True)
    # the whole bar, written on its first day
    yb = BAR_TOP - 48
    with f.phase(3):
        with f.together():
            f.line(START, yb, END, yb, cls="", stroke=INK, stroke_width="2")
            for x in (START, END):
                f.line(x, yb, x, yb + 10, cls="", stroke=INK, stroke_width="2")
        with f.emph(1.15):
            label(f, (START + END) / 2, yb - 12, "written 600", size=14)
    return f


@mass("Earned Premium", "A $600 annual policy written on 1 May 2024 as one bar split at "
      "the year end: the $400 for the eight months of 2024 solid, earned, and the $200 "
      "still to come an outline")
def earned_premium():
    f = vcard()
    # the policy starts on 1 May and the year ends on 31 December; the solid
    # runs from one to the other as the months go by, and that is the 400
    # earned; the rest of the term is still an outline
    _calendar(f)
    _policy(f, play=((2, "R", dict(dur=1.4, gap=1.2)), (3, None, {})))
    with f.phase(2):
        with f.emph(1.2):
            label(f, MID_E, MID_Y, "400", on_ink=True, size=16)
        label(f, MID_E, MID_Y + 22, "earned", on_ink=True, size=12)
    with f.phase(3):
        label(f, MID_U, MID_Y + 6, "200", size=12)
    return f


@mass("Unearned Premium", "A $600 annual policy written on 1 May 2024 as one bar split "
      "at the year end: the $400 earned in 2024 solid, and the $200 for the four months "
      "still owed in 2025 hatched")
def unearned_premium():
    f = vcard()
    # the solid runs from 1 May to the year end as the months go by: 400
    # earned; the four months of term left after the valuation date are then
    # hatched, the 200 still owed
    _calendar(f)
    _policy(f, unearned="hatch", play=((2, "R", dict(dur=1.1, gap=0.9)), (3, "W", dict(dur=0.9, gap=0.7))))
    with f.phase(2):
        label(f, MID_E, MID_Y + 6, "400", on_ink=True)
    with f.phase(3):
        with f.emph(1.2):
            label(f, END + 10, MID_Y, "200", anchor="start", size=16)
        label(f, END + 10, MID_Y + 22, "unearned", anchor="start", size=12)
    return f


@mass("Earned Exposure", "One car on the same annual policy written on 1 May 2024: "
      "0.67 of a car-year earned by the year end, solid, and 0.33 still to come")
def earned_exposure():
    f = vcard()
    # one car is insured from 1 May; the solid runs to the year end as the
    # months go by, eight of the twelve: 0.67 of a car-year earned; the rest
    # of the term is still an outline
    _calendar(f)
    _policy(f, play=((2, "R", dict(dur=1.4, gap=1.2)), (3, None, {})))
    with f.phase(2):
        with f.emph(1.2):
            label(f, MID_E, MID_Y, "0.67", on_ink=True, size=16)
        label(f, MID_E, MID_Y + 22, "car-years", on_ink=True, size=11)
    with f.phase(3):
        label(f, MID_U, MID_Y + 6, "0.33", size=11)
    with f.phase(1):
        car(f, (START + END) / 2, BAR_TOP - 62, 70)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# Ratemaking
# ═══════════════════════════════════════════════════════════════════════════

@mass("Ratemaking", "The $558 rate as a solid bar standing level with an outline stack "
      "of what it must pay for: $360 of loss and LAE, $170 of expenses and $28 of profit")
def ratemaking():
    f = vcard()
    base, top = 352, 96
    k = (base - top) / IND_RATE
    x1, w = 56, 80
    # what the rate must pay for is piled up, loss, then expenses, then profit;
    # the rate is set equal to it: its bar rises until it stands level
    with f.phase(3):
        with f.motion("U", dur=1.1, gap=0.9):
            f.rect(x1, top, w, base - top, fill=INK)
        with f.emph(1.2):
            label(f, x1 + w / 2, (top + base) / 2 + 6, "558", on_ink=True, size=16)
        label(f, x1 + w / 2, top - 12, "rate", size=13)
    xe = 176
    with f.phase(2), f.together():
        for dy in (-6, 6):
            f.line(xe - 14, (top + base) / 2 + dy, xe + 2, (top + base) / 2 + dy,
                   cls="", stroke=INK, stroke_width="3")
    x2 = 196
    y = base
    for value, name in ((PP, "loss & LAE"), (EXPENSES, "expenses"), (PROFIT, "profit")):
        h = value * k
        with f.phase(1):
            with f.motion("U", dur=0.55, gap=0.4):
                f.rect(x2, y - h, w, h, fill="none", stroke=INK, stroke_width="2.5")
            if h > 30:
                with f.together():
                    label(f, x2 + w / 2, y - h / 2 + 6, f"{value:,.0f}", size=13)
                    label(f, x2 + w / 2, y - h / 2 + 24, name, size=10, bold=False)
            else:
                label(f, x2 + w / 2, y - h - 10, f"{name} {value:,.0f}", size=11)
            f.beat(0.25)
        y -= h
    return f


@mass("Exposure Base", "Premium as stacks of equal solid blocks, one $360 block per "
      "car-year, so one to four car-years give premiums rising in equal steps to $1,440")
def exposure_base():
    f = vcard()
    base = 330
    blk, w = 52, 44
    xs = [74, 144, 214, 284]
    # one car for one year; it is one block of 360; each car-year more is the
    # stack before it, moved along and grown by one more block of the same size
    baseline(f, 40, 316, base)
    for n, x in enumerate(xs, start=1):
        if n == 1:
            with f.phase(2), f.motion("U", dur=0.6):
                f.rect(x - w / 2, base - n * blk, w, n * blk, fill=INK)
        else:
            with f.phase(3), f.motion("M", x=xs[n - 2] - x, sy=(n - 1) / n,
                                      dur=0.7, gap=0.55):
                f.rect(x - w / 2, base - n * blk, w, n * blk, fill=INK)
        with f.phase(3):
            knockout_lines(f, ys=[base - j * blk for j in range(1, n)],
                           box=(x - w / 2, 0, x + w / 2, 0), width=3)
        with f.motion("F", gap=0):
            label(f, x, base + 22, str(n), size=13, bold=False)
        with f.phase(2 if n == 1 else 3):
            label(f, x, base - n * blk - 12, f"{360 * n:,}", size=12)
            f.beat(0.3)
    with f.phase(2):
        label(f, xs[0], base - blk / 2 + 6, "360", on_ink=True, size=11)
    label(f, 178, base + 46, "car-years", size=12)
    with f.phase(1):
        car(f, 74, 136, 64)
    return f


@mass("Line of Business", "Four lines of business, auto, home, workers comp and "
      "liability, each with its own indicated rate change as a bar from zero, the cut "
      "for workers comp hatched")
def line_of_business():
    f = vcard()
    rows = [("Personal auto", car, 52, 7.3), ("Homeowners", house, 40, 12.5),
            ("Workers comp", person, 40, -2.4), ("Liability", tower, 38, 4.1)]
    xz, scale = 160, 8.5
    # one line of business at a time: the line is named, then its own rate
    # change runs out from zero, to the right for an increase, to the left
    # for the cut
    f.line(xz, 76, xz, 384, cls="", stroke=INK, stroke_width="2")
    for i, (name, icon, size, chg) in enumerate(rows):
        y = 104 + i * 78
        with f.phase(1):
            if i:
                f.beat(0.35)
            icon(f, 62, y - 6, size)
            label(f, 62, y + 34, name, size=10)
            w = abs(chg) * scale
            if chg > 0:
                with f.motion("R", dur=0.6, gap=0.45):
                    f.rect(xz, y - 14, w, 28, fill=INK)
                label(f, xz + w + 8, y + 6, f"+{chg:.1f}%", anchor="start", size=12)
            else:
                with f.motion("L", dur=0.6, gap=0.45):
                    f.rect(xz - w, y - 14, w, 28, fill=hatch(f), stroke=INK,
                           stroke_width="2")
                label(f, xz + 8, y + 6, f"−{-chg:.1f}%", anchor="start", size=12)
    return f


@mass("Homogeneity", "One $360 rate line across two groups of risks: the homogeneous "
      "group's expected costs as solid bars all close to it, the mixed group's outline "
      "bars far above and below it")
def homogeneity():
    f = vcard()
    base = 352
    k = 0.42                          # px per $
    rate_y = base - PP * k
    homo = [345, 372, 352, 368, 355]
    mixed = [150, 560, 230, 520, 340]
    w, gap = 22, 8
    # the homogeneous group's risks rise one by one, all to about the same
    # height; one rate is drawn across at 360 and fits them; the mixed group's
    # risks then rise against the same line, far over it and far under it
    for g, (vals, x0, solid) in enumerate(((homo, 34, True), (mixed, 196, False))):
        for j, v in enumerate(vals):
            x = x0 + j * (w + gap)
            h = v * k
            if solid:
                with f.phase(1), f.motion("U", gap=0.16):
                    f.rect(x, base - h, w, h, fill=INK)
            else:
                with f.phase(3), f.motion("U", gap=0.22):
                    f.rect(x, base - h, w, h, fill="none", stroke=INK, stroke_width="2.5")
    baseline(f, 26, 334, base)
    with f.phase(2):
        with f.motion("W", dur=1.0):
            f.line(26, rate_y, 334, rate_y, cls="", stroke=INK, stroke_width="2.5",
                   stroke_dasharray="7 4")
        label(f, 30, rate_y - 22, "rate 360", anchor="start", size=12)
    with f.phase(1):
        label(f, 34 + 2 * (w + gap) + w / 2, base + 24, "homogeneous", size=12)
    with f.phase(3):
        label(f, 196 + 2 * (w + gap) + w / 2, base + 24, "mixed", size=12)
    return f


@mass("Net of Reinsurance", "A 2,850 gross loss as one bar: the 2,050 net the insurer "
      "keeps solid, the 800 ceded to the reinsurer hatched and passed to it")
def net_of_reinsurance():
    f = vcard()
    gross, ceded = 2850, 800
    x0, x1, y0, h = 34, 326, 150, 64
    xs = x0 + (x1 - x0) * (gross - ceded) / gross
    # the insurer and its reinsurer are given, and the gross loss is marked
    # out; the solid starts as the whole 2,850 and draws back to the 2,050 kept
    # as the ceded 800 is hatched; that part goes down to the reinsurer; what
    # is left is net
    with f.phase(2), f.motion("M", sx=gross / (gross - ceded), origin="0 50%",
                              dur=1.6, gap=0):
        f.rect(x0, y0, xs - x0, h, fill=INK)
    with f.phase(2), f.motion("F", dur=1.6):
        f.rect(xs, y0, x1 - xs, h, fill=hatch(f), stroke=INK, stroke_width="2.5")
    with f.phase(4), f.emph(1.15):
        label(f, (x0 + xs) / 2, y0 + h / 2 + 7, "net 2,050", on_ink=True, size=14)
    # gross: a bracket over the whole bar
    yb = y0 - 16
    with f.phase(1):
        with f.together():
            f.line(x0, yb, x1, yb, cls="", stroke=INK, stroke_width="2")
            for x in (x0, x1):
                f.line(x, yb, x, yb + 9, cls="", stroke=INK, stroke_width="2")
        label(f, BCX, yb - 12, "gross 2,850", size=13)
    cx = (xs + x1) / 2
    with f.phase(3):
        f.arrow(cx, y0 + h + 34, cx, 282, colour=INK, width=2)
    with f.together():
        tower(f, (x0 + xs) / 2, 320, 70)
        tower(f, cx, 320, 70, solid=False)
        label(f, (x0 + xs) / 2, 380, "insurer", size=12)
        label(f, cx, 380, "reinsurer", size=12)
    with f.phase(3):
        label(f, cx - 10, 252, "ceded 800", size=12, anchor="end")
    return f
