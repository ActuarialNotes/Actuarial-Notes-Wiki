"""Direction A, "Mass": Exam 6C figures, set 5 (the statements and the start of
IFRS 17).

Conventions in this set:
- the statement pages are waterfalls of the running insurer's figures ($M): what
  adds is a solid bar, what is taken off a hatched one, the total the waterfall
  lands on solid and standing on the baseline, an opening balance an outline;
- the IFRS 17 measurement pages draw a liability as one bar built from its
  pieces, cut apart in the ground's colour: present value, risk adjustment and
  CSM, the piece a page is about solid and the rest outlined. The GMM pages use
  the running GMM group (PV 44, RA 5, CSM 11 of a 60 premium) at one scale, 4 px
  per $M; the LRC page the running PAA book; the LIC and the LRC/LIC split the
  running insurer's 640 of contract liabilities (LRC 190, LIC 450 = 420 + 30);
- a ratio against a threshold is a bar against a dashed line;
- parties are the kit's pictograms (building, document).
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, vcard, knockout_lines,
                      building, document, INK, SURF,
                      BX0, BY0, BX1, BY1, BCX, BCY)


# ── the running insurer's statements ($M) ────────────────────────────────────
ISR, NET_FIN, OTHER, TAX_RATE = 38.0, 22.0, -6.0, 0.27
PRE_TAX = ISR + NET_FIN + OTHER                      # 54
TAX = PRE_TAX * TAX_RATE                             # 14.6
NET_INCOME = PRE_TAX - TAX                           # 39.4
OCI = -14.0
COMP_INCOME = NET_INCOME + OCI                       # 25.4
EQUITY = 260.0
DIVIDENDS = 10.4
OPENING = EQUITY - COMP_INCOME + DIVIDENDS           # 245
ICL, LRC_CO, LIC_CO = 640.0, 190.0, 450.0
LIC_FCF, LIC_RA, LIC_UNDISC = 420.0, 30.0, 486.0

# ── the running PAA book ($M) ────────────────────────────────────────────────
PAA_UNEARNED, PAA_ACQ = 12.0, 2.4                    # half of 24 and of 4.8
PAA_LRC = PAA_UNEARNED - PAA_ACQ                     # 9.6
PAA_FCF = 11.5
PAA_LOSS = PAA_FCF - PAA_LRC                         # 1.9

# ── the running GMM group ($M) ───────────────────────────────────────────────
GMM_PREM, GMM_OUT, GMM_RA = 60.0, 44.0, 5.0
CSM0 = GMM_PREM - GMM_OUT - GMM_RA                   # 11
CU = [0.40, 0.35, 0.25]


def _bracket(f, x, y0, y1, side=-1, tick=8):
    """A square bracket from y0 to y1 at x, its ticks pointing away from `side`."""
    t = -side * tick
    f.path(f"M{x + t:.1f},{y0:.1f} H{x:.1f} V{y1:.1f} H{x + t:.1f}", cls="",
           fill="none", stroke=INK, stroke_width="2")


def _hbracket(f, x0, x1, y, down=True, tick=8):
    """A bracket over (or under) x0..x1 at y, its ticks pointing to the bar."""
    t = tick if down else -tick
    f.path(f"M{x0:.1f},{y + t:.1f} V{y:.1f} H{x1:.1f} V{y + t:.1f}", cls="",
           fill="none", stroke=INK, stroke_width="2")


def _break(f, x0, x1, y):
    """Two slashes in the ground's colour across a bar: its foot is not to scale."""
    for dy in (0, 8):
        f.line(x0 - 4, y + dy + 5, x1 + 4, y + dy - 5, cls="", stroke=SURF,
               stroke_width="3.5")


