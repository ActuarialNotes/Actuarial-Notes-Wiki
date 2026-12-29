"""Direction A, "Mass": Exam 6C figures, set 7 (reinsurance and the MCT).

Conventions in this set:
- the running insurer (scripts/figures_exam_6c.py): capital available $248M;
  risk margins insurance $92M, market $54M, credit $21M, operational $17M,
  less a $26M diversification credit = $158M required at target; ÷ 1.5 =
  $105.3M minimum; MCT 235.4% against 100%, 150% and 185%;
- the margin pages are one family: capital required as one bar of the four
  margins stacked (insurance at the bottom), the $26M diversification credit
  hatched and pulled off the bar's top, a dashed line and bracket at $158M;
  each page makes its own margin solid;
- what is deducted, uncovered or taken off is hatched; what is deferred or given
  up is a dashed outline;
- parties are the kit's pictograms: tower = insurer or reinsurer, building =
  OSFI, joined by 2 px ink arrows.
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, vcard, knockout_lines,
                      time_axis, payment, carry, tower, building, INK, SURF,
                      BX0, BY0, BX1, BY1, BCX, BCY)

# ── the running insurer ($M) ─────────────────────────────────────────────────
CAP_AVAIL = 248.0
M_INS, M_MKT, M_CRD, M_OPS, DIVERS = 92.0, 54.0, 21.0, 17.0, 26.0
GROSS = M_INS + M_MKT + M_CRD + M_OPS              # 184
CAP_REQ = GROSS - DIVERS                           # 158
MIN_CAP_REQ = CAP_REQ / 1.5                        # 105.3
MCT_RATIO = CAP_AVAIL / MIN_CAP_REQ                # 235.4%


def _bracket(f, x, y0, y1, side=-1, tick=8):
    """A square bracket from y0 to y1 at x; its ticks point away from `side`."""
    t = -side * tick
    f.path(f"M{x + t:.1f},{y0:.1f} H{x:.1f} V{y1:.1f} H{x + t:.1f}", cls="",
           fill="none", stroke=INK, stroke_width="2")


def _box(f, x, y, w, h, solid=False, dashed=False, hatched=False):
    if solid:
        f.rect(x, y, w, h, fill=INK)
    elif hatched:
        f.rect(x, y, w, h, fill=hatch(f), stroke=INK, stroke_width="2")
    else:
        kw = {"stroke_dasharray": "5 4"} if dashed else {}
        f.rect(x, y, w, h, fill="none", stroke=INK, stroke_width="2", **kw)


# ── the margin family: one bar of capital required ───────────────────────────
FB, FS = 364, 1.4                 # baseline, px per $M
FX, FW = 128, 84                  # the bar
MARGINS = [("insurance", M_INS), ("market", M_MKT), ("credit", M_CRD),
           ("operational", M_OPS)]


def _family(f, solid=(), hatch_bold=False, names=True, insurance_parts=False,
            feature=None):
    """The four margins stacked into one bar, the credit pulled off its top.

    The story every page of the family plays: the margins are stacked from the
    foot up, one at a time (the page's own margin, `feature`, as a step of its
    own); the credit is pulled out of the bar's top; what is left is the 158.
    """
    order = [n for n, _ in MARGINS]
    if feature is None:
        step = {n: 1 for n in order}
    else:
        k = order.index(feature)
        step = {n: 1 if i < k else 2 if i == k else 3 for i, n in enumerate(order)}
    y = FB
    spans = {}
    for name, v in MARGINS:
        h = v * FS
        spans[name] = (y - h, y)
        y -= h
    top = y
    # outlines first, then solids, then the cuts between solids
    for name, v in MARGINS:
        y0, y1 = spans[name]
        if name not in solid:
            with f.phase(step[name]), f.motion(None, gap=0.2):
                _box(f, FX, y0, FW, y1 - y0)
    for name, v in MARGINS:
        y0, y1 = spans[name]
        if name in solid:
            with f.phase(step[name]), f.motion("U", dur=0.55, gap=0.22):
                _box(f, FX, y0, FW, y1 - y0, solid=True)
    cuts = [spans[n][0] for n, _ in MARGINS[:-1]
            if n in solid and MARGINS[[m for m, _ in MARGINS].index(n) + 1][0] in solid]
    if cuts:
        with f.phase(1), f.together():
            knockout_lines(f, ys=cuts, box=(FX, 0, FX + FW, 0), width=2.5)
    if insurance_parts:
        y0, y1 = spans["insurance"]
        parts = [("claims 58", 58.0), ("premium 22", 22.0), ("cat 12", 12.0)]
        yy = y1
        cut = []
        with f.phase(2), f.motion("F", gap=0.25):
            for t, v in parts:
                h = v * FS
                label(f, FX + FW / 2, yy - h / 2 + 5, t, size=11 if v > 15 else 10,
                      on_ink=True)
                yy -= h
                cut.append(yy)
        with f.phase(2), f.together():
            knockout_lines(f, ys=cut[:-1], box=(FX, 0, FX + FW, 0), width=2.5)
    # the diversification credit, hatched and pulled off to the left: it starts
    # as the top 26 of the bar, at the bar's width
    y_req = FB - CAP_REQ * FS
    hx, hw = 48, 60
    with f.phase(4), f.motion("M", x=(FX + FW / 2) - (hx + hw / 2), sx=FW / hw,
                              dur=1.1):
        f.rect(hx, top, hw, DIVERS * FS, fill=hatch(f), stroke=INK,
               stroke_width="3" if hatch_bold else "2")
    with f.phase(5):
        f.line(hx, y_req, FX - 6, y_req, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
    with f.phase(4):
        if hatch_bold:
            with f.emph(1.2):
                label(f, hx + hw / 2, top - 10, "−26", size=14)
        else:
            label(f, hx + hw / 2, top - 10, "−26", size=13)
    with f.phase(5):
        _bracket(f, FX - 14, y_req, FB, side=-1)
        if feature is None and not hatch_bold:
            with f.emph(1.2):
                label(f, FX - 26, (y_req + FB) / 2, "158", anchor="end", size=15)
        else:
            label(f, FX - 26, (y_req + FB) / 2, "158", anchor="end", size=15)
        label(f, FX - 26, (y_req + FB) / 2 + 20, "required", anchor="end", size=11)
    baseline(f, BX0 + 14, BX1 - 14, FB)
    if names:
        for name, v in MARGINS:
            y0, y1 = spans[name]
            with f.phase(step[name]):
                if name == feature:
                    with f.emph(1.15):
                        label(f, FX + FW + 12, (y0 + y1) / 2 + 5, f"{name} {v:.0f}",
                              anchor="start", size=12)
                else:
                    label(f, FX + FW + 12, (y0 + y1) / 2 + 5, f"{name} {v:.0f}",
                          anchor="start", size=12)
    return spans


@mass("Capital Required", "The running insurer's four risk margins stacked solid "
      "into one bar, insurance 92, market 54, credit 21 and operational 17, with "
      "the 26 diversification credit hatched and pulled off its top, leaving 158 "
      "required")
def capital_required():
    f = vcard()
    # the four margins are stacked from the foot up, one at a time; the credit
    # is pulled out of the bar's top; what is left is the 158 required
    _family(f, solid=[n for n, _ in MARGINS])
    return f


@mass("Insurance Risk Margin", "The capital required bar of four margins with "
      "the 92 insurance risk margin at its foot solid, cut into claims 58, "
      "premium 22 and catastrophe 12; the other margins outlined and the 26 "
      "credit hatched off the top")
def insurance_risk_margin():
    f = vcard()
    # the bar is stacked from the foot up and this page's margin lands solid as
    # a step of its own, then cut into its three parts; then the credit comes off, leaving 158
    _family(f, solid=["insurance"], feature="insurance", insurance_parts=True)
    return f


@mass("Market Risk Margin", "The capital required bar of four margins with the "
      "54 market risk margin solid, the other margins outlined and the 26 "
      "diversification credit hatched off the top, leaving 158")
def market_risk_margin():
    f = vcard()
    # the bar is stacked from the foot up and this page's margin lands solid as
    # a step of its own; then the credit comes off, leaving 158
    _family(f, solid=["market"], feature="market")
    return f


@mass("Credit Risk Margin", "The capital required bar of four margins with the "
      "21 credit risk margin solid, the other margins outlined and the 26 "
      "diversification credit hatched off the top, leaving 158")
def credit_risk_margin():
    f = vcard()
    # the bar is stacked from the foot up and this page's margin lands solid as
    # a step of its own; then the credit comes off, leaving 158
    _family(f, solid=["credit"], feature="credit")
    return f


@mass("Operational Risk Margin", "The capital required bar of four margins with "
      "the 17 operational risk margin solid at its top, the other margins "
      "outlined and the 26 diversification credit hatched off, leaving 158")
def operational_risk_margin():
    f = vcard()
    # the bar is stacked from the foot up and this page's margin lands solid as
    # a step of its own; then the credit comes off, leaving 158
    _family(f, solid=["operational"], feature="operational")
    return f


@mass("Diversification Credit", "The capital required bar of four margins in "
      "outline, with the 26 diversification credit as a heavy hatched block "
      "pulled off its top: 184 of margins added become 158 required")
def diversification_credit():
    f = vcard()
    # four margins stacked and added, 184; the credit is pulled out of the
    # bar's top, 26; the dashed line falls to what is left, 158
    spans = _family(f, hatch_bold=True)
    top = spans["operational"][0]
    with f.phase(3):
        label(f, FX + FW / 2, top - 10, "184", size=13)
    return f


# ── the MCT ratio ────────────────────────────────────────────────────────────
@mass("MCT", "Capital available of 248 as a solid bar beside the 105.3 minimum "
      "capital required as an outline bar, with dashed lines at 100%, 150% and "
      "185% of the minimum: the solid bar reaches 235%")
def mct():
    f = vcard()
    base, s = 362, 1.02
    xa, xm, w = 70, 176, 80
    ha = CAP_AVAIL * s
    # the minimum is the yardstick; its multiples are marked off one by one;
    # capital available rises past all three; where it stops is the ratio
    with f.phase(3), f.motion("U", dur=1.4):
        f.rect(xa, base - ha, w, ha, fill=INK)
    hm = MIN_CAP_REQ * s
    with f.phase(1):
        f.rect(xm, base - hm, w, hm, fill="none", stroke=INK, stroke_width="2")
    for r, t in ((1.0, "100%"), (1.5, "150%"), (1.85, "185%")):
        y = base - r * MIN_CAP_REQ * s
        with f.phase(2), f.motion(None, gap=0.12):
            if r > 1.0:
                f.line(xa + w, y, xm + w + 14, y, cls="", stroke=INK, stroke_width="2",
                       stroke_dasharray="5 4")
            label(f, xm + w + 20, y + 5, t, anchor="start", size=12)
            f.beat(0.2)
    with f.phase(4), f.emph(1.2):
        label(f, xa + w / 2, base - ha - 12, "235%", size=18)
    with f.phase(3), f.together():
        label(f, xa + w / 2, base - ha / 2 - 4, "248", size=15, on_ink=True)
        label(f, xa + w / 2, base - ha / 2 + 16, "available", size=11, on_ink=True)
    with f.phase(1), f.together():
        label(f, xm + w / 2, base - hm / 2 - 4, "105.3", size=15)
        label(f, xm + w / 2, base - hm / 2 + 16, "minimum", size=11)
    baseline(f, BX0 + 14, BX1 - 14, base)
    return f


@mass("Base Solvency Buffer", "The running insurer's 158 of capital required at "
      "the target level as one bar in three equal blocks; the bottom two solid "
      "are the 105.3 minimum capital required, the denominator, since it is "
      "the target divided by 1.5")
def base_solvency_buffer():
    f = vcard()
    base, s = 360, 1.6
    x, w = 130, 96
    third = CAP_REQ / 3 * s
    top = base - CAP_REQ * s
    # the 158 at target is the given height; the solid bar starts that tall and
    # falls to two thirds of it (÷ 1.5); the third given up is left dashed, and
    # what stands is the 105.3 minimum
    with f.phase(2), f.motion("M", sy=1.5, dur=1.5):
        f.rect(x, base - 2 * third, w, 2 * third, fill=INK)
    with f.phase(3):
        knockout_lines(f, ys=[base - third], box=(x, 0, x + w, 0), width=2.5)
        f.rect(x, top, w, third, fill="none", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
    with f.phase(1):
        _bracket(f, x + w + 14, top, base, side=1)
        with f.together():
            label(f, x + w + 26, (top + base) / 2 - 4, "158", anchor="start", size=15)
            label(f, x + w + 26, (top + base) / 2 + 16, "required", anchor="start", size=11)
    with f.phase(4):
        _bracket(f, x - 14, base - 2 * third, base, side=-1)
        with f.emph(1.2):
            label(f, x - 26, base - third - 4, "105.3", anchor="end", size=15)
        label(f, x - 26, base - third + 16, "minimum", anchor="end", size=11)
        label(f, x - 26, base - third + 36, "158 ÷ 1.5", anchor="end", size=11)
    baseline(f, BX0 + 14, BX1 - 14, base)
    return f


# ── capital available ────────────────────────────────────────────────────────
@mass("Capital Available", "The running insurer's 260 of equity as a solid "
      "square, its area the amount, with 8 of goodwill and 4 of intangibles cut "
      "out of its corner and set beside it hatched, leaving 248 available")
def capital_available():
    f = vcard()
    k = 13.0                          # side per √$M
    S = math.sqrt(260) * k
    x0, y0 = BX0 + 18, BY1 - S - 34
    g, i = math.sqrt(8) * k, math.sqrt(4) * k
    # the 260 of equity is given; goodwill is lifted out of its corner, then
    # the intangibles, each leaving its hole; what is left is the 248
    with f.phase(1), f.motion("S", origin="0 100%", dur=0.7):
        f.rect(x0, y0, S, S, fill=INK)
    # the holes the deductions leave
    with f.phase(2):
        f.rect(x0 + S - g, y0, g, g, fill=SURF, stroke=INK, stroke_width="2",
               stroke_dasharray="4 3")
    with f.phase(3):
        f.rect(x0 + S - g - i, y0, i, i, fill=SURF, stroke=INK, stroke_width="2",
               stroke_dasharray="4 3")
    # the deductions themselves, lifted out
    gx, gy = x0 + S + 24, y0 - g - 18
    with f.phase(2), f.motion("M", x=(x0 + S - g) - gx, y=y0 - gy, dur=1.0, gap=0.1):
        f.rect(gx, gy, g, g, fill=hatch(f), stroke=INK, stroke_width="2")
    ix, iy = x0 + S - g - i - 4, y0 - i - 30
    with f.phase(3), f.motion("M", x=(x0 + S - g - i) - ix, y=y0 - iy, dur=1.0, gap=0.1):
        f.rect(ix, iy, i, i, fill=hatch(f), stroke=INK, stroke_width="2")
    with f.phase(2):
        f.arrow(x0 + S - g / 2 + 8, y0 - 4, gx + 4, gy + g + 2, colour=INK, width=2)
        label(f, gx + g / 2, gy - 10, "goodwill −8", size=12)
    with f.phase(3):
        label(f, ix - 8, iy + i / 2 + 5, "intangibles −4", anchor="end", size=12)
    with f.phase(4):
        with f.emph(1.15):
            label(f, x0 + S / 2, y0 + S / 2 + 6, "248", size=30, on_ink=True)
        label(f, x0 + S / 2, y0 + S / 2 + 28, "available", size=12, on_ink=True)
    with f.phase(1):
        label(f, x0, y0 + S + 24, "260 equity", anchor="start", size=12)
    return f


# ── reinsurance ──────────────────────────────────────────────────────────────
@mass("Reinsurance Contracts Held", "Premiums paid for reinsurance as an outline "
      "bar beside the reinsurance asset: recoveries and the risk adjustment "
      "stacked solid, with the CSM a dashed block closing the gap to the premiums")
def reinsurance_contracts_held():
    f = vcard()
    base, w = 352, 84
    xl, xr = 66, 206
    prem, rec, ra = 232, 156, 26
    csm = prem - rec - ra
    # the premiums are paid; the asset bought is recoveries and the RA, which
    # fall short; the premiums' level is carried across and the CSM closes the gap
    with f.phase(1):
        f.rect(xl, base - prem, w, prem, fill="none", stroke=INK, stroke_width="2")
        label(f, xl + w / 2, base - prem / 2 + 5, "premiums", size=12)
    with f.phase(2):
        with f.motion("U", dur=0.9):
            f.rect(xr, base - rec - ra, w, rec + ra, fill=INK)
        knockout_lines(f, ys=[base - rec], box=(xr, 0, xr + w, 0), width=2.5)
        with f.motion("F", gap=0.25):
            label(f, xr + w / 2, base - rec / 2 + 5, "recoveries", size=12, on_ink=True)
            label(f, xr + w / 2, base - rec - ra / 2 + 6, "RA", size=13, on_ink=True)
    with f.phase(4):
        f.rect(xr, base - prem, w, csm, fill="none", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
        with f.emph(1.2):
            label(f, xr + w / 2, base - prem + csm / 2 + 6, "CSM", size=13)
    with f.phase(3), f.motion("W", dur=0.6):
        f.line(xl + w, base - prem, xr, base - prem, cls="", stroke=INK,
               stroke_width="2", stroke_dasharray="5 4")
    with f.together():
        baseline(f, BX0 + 14, BX1 - 14, base)
        label(f, xl + w / 2, base + 24, "paid", size=12)
        label(f, xr + w / 2, base + 24, "asset", size=12)
    return f


@mass("Registered Reinsurance", "A dashed border between Canada and offshore: "
      "inside it OSFI, the cedant and a solid registered reinsurer receiving a "
      "cession for capital credit; across the border an outlined unregistered "
      "reinsurer, its cession dashed, for none")
def registered_reinsurance():
    f = vcard()
    border = 236
    # the border, with OSFI and the cedant inside it; a cession to the
    # registered reinsurer, inside, earns credit; one across the border, none
    with f.together():
        f.line(BX0 + 4, border, BX1 - 4, border, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="6 5")
        label(f, BX0 + 8, 94, "Canada", anchor="start", size=12)
        label(f, BX0 + 8, 388, "offshore", anchor="start", size=12)
    with f.phase(1):
        building(f, 70, 160, 56, solid=False)
        label(f, 70, 212, "OSFI", size=12)
        tower(f, 176, 160, 60, solid=False)
        label(f, 176, 212, "cedant", size=12)
    with f.phase(2):
        tower(f, 286, 160, 60)
        label(f, 286, 212, "registered", size=12)
    with f.phase(3):
        tower(f, 286, 316, 60, solid=False)
        label(f, 286, 368, "unregistered", size=12)
    with f.phase(2):
        with f.motion("A", x=-40, dur=0.7):
            f.arrow(200, 150, 258, 150, colour=INK, width=2)
        label(f, 229, 136, "credit", size=11)
    with f.phase(3):
        with f.motion("A", x=-22, y=-43, dur=0.8):
            f.arrow(208, 186, 262, 292, colour=INK, width=2, dash=True)
        label(f, 230, 276, "no credit", anchor="end", size=11)
    return f


@mass("Unregistered Reinsurance", "A cedant in Canada cedes 100 across a dashed "
      "border to an outlined offshore reinsurer; the recoverable stands as a bar "
      "at the cedant, the 70 secured by collateral held solid and credited, the "
      "30 uncovered hatched and deducted")
def unregistered_reinsurance():
    f = vcard()
    border = 214
    # the cedant cedes 100 across the border; collateral comes back; the 70 it
    # secures is credited, and the 30 left uncovered is deducted
    with f.together():
        f.line(border, BY0 + 10, border, BY1 - 6, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="6 5")
        label(f, border - 10, BY1 - 6, "Canada", anchor="end", size=12)
        label(f, border + 10, BY1 - 6, "offshore", anchor="start", size=12)
        tower(f, 72, 130, 60, solid=False)
        label(f, 72, 182, "cedant", size=12)
        tower(f, 284, 130, 60, solid=False)
        label(f, 284, 182, "reinsurer", size=12)
    with f.phase(1):
        with f.motion("A", x=-110, dur=0.9):
            f.arrow(96, 120, 258, 120, colour=INK, width=2)
        label(f, 150, 108, "ceded 100", size=12)
    # the recoverable, held against collateral
    base, s, x, w = 356, 1.45, 112, 76
    with f.phase(3), f.motion("U", dur=0.8):
        f.rect(x, base - 70 * s, w, 70 * s, fill=INK)
    with f.phase(4), f.motion("U", dur=0.6):
        f.rect(x, base - 100 * s, w, 30 * s, fill=hatch(f), stroke=INK, stroke_width="2")
    with f.phase(3), f.together():
        label(f, x + w / 2, base - 35 * s - 4, "70", size=15, on_ink=True)
        label(f, x + w / 2, base - 35 * s + 16, "credit", size=11, on_ink=True)
    with f.phase(4), f.emph(1.2):
        label(f, x - 10, base - 85 * s + 5, "−30", anchor="end", size=13)
    with f.phase(2):
        with f.motion("A", x=50, y=-50, dur=0.9):
            f.arrow(276, 196, x + w + 10, base - 50 * s, colour=INK, width=2)
        label(f, 244, 278, "collateral", anchor="start", size=11)
    return f


@mass("Finite Reinsurance", "The reinsurer's result against how bad the cedant's "
      "losses turn out: a real treaty's dashed line falls below zero into a "
      "hatched loss, while a finite contract is a thin solid band just above "
      "zero whatever happens; the height is the reinsurer's result, zero marked")
def finite_reinsurance():
    f = vcard()
    x0, x1, y0 = 44, 318, 226
    ya, yb = 104, 352                           # the real treaty, left and right
    xc = x0 + (x1 - x0) * (y0 - ya) / (yb - ya)  # where it crosses zero
    # as the cedant's losses grow, a real treaty's result runs down through
    # zero into a loss; the finite contract runs the same way and never moves
    with f.phase(2), f.motion("W", dur=0.8):
        f.polygon([(xc, y0), (x1, y0), (x1, yb)], fill=hatch(f), stroke="none")
    with f.phase(1), f.motion("W", dur=1.4):
        f.line(x0, ya, x1, yb, cls="", stroke=INK, stroke_width="2.5",
               stroke_dasharray="7 5")
    with f.phase(3), f.motion("R", dur=1.4):
        f.rect(x0, y0 - 18, x1 - x0, 14, fill=INK)
    baseline(f, x0 - 8, x1 + 8, y0)
    with f.phase(1):
        label(f, x0 + 6, 96, "real treaty", anchor="start", size=12)
    with f.phase(3), f.emph(1.15):
        label(f, x0 + 6, y0 - 28, "finite", anchor="start", size=12)
    with f.phase(2):
        label(f, x1, yb + 26, "reinsurer loses", anchor="end", size=11)
    # what the height means, and where its zero is
    with f.together():
        label(f, x0 - 14, y0 + 5, "0", anchor="end", size=12)
        xv, yv = BX0 + 8, y0 + 64
        f.raw(f'<g transform="rotate(-90 {xv:.1f} {yv:.1f})">')
        label(f, xv, yv, "reinsurer's result", size=11)
        f.raw("</g>")
        f.arrow(x0, 374, x0 + 120, 374, colour=INK, width=2)
        label(f, x0, 362, "cedant's losses", anchor="start", size=11)
    return f


@mass("Commutations", "A time axis from now to year 12: the reinsurer's future "
      "recoveries of 60 as dashed bars given up, carried back to now as one solid "
      "lump sum of 41, their present value")
def commutations():
    f = vcard()
    y = 330
    with f.together():
        xs = time_axis(f, 66, 306, y, 6, ["now", "2", "4", "6", "8", "10", "12"])
    rec = [16, 13, 11, 9, 6, 5]                 # $M, 60 in all
    s = 4.6
    # the recoveries still to come, year by year, 60 in all; they are carried
    # back to now, and land as one lump that has shrunk from 60 to 41
    with f.phase(1), f.motion(None, gap=0.2):
        for x, v in zip(xs[1:], rec):
            payment(f, x, y, v * s, width=22, dashed=True)
    with f.phase(3), f.motion("M", x=(xs[3] + xs[4]) / 2 - xs[0], sy=60 / 41, dur=1.5):
        f.rect(xs[0] - 34 / 2, y - 41 * s, 34, 41 * s, fill=INK)
    with f.phase(4):
        with f.emph(1.2):
            label(f, xs[0], y - 41 * s - 12, "41", size=15)
    with f.phase(2):
        carry(f, xs[6] + 6, xs[0] + 24, 196, "PV")
    with f.phase(1):
        label(f, (xs[3] + xs[4]) / 2, 238, "recoveries 60", size=12)
    with f.phase(4):
        label(f, xs[0] + 26, y - 41 * s + 20, "lump sum", anchor="start", size=11)
    return f


# ── earthquake ───────────────────────────────────────────────────────────────
@mass("Earthquake Exposure Risk Margin", "A $600M 1-in-500 earthquake PML as one "
      "bar, met from the bottom by $372M of reinsurance and a $60M reserve in "
      "outline and on top by the $168M of capital the margin requires, solid")
def earthquake_exposure_risk_margin():
    f = vcard()
    base, s, x, w = 364, 0.42, 120, 90
    y = base
    # the PML is the height to be met; reinsurance and the reserve are stacked
    # against it from the ground; capital fills what they leave, from the top down
    for name, v, solid in (("reinsurance 372", 372, False), ("reserve 60", 60, False),
                           ("capital 168", 168, True)):
        h = v * s
        with f.phase(3 if solid else 2):
            with f.motion("T" if solid else None, dur=0.9 if solid else 0.6, gap=0.15):
                _box(f, x, y - h, w, h, solid=solid)
            if solid:
                with f.emph(1.15):
                    label(f, x + w + 12, y - h / 2 + 5, name, anchor="start", size=12)
            else:
                label(f, x + w + 12, y - h / 2 + 5, name, anchor="start", size=12)
                f.beat(0.25)
        y -= h
    with f.phase(1):
        label(f, x + w / 2, y - 12, "1-in-500 PML 600", size=12)
    baseline(f, BX0 + 14, BX1 - 14, base)
    return f


@mass("Earthquake Reserves", "A 385 countrywide 1-in-500 PML as one bar, met from "
      "the bottom by 200 of reinsurance and 40 of capital in outline, then the 25 "
      "premium reserve and 120 reserve component solid, bracketed × 1.25 into capital "
      "required")
def earthquake_reserves():
    f = vcard()
    base, s, x, w = 364, 0.66, 138, 90
    y = base
    spans = {}
    # the PML is the height to be met; reinsurance and capital are stacked
    # against it, then the premium reserve; the ERC fills what is left, from the
    # top down; the two reserves together are multiplied by 1.25
    step = {"reinsurance 200": 2, "capital 40": 2, "EPR 25": 3, "ERC 120": 4}
    # each label level with its piece, the two thin ones pulled apart and
    # joined to their pieces by a short leader
    shift = {"capital 40": 10, "EPR 25": -10}
    for name, v, solid in (("reinsurance 200", 200, False), ("capital 40", 40, False),
                           ("EPR 25", 25, True), ("ERC 120", 120, True)):
        h = v * s
        with f.phase(step[name]):
            with f.motion({"EPR 25": "U", "ERC 120": "T"}.get(name),
                          dur=0.9 if name == "ERC 120" else 0.6, gap=0.15):
                _box(f, x, y - h, w, h, solid=solid)
            spans[name] = (y - h, y)
            ym = y - h / 2
            yl = ym + shift.get(name, 0)
            with f.together():
                if name in shift:
                    f.line(x - 30, yl, x - 4, ym, cls="", stroke=INK, stroke_width="2")
                label(f, x - (34 if name in shift else 12), yl + 5, name, anchor="end",
                      size=12)
            f.beat(0.25)
        y -= h
    with f.phase(4):
        knockout_lines(f, ys=[spans["ERC 120"][1]], box=(x, 0, x + w, 0), width=2.5)
    with f.phase(5):
        _bracket(f, x + w + 12, spans["ERC 120"][0], spans["EPR 25"][1], side=1)
        mid = (spans["ERC 120"][0] + spans["EPR 25"][1]) / 2
        with f.emph(1.2):
            label(f, x + w + 24, mid - 4, "× 1.25", anchor="start", size=14)
        label(f, x + w + 24, mid + 16, "capital req.", anchor="start", size=11)
    with f.phase(1):
        label(f, x + w / 2, y - 12, "PML 385", size=12)
    baseline(f, BX0 + 14, BX1 - 14, base)
    return f
