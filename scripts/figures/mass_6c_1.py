"""Direction A, "Mass": Exam 6C figures, set 1 (regulators and rate regulation).

Conventions in this set:
- regulators are the kit's `building`, insurers `tower`, consumers `person`,
  statutes, policies and filings `document`;
- the federal/provincial split is one recurring picture, the top row of the
  card: OSFI as one large building on the left, the provinces as three small
  buildings on the right, both standing on the same line. The side a figure is
  about is solid, the other an outline; OSFI's arrow carries solvency, the
  provinces' arrows carry conduct and rates;
- what has no legal force, or is waiting, is dashed; what is unfair or excess is
  hatched; what is banned is crossed out by a ring and a bar.

Numbers kept from `scripts/figures_exam_6c.py`: the running insurer's assets
$1,240M, liabilities $980M and minimum capital required $105.3M; territory
relativities 1.42 / 1.15 / 0.94 / 0.78; loss ratios 63% / 72% / 66%; UBI premiums
1.00 / 0.86 / 0.72.
"""
from __future__ import annotations

from mass_kit import (mass, label, hatch, baseline, vcard, knockout_lines,
                      person, building, tower, document, house, car,
                      INK, SURF, BX0, BY0, BX1, BY1, BCX, BCY)

# ── the federal/provincial split ─────────────────────────────────────────────
FED_X, PROV_XS = 82, (232, 276, 320)
TOP_GROUND = 160          # the line both sides stand on
FED_S, PROV_S = 64, 34


def _osfi(f, solid=True, name="OSFI"):
    building(f, FED_X, TOP_GROUND - FED_S / 2, FED_S, solid=solid)
    label(f, FED_X, TOP_GROUND + 24, name, size=13)


def _provinces(f, solid=True, name="provinces"):
    for x in PROV_XS:
        building(f, x, TOP_GROUND - PROV_S / 2, PROV_S, solid=solid)
    label(f, PROV_XS[1], TOP_GROUND + 24, name, size=13)


def _ban(f, cx, cy, r):
    """A ring and a bar: banned."""
    f.circle(cx, cy, r, fill="none", stroke=INK, stroke_width="5")
    d = r * 0.707
    f.line(cx - d, cy - d, cx + d, cy + d, cls="", stroke=INK, stroke_width="5")


def _vdash(f, x, y0, y1):
    f.line(x, y0, x, y1, cls="", stroke=INK, stroke_width="2", stroke_dasharray="6 5")


def _hdash(f, x0, x1, y):
    f.line(x0, y, x1, y, cls="", stroke=INK, stroke_width="2", stroke_dasharray="6 5")


# ── law and jurisdiction ─────────────────────────────────────────────────────

@mass("Insurance Legislation", "Four documents stacked from hardest to easiest to "
      "change: a statute and a regulation solid above a dashed line marking law, a "
      "guideline and a bulletin in outline below it, expectations but not law")
def insurance_legislation():
    f = vcard()
    x = 112
    layers = [(110, 56, "statute", True), (184, 48, "regulation", True),
              (270, 44, "guideline", False), (338, 40, "bulletin", False)]
    # the statute, then the regulation made under it: that is the law, and the
    # line is drawn under it; the guideline and the bulletin land below the line
    for y, s, name, solid in layers:
        with f.phase(1 if solid else 3):
            f.beat(0.25)
            document(f, x, y, s, solid=solid)
            label(f, x + 40, y + 6, name, anchor="start", size=13)
    with f.phase(2):
        with f.motion("R", dur=0.7):
            _hdash(f, BX0 + 10, BX1 - 10, 228)
        label(f, BX1 - 14, 218, "law", anchor="end", size=13)
    with f.phase(4), f.emph(1.15):
        label(f, BX1 - 14, 252, "not law", anchor="end", size=13)
    return f


@mass("Insurance Regulation", "One insurer between its two regulators: OSFI's arrow "
      "reaches it for solvency, the provinces' arrow for conduct and rates")
def insurance_regulation():
    f = vcard()
    # one insurer; OSFI reaches it for solvency, then the provinces reach the
    # same insurer for conduct
    with f.phase(1):
        _osfi(f)
    with f.phase(2):
        _provinces(f)
    with f.together():
        tower(f, BCX, 300, 92)
        label(f, BCX, 372, "insurer", size=13)
    with f.phase(1):
        f.beat(0.2)
        with f.motion(None, dur=0.7):
            f.arrow(FED_X + 10, 198, BCX - 40, 262, colour=INK, width=2.5)
        label(f, 82, 252, "solvency", size=12)
    with f.phase(2):
        f.beat(0.2)
        with f.motion(None, dur=0.7):
            f.arrow(PROV_XS[1] - 10, 198, BCX + 40, 262, colour=INK, width=2.5)
        label(f, 278, 252, "conduct", size=12)
    return f