def _waterfall(f, items, base, scale, x0=BX0 + 18, x1=BX1 - 18, frac=0.66,
               lo=0.0, size=11):
    """A running-total waterfall. `items` is (name, delta, value text); a delta
    of None is the running total standing on the baseline (solid), an
    ("open", v) item an opening balance (outline). Adds are solid, deductions
    hatched. `lo` is where the scale starts (a broken axis when above 0)."""
    n = len(items)
    slot = (x1 - x0) / n
    bw = slot * frac
    running = 0.0

    def y(v):
        return base - (v - lo) * scale

    for i, (name, delta, text) in enumerate(items):
        cx = x0 + slot * (i + 0.5)
        if isinstance(delta, tuple):                   # an opening balance
            running = delta[1]
            f.rect(cx - bw / 2, y(running), bw, base - y(running), fill="none",
                   stroke=INK, stroke_width="2")
            top = y(running)
            if lo:
                _break(f, cx - bw / 2, cx + bw / 2, base - 22)
        elif delta is None:                            # the total
            f.rect(cx - bw / 2, y(running), bw, base - y(running), fill=INK)
            top = y(running)
            if lo:
                _break(f, cx - bw / 2, cx + bw / 2, base - 22)
        else:
            a, b = running, running + delta
            running = b
            top = y(max(a, b))
            if delta >= 0:
                f.rect(cx - bw / 2, top, bw, y(min(a, b)) - top, fill=INK)
            else:
                f.rect(cx - bw / 2, top, bw, y(min(a, b)) - top, fill=hatch(f),
                       stroke=INK, stroke_width="2")
        label(f, cx, top - 10, text, size=12)
        label(f, cx, base + 24, name, size=size)
    baseline(f, x0 - 6, x1 + 6, base)


# ── the statements ───────────────────────────────────────────────────────────

@mass("Net Income", "The running insurer's net income as a waterfall: the $38M "
      "insurance service result and the $22M net financial result stacked as solid "
      "steps, $6M of other expenses and $15M of tax taken off as hatched ones, "
      "landing on $39M of net income")
def net_income():
    f = vcard()
    _waterfall(f, [("service", ISR, "+38"), ("financial", NET_FIN, "+22"),
                   ("other", OTHER, "−6"), ("tax", -TAX, "−15"),
                   ("net", None, "39")],
               base=346, scale=3.9, x0=BX0 + 8, x1=BX1 - 8, frac=0.62, size=10.5)
    return f


@mass("Comprehensive Income", "The running insurer's $39M of net income as a solid "
      "bar, $14M of other comprehensive income taken off it as a hatched step, "
      "landing on $25M of comprehensive income")
def comprehensive_income():
    f = vcard()
    _waterfall(f, [("net income", NET_INCOME, "39"), ("OCI", OCI, "−14"),
                   ("comprehensive", None, "25")],
               base=340, scale=5.6, frac=0.56, size=12)
    return f


@mass("Statement of Changes in Equity", "The running insurer's equity on a broken "
      "scale: $245M opening as an outline, $39M of net income added solid, $14M of "
      "OCI and $10M of dividends taken off hatched, to $260M closing as a solid bar")
def statement_of_changes_in_equity():
    f = vcard()
    _waterfall(f, [("open", ("open", OPENING), "245"), ("net inc.", NET_INCOME, "+39"),
                   ("OCI", OCI, "−14"), ("dividends", -DIVIDENDS, "−10"),
                   ("close", None, "260")],
               base=346, scale=2.6, lo=190, x0=BX0 + 8, x1=BX1 - 8, frac=0.62,
               size=10.5)
    return f


@mass("Quarterly Return", "The MCT ratio as five bars against the dashed 150% "
      "target: the two annual returns as outlines at 168% and 118%, and the three "
      "quarterly returns between them solid, catching the fall through the target")
