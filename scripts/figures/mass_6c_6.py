"""Direction A, "Mass": Exam 6C figures, set 6 (the rest of IFRS 17 and the
start of reinsurance).

Conventions in this set:
- the running PAA book (annual policies written 1 July, $24M premium, $4.8M
  acquisition cash flows; at 31 December an LRC of $9.6M against fulfilment
  cash flows of $11.5M, a $1.9M loss component) is drawn on one timeline,
  1 July to 30 June, the policy year as one bar, its area the premium: what
  has been released to revenue solid, what is still owed an outline, the
  acquisition cash flows still held hatched;
- the LRC and the fulfilment cash flows are two bars on one scale, the
  shortfall between them (the loss component) hatched;
- the running GMM group's $11M CSM is one solid bar cut into its coverage
  units, 40% / 35% / 25%;
- what is taken off or kept out (a cost, a loss, an excluded item) is hatched,
  what is hypothetical or no longer there a dashed outline, context an outline;
- parties are the kit's pictograms joined by 2 px ink arrows.
"""
from __future__ import annotations

from mass_kit import (mass, label, hatch, baseline, vcard, knockout_lines,
                      tower, document, shield, car, INK, SURF,
                      BX0, BY0, BX1, BY1, BCX, BCY)


def _bracket(f, x, y0, y1, side=-1, tick=8):
    """A square bracket from y0 to y1 at x, its ticks pointing away from `side`."""
    t = -side * tick
    f.path(f"M{x + t:.1f},{y0:.1f} H{x:.1f} V{y1:.1f} H{x + t:.1f}", cls="",
           fill="none", stroke=INK, stroke_width="2")


