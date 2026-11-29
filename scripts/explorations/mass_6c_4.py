"""Direction A, "Mass": Exam 6C figures, set 4 (programs, risk transfer and the
start of financial reporting).

Conventions in this set:
- the residual-market pages (Residual Market, Facility Association, Risk
  Sharing Pool) share one picture: a row of cars, the three the voluntary
  market writes as outlines inside its frame and the two it declines solid;
  the declined pair goes down to the residual market, and its losses, a hatched
  bar, are cut by voluntary market share (34%, 27%, 22%, 17%, the old Facility
  Association figure's) onto the four member insurers' towers;
- parties are the kit's pictograms, the one the concept is about solid and the
  rest outlined, joined by 2 px ink arrows; a right given up is a dashed arrow;
- the balance-sheet pages use the running insurer: assets $1,240M, liabilities
  $980M, equity $260M, and $158M of capital required at target.
"""
from __future__ import annotations

from mass_kit import (mass, label, hatch, baseline, vcard, knockout_lines,
                      person, building, tower, document, car, shield, INK, SURF,
                      BX0, BY0, BX1, BY1, BCX, BCY)


def _box(f, x, y, w, h, dash=False, rx=0):
    kw = {"stroke_dasharray": "5 4"} if dash else {}
    f.rect(x, y, w, h, rx=rx, fill="none", stroke=INK, stroke_width="2", **kw)


def _bracket(f, x, y0, y1, side=-1, tick=8):
    """A square bracket from y0 to y1 at x, its ticks pointing away from `side`."""
    t = -side * tick
    f.path(f"M{x + t:.1f},{y0:.1f} H{x:.1f} V{y1:.1f} H{x + t:.1f}", cls="",
           fill="none", stroke=INK, stroke_width="2")


def _vlabel(f, x, y, text, size=12, on_ink=False):
    """A label turned to read up the page, centred on (x, y)."""
    f.raw(f'<g transform="rotate(-90 {x:.1f} {y:.1f})">')
    label(f, x, y + 0.36 * size * 1.2, text, size=size, on_ink=on_ink)
    f.raw("</g>")


# ── the residual market: one picture ─────────────────────────────────────────
CAR_Y = 126
VOL_X = (52, 110, 168)           # written by the voluntary market
DEC_X = (252, 310)               # declined
SHARES = (34, 27, 22, 17)        # voluntary market share, %
BAR_X0, BAR_X1 = 40, 320
BAR_Y, BAR_H = 272, 24
TOW_Y = 336


def _risks(f):
    """Five cars: three inside the voluntary market's frame, two declined."""
    _box(f, 24, 98, 172, 56, rx=8)
    for x in VOL_X:
        car(f, x, CAR_Y, 44, solid=False)
    label(f, 110, 86, "voluntary", size=12)
    for x in DEC_X:
        car(f, x, CAR_Y, 44)
    label(f, 281, 86, "declined", size=12)


def _shared_losses(f, top_x, top_y, pct=True):
    """The residual market's losses as one hatched bar cut by market share,
    each piece falling on a member insurer's tower."""
    f.arrow(top_x, top_y, top_x, BAR_Y - 8, colour=INK, width=2)
    total = BAR_X1 - BAR_X0
    f.rect(BAR_X0, BAR_Y, total, BAR_H, fill=hatch(f), stroke=INK, stroke_width="2")
    x, cuts = BAR_X0, []
    for k, s in enumerate(SHARES):
        w = total * s / 100
        cx = x + w / 2
        tower(f, cx, TOW_Y, 52, solid=False)
        if pct:
            label(f, cx, 384, f"{s}%", size=12)
        x += w
        if k < len(SHARES) - 1:
            cuts.append(x)
    for c in cuts:
        f.line(c, BAR_Y, c, BAR_Y + BAR_H, cls="", stroke=INK, stroke_width="3")
    label(f, BAR_X0, BAR_Y - 10, "losses", size=12, anchor="start")


@mass("Residual Market", "Five cars: three written inside the voluntary market's "
      "frame, two declined and sent down to the residual market, a solid disc, whose "
      "losses are a hatched bar cut by market share onto four insurers' towers")
def residual_market():
    f = vcard()
    _risks(f)
    rx, ry = 281, 214
    f.arrow(258, 146, 274, 182, colour=INK, width=2)
    f.arrow(306, 146, 290, 182, colour=INK, width=2)
    f.circle(rx, ry, 28, fill=INK)
    label(f, rx - 42, ry - 2, "residual", size=12, anchor="end")
    label(f, rx - 42, ry + 16, "market", size=12, anchor="end")
    _shared_losses(f, rx, ry + 32, pct=False)
    return f