def quarterly_return():
    f = vcard()
    base, k = 322, 1.32
    vals = [168, 160, 149, 133, 118]
    months = ["Dec", "Mar", "Jun", "Sep", "Dec"]
    x0, x1 = BX0 + 22, BX1 - 22
    slot = (x1 - x0) / 5
    bw = 38
    xs = [x0 + slot * (i + 0.5) for i in range(5)]
    for i, (x, v) in enumerate(zip(xs, vals)):
        h = v * k
        if i in (0, 4):
            f.rect(x - bw / 2, base - h, bw, h, fill="none", stroke=INK,
                   stroke_width="2")
        else:
            f.rect(x - bw / 2, base - h, bw, h, fill=INK)
        label(f, x, base - h - 10, f"{v}%", size=11)
        label(f, x, base + 22, months[i], size=11, bold=False)
    yt = base - 150 * k
    f.line(x0 - 8, yt, x1 + 8, yt, cls="", stroke=INK, stroke_width="2.5",
           stroke_dasharray="7 5")
    knockout_lines(f, ys=[yt], box=(xs[1] - bw / 2, 0, xs[1] + bw / 2, 0),
                   width=0)  # keep the line visible across the solid bars
    for x in xs[1:4]:
        f.line(x - bw / 2, yt, x + bw / 2, yt, cls="", stroke=SURF,
               stroke_width="2.5", stroke_dasharray="7 5")
    label(f, x1 + 8, yt - 10, "target 150%", anchor="end", size=11)
    _hbracket(f, xs[1] - bw / 2, xs[3] + bw / 2, base + 34, down=False)
    label(f, xs[2], base + 58, "quarterly", size=12)
    label(f, xs[0], base + 50, "annual", size=11)
    label(f, xs[4], base + 50, "annual", size=11)
    baseline(f, x0 - 8, x1 + 8, base)
    return f


@mass("Notes to Financial Statements", "Two insurers' liabilities for the same "
      "risk: equal present values as outlines, different risk adjustments as solid "
      "tops, each with the note beside it that says how its risk adjustment was set")