@mass("Federal-Provincial Jurisdiction", "A dashed line splits the card: Parliament "
      "governs the insurer under s. 91, the provinces govern the policy it writes "
      "under s. 92(13)")
def federal_provincial_jurisdiction():
    f = vcard()
    # the line splits the powers; on one side Parliament's head of power comes
    # down on the insurer, on the other the provinces' comes down on the policy
    with f.motion("T", dur=0.7):
        _vdash(f, 168, BY0 + 6, BY1 - 6)
    with f.phase(1):
        _osfi(f, name="Parliament")
    with f.phase(3):
        _provinces(f)
    with f.phase(1):
        f.beat(0.2)
        f.arrow(FED_X, 198, FED_X, 250, colour=INK, width=2.5)
        label(f, FED_X + 10, 230, "s. 91", anchor="start", size=12)
    with f.phase(2):
        tower(f, FED_X, 300, 80)
        label(f, FED_X, 366, "insurer", size=13)
    with f.phase(3):
        f.beat(0.2)
        f.arrow(PROV_XS[1], 198, PROV_XS[1], 250, colour=INK, width=2.5)
        label(f, PROV_XS[1] - 10, 230, "s. 92(13)", anchor="end", size=12)
    with f.phase(4):
        document(f, PROV_XS[1], 300, 68)
        label(f, PROV_XS[1], 366, "policy", size=13)
    return f


# ── the regulators ───────────────────────────────────────────────────────────

@mass("OSFI", "OSFI's building beside a staircase of intervention stages: stage 0, "
      "normal supervision, an empty block, and each stage after it one solid block "
      "higher up to stage 4, non-viability")
def osfi():
    f = vcard()
    c, gap = 44, 6
    x0, base = BX0 + 46, BY1 - 34
    # OSFI starts every insurer at stage 0, normal; each stage after it is
    # built one block higher than the last, up to stage 4, which gets its name
    for stage in range(5):
        x = x0 + stage * (c + gap)
        with f.phase(2 if stage else 1), f.motion("U", dur=0.35, gap=0.1):
            f.beat(0.3)
            for k in range(stage + 1):
                y = base - (k + 1) * (c + gap) + gap
                if stage:
                    f.rect(x, y, c, c, fill=INK)
                else:
                    f.rect(x, y, c, c, fill="none", stroke=INK, stroke_width="2")
        with f.phase(2 if stage else 1):
            label(f, x + c / 2, base + 22, str(stage), size=13)
    top4 = base - 5 * (c + gap) + gap
    with f.phase(3), f.emph(1.15):
        label(f, x0 + 4 * (c + gap) + c / 2, top4 - 10, "non-viable", size=12)
    with f.phase(1):
        label(f, x0 + c / 2, base - c - 14, "normal", size=12)
    with f.together():
        building(f, x0 + 40, 140, 70)
        label(f, x0 + 40, 196, "OSFI", size=14)
    return f


@mass("Superintendent of Insurance", "The provinces' superintendent, solid, licensing "
      "the insurer and the agent and approving the rates; across a dashed line OSFI, "
      "in outline, holds only the capital")
def superintendent_of_insurance():
    f = vcard()
    # the superintendent reaches the insurer, then the agent, then the rates,
    # one at a time; across the line, OSFI is left with the capital alone
    with f.motion("T", dur=0.6):
        _vdash(f, 226, BY0 + 6, BY1 - 6)
    sx = 112
    with f.phase(1):
        building(f, sx, 128, 64)
        label(f, sx, 186, "superintendent", size=13)
    targets = [(48, "insurer"), (112, "agent"), (176, "rates")]
    for k, (x, name) in enumerate(targets):
        with f.phase(2 + k):
            f.arrow(sx + (x - sx) * 0.3, 200, x, 258, colour=INK, width=2)
            f.beat(0.2)
            label(f, x, 362, name, size=12)
    with f.phase(2):
        tower(f, 48, 304, 60)
    with f.phase(3):
        person(f, 112, 304, 60)
    with f.phase(4):
        document(f, 176, 304, 50)
    with f.phase(5):
        building(f, 284, 128, 52, solid=False)
        label(f, 284, 186, "OSFI", size=13)
        f.arrow(284, 200, 284, 262, colour=INK, width=2)
        f.rect(260, 278, 48, 48, fill="none", stroke=INK, stroke_width="2")
        label(f, 284, 362, "capital", size=12)
    return f