@mass("Facility Association", "The two cars the voluntary market declines go to the "
      "Facility Association's solid tower, and its losses, a hatched bar, are shared "
      "onto every member insurer's tower by voluntary market share: 34%, 27%, 22%, 17%")
def facility_association():
    f = vcard()
    _risks(f)
    fx, fy = 281, 210
    f.arrow(258, 146, 272, 178, colour=INK, width=2)
    f.arrow(306, 146, 292, 178, colour=INK, width=2)
    tower(f, fx, fy, 56)
    label(f, fx - 30, fy + 6, "FA", size=14, anchor="end")
    _shared_losses(f, fx, fy + 34)
    return f


@mass("Risk Sharing Pool", "A declined car written by an ordinary insurer at its "
      "normal rate, the insurer quietly ceding the policy by a dashed arrow to a solid "
      "pool, whose losses are shared by market share onto every insurer's tower")
def risk_sharing_pool():
    f = vcard()
    _risks(f)
    ix, iy = 281, 210
    f.arrow(258, 146, 272, 178, colour=INK, width=2)
    f.arrow(306, 146, 292, 178, colour=INK, width=2)
    tower(f, ix, iy, 56, solid=False)
    label(f, ix, iy + 46, "insurer", size=11)
    px, py = 120, 210
    f.arrow(ix - 26, iy, px + 34, py, colour=INK, width=2, dash=True)
    label(f, (ix + px) / 2 + 4, iy - 12, "cede", size=12)
    f.circle(px, py, 26, fill=INK)
    label(f, px, py + 5, "pool", size=12, on_ink=True)
    _shared_losses(f, px, py + 30)
    return f


# ── programs ─────────────────────────────────────────────────────────────────

@mass("Workers Compensation Insurance", "The historic bargain: the worker's right to "
      "sue the employer is a dashed arrow crossed out, and the board, funded by the "
      "employer's assessment, pays the worker a no-fault benefit instead")
def workers_compensation_insurance():
    f = vcard()
    wx, ex, y = 72, 288, 128
    person(f, wx, y, 64)
    label(f, wx, y + 52, "worker", size=12)
    tower(f, ex, y, 64, solid=False)
    label(f, ex, y + 52, "employer", size=12)
    f.arrow(wx + 34, y, ex - 30, y, colour=INK, width=2, dash=True)
    for d in (1, -1):
        f.line(BCX - 12, y - 12 * d, BCX + 12, y + 12 * d, cls="", stroke=INK,
               stroke_width="3", stroke_linecap="round")
    label(f, BCX, y - 22, "sue", size=12)
    by = 306
    building(f, BCX, by, 76)
    label(f, BCX, by + 62, "board", size=12)
    f.arrow(ex - 10, y + 74, BCX + 44, by - 30, colour=INK, width=2)
    label(f, 256, 254, "assessment", size=11, anchor="start")
    f.arrow(BCX - 44, by - 30, wx + 10, y + 74, colour=INK, width=2)
    label(f, 104, 254, "benefit", size=11, anchor="end")
    return f


@mass("Meredith Principles", "Workers' compensation as a temple of 1913 on five solid "
      "columns: no-fault, collective liability, security of payment, exclusive "
      "jurisdiction and an independent board")
def meredith_principles():
    f = vcard()
    x0, x1 = 34, 326
    f.polygon([(x0, 136), (BCX, 84), (x1, 136)], fill="none", stroke=INK,
              stroke_width="2", stroke_linejoin="round")
    label(f, BCX, 128, "1913", size=13)
    f.rect(x0, 142, x1 - x0, 12, fill=INK)
    names = ("no-fault", "collective", "security", "exclusive", "independent")
    cw, top, bot = 42, 160, 340
    for i, name in enumerate(names):
        cx = 64 + i * 58
        f.rect(cx - cw / 2, top, cw, bot - top, fill=INK)
        _vlabel(f, cx, (top + bot) / 2, name, size=12, on_ink=True)
    f.rect(x0 - 4, 346, x1 - x0 + 8, 12, fill=INK)
    f.rect(x0 - 12, 364, x1 - x0 + 24, 12, fill=INK)
    return f