def notes_to_financial_statements():
    f = vcard()
    base, pv = 348, 232
    bw = 70
    for x, name, ra in ((58, "insurer A", 132), (196, "insurer B", 184)):
        f.rect(x, pv, bw, base - pv, fill="none", stroke=INK, stroke_width="2")
        label(f, x + bw / 2, (pv + base) / 2 + 5, "PV", size=13)
        f.rect(x, ra, bw, pv - ra, fill=INK)
        label(f, x + bw / 2, (ra + pv) / 2 + 5, "RA", size=13, on_ink=True)
        label(f, x + bw / 2, base + 24, name, size=11)
        dx = x + bw + 32
        document(f, dx, (ra + pv) / 2, 40)
        f.line(x + bw + 2, (ra + pv) / 2, dx - 16, (ra + pv) / 2, cls="",
               stroke=INK, stroke_width="2")
        label(f, dx, (ra + pv) / 2 - 30, "note", size=11)
    f.line(46, pv, 280, pv, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    label(f, 286, pv + 5, "same", anchor="start", size=11)
    baseline(f, 44, 316, base)
    return f


@mass("MSA Ratios", "Earned premium as one outlined bar of 100%, filled solid with "
      "claims of 64% and expenses of 31% to a 95% combined ratio, the empty 5% at "
      "its top the underwriting profit")
def msa_ratios():
    f = vcard()
    base, full = 356, 260
    x, w = 76, 120
    top = base - full
    yc = base - full * 0.64
    ye = base - full * 0.95
    f.rect(x, ye, w, base - ye, fill=INK)
    knockout_lines(f, ys=[yc], box=(x, 0, x + w, 0), width=3)
    f.rect(x, top, w, full, fill="none", stroke=INK, stroke_width="2.5")
    label(f, x + w / 2, (yc + base) / 2 - 4, "claims", size=13, on_ink=True)
    label(f, x + w / 2, (yc + base) / 2 + 16, "64%", size=13, on_ink=True)
    label(f, x + w / 2, (ye + yc) / 2 - 4, "expenses", size=13, on_ink=True)
    label(f, x + w / 2, (ye + yc) / 2 + 16, "31%", size=13, on_ink=True)
    label(f, x + w / 2, top - 12, "premium 100%", size=12)
    f.line(x + w + 4, (top + ye) / 2, x + w + 22, (top + ye) / 2, cls="",
           stroke=INK, stroke_width="2")
    label(f, x + w + 28, (top + ye) / 2 + 5, "profit 5%", anchor="start", size=12)
    _bracket(f, x + w + 14, ye, base, side=1)
    label(f, x + w + 28, (ye + base) / 2 - 4, "combined", anchor="start", size=12)
    label(f, x + w + 28, (ye + base) / 2 + 16, "95%", anchor="start", size=14)
    return f


@mass("Accepted Actuarial Practice", "Parliament, through s. 365 of the Insurance "
      "Companies Act, pointing at the profession's own stack of sources: the Rules "
      "of Professional Conduct and the Standards of Practice solid as binding, the "
      "educational notes and general practice outlined as guidance")
def accepted_actuarial_practice():
    f = vcard()
    building(f, 62, 196, 58)
    label(f, 62, 250, "Parliament", size=11)
    cx, h, gap = 236, 54, 10
    rows = [("rules", 96, True), ("standards", 136, True),
            ("notes", 172, False), ("practice", 196, False)]
    y0 = 108
    for i, (name, w, binding) in enumerate(rows):
        y = y0 + i * (h + gap)
        if binding:
            f.rect(cx - w / 2, y, w, h, fill=INK)
        else:
            f.rect(cx - w / 2, y, w, h, fill="none", stroke=INK, stroke_width="2")
        label(f, cx, y + h / 2 + 5, name, size=13, on_ink=binding)
    _bracket(f, 128, y0, y0 + 4 * h + 3 * gap, side=-1)
    f.arrow(96, 196, 118, 196, colour=INK, width=2.5)
    label(f, 62, 142, "s. 365", size=12)
    return f


# ── IFRS 17 ─────────────────────────────────────────────────────────────────

@mass("IFRS 17", "A year of coverage on a timeline cut at the reporting date: the "
      "coverage still to come solid as the liability for remaining coverage, and the "
      "claims that occurred before the date carried past it into a solid block, the "
      "liability for incurred claims")
def ifrs_17():
    f = vcard()
    y, xi, xn, xe = 250, 44, 176, 316
    # coverage above the line: given (outline) and still to come (solid)
    f.rect(xi, 156, xn - xi, 64, fill="none", stroke=INK, stroke_width="2")
    label(f, (xi + xn) / 2, 194, "given", size=12)
    f.rect(xn, 156, xe - xn, 64, fill=INK)
    label(f, (xn + xe) / 2, 194, "LRC", size=15, on_ink=True)
    baseline(f, xi - 10, xe + 10, y)
    # claims below it: occurred before the date, unpaid after it
    for x in (72, 108, 144):
        f.circle(x, 300, 9, fill=INK)
    label(f, 108, 336, "claims", size=11)
    f.rect(xn + 16, 280, xe - xn - 16, 42, fill=INK)
    label(f, (xn + 16 + xe) / 2, 307, "LIC", size=15, on_ink=True)
    f.arrow(156, 300, xn + 8, 300, colour=INK, width=2)
    f.line(xn, 124, xn, 352, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="6 4")
    label(f, xn, 112, "now", size=12)
    label(f, xi, y + 22, "issue", size=11, bold=False)
    label(f, xe, y + 22, "expiry", size=11, bold=False)
    return f


@mass("Insurance Contract Liabilities", "The running insurer's $640M of contract "
      "liabilities as one solid bar cut in two: $190M for remaining coverage, fed by "
      "premium, and $450M for incurred claims, fed by claims")
def insurance_contract_liabilities():
    f = vcard()
    x0, x1, y0, h = 40, 320, 168, 80
    split = x0 + (x1 - x0) * LRC_CO / ICL
    f.rect(x0, y0, x1 - x0, h, fill=INK)
    knockout_lines(f, xs=[split], box=(0, y0, 0, y0 + h), width=4)
    _hbracket(f, x0, x1, y0 - 14)
    label(f, (x0 + x1) / 2, y0 - 26, "640", size=15)
    for a, b, name, v in ((x0, split, "LRC", "190"), (split, x1, "LIC", "450")):
        label(f, (a + b) / 2, y0 + h / 2 - 3, name, size=14, on_ink=True)
        label(f, (a + b) / 2, y0 + h / 2 + 19, v, size=13, on_ink=True)
    for a, b, src in ((x0, split, "premium"), (split, x1, "claims")):
        cx = (a + b) / 2
        f.arrow(cx, 316, cx, y0 + h + 10, colour=INK, width=2.5)
        label(f, cx, 340, src, size=13)
    return f


@mass("Liability for Remaining Coverage", "The running PAA book at 31 December: "
      "$12.0M of unearned premium with its $2.4M of acquisition cash flows hatched "
      "off the top, leaving an LRC of $9.6M, which the $1.9M loss component tops up "
      "to the $11.5M of fulfilment cash flows")
def liability_for_remaining_coverage():
    f = vcard()
    base, k, bw = 350, 20.0, 80

    def y(v):
        return base - v * k

    lx, rx = 50, 188
    # unearned premium: what is left of it, with acquisition taken off
    f.rect(lx, y(PAA_LRC), bw, base - y(PAA_LRC), fill="none", stroke=INK,
           stroke_width="2")
    f.rect(lx, y(PAA_UNEARNED), bw, y(PAA_LRC) - y(PAA_UNEARNED), fill=hatch(f),
           stroke=INK, stroke_width="2")
    label(f, lx + bw / 2, y(PAA_UNEARNED) - 10, "12.0", size=12)
    label(f, lx - 6, (y(PAA_LRC) + y(PAA_UNEARNED)) / 2 + 5, "−2.4", anchor="end",
          size=11)
    label(f, lx + bw / 2, (y(PAA_LRC) + base) / 2 + 5, "9.6", size=13)
    label(f, lx + bw / 2, base + 24, "unearned", size=12)
    # the LRC: the same 9.6, topped up by the loss component
    f.rect(rx, y(PAA_FCF), bw, base - y(PAA_FCF), fill=INK)
    knockout_lines(f, ys=[y(PAA_LRC)], box=(rx, 0, rx + bw, 0), width=3)
    label(f, rx + bw / 2, (y(PAA_LRC) + base) / 2 + 5, "9.6", size=13, on_ink=True)
    label(f, rx + bw / 2, (y(PAA_FCF) + y(PAA_LRC)) / 2 + 5, "+1.9", size=12,
          on_ink=True)
    label(f, rx + bw + 8, (y(PAA_FCF) + y(PAA_LRC)) / 2 + 5, "loss", anchor="start",
          size=11)
    f.line(lx + bw + 4, y(PAA_LRC), rx - 4, y(PAA_LRC), cls="", stroke=INK,
           stroke_width="2", stroke_dasharray="5 4")
    f.line(rx - 10, y(PAA_FCF), rx + bw + 14, y(PAA_FCF), cls="", stroke=INK,
           stroke_width="2", stroke_dasharray="5 4")
    label(f, rx + bw / 2, y(PAA_FCF) - 12, "FCF 11.5", size=12)
    label(f, rx + bw / 2, base + 24, "LRC", size=12)
    baseline(f, 36, 316, base)
    return f


@mass("Liability for Incurred Claims", "The running insurer's LIC on a broken "
      "scale: $486M of undiscounted claims with $66M of discount hatched off, then "
      "the LIC as one solid bar of the $420M present value and a $30M risk "
      "adjustment, with an empty dashed slot where a CSM would be")
def liability_for_incurred_claims():
    f = vcard()
    base, k, lo, bw = 352, 1.2, 290, 84

    def y(v):
        return base - (v - lo) * k

    lx, rx = 50, 186
    f.rect(lx, y(LIC_FCF), bw, base - y(LIC_FCF), fill="none", stroke=INK,
           stroke_width="2")
    f.rect(lx, y(LIC_UNDISC), bw, y(LIC_FCF) - y(LIC_UNDISC), fill=hatch(f),
           stroke=INK, stroke_width="2")
    _break(f, lx, lx + bw, base - 22)
    label(f, lx + bw / 2, y(LIC_UNDISC) - 10, "486", size=12)
    label(f, lx - 6, (y(LIC_FCF) + y(LIC_UNDISC)) / 2 + 5, "−66", anchor="end",
          size=11)
    label(f, lx + bw / 2, base + 24, "undiscounted", size=11)
    # the LIC: present value and risk adjustment, and no CSM
    f.rect(rx, y(LIC_FCF + LIC_RA), bw, base - y(LIC_FCF + LIC_RA), fill=INK)
    knockout_lines(f, ys=[y(LIC_FCF)], box=(rx, 0, rx + bw, 0), width=3)
    _break(f, rx, rx + bw, base - 22)
    label(f, rx + bw / 2, (y(LIC_FCF) + base) / 2 - 8, "PV", size=13, on_ink=True)
    label(f, rx + bw / 2, (y(LIC_FCF) + base) / 2 + 12, "420", size=13, on_ink=True)
    label(f, rx + bw / 2, (y(LIC_FCF + LIC_RA) + y(LIC_FCF)) / 2 + 5, "RA 30",
          size=12, on_ink=True)
    top = y(LIC_FCF + LIC_RA)
    f.rect(rx, top - 40, bw, 36, fill="none", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    label(f, rx + bw / 2, top - 17, "no CSM", size=11)
    label(f, rx + bw + 8, top + 18, "450", anchor="start", size=13)
    label(f, rx + bw / 2, base + 24, "LIC", size=12)
    f.line(lx + bw + 4, y(LIC_FCF), rx - 4, y(LIC_FCF), cls="", stroke=INK,
           stroke_width="2", stroke_dasharray="5 4")
    baseline(f, 36, 318, base)
    return f


@mass("Fulfilment Cash Flows", "Five expected future cash flows as outlined bars on "
      "a timeline, carried back by discounting to time zero, where their present "
      "value stands as one solid bar with the risk adjustment stacked on top")
def fulfilment_cash_flows():
    f = vcard()
    base, v, k = 338, 0.88, 0.86
    xs = [148, 184, 220, 256, 292]
    flows = [110, 86, 64, 44, 26]
    pv = sum(h * v ** t for t, h in enumerate(flows, start=1))
    for t, (x, h) in enumerate(zip(xs, flows), start=1):
        f.rect(x - 12, base - h * k, 24, h * k, fill="none", stroke=INK,
               stroke_width="2")
        label(f, x, base + 22, str(t), size=11, bold=False)
    label(f, xs[2], base - flows[0] * k - 14, "expected", size=12)
    ra = 30
    x0, w = 50, 52
    f.rect(x0, base - (pv + ra) * k, w, (pv + ra) * k, fill=INK)
    knockout_lines(f, ys=[base - pv * k], box=(x0, 0, x0 + w, 0), width=3)
    label(f, x0 + w / 2, base - pv * k / 2 + 5, "PV", size=13, on_ink=True)
    label(f, x0 + w / 2, base - pv * k - ra * k / 2 + 5, "RA", size=12, on_ink=True)
    label(f, x0 + w / 2, base - (pv + ra) * k - 12, "FCF", size=13)
    label(f, x0 + w / 2, base + 22, "0", size=11, bold=False)
    f.arrow(132, 250, x0 + w + 10, 250, colour=INK, width=2.5)
    label(f, 118, 238, "× vᵗ", size=13)
    baseline(f, 40, 312, base)
    return f


@mass("Risk Adjustment for Non-Financial Risk", "The distribution of the "
      "liability's outcomes as an outline standing on a baseline, its mean and 75th "
      "percentile marked, the slice between them solid and bracketed as the risk "
      "adjustment")
def risk_adjustment():
    f = vcard()
    base = 318
    sd = 46.0
    mu = 150.0
    p75 = mu + 0.6745 * sd
    peak = 190.0

    def fy(x):
        return base - peak * math.exp(-0.5 * ((x - mu) / sd) ** 2)

    xa, xb = mu - 2.6 * sd, mu + 3.4 * sd
    n = 140
    pts = [(xa + (xb - xa) * i / n, fy(xa + (xb - xa) * i / n)) for i in range(n + 1)]
    # the slice between the mean and the 75th percentile, solid
    sl = [(mu, base)] + [(mu + (p75 - mu) * i / 40, fy(mu + (p75 - mu) * i / 40))
                         for i in range(41)] + [(p75, base)]
    f.polygon(sl, fill=INK, stroke="none")
    f.poly(pts, cls="", fill="none", stroke=INK, stroke_width="2.5",
           stroke_linejoin="round")
    baseline(f, BX0 + 4, BX1 - 4, base)
    f.line(mu, fy(mu) - 4, mu, 104, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    f.line(p75, fy(p75) - 4, p75, 104, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    label(f, mu - 6, 100, "mean", anchor="end", size=12)
    label(f, p75 + 6, 100, "75th", anchor="start", size=12)
    _hbracket(f, mu, p75, base + 14, down=False)
    label(f, (mu + p75) / 2, base + 40, "RA", size=15)
    return f


@mass("IFRS 17 Discount Rates", "The discount rate built two ways: bottom-up, a "
      "risk-free rate with an illiquidity premium stacked on it; top-down, an asset "
      "yield with its credit risk hatched off the top; the two land close but not "
      "on the same level")
def ifrs_17_discount_rates():
    f = vcard()
    base, w = 340, 96
    lx, rx = 72, 196
    # bottom-up
    f.rect(lx, 186, w, base - 186, fill=INK)
    knockout_lines(f, ys=[238], box=(lx, 0, lx + w, 0), width=3)
    label(f, lx + w / 2, 294, "risk-free", size=12, on_ink=True)
    label(f, lx + w / 2, 217, "illiquidity", size=11, on_ink=True)
    f.arrow(52, base - 6, 52, 192, colour=INK, width=2.5)
    # top-down
    f.rect(rx, 176, w, base - 176, fill=INK)
    f.rect(rx, 112, w, 64, fill=hatch(f), stroke=INK, stroke_width="2")
    label(f, rx + w / 2, 264, "asset yield", size=12, on_ink=True)
    label(f, rx + w / 2, 100, "credit risk", size=12)
    f.arrow(312, 116, 312, 170, colour=INK, width=2.5)
    for a, b, yy in ((lx - 4, lx + w + 10, 186), (rx - 10, rx + w + 4, 176)):
        f.line(a, yy, b, yy, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
    baseline(f, 40, 320, base)
    label(f, lx + w / 2, base + 24, "bottom-up", size=12)
    label(f, rx + w / 2, base + 24, "top-down", size=12)
    return f


# ── the GMM group: one bar, PV + RA + CSM ───────────────────────────────────
GK = 4.0          # px per $M


def _gmm_bar(f, x, base, w, solid=("PV", "RA", "CSM")):
    """The running GMM group's 60 as one bar: PV 44, RA 5, CSM 11 from the
    foot up, the pieces in `solid` filled and the rest outlined. Returns the
    y of each piece's (top, bottom)."""
    out = {}
    y = base
    for name, v in (("PV", GMM_OUT), ("RA", GMM_RA), ("CSM", CSM0)):
        h = v * GK
        if name in solid:
            f.rect(x, y - h, w, h, fill=INK)
        else:
            f.rect(x, y - h, w, h, fill="none", stroke=INK, stroke_width="2")
        out[name] = (y - h, y)
        y -= h
    cuts = [out["PV"][0], out["RA"][0]]
    for c in cuts:
        a, b = (c - 1, c + 1)
        if any(n in solid for n in ("PV", "RA", "CSM")):
            knockout_lines(f, ys=[c], box=(x + 1, 0, x + w - 1, 0), width=3)
            f.line(x, c, x + w, c, cls="", stroke=INK, stroke_width="2") \
                if not all(n in solid for n in ("PV", "RA", "CSM")) else None
    return out


@mass("Contractual Service Margin", "The running GMM group's $60M premium as one bar "
      "of $44M outflows and a $5M risk adjustment, outlined, under an $11M CSM, "
      "solid, which is released as profit over three years of coverage: $4.4M, "
      "$3.85M and $2.75M")
def contractual_service_margin():
    f = vcard()
    base, x, w = 350, 44, 84
    y = base
    pieces = {}
    for name, v, solid in (("PV", GMM_OUT, False), ("RA", GMM_RA, False),
                           ("CSM", CSM0, True)):
        h = v * GK
        if solid:
            f.rect(x, y - h, w, h, fill=INK)
        else:
            f.rect(x, y - h, w, h, fill="none", stroke=INK, stroke_width="2")
        pieces[name] = (y - h, y)
        y -= h
    label(f, x + w / 2, sum(pieces["PV"]) / 2 - 4, "outflows", size=12)
    label(f, x + w / 2, sum(pieces["PV"]) / 2 + 16, "44", size=12)
    label(f, x + w / 2, sum(pieces["RA"]) / 2 + 5, "RA 5", size=11)
    label(f, x + w / 2, sum(pieces["CSM"]) / 2 + 6, "CSM 11", size=12, on_ink=True)
    label(f, x + w / 2, y - 12, "premium 60", size=12)
    # the CSM released on coverage units
    rk = 20.0
    xs = [190, 246, 302]
    for k, (cx, share) in enumerate(zip(xs, CU)):
        v = CSM0 * share
        f.rect(cx - 20, base - v * rk, 40, v * rk, fill=INK)
        label(f, cx, base - v * rk - 10, f"{v:.2f}".rstrip("0").rstrip("."), size=12)
        label(f, cx, base + 22, f"yr {k + 1}", size=11, bold=False)
    baseline(f, 166, 326, base)
    f.arrow(x + w + 6, sum(pieces["CSM"]) / 2, 170, 214, colour=INK, width=2.5)
    label(f, 246, 160, "released", size=12)
    return f


@mass("General Measurement Model", "The running GMM group's liability as one solid "
      "bar built from three blocks, cut apart: $44M present value of cash flows, a "
      "$5M risk adjustment and an $11M CSM, with an arrow looping round it to show "
      "all three remeasured every period")
def general_measurement_model():
    f = vcard()
    base, x, w = 352, 70, 104
    y = base
    pieces = {}
    for name, v in (("PV", GMM_OUT), ("RA", GMM_RA), ("CSM", CSM0)):
        h = v * GK
        f.rect(x, y - h, w, h, fill=INK)
        pieces[name] = (y - h, y)
        y -= h
    knockout_lines(f, ys=[pieces["PV"][0], pieces["RA"][0]], box=(x, 0, x + w, 0),
                   width=3)
    label(f, x + w / 2, sum(pieces["PV"]) / 2 - 4, "PV", size=14, on_ink=True)
    label(f, x + w / 2, sum(pieces["PV"]) / 2 + 18, "44", size=14, on_ink=True)
    label(f, x + w / 2, sum(pieces["RA"]) / 2 + 5, "RA 5", size=11, on_ink=True)
    label(f, x + w / 2, sum(pieces["CSM"]) / 2 + 6, "CSM 11", size=13, on_ink=True)
    label(f, x + w / 2, y - 12, "liability 60", size=12)
    # remeasured each period
    top, bot, lx = y + 14, base - 14, x + w + 12
    f.path(f"M{lx},{bot} C{lx + 64},{bot} {lx + 64},{top} {lx + 14},{top}",
           cls="", fill="none", stroke=INK, stroke_width="2.5")
    f.arrow(lx + 16, top, lx + 2, top, colour=INK, width=2.5)
    label(f, 288, (top + bot) / 2 - 4, "remeasured", size=12)
    label(f, 288, (top + bot) / 2 + 16, "each period", size=12)
    return f