def _box(f, x, y, w, h, kind):
    """solid / out / hatch / dash."""
    if kind == "solid":
        f.rect(x, y, w, h, fill=INK)
    elif kind == "hatch":
        f.rect(x, y, w, h, fill=hatch(f), stroke=INK, stroke_width="2")
    elif kind == "dash":
        f.rect(x, y, w, h, fill="none", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
    else:
        f.rect(x, y, w, h, fill="none", stroke=INK, stroke_width="2")


# ── the running PAA book ($M) ────────────────────────────────────────────────
PAA_PREM, PAA_ACQ = 24.0, 4.8
PAA_LRC = (PAA_PREM - PAA_PREM / 2) - (PAA_ACQ - PAA_ACQ / 2)   # 9.6
PAA_FCF = 11.5
PAA_LOSS = PAA_FCF - PAA_LRC                                     # 1.9

# ── the running GMM group ($M) ───────────────────────────────────────────────
CSM0 = 11.0
CU = [0.40, 0.35, 0.25]

# ── the running insurer's income statement ($M) ──────────────────────────────
REVENUE, SVC_EXP, NET_REINS = 420.0, 370.0, 12.0
ISR = REVENUE - SVC_EXP - NET_REINS                                # 38

# the policy year, 1 July to 30 June, with the 31 December year end halfway
TX0, TX1 = 44, 316
TXM = (TX0 + TX1) / 2
TAXIS = 324
K_PAA = 8.0                      # px per $M on the policy year's bar


def _policy_year(f):
    with f.together():
        baseline(f, TX0 - 10, TX1 + 10, TAXIS)
        for x, t in ((TX0, "Jul 1"), (TXM, "Dec 31"), (TX1, "Jun 30")):
            f.line(x, TAXIS, x, TAXIS + 7, cls="", stroke=INK, stroke_width="2")
            label(f, x, TAXIS + 26, t, size=11, bold=False)


@mass("Premium Allocation Approach", "The running PAA book's $24M of annual premium "
      "as one bar over its policy year, 1 July to 30 June: the half released to "
      "revenue by 31 December solid, and the LRC still held, $12M of premium less "
      "$2.4M of acquisition cash flows hatched, an outline of $9.6M")
def premium_allocation_approach():
    f = vcard()
    _policy_year(f)
    top = TAXIS - PAA_PREM * K_PAA                       # 132
    # the second half's 12 of premium, 2.4 of it acquisition cash flows still held
    y_acq = top + (PAA_ACQ / 2) / (PAA_PREM / 2) * (TAXIS - top)
    # on 1 July the whole year is held: premium 24, of it 4.8 acquisition, an
    # LRC of 19.2. Revenue runs in from the left as the months pass and the LRC
    # gives way before it, down to the half still held at 31 December: 9.6
    with f.phase(1), f.together():
        with f.motion("R", dur=1.6):
            f.rect(TX0, top, TXM - TX0, TAXIS - top, fill=INK)
        with f.motion("M", sx=2, origin="100% 100%", dur=1.6):
            _box(f, TXM, top, TX1 - TXM, y_acq - top, "hatch")
            _box(f, TXM, y_acq, TX1 - TXM, TAXIS - y_acq, "out")
    mid = (y_acq + TAXIS) / 2
    with f.phase(2):
        label(f, (TX0 + TXM) / 2, mid - 4, "revenue", on_ink=True, size=13)
        label(f, (TX0 + TXM) / 2, mid + 18, "12", on_ink=True, size=13)
    with f.phase(4):
        label(f, (TXM + TX1) / 2, mid - 4, "LRC", size=13)
        with f.emph():
            label(f, (TXM + TX1) / 2, mid + 18, "9.6", size=16)
    with f.phase(1):
        label(f, TX0, top - 14, "premium 24", anchor="start", size=12)
    with f.phase(3):
        label(f, TX1, top - 14, "acquisition −2.4", anchor="end", size=11)
    return f


@mass("Insurance Revenue", "The running PAA book's $24M of annual premium as one bar "
      "over its policy year, 1 July to 30 June: six months of it released, month by "
      "month, as $12M of insurance revenue by 31 December, solid, and the other $12M "
      "still to come an outline")
def insurance_revenue():
    f = vcard()
    _policy_year(f)
    top = TAXIS - PAA_PREM * K_PAA
    # the whole year's premium is still to come on 1 July; revenue runs in from
    # the left as the service is given, six months of it counted off by
    # 31 December, and the other six months are left to come
    with f.phase(1), f.motion("R", dur=1.6, gap=0):
        f.rect(TX0, top, TXM - TX0, TAXIS - top, fill=INK)
    step = (TXM - TX0) / 6
    with f.phase(2):
        for k in range(1, 6):
            f.beat(0.2)
            knockout_lines(f, xs=[TX0 + k * step], box=(TX0, top, TXM, TAXIS), width=3)
    with f.phase(1), f.motion("M", sx=2, origin="100% 100%", dur=1.6):
        _box(f, TXM, top, TX1 - TXM, TAXIS - top, "out")
    with f.phase(3), f.motion(gap=0.15):
        for k in range(1, 6):
            x = TXM + k * step
            f.line(x, TAXIS - 10, x, TAXIS, cls="", stroke=INK, stroke_width="2")
    with f.phase(2), f.emph():
        label(f, (TX0 + TXM) / 2, top - 14, "revenue 12", size=13)
    with f.phase(3):
        label(f, (TXM + TX1) / 2, top - 14, "to come 12", size=12, bold=False)
    return f


@mass("Contract Boundary", "Two policies on one timeline of renewals: the annual "
      "policy's boundary falls at the first renewal, where the insurer can reprice, "
      "so its expected renewals are dashed outside it; the guaranteed-renewable "
      "policy's solid bar runs through every renewal")
def contract_boundary():
    f = vcard()
    y = 336
    xs = [52, 144, 236, 328]
    with f.together():
        baseline(f, xs[0] - 8, xs[3] + 4, y)
        for x, t in zip(xs, ("issue", "renew", "renew", "renew")):
            f.line(x, y, x, y + 7, cls="", stroke=INK, stroke_width="2")
            label(f, x, y + 26, t, size=11, bold=False)
    yg, ya, h = 132, 240, 50
    # the annual policy runs a year and stops at the first renewal, where the
    # insurer can reprice: that is its boundary, and the renewals expected after
    # it stay outside. The guaranteed-renewable one cannot be repriced, so it
    # runs through every renewal and its boundary falls at the end
    # guaranteed renewable: one contract to the last renewal
    with f.phase(4):
        with f.motion("R", dur=1.4):
            f.rect(xs[0], yg, xs[3] - xs[0], h, fill=INK)
        knockout_lines(f, xs=xs[1:3], box=(xs[0], yg, xs[3], yg + h), width=3)
        label(f, xs[0], yg - 12, "guaranteed renewable", anchor="start", size=12)
    # annual: one year inside, the expected renewals outside
    with f.phase(1):
        with f.motion("R", dur=0.8):
            f.rect(xs[0], ya, xs[1] - xs[0], h, fill=INK)
    with f.phase(3), f.motion("F", gap=0.3):
        for a, b in ((xs[1], xs[2]), (xs[2], xs[3])):
            f.rect(a + 4, ya, b - a - 4, h, fill="none", stroke=INK, stroke_width="2",
                   stroke_dasharray="5 4")
    with f.phase(1):
        label(f, xs[0], ya - 12, "annual", anchor="start", size=12)
    # the boundaries
    for ph, (x, y0, y1) in ((2, (xs[1], ya - 30, ya + h + 10)),
                            (5, (xs[3], yg - 30, yg + h + 10))):
        with f.phase(ph), f.motion("D"):
            f.line(x, y0, x, y1, cls="", stroke=INK, stroke_width="4")
    with f.phase(2):
        label(f, xs[1] + 10, ya - 12, "reprice", anchor="start", size=12)
    with f.phase(3):
        label(f, (xs[1] + xs[3]) / 2 + 2, ya + h + 28, "expected renewals", size=11)
    return f


@mass("Level of Aggregation", "A personal auto portfolio as an outlined frame cut "
      "into six groups: two annual cohorts side by side, each split into the onerous "
      "contracts hatched, the others outlined and those with no significant chance "
      "of becoming onerous solid")
def level_of_aggregation():
    f = vcard()
    fx0, fx1, fy0, fy1 = 116, 326, 108, 382
    # the portfolio first, one frame; it is cut by year of issue into cohorts,
    # and each cohort in turn into its three groups, counted off: six in all
    with f.together():
        f.rect(fx0, fy0, fx1 - fx0, fy1 - fy0, fill="none", stroke=INK,
               stroke_width="2")
        car(f, 64, 92, 64)
        label(f, fx1, fy0 - 12, "auto portfolio", anchor="end", size=12)
    pad, gap = 10, 10
    cw = (fx1 - fx0 - 2 * pad - gap) / 2
    rows = (("onerous", "hatch"), ("other", "out"), ("profitable", "solid"))
    ry0 = fy0 + 38
    rh = (fy1 - pad - ry0 - 2 * gap) / 3
    for j, year in enumerate(("2024", "2025")):
        cx = fx0 + pad + j * (cw + gap)
        with f.phase(1):
            label(f, cx + cw / 2, fy0 + 26, year, size=12)
        with f.phase(2 + j):
            for i, (name, kind) in enumerate(rows):
                ry = ry0 + i * (rh + gap)
                f.beat(0.2)
                with f.motion("P"):
                    _box(f, cx, ry, cw, rh, kind)
                if j == 0:
                    label(f, fx0 - 10, ry + rh / 2 + 6, name, anchor="end", size=12)
    return f


@mass("Coverage Units", "The running GMM group's $11M CSM as one solid bar cut into "
      "its coverage units, 40%, 35% and 25%, each piece the CSM released to revenue "
      "in its year: $4.4M, $3.85M and $2.75M")
def coverage_units():
    f = vcard()
    x0, x1, y0, y1 = 36, 324, 156, 290
    w = x1 - x0
    # the whole margin, 11, over the three years of service; it is cut by each
    # year's share of the coverage units, and each share times 11 is the CSM
    # released in that year, one year after another
    with f.phase(1), f.motion("R", dur=0.9):
        f.rect(x0, y0, w, y1 - y0, fill=INK)
    cuts, acc = [], 0.0
    for s in CU[:-1]:
        acc += s
        cuts.append(x0 + acc * w)
    with f.phase(2):
        knockout_lines(f, xs=cuts, box=(x0, y0, x1, y1), width=5)
    edges = [x0] + cuts + [x1]
    ym = (y0 + y1) / 2
    for k, (a, b) in enumerate(zip(edges, edges[1:])):
        c = (a + b) / 2
        with f.phase(2):
            f.beat(0.2)
            label(f, c, ym - 4, f"{CU[k]:.0%}", on_ink=True, size=15)
        with f.phase(3):
            f.beat(0.3)
            label(f, c, ym + 20, f"{CSM0 * CU[k]:g}", on_ink=True, size=12)
        with f.together():
            label(f, c, y1 + 30, f"yr {k + 1}", size=12, bold=False)
            if k == 2:
                for x in edges:
                    f.line(x, y1 + 6, x, y1 + 12, cls="", stroke=INK, stroke_width="2")
                baseline(f, x0, x1, y1 + 8)
    # the whole margin, bracketed above
    yb = y0 - 22
    with f.phase(1):
        f.path(f"M{x0:.1f},{yb + 9:.1f} V{yb:.1f} H{x1:.1f} V{yb + 9:.1f}", cls="",
               fill="none", stroke=INK, stroke_width="2")
        label(f, BCX, yb - 12, "CSM 11", size=14)
    return f


# the LRC against the fulfilment cash flows, on one scale
K_LRC, LBASE = 20.0, 340


@mass("Onerous Contract", "The running PAA book's $9.6M LRC as an outline bar beside "
      "its $11.5M of fulfilment cash flows drawn solid; the $1.9M by which the "
      "cash flows exceed it is hatched on top of the LRC, the loss recognised at once")
def onerous_contract():
    f = vcard()
    w, xl, xr = 76, 104, 214
    lt = LBASE - PAA_LRC * K_LRC
    ft = LBASE - PAA_FCF * K_LRC
    # what is held, an LRC of 9.6; what the cover will cost, cash flows of 11.5,
    # standing taller; their level is carried across to the LRC and the 1.9 it
    # falls short by is the loss
    with f.phase(1):
        _box(f, xl, lt, w, LBASE - lt, "out")
    with f.phase(4), f.motion("U", dur=0.7):
        _box(f, xl, ft, w, lt - ft, "hatch")
    with f.phase(2), f.motion("U", dur=0.8):
        f.rect(xr, ft, w, LBASE - ft, fill=INK)
    with f.phase(3), f.motion("L", dur=0.7):
        f.line(xl, ft, xr, ft, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
    baseline(f, xl - 20, xr + w + 20, LBASE)
    with f.phase(1):
        label(f, xl + w / 2, (lt + LBASE) / 2 + 6, "9.6", size=16)
    with f.phase(2):
        label(f, xr + w / 2, (ft + LBASE) / 2 + 6, "11.5", on_ink=True, size=16)
    with f.phase(4):
        label(f, xl - 10, (ft + lt) / 2 - 2, "loss", anchor="end", size=12)
        with f.emph():
            label(f, xl - 10, (ft + lt) / 2 + 16, "1.9", anchor="end", size=12)
    with f.phase(1):
        label(f, xl + w / 2, LBASE + 24, "LRC", size=12)
    with f.phase(2):
        label(f, xr + w / 2, LBASE + 24, "FCF", size=12)
    return f


@mass("Loss Component", "The running PAA book's LRC as one column: $9.6M of remaining "
      "coverage solid under a hatched $1.9M loss component, bringing it to the $11.5M "
      "of fulfilment cash flows; the coverage part is released to revenue and the "
      "loss component against expenses")
def loss_component():
    f = vcard()
    w, x = 84, 60
    lt = LBASE - PAA_LRC * K_LRC
    ft = LBASE - PAA_FCF * K_LRC
    # the coverage part of the LRC, 9.6; the loss component is stacked on it,
    # 1.9, making 11.5; then each part goes its own way, the coverage part to
    # revenue and the loss component against expenses
    with f.phase(1), f.motion("U", dur=0.8):
        f.rect(x, lt, w, LBASE - lt, fill=INK)
    with f.phase(2), f.motion("U", dur=0.7):
        _box(f, x, ft, w, lt - ft, "hatch")
    with f.together():
        baseline(f, x - 20, x + w + 20, LBASE)
    with f.phase(1):
        label(f, x + w / 2, (lt + LBASE) / 2 + 6, "9.6", on_ink=True, size=16)
    with f.phase(2):
        label(f, x - 8, (ft + lt) / 2 + 6, "1.9", anchor="end", size=12)
        f.beat(0.2)
        label(f, x + w / 2, ft - 12, "11.5", size=13)
    with f.together():
        label(f, x + w / 2, LBASE + 24, "LRC", size=12)
    ya, yb = (ft + lt) / 2, (lt + LBASE) / 2
    for ph, y, name in ((4, ya, "expenses"), (3, yb, "revenue")):
        with f.phase(ph):
            f.arrow(x + w + 8, y, 218, y, colour=INK, width=2)
            label(f, 226, y + 6, name, anchor="start", size=13)
    return f


@mass("Insurance Acquisition Cash Flows", "The running PAA book's $24M premium as one "
      "bar with the $4.8M of acquisition cash flows hatched off its top, leaving a "
      "$19.2M LRC solid; the deferred acquisition cost asset that used to hold them "
      "is a dashed box, struck out")
def insurance_acquisition_cash_flows():
    f = vcard()
    k, base, x, w = 10.0, 352, 56, 88
    top = base - PAA_PREM * k
    cut = top + PAA_ACQ * k
    # the premium stands whole at 24; the solid falls back from 24 to 19.2,
    # uncovering the 4.8 of acquisition cash flows taken off its top, and what
    # is left is the LRC; the asset that used to hold them is struck out
    with f.phase(2), f.together():
        _box(f, x, top, w, cut - top, "hatch")
        with f.motion("M", sy=PAA_PREM / (PAA_PREM - PAA_ACQ), dur=1.6):
            f.rect(x, cut, w, base - cut, fill=INK)
    baseline(f, x - 16, x + w + 16, base)
    with f.phase(2):
        label(f, x + w / 2, top - 12, "premium 24", size=12)
    with f.phase(4):
        label(f, x + w / 2, (cut + base) / 2 - 4, "LRC", on_ink=True, size=13)
        with f.emph():
            label(f, x + w / 2, (cut + base) / 2 + 18, "19.2", on_ink=True, size=16)
    with f.phase(3):
        label(f, x + w + 10, (top + cut) / 2 - 2, "−4.8", anchor="start", size=13)
        label(f, x + w + 10, (top + cut) / 2 + 16, "acquisition", anchor="start", size=11)
    # the asset IFRS 17 no longer has
    bx, bw = 264, 52
    with f.phase(5):
        f.rect(bx, top, bw, cut - top, fill="none", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
        f.beat(0.3)
        with f.motion("D", dur=0.4, gap=0.3):
            for a, b in (((bx - 6, top - 6), (bx + bw + 6, cut + 6)),
                         ((bx + bw + 6, top - 6), (bx - 6, cut + 6))):
                f.line(*a, *b, cls="", stroke=INK, stroke_width="3", stroke_linecap="round")
    with f.phase(5):
        label(f, bx + bw / 2, cut + 30, "DAC asset", size=11)
    return f


@mass("Insurance Service Expenses", "One solid stack of insurance service expenses, "
      "cut into incurred claims, acquisition cash flows and the loss on onerous "
      "groups, with the unwind of discount kept out of it, hatched, and sent to "
      "insurance finance instead")
def insurance_service_expenses():
    f = vcard()
    base, x, w = 344, 52, 104
    pieces = (("claims", 170), ("acquisition", 56), ("onerous", 26))
    # the stack is built a piece at a time, claims, acquisition, onerous loss,
    # and named service expenses; the unwind of discount is then pulled out of
    # it to stand apart, and sent to finance
    y = base
    tops = []
    for n, (name, h) in enumerate(pieces):
        with f.phase(1 + n), f.motion("U", dur=0.6):
            f.rect(x, y - h, w, h, fill=INK)
        tops.append((name, y - h, h))
        y -= h
    for n, (_, t, _) in enumerate(tops[:-1]):
        with f.phase(2 + n):
            knockout_lines(f, ys=[t], box=(x, 0, x + w, 0), width=3)
    with f.phase(1):
        label(f, x + w / 2, base - 170 / 2 + 6, "claims", on_ink=True, size=13)
    with f.phase(2):
        label(f, x + w / 2, base - 170 - 28 + 6, "acquisition", on_ink=True, size=11)
    with f.phase(3):
        label(f, x + w + 10, y + 13 + 6, "onerous loss", anchor="start", size=11)
        f.beat(0.2)
        label(f, x + w / 2, y - 12, "service expenses", size=12)
    # kept out: the unwind of discount
    ux, uw, uh = 236, 72, 52
    with f.phase(4):
        with f.motion("M", x=(x + w / 2) - (ux + uw / 2), dur=1.3):
            _box(f, ux, base - uh, uw, uh, "hatch")
        label(f, ux + uw / 2, base - uh - 12, "unwind", size=12)
    baseline(f, x - 14, ux + uw + 14, base)
    with f.phase(4):
        label(f, ux + uw / 2, base + 24, "to finance", size=12, bold=False)
    return f


@mass("Insurance Service Result", "The running insurer's $420M of insurance revenue "
      "as an outline bar beside its costs, $370M of service expenses and $12M of net "
      "reinsurance expense hatched; the $38M of revenue standing above the costs is "
      "the insurance service result, solid")
def insurance_service_result():
    f = vcard()
    k, base, w = 0.6, 352, 84
    xr, xc = 88, 196
    rt = base - REVENUE * k
    ct = base - (SVC_EXP + NET_REINS) * k
    et = base - SVC_EXP * k
    # revenue rises whole, 420; the costs are stacked beside it, 370 and then
    # 12; their level is carried across to the revenue, and what stands above
    # it is the result, 38
    with f.phase(1), f.together():
        with f.motion("M", sy=0, dur=0.9):
            _box(f, xr, ct, w, base - ct, "out")
        with f.motion("M", sy=0, y=base - ct, dur=0.9):
            f.rect(xr, rt, w, ct - rt, fill=INK)
    with f.phase(2), f.motion("U", dur=0.7, gap=0.5):
        _box(f, xc, et, w, base - et, "hatch")
    with f.phase(3), f.motion("U", dur=0.5):
        _box(f, xc, ct, w, et - ct, "hatch")
    with f.phase(4), f.motion("L", dur=0.6):
        f.line(xr + w, ct, xc, ct, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
    with f.together():
        baseline(f, xr - 14, xc + w + 14, base)
    with f.phase(1):
        label(f, xr + w / 2, rt - 12, "420", size=13)
    with f.phase(4):
        label(f, xr - 10, (rt + ct) / 2 - 4, "ISR", anchor="end", size=12)
        with f.emph():
            label(f, xr - 10, (rt + ct) / 2 + 14, "38", anchor="end", size=12)
    with f.phase(3):
        label(f, xc + w + 8, ct + 4, "−12", anchor="start", size=11)
    with f.phase(2):
        label(f, xc + w + 8, (et + base) / 2 + 6, "−370", anchor="start", size=13)
    with f.together():
        label(f, xr + w / 2, base + 24, "revenue", size=12)
        label(f, xc + w / 2, base + 24, "costs", size=12)
    return f


@mass("Insurance Finance Income or Expenses", "The liability as a row of outline bars, "
      "period by period, each period's growth stacked on it solid: a small step each "
      "period from the unwind of discount, and one large step when interest rates fall")
def insurance_finance_income_or_expenses():
    f = vcard()
    vals = [420, 431, 443, 500, 512, 525]
    base, lo, k = 340, 380, 1.55
    w, x0, step = 34, 46, 50

    def py(v):
        return base - (v - lo) * k

    # each period the last period's liability is carried across and that
    # period's growth is stacked on it: a small step for the unwind, twice,
    # then the one large step when rates fall, then small steps again
    for t, v in enumerate(vals):
        x = x0 + t * step
        prev = vals[t - 1] if t else v
        with f.phase((0, 1, 2, 3, 4, 4)[t]):
            if t:
                f.beat(0.15)
            with f.motion("M" if t else "D", x=-step if t else 0, dur=0.5, gap=0.4):
                _box(f, x, py(prev), w, base - py(prev), "out")
            if t:
                with f.motion("U", dur=0.9 if t == 3 else 0.5):
                    f.rect(x, py(v), w, py(prev) - py(v), fill=INK)
    # the rate fall in period 3, cut from that period's unwind
    x3 = x0 + 3 * step
    with f.phase(3):
        knockout_lines(f, ys=[py(443 + 12)], box=(x3, 0, x3 + w, 0), width=3)
    with f.together():
        baseline(f, x0 - 12, x0 + 5 * step + w + 12, base)
    with f.phase(1), f.together():
        label(f, x0 + step + w / 2, py(431) - 30, "unwind", size=12)
        f.line(x0 + step + w / 2, py(431) - 22, x0 + step + w / 2, py(431) - 6, cls="",
               stroke=INK, stroke_width="2")
    with f.phase(3), f.emph():
        label(f, x3 + w / 2, py(500) - 14, "rates fall", size=12)
    with f.together():
        label(f, BCX, base + 24, "liability by period", size=11, bold=False)
    return f


@mass("Other Comprehensive Income Option", "One period's insurance finance expense as "
      "a bar cut in two: the systematic amount at the locked-in rate stays in profit "
      "or loss, solid, while the effect of the rate change is lifted out, at the "
      "same height, into OCI, leaving a dashed gap")
def other_comprehensive_income_option():
    f = vcard()
    base, w, xa, xb = 340, 84, 96, 226
    total, locked = 230, 124
    yt, yl = base - total, base - locked
    # the period's finance expense, bracketed whole; the locked-in part stays in
    # profit or loss; the rate-change part starts on top of it and is carried
    # across, at its own height, into OCI, leaving the gap behind
    with f.phase(2), f.motion("U", dur=0.7):
        f.rect(xa, yl, w, locked, fill=INK)
    with f.together():
        with f.phase(3), f.motion("F", dur=1.4):
            _box(f, xa, yt, w, yl - yt, "dash")
        with f.phase(3), f.motion("M", x=xa - xb, dur=1.5):
            f.rect(xb, yt, w, yl - yt, fill=INK)
        with f.phase(4):
            f.line(xb + w / 2, yl, xb + w / 2, base, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="5 4")
        with f.phase(3):
            f.arrow(xa + w + 6, (yt + yl) / 2, xb - 8, (yt + yl) / 2, colour=INK, width=2)
    with f.together():
        baseline(f, xa - 14, xb + w + 14, base)
    with f.phase(2):
        label(f, xa + w / 2, (yl + base) / 2 - 4, "locked-in", on_ink=True, size=11)
        label(f, xa + w / 2, (yl + base) / 2 + 14, "rate", on_ink=True, size=11)
    with f.phase(4):
        label(f, xb + w / 2, (yt + yl) / 2 - 4, "rate", on_ink=True, size=11)
        label(f, xb + w / 2, (yt + yl) / 2 + 14, "change", on_ink=True, size=11)
    with f.phase(1):
        _bracket(f, xa - 10, yt, base, side=-1)
        label(f, xa - 18, (yt + base) / 2 + 6, "IFIE", anchor="end", size=12)
    with f.together():
        label(f, xa + w / 2, base + 24, "profit", size=12)
        label(f, xb + w / 2, base + 24, "OCI", size=12)
    return f


@mass("Transition to IFRS 17", "Three bars running back from the transition date: "
      "full retrospective solid all the way to inception, modified retrospective "
      "solid only for the recent years with the early ones a dashed approximation, "
      "and fair value a single block at transition; the second and third are "
      "reached only if the first is impracticable")
def transition_to_ifrs_17():
    f = vcard()
    xi, xt, xm = 44, 272, 160
    yax, h = 352, 30
    with f.together():
        baseline(f, xi - 10, xt + 18, yax)
        for x, t in ((xi, "inception"), (xt, "transition")):
            f.line(x, yax, x, yax + 7, cls="", stroke=INK, stroke_width="2")
            label(f, x, yax + 26, t, size=11, bold=False, anchor="start" if x == xi else "middle")
        f.line(xt, 92, xt, yax, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
    yf, ym, yv = 112, 210, 296
    # each approach reaches back from the transition date: the full one all the
    # way to inception; only if that is impracticable, the modified one, exact
    # for the recent years and approximate before, or fair value, which does not
    # look back at all
    with f.phase(1), f.motion("L", dur=1.3):
        f.rect(xi, yf, xt - xi, h, fill=INK)
    with f.phase(4):
        with f.motion("F"):
            f.rect(xi, ym, xm - xi - 4, h, fill="none", stroke=INK, stroke_width="2",
                   stroke_dasharray="5 4")
    with f.phase(3), f.motion("L", dur=0.8):
        f.rect(xm, ym, xt - xm, h, fill=INK)
    with f.phase(5), f.motion("L", dur=0.4):
        f.rect(xt - 30, yv, 30, h, fill=INK)
    for ph, (y, t) in zip((1, 3, 5), ((yf, "full retrospective"), (ym, "modified"),
                                      (yv, "fair value"))):
        with f.phase(ph):
            label(f, xt - 8, y - 10, t, anchor="end", size=12)
    # the fallback from the first to either of the others
    xc = 312
    with f.phase(2), f.motion("D", dur=0.9):
        f.path(f"M{xt + 4:.1f},{yf + h / 2:.1f} H{xc:.1f} V{yv + h / 2:.1f}", cls="",
               fill="none", stroke=INK, stroke_width="2")
    with f.phase(2):
        f.arrow(xc, ym + h / 2, xt + 10, ym + h / 2, colour=INK, width=2)
        f.arrow(xc, yv + h / 2, xt + 10, yv + h / 2, colour=INK, width=2)
        label(f, xt - 8, 164, "if impracticable", anchor="end", size=11)
    return f


@mass("Reinsurance Contract Liabilities", "A cedant ceding to a reinsurer, each "
      "carrying the same liability stack of LRC over LIC, the LIC's reported claims "
      "solid and IBNR hatched; the reinsurer's IBNR share is larger because its "
      "claims are reported later")
def reinsurance_contract_liabilities():
    f = vcard()
    xa, xb, ty = 110, 254, 112
    # the cedant and its liability, built from the bottom: reported claims,
    # IBNR, the LRC over them; it cedes to the reinsurer, whose stack is built
    # the same way and stops reported sooner, so more of its LIC is IBNR
    tower(f, xa, ty, 64, solid=False)
    with f.phase(2):
        tower(f, xb, ty, 64)
    label(f, xa, ty + 52, "cedant", size=12)
    with f.phase(2):
        label(f, xb, ty + 52, "reinsurer", size=12)
        f.arrow(xa + 28, ty, xb - 28, ty, colour=INK, width=2)
        label(f, (xa + xb) / 2, ty - 12, "cedes", size=11)
    base, lrc, lic, w = 382, 52, 124, 64
    for ph, (cx, rep) in ((1, (xa, 92)), (3, (xb, 46))):
        x = cx - w / 2
        with f.phase(ph), f.motion("U", dur=0.6, gap=0.45):
            f.rect(x, base - rep, w, rep, fill=INK)
            _box(f, x, base - lic, w, lic - rep, "hatch")
        with f.phase(ph):
            _box(f, x, base - lic - lrc, w, lrc, "out")
    with f.phase(1):
        label(f, xa - w / 2 - 8, base - lic - lrc / 2 + 6, "LRC", anchor="end", size=12)
        label(f, xa - w / 2 - 8, base - lic / 2 + 6, "LIC", anchor="end", size=12)
    with f.phase(4), f.emph():
        label(f, xb + w / 2 + 8, base - (lic + 46) / 2 + 6, "IBNR", anchor="start", size=11)
    return f


@mass("Margin for Adverse Deviations", "Two liability bars on one baseline with the "
      "same best estimate outlined: the old Canadian one topped by three prescribed "
      "margins, claims, reinsurance and interest, as solid pieces, and the IFRS 17 "
      "one topped by a single risk adjustment that replaces them")
def margin_for_adverse_deviations():
    f = vcard()
    base, be, w = 350, 160, 80
    xo, xn = 124, 236
    # the same best estimate under both; the old basis stacks three prescribed
    # margins on it, one at a time; their height is carried across, and the one
    # risk adjustment that replaces them slides over from them as a single block
    with f.phase(1), f.together():
        for x in (xo, xn):
            _box(f, x, base - be, w, be, "out")
            label(f, x + w / 2, base - be / 2 - 4, "best", size=12)
            label(f, x + w / 2, base - be / 2 + 14, "estimate", size=12)
    y = base - be
    cuts = []
    with f.phase(2):
        for name, h in (("interest", 24), ("reinsurance", 20), ("claims", 28)):
            f.beat(0.25)
            with f.motion("U", dur=0.45):
                f.rect(xo, y - h, w, h, fill=INK)
            label(f, xo - 8, y - h / 2 + 5, name, anchor="end", size=11)
            y -= h
            cuts.append(y)
        knockout_lines(f, ys=cuts[:-1], box=(xo, 0, xo + w, 0), width=3)
    ra = base - be - y
    with f.phase(4), f.motion("M", x=xo - xn, dur=1.3):
        f.rect(xn, y, w, ra, fill=INK)
    with f.phase(4), f.emph():
        label(f, xn + w / 2, y + ra / 2 + 6, "RA", on_ink=True, size=15)
    with f.phase(3), f.motion("R", dur=0.6):
        f.line(xo + w, y, xn, y, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
    with f.phase(2):
        label(f, xo + w / 2, y - 12, "MfADs", size=12)
    with f.together():
        baseline(f, xo - 14, xn + w + 14, base)
        label(f, xo + w / 2, base + 24, "old", size=12)
        label(f, xn + w / 2, base + 24, "IFRS 17", size=12)
    return f


def _dashed_shield(f, cx, cy, s):
    hw = 0.4 * s
    f.path(f"M{cx:.1f},{cy - 0.5 * s:.1f} L{cx + hw:.1f},{cy - 0.36 * s:.1f} V{cy - 0.02 * s:.1f} "
           f"Q{cx + hw:.1f},{cy + 0.34 * s:.1f} {cx:.1f},{cy + 0.5 * s:.1f} "
           f"Q{cx - hw:.1f},{cy + 0.34 * s:.1f} {cx - hw:.1f},{cy - 0.02 * s:.1f} "
           f"V{cy - 0.36 * s:.1f} Z", cls="", fill="none", stroke=INK,
           stroke_width="2.5", stroke_dasharray="6 4")


@mass("Reinsurance Accounting", "A reinsurance contract forking on whether it "
      "transfers significant insurance risk: yes leads to a solid shield, "
      "reinsurance accounting, and no to a dashed one, a deposit with no cover")
def reinsurance_accounting():
    f = vcard()
    # the contract, then the one question asked of it; yes leads to cover and
    # reinsurance accounting, no to a deposit, the shield only a dashed outline
    document(f, BCX, 120, 70)
    with f.phase(1):
        label(f, BCX, 182, "significant risk?", size=13)
    xl, xr = 96, 264
    with f.phase(2):
        f.arrow(BCX - 24, 196, xl + 16, 236, colour=INK, width=2)
    with f.phase(3):
        f.arrow(BCX + 24, 196, xr - 16, 236, colour=INK, width=2)
    with f.phase(2):
        label(f, BCX - 50, 206, "yes", anchor="end", size=12)
    with f.phase(3):
        label(f, BCX + 50, 206, "no", anchor="start", size=12)
    with f.phase(2):
        shield(f, xl, 290, 76)
    with f.phase(3), f.motion("F", dur=0.6):
        _dashed_shield(f, xr, 290, 76)
    with f.phase(2):
        label(f, xl, 356, "reinsurance", size=13)
    with f.phase(3):
        label(f, xr, 356, "deposit", size=13)
    return f