@mass("Financial Services Regulatory Authority of Ontario", "An Ontario auto rate "
      "filed, held for months of review at FSRA, approved, and only then used on the "
      "car")
def fsra():
    f = vcard()
    y = 318
    # the rate is filed and goes up to FSRA; the months of review pass along the
    # line; it comes back approved, and only then does it reach the car
    with f.together():
        baseline(f, BX0 + 14, BX1 - 14, y)
    stops = [(66, "file"), (226, "approve"), (296, "use")]
    for k, (x, name) in enumerate(stops):
        with f.phase((1, 3, 4)[k]), f.together():
            f.line(x, y, x, y + 7, cls="", stroke=INK, stroke_width="2")
            label(f, x, y + 26, name, size=12)
    with f.phase(1):
        document(f, 66, 276, 52, solid=False)
    with f.phase(3):
        document(f, 226, 276, 52)
    with f.phase(4), f.emph(1.12):
        car(f, 296, 292, 70)
    with f.together():
        building(f, 146, 132, 78)
        label(f, 146, 194, "FSRA", size=14)
    with f.phase(1):
        f.beat(0.2)
        f.arrow(80, 240, 112, 206, colour=INK, width=2)
    with f.phase(3):
        f.arrow(180, 206, 212, 240, colour=INK, width=2)
    # the wait: a dashed span under the axis from filing to approval
    with f.phase(2):
        with f.motion("R", dur=1.4):
            f.path(f"M66,{y + 40} V{y + 48} H226 V{y + 40}", cls="", fill="none", stroke=INK,
                   stroke_width="2", stroke_dasharray="5 4")
        f.beat(0.5)
        label(f, 146, y + 68, "months", size=12)
    return f


@mass("Autorité des marchés financiers", "One regulator for all of Quebec: the AMF's "
      "building over one solid square cut into its four parts, insurance, securities, "
      "deposits and distribution")
def amf():
    f = vcard()
    # one regulator, one whole financial sector under it; the whole is then cut
    # into its four parts, and each is named in turn
    with f.together():
        building(f, BCX, 112, 64)
        label(f, BCX + 44, 124, "AMF", anchor="start", size=14)
    side = 216
    x0, y0 = BCX - side / 2, 164
    with f.phase(1), f.motion("T", dur=0.8):
        f.rect(x0, y0, side, side, fill=INK)
    with f.phase(2):
        knockout_lines(f, xs=[BCX], ys=[y0 + side / 2], box=(x0, y0, x0 + side, y0 + side),
                       width=6)
    h = side / 2
    with f.phase(3), f.motion("F", gap=0.3):
        for (cx, cy), name in zip(((x0 + h / 2, y0 + h / 2), (x0 + 1.5 * h, y0 + h / 2),
                                   (x0 + h / 2, y0 + 1.5 * h), (x0 + 1.5 * h, y0 + 1.5 * h)),
                                  ("insurance", "securities", "deposits", "distribution")):
            label(f, cx, cy + 5, name, size=11, on_ink=True)
    return f


@mass("Canadian Council of Insurance Regulators", "The council's joint position, in "
      "outline, reaching FSRA, the AMF, BCFSA and Alberta by dashed arrows it cannot "
      "enforce; each regulator binds its own insurers with a solid arrow")
def ccir():
    f = vcard()
    # the regulators come first, one by one; their council's position reaches
    # each by a dashed arrow; it binds only when a regulator carries it down
    with f.phase(2):
        document(f, BCX, 108, 50, solid=False)
        label(f, BCX + 34, 116, "CCIR", anchor="start", size=13)
    regs = [(62, "FSRA"), (141, "AMF"), (220, "BCFSA"), (299, "Alberta")]
    for x, name in regs:
        with f.phase(3):
            f.beat(0.15)
            f.arrow(BCX + (x - BCX) * 0.22, 140, x, 182, colour=INK, width=2, dash=True)
        with f.phase(1):
            f.beat(0.12)
            building(f, x, 210, 46)
            label(f, x, 254, name, size=11)
        with f.phase(4):
            f.beat(0.15)
            f.arrow(x, 264, x, 296, colour=INK, width=2)
            tower(f, x, 332, 46)
    return f