@mass("Public Auto Insurance", "Two rows: in BC, Saskatchewan and Manitoba the Crown "
      "insurer covers the driver and the car; in Quebec it covers only the driver's "
      "injury, and a private insurer covers the car")
def public_auto_insurance():
    f = vcard()
    for y, name, quebec in ((150, "BC, SK, MB", False), (306, "QC", True)):
        label(f, 30, y - 52, name, size=13, anchor="start")
        building(f, 66, y, 52)
        label(f, 66, y + 44, "Crown", size=11)
        f.arrow(98, y, 132, y, colour=INK, width=2)
        person(f, 164, y, 50)
        if quebec:
            car(f, 262, y + 2, 64, solid=False)
            tower(f, 318, y - 50, 38, solid=False)
            f.arrow(306, y - 30, 284, y - 18, colour=INK, width=2)
            label(f, 262, y + 44, "private", size=11)
        else:
            car(f, 262, y + 2, 64)
        _box(f, 134, y - 36, 98 if quebec else 172, 72, rx=8)
    return f


@mass("Disaster Financial Assistance Arrangements", "Four columns of a province's "
      "disaster cost, rising in cost per capita: Ottawa's share solid at 0%, 50%, 75% "
      "and 90%, the province's outlined above it")
def dfaa():
    f = vcard()
    base, top = 340, 110
    h = base - top
    xs = [(40, 72), (80, 138), (146, 226), (234, 330)]
    for (a, b), share in zip(xs, (0, 50, 75, 90)):
        f.rect(a, top, b - a, h, fill="none", stroke=INK, stroke_width="2")
        if share:
            sh = h * share / 100
            f.rect(a, base - sh, b - a, sh, fill=INK)
            label(f, (a + b) / 2, base - sh / 2 + 6, f"{share}%", size=13, on_ink=True)
            if share == 90:
                label(f, (a + b) / 2, base - sh / 2 - 16, "Ottawa", size=12, on_ink=True)
        else:
            label(f, (a + b) / 2, base - 10, "0%", size=12)
    baseline(f, 32, 338, base)
    label(f, 280, top - 12, "province", size=12)
    label(f, 186, base + 26, "cost per capita →", size=12)
    return f


@mass("Social Insurance", "Three people from low to high expected cost: each one's own "
      "cost a dashed outline, the social contribution a solid bar that hardly changes, "
      "so the low-cost person pays more than their cost and the high-cost person less")
def social_insurance():
    f = vcard()
    base, k = 300, 20
    for cx, cost, contrib in ((80, 2, 4.4), (180, 5, 5), (280, 8, 5.6)):
        f.rect(cx - 30, base - contrib * k, 34, contrib * k, fill=INK)
        f.rect(cx + 4, base - cost * k, 28, cost * k, fill="none", stroke=INK,
               stroke_width="2", stroke_dasharray="5 4")
        person(f, cx, base + 40, 40, solid=False)
    baseline(f, 34, 330, base)
    label(f, 63, base - 4.4 * k - 12, "pays", size=12)
    label(f, 98, base - 2 * k - 14, "cost", size=12)
    label(f, 80, 386, "low", size=12)
    label(f, 280, 386, "high", size=12)
    return f


@mass("Risk Transfer", "A two-by-two of amount and timing of loss, each transferred or "
      "not: only the square transferring both is solid, reinsurance, and the other "
      "three are deposits")
def risk_transfer():
    f = vcard()
    x0, y0, s, g = 104, 92, 106, 8
    for r, amount in enumerate((True, False)):
        for c, timing in enumerate((False, True)):
            x, y = x0 + c * (s + g), y0 + r * (s + g)
            if amount and timing:
                f.rect(x, y, s, s, fill=INK)
                label(f, x + s / 2, y + s / 2 + 5, "reinsurance", size=12, on_ink=True)
            else:
                f.rect(x, y, s, s, fill="none", stroke=INK, stroke_width="2")
                label(f, x + s / 2, y + s / 2 + 5, "deposit", size=12)
    label(f, x0 - 12, y0 + s / 2 + 5, "yes", size=12, anchor="end")
    label(f, x0 - 12, y0 + s + g + s / 2 + 5, "no", size=12, anchor="end")
    _vlabel(f, 36, y0 + s + g / 2, "amount moved", size=12)
    yb = y0 + 2 * s + g
    label(f, x0 + s / 2, yb + 24, "no", size=12)
    label(f, x0 + s + g + s / 2, yb + 24, "yes", size=12)
    label(f, x0 + s + g / 2, yb + 52, "timing moved", size=12)
    return f


