"""Direction A, "Mass": Exam 6C figures, set 8 (capital targets, stress testing
and risk management).

Conventions in this set:
- the capital-target pages share one ladder: the running insurer's MCT ratio of
  235.4% as a solid bar standing on a baseline, the 100% minimum, the 150%
  supervisory target and its own 185% internal target as dashed lines across
  it (cut into the bar in the ground's colour). The threshold a page is about
  carries its name on a solid tag; the others are named in plain type.
- a shock is what is taken off the top of the bar, hatched.
- FCT puts the ratio on FM's time axis: the concept page's forecast, a base
  scenario solid and its worst adverse scenario as an outline.
- regulators are the kit's building, insurers its tower, opinions its document.
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, density, vcard, knockout_lines,
                      building, tower, document, house, INK, SURF,
                      BX0, BY0, BX1, BY1, BCX, BCY)


# ── the ladder ───────────────────────────────────────────────────────────────
MCT = 235.4
MIN, SUP, INT = 100.0, 150.0, 185.0
L_BASE = 362                     # the baseline the bar stands on
L_PX = 1.06                      # px per percentage point
BAR_X, BAR_W = 128, 70           # the bar's left edge and width
LINE_X0, LINE_X1 = 116, 330      # the dashed thresholds' extent


def ly(v):
    return L_BASE - v * L_PX


def _tag(f, x, y, text, size=12, anchor="end"):
    """A threshold's name on a solid tag: this is the line the page is about."""
    w = len(text) * size * 0.72 + 14
    x0 = x - w if anchor == "end" else x
    with f.motion("P"):
        f.rect(x0, y - 13, w, 26, rx=5, fill=INK)
    label(f, x0 + w / 2, y + 5, text, size=size, on_ink=True)


def _threshold(f, v, name=None, tag=False, x0=LINE_X0, x1=LINE_X1, emph=False):
    y = ly(v)
    f.line(x0, y, x1, y, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="6 4")
    if name:
        if tag and emph:
            with f.emph(1.15):
                _tag(f, x0 - 8, y, name)
        elif tag:
            _tag(f, x0 - 8, y, name)
        else:
            label(f, x0 - 10, y + 5, name, anchor="end", size=12)


def _bar_keep(f, keep, x=BAR_X, w=BAR_W):
    f.rect(x, ly(keep), w, keep * L_PX, fill=INK)


def _bar_lost(f, top, lost, x=BAR_X, w=BAR_W):
    f.rect(x, ly(top), w, lost * L_PX, fill=hatch(f), stroke=INK,
           stroke_width="2")


def _bar_base(f, x=BAR_X):
    with f.phase(0):
        baseline(f, x - 24, LINE_X1, L_BASE)


def _bar(f, top=MCT, lost=None, x=BAR_X, w=BAR_W):
    """The insurer's ratio as a solid bar; `lost` is a shock off its top, hatched."""
    _bar_keep(f, top - (lost or 0), x, w)
    if lost:
        _bar_lost(f, top, lost, x, w)
    _bar_base(f, x)


def _cut_dashes(f, ys, x0, x1):
    """A dashed threshold carried across a solid bar in the ground's colour."""
    for y in ys:
        f.line(x0, y, x1, y, cls="", stroke=SURF, stroke_width="2.5",
               stroke_dasharray="6 4")


def _cut_bar(f, keep, levels=(MIN, SUP, INT), x=BAR_X, w=BAR_W):
    _cut_dashes(f, [ly(v) for v in levels if v < keep], x, x + w)


# ── catastrophe ──────────────────────────────────────────────────────────────

@mass("Probable Maximum Loss", "A skewed catastrophe loss distribution standing on a "
      "baseline as an outline, the 0.2% tail beyond the 1-in-500 loss solid and that "
      "loss marked on the baseline as the PML")