# ── what is regulated ────────────────────────────────────────────────────────

@mass("Solvency Regulation", "The running insurer's balance sheet as two columns: "
      "assets of 1,240 in outline standing taller than liabilities of 980 with the "
      "105 of required capital solid on top, a dashed line level with the assets")
def solvency_regulation():
    f = vcard()
    base = 360
    s = 250 / 1240
    w = 92
    xa, xl = 62, 206
    ta = base - 1240 * s
    # the assets; the liabilities; the required capital stacked on them; then
    # the assets' level is run across, and it clears the stack
    with f.phase(1):
        with f.motion("U", dur=0.7):
            f.rect(xa, ta, w, 1240 * s, fill="none", stroke=INK, stroke_width="2")
        with f.together():
            label(f, xa + w / 2, base - 1240 * s / 2 - 4, "assets", size=13)
            label(f, xa + w / 2, base - 1240 * s / 2 + 16, "1,240", size=13)
    tl = base - 980 * s
    with f.phase(2):
        with f.motion("U", dur=0.7):
            f.rect(xl, tl, w, 980 * s, fill="none", stroke=INK, stroke_width="2")
        with f.together():
            label(f, xl + w / 2, tl + 980 * s / 2 - 4, "liabilities", size=12)
            label(f, xl + w / 2, tl + 980 * s / 2 + 16, "980", size=13)
    rh = 105.3 * s
    with f.phase(3):
        with f.motion("U", dur=0.5):
            f.rect(xl, tl - rh, w, rh, fill=INK)
        label(f, xl + w / 2, tl - rh - 12, "required 105", size=12)
    with f.phase(4), f.motion("R", dur=0.8):
        _hdash(f, xa, xl + w, ta)
    with f.together():
        baseline(f, BX0 + 16, BX1 - 16, base)
    # ≥, drawn: the face's glyph is too small and light at this size
    cx, cy = (xa + w + xl) / 2, base - 130
    with f.phase(5), f.together(), f.motion("F"):
        f.path(f"M{cx - 11},{cy - 14} L{cx + 11},{cy - 4} L{cx - 11},{cy + 6}", cls="",
               fill="none", stroke=INK, stroke_width="4", stroke_linejoin="round",
               stroke_linecap="round")
        f.line(cx - 11, cy + 15, cx + 11, cy + 15, cls="", stroke=INK, stroke_width="4",
               stroke_linecap="round")
    return f


@mass("Market Conduct Regulation", "The provinces, solid, watching how the insurer "
      "treats its customer: the sale going out along the top, the claim and the "
      "complaint coming back along the bottom; OSFI in outline")
def market_conduct_regulation():
    f = vcard()
    # the insurer and its customer; the sale goes out, the claim comes back;
    # the provinces watch that dealing, and OSFI, in outline, does not
    with f.phase(4):
        _osfi(f, solid=False)
    with f.phase(3):
        _provinces(f)
        f.beat(0.2)
        f.arrow(PROV_XS[1], 198, BCX + 20, 236, colour=INK, width=2)
    with f.together():
        tower(f, 58, 296, 72)
        label(f, 58, 362, "insurer", size=12)
        person(f, 302, 296, 64)
        label(f, 302, 362, "customer", size=12)
    with f.phase(1):
        with f.motion("A", x=-120, dur=0.8):
            f.arrow(96, 268, 264, 268, colour=INK, width=2.5)
        label(f, BCX, 256, "sale", size=12)
    with f.phase(2):
        with f.motion("A", x=120, dur=0.8):
            f.arrow(264, 324, 96, 324, colour=INK, width=2.5)
        label(f, BCX, 350, "claim", size=12)
    return f


@mass("Rate Regulation", "Three rates against the dashed line of expected cost: one "
      "short of it, its missing part dashed, is inadequate; one level with it is "
      "fair; one running past it, the excess hatched, is excessive")