@mass("Adverse Selection", "The insurer charges the $600 average to a pool of low and "
      "high risks; the low risks find it poor value and leave, and the price rises to "
      "the $1,000 the high risks cost")
def adverse_selection():
    f = vcard()
    base, k = 236, 0.13
    for cx, price in ((100, 600), (262, 1000)):
        h = price * k
        f.rect(cx - 30, base - h, 60, h, fill=INK)
        label(f, cx, base - h - 12, f"${price:,}", size=13)
    baseline(f, 30, 330, base)
    label(f, 30, base - 136, "price", size=12, anchor="start")
    f.arrow(146, 200, 214, 200, colour=INK, width=2)
    # the pool: low risks outlined, high risks solid
    py = 300
    for dx in (-54, -18):
        person(f, 100 + dx, py, 42, solid=False)
    for dx in (18, 54):
        person(f, 100 + dx, py, 42)
    label(f, 64, py + 44, "low", size=12)
    label(f, 136, py + 44, "high", size=12)
    for dx in (-18, 18):
        person(f, 262 + dx, py, 42)
    label(f, 262, py + 44, "high only", size=12)
    return f


@mass("Moral Hazard", "The same loss with and without insurance: the uninsured cost an "
      "outline, and the insured cost the same outline with three solid pieces stacked "
      "on it, less care before, more spending after and more billing by providers")