def probable_maximum_loss():
    f = vcard()

    def dens(x):
        return x * math.exp(-x / 1.6)

    base = 336
    x0, x1 = 40, 326

    def px(v):
        return x0 + v * (x1 - x0) / 10

    def py(d):
        return base - d * 360

    # the loss distribution is given; the 1-in-500 point is found far out on it,
    # the 0.2% of the area beyond it fills, and the loss at that point is the PML
    with f.phase(1), f.motion(None, dur=1.1):
        density(f, dens, 0, 10, px, py, base, fill="none", stroke=INK)
    with f.phase(3):
        density(f, dens, 7.4, 10, px, py, base, fill=INK, stroke=INK)
    baseline(f, x0 - 8, x1 + 6, base)
    xp = px(7.4)
    with f.phase(2):
        f.line(xp, base, xp, 186, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
        label(f, xp, 172, "1-in-500", size=13)
    with f.phase(3):
        label(f, px(8.6), py(0.06) - 16, "0.2%", size=13)
    with f.phase(4):
        f.circle(xp, base, 6, fill=INK)
        with f.emph(1.25):
            label(f, xp, base + 28, "PML", size=14)
    label(f, x0 - 2, base + 28, "loss", anchor="start", size=11, bold=False)
    return f


# ── the capital targets ──────────────────────────────────────────────────────

@mass("Supervisory Target Capital Ratio", "The running insurer's 235.4% MCT ratio as "
      "a solid bar against dashed lines at the 100% minimum, the 150% supervisory "
      "target (on a solid tag) and its 185% internal target, with the cushion "
      "between 100% and 150% bracketed")
def supervisory_target_capital_ratio():
    f = vcard()
    # the 100% minimum is there; the supervisory target is set above it, and the
    # gap is the cushion; the insurer's own target and its ratio stand above both
    _threshold(f, MIN, "100%")
    with f.phase(1):
        _threshold(f, SUP, "150%", tag=True, emph=True)
    with f.phase(3):
        _threshold(f, INT, "185%")
        f.beat(0.2)
        with f.motion("U", dur=0.9):
            _bar(f)
        _cut_bar(f, MCT)
        label(f, BAR_X + BAR_W / 2, ly(MCT) - 12, "235.4%", size=13)
    # the cushion above the minimum
    bx = 244
    with f.phase(2):
        f.path(f"M{bx - 8:.1f},{ly(SUP):.1f} H{bx:.1f} V{ly(MIN):.1f} H{bx - 8:.1f}",
               cls="", fill="none", stroke=INK, stroke_width="2")
        label(f, bx + 10, (ly(SUP) + ly(MIN)) / 2 + 5, "cushion", anchor="start", size=12)
    label(f, BAR_X + BAR_W / 2, L_BASE + 24, "MCT ratio", size=11, bold=False)
    return f


@mass("Internal Target Capital Ratio", "The running insurer's 235.4% MCT ratio as a "
      "solid bar against dashed lines at 100%, 150% and its own 185% internal target "
      "on a solid tag, a hatched scenario loss hanging from 185% down to 150%: the "
      "target is set so the worst scenario still clears the supervisory target")
def internal_target_capital_ratio():
    f = vcard()
    # 100% and 150% are given; the worst scenario's loss is stood on the 150% line,
    # and its top is where the internal target goes; the insurer's ratio clears it
    with f.together():
        _threshold(f, MIN, "100%")
        _threshold(f, SUP, "150%")
    with f.phase(2):
        _threshold(f, INT, "185%", tag=True, emph=True)
    with f.phase(3):
        with f.motion("U", dur=0.9):
            _bar(f)
        _cut_bar(f, MCT)
        label(f, BAR_X + BAR_W / 2, ly(MCT) - 12, "235.4%", size=13)
    sx, sw = 236, 44
    with f.phase(1):
        with f.motion("U", dur=1.0):
            f.rect(sx, ly(INT), sw, (INT - SUP) * L_PX, fill=hatch(f), stroke=INK,
                   stroke_width="2")
        label(f, sx + sw / 2, ly(INT) - 12, "worst scenario", size=12)
    label(f, BAR_X + BAR_W / 2, L_BASE + 24, "MCT ratio", size=11, bold=False)
    return f


# ── stress tests ─────────────────────────────────────────────────────────────

@mass("Stress Testing", "The running insurer's 235.4% MCT ratio bar pushed down by a "
      "shock: an arrow onto its top, the part the shock takes off hatched and what is "
      "left solid, read against the dashed 100% and 150% lines")
def stress_testing():
    f = vcard()
    lost = 70
    keep = MCT - lost
    # the bar stands at 235.4% and the shock pushes it down (it starts at its
    # old height); what it lost is hatched, and what is left is read on the lines
    with f.together():
        _threshold(f, MIN, "100%")
        _threshold(f, SUP, "150%")
    with f.phase(1), f.motion("M", sy=MCT / keep, dur=1.6, gap=0):
        _bar_keep(f, keep)
    with f.phase(2), f.motion("F", dur=0.6):
        _bar_lost(f, MCT, lost)
    _bar_base(f)
    with f.phase(2):
        _cut_bar(f, keep, (MIN, SUP))
    with f.phase(1):
        with f.motion(None, gap=0):
            label(f, BAR_X + BAR_W / 2, ly(MCT) - 40, "shock", size=13)
            f.arrow(BAR_X + BAR_W / 2, ly(MCT) - 32, BAR_X + BAR_W / 2, ly(MCT) - 4,
                    colour=INK, width=2.5)
        label(f, BAR_X + BAR_W + 12, ly(MCT) + 5, "235.4%", anchor="start", size=12)
    with f.phase(2):
        label(f, BAR_X + BAR_W + 12, ly(MCT) + lost * L_PX / 2 + 5, "lost",
              anchor="start", size=12)
    label(f, BAR_X + BAR_W / 2, L_BASE + 24, "MCT ratio", size=11, bold=False)
    return f


@mass("Reverse Stress Testing", "The running insurer's 235.4% MCT ratio bar with the "
      "shock sized so that what is left just reaches the 100% minimum: everything "
      "above the dashed 100% line hatched, an arrow working back up from it")
def reverse_stress_testing():
    f = vcard()
    # start from the failure: a ratio left at the 100% minimum; then work back
    # up from that line to today's 235.4%, and ask what shock is that large
    with f.phase(1):
        _threshold(f, MIN, None)
        _bar_keep(f, MIN)
    with f.phase(2), f.motion("U", dur=1.3, gap=0):
        _bar_lost(f, MCT, MCT - MIN)
    _bar_base(f)
    with f.phase(1):
        _tag(f, LINE_X0 - 8, ly(MIN), "100%")
    with f.phase(3):
        label(f, BAR_X + BAR_W / 2, ly(MCT) - 12, "235.4%", size=13)
        f.beat(0.3)
    ax = BAR_X + BAR_W + 34
    with f.phase(2), f.motion("U", dur=1.3):
        f.arrow(ax, ly(MIN) - 6, ax, ly(MCT) + 4, colour=INK, width=2.5)
    with f.phase(3), f.emph(1.15):
        label(f, ax + 14, (ly(MIN) + ly(MCT)) / 2 - 4, "what", anchor="start", size=12)
        label(f, ax + 14, (ly(MIN) + ly(MCT)) / 2 + 14, "breaks it?", anchor="start",
              size=12)
    label(f, BAR_X + BAR_W / 2, L_BASE + 24, "MCT ratio", size=11, bold=False)
    return f


@mass("Ripple Effect", "A waterfall turning a $50M catastrophe into $85M: the direct "
      "loss an outline, then an $8M reinstatement premium, a $15M dearer renewal and "
      "$12M of business lost stacked on it as solid steps, and the $85M total outlined")
def ripple_effect():
    f = vcard()
    base, s = 340, 2.7
    cols = [("cat", 0, 50), ("reinstate", 50, 8), ("renewal", 58, 15),
            ("lost", 73, 12), ("total", 0, 85)]
    w, gap, x = 48, 14, 34
    # the catastrophe's direct loss; then each knock-on cost steps up from where
    # the last one ended, one at a time; the total is the height they reached
    for i, (name, lo, amt) in enumerate(cols):
        y = base - (lo + amt) * s
        solid = 0 < i < 4
        kw = {"fill": INK} if solid else {"fill": "none", "stroke": INK,
                                         "stroke_width": "2"}
        with f.phase(1 if i == 0 else 3 if i == 4 else 2):
            if solid:
                f.beat(0.3)
            with f.motion("U", dur=0.8 if not solid else 0.5):
                f.rect(x, y, w, amt * s, **kw)
            if i == 4:
                with f.emph(1.25):
                    label(f, x + w / 2, y - 10, f"{amt}", size=12)
            else:
                label(f, x + w / 2, y - 10, f"{amt}", size=12)
            label(f, x + w / 2, base + 22, name, size=10.5, bold=i in (0, 4))
            if i < 4:
                top = base - (lo + amt) * s
                f.line(x + w, top, x + w + gap, top, cls="", stroke=INK,
                       stroke_width="2", stroke_dasharray="3 3")
        x += w + gap
    baseline(f, 26, 334, base)
    return f


# ── risk management ──────────────────────────────────────────────────────────

@mass("Risk Appetite", "Three nested circles: risk capacity the outer outline, "
      "tolerance a dashed ring inside it and appetite a solid disc at the centre, "
      "with the insurer's current risk profile a hole inside the appetite")
def risk_appetite():
    f = vcard()
    cx, cy = BCX, 236
    # from the outside in: the most risk it could bear, the band it will put up
    # with, the risk it wants, and where it stands today, inside all three
    with f.phase(1):
        with f.motion("D", dur=0.9):
            f.circle(cx, cy, 150, fill="none", stroke=INK, stroke_width="2")
        label(f, cx, cy - 124, "capacity", size=13)
    with f.phase(2):
        with f.motion("F", dur=0.6):
            f.circle(cx, cy, 106, fill="none", stroke=INK, stroke_width="2",
                     stroke_dasharray="6 4")
        label(f, cx, cy - 80, "tolerance", size=13)
    with f.phase(3):
        with f.motion("S"):
            f.circle(cx, cy, 62, fill=INK)
        label(f, cx, cy - 26, "appetite", size=13, on_ink=True)
    with f.phase(4):
        with f.motion("P"):
            f.circle(cx - 8, cy + 14, 9, fill=SURF)
        label(f, cx - 8, cy + 44, "profile", size=11, on_ink=True)
    return f


@mass("Concentration Risk", "Twelve insured houses that look like separate risks, six "
      "of them solid inside the dashed footprint of one earthquake and the rest "
      "outlined outside it")
def concentration_risk():
    f = vcard()
    cx, cy, r = 138, 250, 96
    # twelve houses, counted one by one as separate risks; then one event spreads
    # from its centre and six of them are inside it
    with f.phase(3), f.motion("S", dur=0.9):
        f.circle(cx, cy, r, fill="none", stroke=INK, stroke_width="2",
                 stroke_dasharray="6 4")
    with f.phase(2), f.motion("S", dur=0.7, gap=0.25):
        f.circle(cx, cy, r * 0.5, fill="none", stroke=INK, stroke_width="2",
                 stroke_dasharray="6 4")
    with f.phase(3), f.emph(1.2):
        label(f, cx, cy - r - 12, "one event", size=13)
    inside = [(104, 212), (170, 214), (84, 272), (138, 302), (192, 270),
              (136, 254)]
    outside = [(270, 108), (306, 196), (264, 262), (300, 330), (52, 112),
               (236, 356)]
    with f.phase(1), f.motion(None, gap=0.16):
        for x, y in inside:
            house(f, x, y, 32)
        for x, y in outside:
            house(f, x, y, 32, solid=False)
    return f


@mass("Climate Risk", "Hazard year by year: past years as level outline bars, a "
      "dashed line carrying their level past today as the assumption, and the years "
      "ahead as solid bars climbing away from it")
def climate_risk():
    f = vcard()
    base = 340
    w, step, x0 = 16, 26, 36
    past = [62, 70, 58, 66, 60, 68]
    future = [76, 92, 112, 136, 164]
    # the past years, level; today; their level carried forward as the
    # assumption; then the years ahead, each climbing further above it
    with f.phase(1), f.motion("U", gap=0.1):
        for k, h in enumerate(past):
            x = x0 + k * step
            f.rect(x, base - h, w, h, fill="none", stroke=INK, stroke_width="2")
    xt = x0 + len(past) * step - (step - w) / 2
    with f.phase(4), f.motion("U", gap=0.24):
        for k, h in enumerate(future):
            x = x0 + (len(past) + k) * step
            f.rect(x, base - h, w, h, fill=INK)
    level = 64
    xe = x0 + (len(past) + len(future)) * step
    with f.phase(3), f.motion("W", dur=0.8):
        f.line(x0 - 6, base - level, xe, base - level, cls="", stroke=INK,
               stroke_width="2", stroke_dasharray="6 4")
    with f.phase(4):
        knockout_lines(f, ys=[base - level],
                       box=(x0 + len(past) * step, 0, xe, 0), width=2)
    with f.phase(2):
        f.line(xt, base, xt, 140, cls="", stroke=INK, stroke_width="2")
        label(f, xt, 128, "today", size=12)
    with f.phase(3):
        label(f, x0 + 2.5 * step + w / 2, base - level - 30, "assumed", size=12)
    with f.phase(1):
        label(f, x0 + 2.5 * step + w / 2, base + 24, "past", size=11, bold=False)
    with f.phase(4):
        label(f, x0 + 8 * step + w / 2, base + 24, "ahead", size=11, bold=False)
        with f.emph(1.2):
            label(f, xe - step + w / 2, base - future[-1] - 12, "physical", size=12)
    baseline(f, x0 - 10, xe + 4, base)
    return f


def _arc_arrow(f, cx, cy, r, a0, a1):
    """An arc of the circle (cx, cy, r) from angle a0 to a1 (degrees), with a head."""
    mid = f._marker(INK)
    x0, y0 = cx + r * math.cos(math.radians(a0)), cy + r * math.sin(math.radians(a0))
    x1, y1 = cx + r * math.cos(math.radians(a1)), cy + r * math.sin(math.radians(a1))
    d = math.hypot(x1 - x0, y1 - y0)
    # it travels along its own direction, as the kit's straight arrows do
    with f.motion("A", x=-(x1 - x0) / d * 16, y=-(y1 - y0) / d * 16, dur=0.55):
        f.raw(f'<path d="M{x0:.1f},{y0:.1f} A{r},{r} 0 0 1 {x1:.1f},{y1:.1f}" fill="none" '
              f'stroke="{INK}" stroke-width="2.5" stroke-linecap="round" '
              f'marker-end="url(#{mid})"/>')


@mass("Rating Agency", "A downgrade spiral as a loop of four arrows around an A− "
      "rating in a solid disc: the downgrade loses business, the lost business raises "
      "costs, higher costs weaken the metrics, weaker metrics bring the next downgrade")
def rating_agency():
    f = vcard()
    cx, cy, r = BCX, 236, 112
    # the rating, and a downgrade; then round the loop one arrow at a time, each
    # arrow before what it causes, the last one arriving back at the downgrade
    with f.together():
        f.circle(cx, cy, 50, fill=INK)
        # A−: the letter through label(), the minus drawn, since label() would set
        # a trailing − as an operator with space around it
        label(f, cx - 9, cy + 12, "A", size=28, on_ink=True)
        f.rect(cx + 8, cy - 1.5, 14, 4, fill=SURF)
    for k, a in enumerate((-90, 0, 90, 180)):
        with f.phase(k + 1):
            _arc_arrow(f, cx, cy, r, a + 30, a + 62)
    f.beat(0.3)
    label(f, cx, cy - r + 6, "downgrade", size=13)
    with f.phase(1):
        label(f, cx + r + 4, cy - 4, "business", size=12)
        label(f, cx + r + 4, cy + 14, "lost", size=12)
    with f.phase(2):
        label(f, cx, cy + r + 6, "costs rise", size=13)
    with f.phase(3):
        label(f, cx - r - 4, cy - 4, "metrics", size=12)
        label(f, cx - r - 4, cy + 14, "fall", size=12)
    return f


@mass("Principles-Based Regulation", "OSFI's building above two layers: the MCT as an "
      "outlined ruler at the base, every tick prescribed (rules), and ORSA, FCT and "
      "B-15 as solid blocks resting on it (principles)")
def principles_based_regulation():
    f = vcard()
    # OSFI; first the rules, a ruler with every tick laid down in turn; then
    # the principles, three whole blocks set on top of it
    with f.together():
        building(f, BCX, 112, 60)
        label(f, BCX, 166, "OSFI", size=13)
    with f.phase(2):
        label(f, 36, 196, "principles", anchor="start", size=12)
        for x, name in ((84, "ORSA"), (180, "FCT"), (276, "B-15")):
            with f.motion("P", gap=0.08):
                f.rect(x - 42, 208, 84, 52, rx=10, fill=INK)
            with f.motion(None, gap=0.3):
                label(f, x, 240, name, size=14, on_ink=True)
    y0, h = 274, 58
    with f.phase(1):
        f.rect(42, y0, 276, h, rx=4, fill="none", stroke=INK, stroke_width="2")
        with f.motion("D", dur=0.25, gap=0.07):
            for k in range(1, 23):
                x = 42 + k * 12
                f.line(x, y0, x, y0 + (16 if k % 5 == 0 else 9), cls="", stroke=INK,
                       stroke_width="2")
        label(f, BCX, y0 + 44, "MCT", size=14)
        label(f, 36, y0 + h + 22, "rules", anchor="start", size=12)
    return f


@mass("ORSA", "Two capital columns of the same $158M: the MCT's standard-formula "
      "requirement as an outline, and the insurer's own view, the same outline with "
      "the risks the formula does not capture stacked on top in solid, the internal "
      "target a dashed line at its top")
def orsa():
    f = vcard()
    base, s, bw = 350, 1.16, 92
    xm, xo = 104, 252
    req, extra = 158 * s, 56
    # the formula's 158; the insurer's own view starts as that same 158 (it
    # travels across), adds the risks the formula misses, and sets its target there
    for x in (xm, xo):
        own = x == xo
        with f.phase(2 if own else 1), \
                f.motion("M", x=xm - xo, dur=1.2, gap=0) if own else f.motion("U", dur=0.8):
            f.rect(x - bw / 2, base - req, bw, req, fill="none", stroke=INK,
                   stroke_width="2")
        with f.phase(2 if own else 1), \
                f.motion("M", x=xm - xo, dur=1.2) if own else f.motion(None):
            label(f, x, base - req / 2 + 5, "158", size=14)
    with f.phase(3):
        with f.motion("U", dur=0.8):
            f.rect(xo - bw / 2, base - req - extra, bw, extra, fill=INK)
        label(f, xo, base - req - extra / 2 - 3, "not", size=12, on_ink=True)
        label(f, xo, base - req - extra / 2 + 14, "captured", size=12, on_ink=True)
    y_t = base - req - extra - 18
    with f.phase(4):
        with f.motion("W", dur=0.9):
            f.line(40, y_t, 320, y_t, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="6 4")
        with f.emph(1.15):
            label(f, 40, y_t - 10, "internal target", anchor="start", size=12)
    baseline(f, 34, 326, base)
    with f.phase(1):
        label(f, xm, base + 22, "MCT", size=12)
    with f.phase(2):
        label(f, xo, base + 22, "ORSA", size=12)
    return f


@mass("FCT", "The MCT ratio, so named, projected over a three-year forecast on a time axis: the "
      "base scenario as solid bars (178%, 172%, 169%) staying above the dashed 150% "
      "line, the worst adverse scenario as outline bars falling to 96%, under the "
      "dashed 100% line")
def fct():
    f = vcard()
    base, s = 340, 1.2

    def py(v):
        return base - v * s

    xs = [114, 202, 290]
    w, off = 28, 20
    # the axis and the two lines; the base scenario year by year, staying above
    # 150%; then the adverse scenario, each bar pushed down from the base's
    # height, the last one landing under 100%
    with f.together():
        for v, name in ((100, "100%"), (150, "150%")):
            f.line(70, py(v), 330, py(v), cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="6 4")
            label(f, 62, py(v) + 5, name, anchor="end", size=12)
    with f.phase(1):
        with f.motion("U", gap=0.1):
            f.rect(xs[0] - w / 2, py(178), w, 178 * s, fill=INK)
        label(f, xs[0], py(178) - 10, "178%", size=11)
    for x, b, a in ((xs[1], 172, 141), (xs[2], 169, 96)):
        with f.phase(1), f.motion("U", gap=0.3):
            f.beat(0.3)
            f.rect(x - off - w / 2, py(b), w, b * s, fill=INK)
        with f.phase(2), f.motion("M", sy=b / a, dur=1.2, gap=0.5):
            f.rect(x + off - w / 2, py(a), w, a * s, fill="none", stroke=INK,
                   stroke_width="2")
    with f.phase(1):
        for x in (xs[0], xs[1] - off, xs[2] - off):
            _cut_dashes(f, [py(100), py(150)], x - w / 2, x + w / 2)
    x3 = xs[2]
    with f.phase(1):
        label(f, x3 - off, py(169) - 10, "169%", size=11)
    with f.phase(2), f.emph(1.3):
        label(f, x3 + off, py(96) - 10, "96%", size=11)
    # the year-2 pair names its two scenarios, along the bars
    for x, name, ink in ((xs[1] - off, "base", True), (xs[1] + off, "adverse", False)):
        yv = base - 50
        f.raw(f'<g transform="rotate(-90 {x + 4.5:.1f} {yv:.1f})">')
        with f.phase(1 if ink else 2):
            label(f, x + 4.5, yv, name, size=11, on_ink=ink)
        f.raw("</g>")
    with f.together():
        label(f, BX0 + 4, 86, "MCT ratio", anchor="start", size=12)
        baseline(f, 70, 330, base)
        for x, t in zip(xs, ("year 1", "year 2", "year 3")):
            f.line(x, base, x, base + 6, cls="", stroke=INK, stroke_width="2")
            label(f, x, base + 24, t, size=11, bold=False)
    return f


@mass("Solvency II", "Solvency II as a temple: a solid pediment on three pillars, the "
      "SCR, ORSA and the SFCR, with the Canadian piece that answers to each beneath "
      "it: the MCT, ORSA and FCT, and the annual return")
def solvency_ii():
    f = vcard()
    xs = (88, 180, 272)
    # the temple's roof and floor; then one pillar at a time, each followed down
    # to the Canadian piece that answers to it
    with f.together():
        f.polygon([(40, 140), (BCX, 82), (320, 140)], fill=INK)
        label(f, BCX, 130, "Solvency II", size=13, on_ink=True)
        f.rect(40, 146, 280, 12, fill=INK)
    for k, (x, eu) in enumerate(zip(xs, ("SCR", "ORSA", "SFCR"))):
        with f.phase(k + 1):
            with f.motion("U", dur=0.7):
                f.rect(x - 30, 164, 60, 140, fill="none", stroke=INK, stroke_width="2")
            label(f, x, 240, eu, size=13)
    with f.together():
        f.rect(40, 310, 280, 12, fill=INK)
    for k, (x, ca) in enumerate(zip(xs, ("MCT", "ORSA, FCT", "annual return"))):
        with f.phase(k + 1):
            f.beat(0.15)
            f.arrow(x, 330, x, 350, colour=INK, width=2)
            label(f, x, 374, ca, size=11)
    return f


@mass("Events Not in Data", "A claims distribution as an outline whose body sits over "
      "a row of observed data points, bracketed as in the data, and a solid bump far "
      "out in the tail that no data point reaches: the events not in data")
def events_not_in_data():
    f = vcard()

    def body(x):
        return x * math.exp(-x / 1.3) / 1.69

    def bump(x):
        return 0.07 * math.exp(-((x - 8.2) ** 2) / (2 * 0.45 ** 2))

    base = 290
    x0, x1 = 36, 326

    def px(v):
        return x0 + v * (x1 - x0) / 10

    def py(d):
        return base - d * 640

    # the observed claims, counted along the row; the distribution fitted over
    # them; then the place far out where no claim was seen, and the mass that
    # belongs there all the same
    with f.phase(2), f.motion(None, dur=1.2):
        density(f, lambda x: body(x) + bump(x), 0, 10, px, py, base, fill="none",
                stroke=INK)
    with f.phase(4):
        density(f, bump, 6.6, 10, px, py, base, fill=INK, stroke=INK)
    baseline(f, x0 - 6, x1 + 4, base)
    with f.phase(1):
        with f.motion("P", gap=0.06):
            for v in (0.4, 0.7, 0.95, 1.2, 1.45, 1.7, 2.0, 2.3, 2.7, 3.1, 3.6, 4.2, 5.0):
                f.circle(px(v), base + 20, 4, fill=INK)
        ya = base + 36
        f.path(f"M{px(0.4):.1f},{ya - 6:.1f} V{ya:.1f} H{px(5.0):.1f} V{ya - 6:.1f}",
               cls="", fill="none", stroke=INK, stroke_width="2")
        label(f, (px(0.4) + px(5.0)) / 2, ya + 24, "in data", size=12)
    with f.phase(4), f.emph(1.25):
        label(f, px(8.2), py(0.07) - 14, "ENID", size=13)
    with f.phase(3), f.motion("P", dur=0.6):
        f.circle(px(8.2), base + 20, 7, fill="none", stroke=INK, stroke_width="2",
                 stroke_dasharray="3 3")
    return f


def _stamp(f, cx, cy, ok):
    f.circle(cx, cy, 14, fill=SURF, stroke=INK, stroke_width="2.4")
    if ok:
        f.poly([(cx - 6, cy), (cx - 1.5, cy + 5), (cx + 7, cy - 5)], stroke=INK,
               stroke_width="3")
    else:
        with f.together():
            for d in (1, -1):
                f.line(cx - 5.5, cy - 5.5 * d, cx + 5.5, cy + 5.5 * d, cls="",
                       stroke=INK, stroke_width="3", stroke_linecap="round")


@mass("Statement of Actuarial Opinion", "A liability scale with the actuary's range of "
      "reasonable estimates outlined: a carried amount of 412 inside the range under a "
      "solid opinion stamped with a tick (unqualified), and 380 below it under one "
      "stamped with a cross (qualified)")
def statement_of_actuarial_opinion():
    f = vcard()
    y_ax, lo, hi, x0, x1 = 318, 370, 460, 40, 322

    def px(v):
        return x0 + (v - lo) / (hi - lo) * (x1 - x0)

    # the scale and the actuary's range; a carried amount inside it rises to an
    # opinion stamped with a tick; one below the range rises to a cross
    with f.phase(1):
        f.rect(px(395), 250, px(440) - px(395), y_ax - 250, fill="none", stroke=INK,
               stroke_width="2")
        label(f, px(426), 276, "range", size=12)
    with f.together():
        baseline(f, x0 - 8, x1 + 8, y_ax)
        for t in (380, 400, 420, 440, 460):
            f.line(px(t), y_ax, px(t), y_ax + 6, cls="", stroke=INK, stroke_width="2")
            label(f, px(t), y_ax + 24, str(t), size=11, bold=False)
    for k, (v, name, ok) in enumerate(((412, "unqualified", True),
                                       (380, "qualified", False))):
        x = px(v)
        with f.phase(k + 2):
            with f.motion("U", dur=0.8, gap=0):
                f.line(x, 182, x, y_ax, cls="", stroke=INK, stroke_width="2.5")
            with f.motion("P", gap=0.5):
                f.circle(x, y_ax, 5, fill=INK)
            document(f, x, 144, 62)
            f.beat(0.25)
            _stamp(f, x + 20, 168, ok)
            with f.emph(1.15):
                label(f, x, 100, name, size=12)
    return f