def rate_regulation():
    f = vcard()
    base, unit = 330, 170          # px for a rate equal to expected cost
    w = 60
    xs = (58, 150, 242)
    cost_y = base - unit
    # the expected cost is the line each rate is measured against: the first
    # stops short of it, the second meets it, the third runs past it
    # inadequate: 0.70 of cost, the rest dashed
    with f.phase(1):
        with f.motion("U", dur=0.6):
            f.rect(xs[0], base - 0.7 * unit, w, 0.7 * unit, fill=INK)
        f.beat(0.5)
        f.rect(xs[0], cost_y, w, 0.3 * unit, fill="none", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
    # fair
    with f.phase(2), f.motion("U", dur=0.7):
        f.rect(xs[1], cost_y, w, unit, fill=INK)
    # excessive: cost plus 0.35 hatched
    with f.phase(3):
        with f.motion("U", dur=0.7, gap=0.7):
            f.rect(xs[2], cost_y, w, unit, fill=INK)
        with f.motion("U", dur=0.5):
            f.rect(xs[2], cost_y - 0.35 * unit, w, 0.35 * unit, fill=hatch(f), stroke=INK,
                   stroke_width="2")
    with f.together():
        _hdash(f, BX0 + 10, xs[0], cost_y)
        _hdash(f, xs[0] + w, xs[1], cost_y)
        _hdash(f, xs[1] + w, xs[2], cost_y)
        _hdash(f, xs[2] + w, BX1 - 6, cost_y)
        label(f, BX0 + 12, cost_y - 12, "expected cost", anchor="start", size=12)
        baseline(f, BX0 + 16, BX1 - 16, base)
    for k, (x, name) in enumerate(zip(xs, ("inadequate", "fair", "excessive"))):
        with f.phase(k + 1):
            label(f, x + w / 2, base + 24, name, size=12)
    return f


@mass("Risk Classification Restrictions", "A credit score banned by a ring and bar, its "
      "signal leaking down dashed arrows into the territory, the vehicle and the "
      "occupation that stand in for it")
def risk_classification_restrictions():
    f = vcard()
    # the credit score; it is banned; its signal then leaks, one arrow at a
    # time, into the three variables that stand in for it
    with f.phase(1):
        document(f, BCX, 126, 62, solid=False)
    with f.phase(2), f.motion("D", dur=0.5):
        _ban(f, BCX, 126, 44)
    with f.phase(1):
        label(f, BCX, 196, "credit score", size=13)
    proxies = [(64, "territory"), (BCX, "vehicle"), (296, "occupation")]
    for k, (x, name) in enumerate(proxies):
        with f.phase(3 + k):
            f.arrow(BCX + (x - BCX) * 0.25, 210, x, 262, colour=INK, width=2, dash=True)
            f.beat(0.2)
            label(f, x, 366, name, size=12)
    with f.phase(3):
        house(f, 64, 306, 64)
    with f.phase(4):
        car(f, BCX, 314, 80)
    with f.phase(5):
        person(f, 296, 306, 64)
    return f


@mass("Territorial Rating", "Territory relativities of 1.42 urban, 1.15 suburb, 0.94 "
      "town and 0.78 rural as solid columns, a dashed 1.00 line cutting across them")
def territorial_rating():
    f = vcard()
    base, unit = 340, 160           # px for a relativity of 1.00
    w, gap = 52, 16
    vals = [(1.42, "urban"), (1.15, "suburb"), (0.94, "town"), (0.78, "rural")]
    x0 = BCX - (4 * w + 3 * gap) / 2 + 14
    one = base - unit
    xs = []
    # every territory starts at the base rate, the 1.00 line; each column then
    # moves to its own relativity, up past the line or down short of it
    for k, (v, name) in enumerate(vals):
        x = x0 + k * (w + gap)
        xs.append(x)
        with f.phase(1), f.motion("M", sy=1 / v, dur=0.9, gap=0.5):
            f.rect(x, base - v * unit, w, v * unit, fill=INK)
        with f.phase(1), f.motion("F", gap=0.3):
            if v > 1:
                label(f, x + w / 2, base - v * unit - 10, f"{v:.2f}", size=13)
            else:
                label(f, x + w / 2, base - v * unit + 24, f"{v:.2f}", size=13, on_ink=True)
        with f.together():
            label(f, x + w / 2, base + 24, name, size=12)
    with f.together():
        knockout_lines(f, ys=[one], box=(x0, 0, x0 + 4 * w + 3 * gap, 0), width=3)
        for a, b in ((BX0 + 6, xs[0]),) + tuple((xs[k] + w, xs[k + 1]) for k in range(3)) \
                + ((xs[3] + w, BX1 - 6),):
            _hdash(f, a, b, one)
        label(f, BX0 + 4, one - 10, "1.00", anchor="start", size=12)
        baseline(f, BX0 + 16, BX1 - 16, base)
    return f


@mass("Unfair Discrimination", "Two identical risks with the same expected cost: one's "
      "premium stops at the dashed cost line, the other's runs past it into a hatched "
      "unfair excess")
def unfair_discrimination():
    f = vcard()
    x0, cost_x = 104, 232
    # two risks alike, with one expected cost; the first premium runs to the
    # cost and stops; the second runs to it too, then on past it
    with f.phase(1):
        with f.motion("T", dur=0.6):
            _vdash(f, cost_x, 112, 382)
        label(f, cost_x, 98, "same cost", size=12)
    for y, extra in ((190, 0), (318, 76)):
        person(f, 56, y, 60)
        with f.phase(3 if extra else 2), f.motion("R", dur=0.8):
            f.rect(x0, y - 20, cost_x - x0, 40, fill=INK)
        if extra:
            with f.phase(4):
                with f.motion("R", dur=0.6):
                    f.rect(cost_x, y - 20, extra, 40, fill=hatch(f), stroke=INK, stroke_width="2")
                with f.emph(1.15):
                    label(f, cost_x + extra / 2, y - 30, "unfair", size=12)
    with f.phase(2):
        label(f, (x0 + cost_x) / 2, 156, "premium", size=12)
    return f


@mass("Bias in Actuarial Practice", "One model's loss ratio by group, 63%, 72% and 66%: "
      "groups A and C in outline, group B's column solid and standing out above them")
def bias_in_actuarial_practice():
    f = vcard()
    base, unit = 300, 260           # px for a loss ratio of 100%
    w = 66
    # three groups under one model; A's and C's loss ratios come out close,
    # then B's rises past both
    groups = [(80, 0.63, "A", False), (BCX, 0.72, "B", True), (280, 0.66, "C", False)]
    for x, lr, name, solid in groups:
        h = lr * unit
        kw = {"fill": INK} if solid else {"fill": "none", "stroke": INK, "stroke_width": "2"}
        with f.phase(2 if solid else 1):
            with f.motion("U", dur=0.9 if solid else 0.6):
                f.rect(x - w / 2, base - h, w, h, **kw)
            f.beat(0.7 if solid else 0.4)
            if solid:
                with f.emph(1.2):
                    label(f, x, base - h - 10, f"{lr:.0%}", size=13)
            else:
                label(f, x, base - h - 10, f"{lr:.0%}", size=13)
                f.beat(0.2)
        with f.together():
            person(f, x - 10, 344, 40, solid=solid)
            label(f, x + 16, 358, name, anchor="start", size=13)
    with f.together():
        baseline(f, BX0 + 16, BX1 - 16, base)
        label(f, BX0 + 4, 94, "loss ratio", anchor="start", size=12)
    return f


@mass("Usage-Based Insurance", "A car sending its driving data to the insurer, over "
      "three premiums falling from risky to average to safe: 1.00, 0.86 and 0.72 of "
      "the full rate, the discount left as an empty outline")
def usage_based_insurance():
    f = vcard()
    # the car's driving data goes out to the insurer, wave by wave; each driver
    # starts at the full rate, and the premium comes down by how safely they drive
    with f.together():
        car(f, 80, 128, 96)
    with f.phase(1), f.motion("D", dur=0.45, gap=0.25):
        for r in (16, 30, 44):
            f.path(f"M{136 - r * 0.2:.1f},{106 - r * 0.9:.1f} "
                   f"A{r},{r} 0 0 1 {136 + r * 0.9:.1f},{106 - r * 0.2:.1f}",
                   cls="", stroke=INK, stroke_width="3", fill="none", stroke_linecap="round")
    with f.together():
        tower(f, 290, 118, 66)
        label(f, 290, 172, "insurer", size=12)
    base, unit, w = 358, 150, 66
    xs = (62, 147, 232)
    for x, v, name in zip(xs, (1.00, 0.86, 0.72), ("risky", "average", "safe")):
        with f.phase(2), f.motion("F"):
            f.rect(x, base - unit, w, unit, fill="none", stroke=INK, stroke_width="2")
        with f.phase(3):
            with f.motion("M", sy=1 / v, dur=0.9, gap=0.5):
                f.rect(x, base - v * unit, w, v * unit, fill=INK)
            with f.motion("F", gap=0.3):
                label(f, x + w / 2, base - v * unit + 22, f"{v:.2f}", size=13, on_ink=True)
        with f.phase(2):
            label(f, x + w / 2, base + 24, name, size=12)
    with f.together():
        baseline(f, BX0 + 16, BX1 - 16, base)
    return f