def moral_hazard():
    f = vcard()
    base, w = 344, 72
    ax, bx = 48, 176
    lo = 96
    f.rect(ax, base - lo, w, lo, fill="none", stroke=INK, stroke_width="2")
    f.rect(bx, base - lo, w, lo, fill="none", stroke=INK, stroke_width="2")
    f.line(ax + w, base - lo, bx, base - lo, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    pieces = (("ex ante", 28), ("ex post", 42), ("provider", 56))
    y = base - lo
    top = y - sum(h for _, h in pieces)
    f.rect(bx, top, w, y - top, fill=INK)
    cuts = []
    for name, h in pieces:
        label(f, bx + w + 10, y - h / 2 + 5, name, size=12, anchor="start")
        y -= h
        cuts.append(y)
    knockout_lines(f, ys=cuts[:-1], box=(bx, top, bx + w, base - lo), width=3)
    baseline(f, 34, 330, base)
    label(f, ax + w / 2, base + 24, "uninsured", size=12)
    label(f, bx + w / 2, base + 24, "insured", size=12)
    shield(f, bx + w / 2, top - 30, 40, solid=False)
    return f


# ── financial reporting ──────────────────────────────────────────────────────
ASSETS, LIABS, EQUITY, REQUIRED = 1240, 980, 260, 158
FS_BASE = 352
FS_K = 250 / ASSETS


@mass("Solvency", "The running insurer's assets, $1,240M, a solid bar standing taller "
      "than its $980M of liabilities, clearing the dashed line where liabilities plus "
      "the $158M of required capital reach")
def solvency():
    f = vcard()
    base, k = FS_BASE, FS_K
    ax, lx, w = 46, 168, 96
    f.rect(ax, base - ASSETS * k, w, ASSETS * k, fill=INK)
    label(f, ax + w / 2, base - ASSETS * k / 2 - 4, "assets", size=13, on_ink=True)
    label(f, ax + w / 2, base - ASSETS * k / 2 + 16, "1,240", size=13, on_ink=True)
    f.rect(lx, base - LIABS * k, w, LIABS * k, fill="none", stroke=INK, stroke_width="2")
    label(f, lx + w / 2, base - LIABS * k / 2 - 4, "liabilities", size=13)
    label(f, lx + w / 2, base - LIABS * k / 2 + 16, "980", size=13)
    yr = base - (LIABS + REQUIRED) * k
    f.rect(lx, yr, w, REQUIRED * k, fill="none", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    label(f, lx + w / 2, yr + REQUIRED * k / 2 + 5, "+158", size=12)
    f.line(ax + w, yr, lx, yr, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    label(f, lx + w + 8, yr + REQUIRED * k / 2 + 5, "required", size=11, anchor="start")
    baseline(f, 40, 320, base)
    return f


@mass("Canadian Annual Return", "Three insurers each filing the same standardised "
      "return to OSFI: three identical documents on the way up, so the numbers line "
      "up side by side")
def canadian_annual_return():
    f = vcard()
    building(f, BCX, 112, 70)
    label(f, BCX + 46, 118, "OSFI", size=13, anchor="start")
    for x in (72, BCX, 288):
        document(f, x, 232, 54)
        tower(f, x, 334, 56, solid=False)
        f.arrow(x, 302, x, 266, colour=INK, width=2)
        x_to = BCX + (x - BCX) * 0.22
        f.arrow(x + (BCX - x) * 0.08, 200, x_to, 156, colour=INK, width=2)
    label(f, 318, 238, "return", size=11, anchor="start")
    label(f, BCX, 386, "insurers", size=12)
    return f


@mass("Appointed Actuary", "Inside the insurer's frame the board appoints the Appointed "
      "Actuary, solid, who reports the valuation back to it; an arrow carries the "
      "actuary's escalation outside the company to OSFI")
def appointed_actuary():
    f = vcard()
    _box(f, 26, 80, 196, 296, rx=12)
    label(f, 40, 102, "insurer", size=12, anchor="start")
    for x in (94, 124, 154):
        person(f, x, 148, 34, solid=False)
    label(f, 124, 190, "board", size=12)
    f.arrow(104, 202, 104, 254, colour=INK, width=2)
    label(f, 94, 234, "appoints", size=11, anchor="end")
    f.arrow(144, 254, 144, 202, colour=INK, width=2, dash=True)
    label(f, 154, 234, "reports", size=11, anchor="start")
    person(f, 124, 294, 56)
    label(f, 124, 348, "AA", size=13)
    document(f, 62, 300, 38, solid=False)
    building(f, 292, 196, 60, solid=False)
    label(f, 292, 244, "OSFI", size=13)
    f.arrow(156, 286, 264, 226, colour=INK, width=2)
    label(f, 232, 290, "escalates", size=12, anchor="start")
    return f


@mass("Insurance Companies Act", "The Act as a solid statute branching into the "
      "Appointed Actuary's footing: the board's appointment (s. 357), the valuation "
      "(s. 365), immunity (s. 361) and adequate capital (s. 515)")
def insurance_companies_act():
    f = vcard()
    document(f, BCX, 120, 74)
    label(f, BCX + 38, 128, "ICA", size=14, anchor="start")
    parts = ((58, "board", "s. 357"), (138, "valuation", "s. 365"),
             (222, "immunity", "s. 361"), (302, "capital", "s. 515"))
    for x, name, sec in parts:
        f.arrow(BCX + (x - BCX) * 0.2, 162, x, 252, colour=INK, width=2)
        label(f, x, 340, name, size=12)
        label(f, x, 362, sec, size=11, bold=False)
    for dx in (-14, 0, 14):
        person(f, 58 + dx, 292, 28, solid=False)
    document(f, 138, 294, 48, solid=False)
    shield(f, 222, 294, 50, solid=False)
    f.rect(284, 276, 36, 36, fill="none", stroke=INK, stroke_width="2")
    return f


@mass("Financial Position", "The running insurer's balance sheet as two columns of "
      "equal height: $1,240M of assets, solid, against $980M of liabilities outlined "
      "with $260M of equity solid on top")
def financial_position():
    f = vcard()
    base, k = FS_BASE, FS_K
    ax, rx, w = 58, 206, 100
    top = base - ASSETS * k
    f.rect(ax, top, w, ASSETS * k, fill=INK)
    label(f, ax + w / 2, (top + base) / 2 - 4, "assets", size=13, on_ink=True)
    label(f, ax + w / 2, (top + base) / 2 + 16, "1,240", size=13, on_ink=True)
    ye = base - LIABS * k
    f.rect(rx, ye, w, LIABS * k, fill="none", stroke=INK, stroke_width="2")
    label(f, rx + w / 2, (ye + base) / 2 - 4, "liabilities", size=13)
    label(f, rx + w / 2, (ye + base) / 2 + 16, "980", size=13)
    f.rect(rx, top, w, ye - top, fill=INK)
    label(f, rx + w / 2, (top + ye) / 2 - 4, "equity", size=13, on_ink=True)
    label(f, rx + w / 2, (top + ye) / 2 + 16, "260", size=13, on_ink=True)
    label(f, (ax + w + rx) / 2, (top + base) / 2 + 8, "=", size=20)
    f.line(ax, top - 12, rx + w, top - 12, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    baseline(f, 40, 320, base)
    return f
