"""Direction A, "Mass": Exam 6C figures, set 9 (the Appointed Actuary's
professional duties).

Conventions in this set:
- one family of pictograms: the Appointed Actuary is always a solid person
  (labelled AA or actuary); every other professional (another actuary, the peer
  reviewer, the auditor, management) is an outline person; a regulator or a
  board is a building; the insurer is a tower; a report, opinion, standard or
  note is a document. Arrows between parties are 2 px ink.
- what is binding or what the concept is about is solid, context an outline,
  guidance that binds nobody dashed;
- money is a bar whose height is the amount; what is short, over or a cost
  that eats into the bar is hatched.

Numbers are the old builders' (scripts/figures_exam_6c.py) and the concept
pages': the running insurer's 420 of claim liabilities running off as 180 paid
and 222 still outstanding (an 18 excess, 4.3%); the Runoff page's 220 block
and its 26.3 run-off expense provision; the Materiality page's three findings
(3, 9 and eleven of 0.8) against a 5 to 7 standard; the Subsequent Events
page's December 31 valuation and March 15 report with the January 20 ruling
and February 8 windstorm between them.
"""
from __future__ import annotations

from mass_kit import (mass, label, hatch, baseline, vcard, knockout_lines,
                      person, building, tower, document, house, INK, SURF,
                      BX0, BY0, BX1, BY1, BCX, BCY)


def _bent_arrow(f, x0, y0, cx, cy, x1, y1, dash=False):
    """A curved 2 px ink arrow from (x0, y0) to (x1, y1) bowing through the
    quadratic control point (cx, cy)."""
    mid = f._marker(INK)
    d = ' stroke-dasharray="4 3"' if dash else ""
    f.raw(f'<path d="M{x0:.1f},{y0:.1f} Q{cx:.1f},{cy:.1f} {x1:.1f},{y1:.1f}" '
          f'fill="none" stroke="{INK}" stroke-width="2" stroke-linecap="round"{d} '
          f'marker-end="url(#{mid})"/>')


def _aa(f, x, y, s=60, name="AA"):
    person(f, x, y, s)
    label(f, x, y + 0.5 * s + 20, name, size=12)


# ── the report and the rules it follows ──────────────────────────────────────

@mass("Appointed Actuary's Report", "The Appointed Actuary's result as a solid bar, "
      "the report passed to another actuary, and that actuary's redone result as an "
      "outline bar of exactly the same height: the report is detailed enough to "
      "reproduce")
def appointed_actuarys_report():
    f = vcard()
    y = 140
    _aa(f, 60, y)
    document(f, BCX, y, 72)
    label(f, BCX, y + 56, "report", size=12)
    person(f, 300, y, 60, solid=False)
    label(f, 300, y + 50, "another", size=12)
    label(f, 300, y + 66, "actuary", size=12)
    f.arrow(92, y, 140, y, colour=INK, width=2)
    f.arrow(220, y, 268, y, colour=INK, width=2)
    base, top, w = 360, 250, 56
    f.rect(60 - w / 2, top, w, base - top, fill=INK)
    f.rect(300 - w / 2, top, w, base - top, fill="none", stroke=INK, stroke_width="2")
    f.line(60 + w / 2, top, 300 - w / 2, top, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    label(f, BCX, (top + base) / 2 + 2, "same", size=14)
    label(f, BCX, (top + base) / 2 + 22, "result", size=14)
    baseline(f, 24, 336, base)
    return f


@mass("Standards of Practice", "The actuary below four documents: the Rules of "
      "Professional Conduct and the Standards of Practice drawn solid with solid "
      "arrows, binding; educational notes and research drawn in outline with dashed "
      "arrows, guidance only")
def standards_of_practice():
    f = vcard()
    dy = 140
    label(f, 96, 86, "binding", size=13)
    label(f, 264, 86, "guidance", size=13)
    for x, name, solid in ((56, "conduct", True), (136, "standards", True),
                           (224, "notes", False), (304, "research", False)):
        document(f, x, dy, 52, solid=solid)
        label(f, x, dy + 46, name, size=11)
        f.arrow(x + (BCX - x) * 0.08, dy + 60, BCX + (x - BCX) * 0.2, 282,
                colour=INK, width=2, dash=not solid)
    f.line(BCX, 76, BCX, 196, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="4 4")
    _aa(f, BCX, 324, 64, name="actuary")
    return f


@mass("Materiality", "A dashed materiality line at about $6M: a $3M data difference "
      "stays under it as an outline bar, a $9M understatement crosses it solid, and "
      "eleven $0.8M approximations stacked together cross it too")
def materiality():
    f = vcard()
    base = 352
    s = 248 / 10                       # px per $M
    yt = base - 6 * s
    bw = 64
    xs = (48, 148, 248)
    # the $3M difference: immaterial, an outline under the line
    f.rect(xs[0], base - 3 * s, bw, 3 * s, fill="none", stroke=INK, stroke_width="2")
    label(f, xs[0] + bw / 2, base - 3 * s - 10, "3", size=14)
    # the $9M understatement: material, solid through the line
    f.rect(xs[1], base - 9 * s, bw, 9 * s, fill=INK)
    label(f, xs[1] + bw / 2, base - 9 * s - 10, "9", size=14)
    # eleven $0.8M approximations: each small, together material
    f.rect(xs[2], base - 8.8 * s, bw, 8.8 * s, fill=INK)
    knockout_lines(f, ys=[base - k * 0.8 * s for k in range(1, 11)],
                   box=(xs[2], 0, xs[2] + bw, 0))
    label(f, xs[2] + bw / 2, base - 8.8 * s - 10, "11 × 0.8", size=13)
    f.line(30, yt, 330, yt, cls="", stroke=INK, stroke_width="2.5",
           stroke_dasharray="7 5")
    knockout_lines(f, ys=[yt], box=(xs[1], 0, xs[1] + bw, 0), width=3)
    knockout_lines(f, ys=[yt], box=(xs[2], 0, xs[2] + bw, 0), width=3)
    label(f, xs[0] + bw / 2, yt - 30, "materiality", size=12)
    label(f, xs[0] + bw / 2, yt - 12, "≈ 6", size=12)
    baseline(f, 30, 330, base)
    for x, t in zip(xs, ("data", "tail", "approx.")):
        label(f, x + bw / 2, base + 22, t, size=11, bold=False)
    return f


@mass("Subsequent Events", "A time line from the December 31 valuation date to the "
      "March 15 report date with two events between them: the January 20 court "
      "ruling, arrowed back to adjust the valuation, and the February 8 windstorm, "
      "arrowed forward to be disclosed")
def subsequent_events():
    f = vcard()
    y = 236

    def px(day):
        return 60 + day * 240 / 74

    xv, xr = px(0), px(74)
    baseline(f, 30, 334, y)
    f.rect(xv, y - 9, xr - xv, 18, fill="none", stroke=INK, stroke_width="2")
    for x in (xv, xr):
        f.line(x, y - 22, x, y + 22, cls="", stroke=INK, stroke_width="4")
    label(f, xv, y + 44, "valuation", size=12)
    label(f, xv, y + 62, "Dec 31", size=11, bold=False)
    label(f, xr, y - 48, "report", size=12)
    label(f, xr, y - 30, "Mar 15", size=11, bold=False)
    # the court ruling: evidence of a condition at the valuation date
    xe = px(20)
    f.circle(xe, y, 8, fill=INK)
    building(f, xe + 6, 130, 58)
    f.line(xe, 166, xe, y - 12, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="4 3")
    _bent_arrow(f, xe - 30, 118, xv - 8, 120, xv - 2, y - 28)
    label(f, xv - 4, 96, "adjust", size=12)
    # the windstorm: a new condition after it
    xn = px(39)
    f.circle(xn, y, 8, fill=INK)
    house(f, xn, 330, 54, solid=False)
    f.line(xn, y + 12, xn, 300, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="4 3")
    _bent_arrow(f, xn + 30, 336, xr, 344, xr, y + 30)
    label(f, xr + 4, 374, "disclose", anchor="end", size=12)
    return f


@mass("Model Risk", "Data into a model and its answer out to the person who uses "
      "it, a warning over each of the three places it can go wrong, and an "
      "independent validator checking the model from below")
def model_risk():
    f = vcard()
    y = 200
    document(f, 56, y, 60, solid=False)
    f.rect(148, y - 32, 64, 64, fill=INK)
    label(f, 180, y + 6, "model", size=12, on_ink=True)
    person(f, 304, y, 60, solid=False)
    f.arrow(86, y, 140, y, colour=INK, width=2)
    f.arrow(220, y, 270, y, colour=INK, width=2)
    for x, name in ((56, "input"), (180, ""), (304, "use")):
        if name:
            label(f, x, y + 54, name, size=12)
        f.polygon([(x, 92), (x - 17, 122), (x + 17, 122)], fill=INK,
                  stroke=INK, stroke_width="2", stroke_linejoin="round")
        label(f, x, 118, "!", size=14, on_ink=True)
    person(f, 180, 330, 56, solid=False)
    label(f, 180, 380, "validator", size=12)
    f.arrow(180, 298, 180, y + 38, colour=INK, width=2, dash=True)
    return f


# ── how a liability runs off ─────────────────────────────────────────────────

@mass("Runoff", "A $220M block with no new business, paid down year by year to "
      "nothing: each year's remaining claims a shrinking solid bar, the cost of "
      "running it off a hatched cap that shrinks far more slowly, $26.3M at the "
      "start")
def runoff():
    f = vcard()
    v = 1 / 1.04
    a = 220 * 0.28 / (1 - 0.72 ** 8)
    pay = [a * 0.72 ** t for t in range(8)]
    left = [sum(pay[k:]) for k in range(8)]                # claims still owed
    cost = [6 * 0.85 ** t for t in range(8)]               # $6M a year, −15%
    exp = [sum(cost[t] * v ** (t - k) for t in range(k, 8)) for k in range(8)]
    base, s = 356, 262 / 250
    xs = [28] + [100 + (k - 1) * 34 for k in range(1, 8)]
    ws = [56] + [26] * 7
    for k in range(8):
        x, w = xs[k], ws[k]
        hc, he = left[k] * s, exp[k] * s
        f.rect(x, base - hc, w, hc, fill=INK)
        f.rect(x, base - hc - he, w, he, fill=hatch(f, gap=4), stroke=INK,
               stroke_width="2")
    label(f, xs[0] + 28, base - 100, "220", size=13, on_ink=True)
    label(f, xs[0] + 28, base - 80, "claims", size=11, on_ink=True)
    top0 = base - (left[0] + exp[0]) * s
    label(f, xs[0] + 66, top0 + 12, "expenses 26.3", anchor="start", size=12)
    baseline(f, 20, 336, base)
    label(f, xs[0] + 28, base + 22, "year 0", size=11, bold=False)
    label(f, xs[7] + 13, base + 22, "year 7", size=11, bold=False)
    return f


@mass("Excess (Deficiency) Ratio", "Last year's 420 estimate of the claim "
      "liabilities as an outline bar beside what it became: 180 paid and 222 still "
      "outstanding stacked solid, the 18 left over hatched up to the old line, a "
      "4.3% excess")
def excess_deficiency_ratio():
    f = vcard()
    prior, paid, rem = 420.0, 180.0, 222.0
    excess = prior - paid - rem
    base, s, bw = 350, 0.6, 84
    xp, xn = 36, 150
    f.rect(xp, base - prior * s, bw, prior * s, fill="none", stroke=INK,
           stroke_width="2")
    label(f, xp + bw / 2, base - prior * s - 12, "420", size=14)
    yp = base - prior * s
    yc = base - (paid + rem) * s
    f.rect(xn, yc, bw, (paid + rem) * s, fill=INK)
    knockout_lines(f, ys=[base - paid * s], box=(xn, 0, xn + bw, 0))
    label(f, xn + bw / 2, base - paid * s / 2 - 4, "paid", size=12, on_ink=True)
    label(f, xn + bw / 2, base - paid * s / 2 + 14, "180", size=12, on_ink=True)
    label(f, xn + bw / 2, base - (paid + rem / 2) * s - 4, "still owed", size=12,
          on_ink=True)
    label(f, xn + bw / 2, base - (paid + rem / 2) * s + 14, "222", size=12,
          on_ink=True)
    f.rect(xn, yp, bw, yc - yp, fill=hatch(f, gap=4), stroke=INK, stroke_width="2")
    f.line(xp + bw, yp, xn, yp, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    label(f, xn + bw + 12, yp + 2, "excess 18", anchor="start", size=13)
    label(f, xn + bw + 12, yp + 22, f"{excess / prior:.1%}", anchor="start", size=13)
    baseline(f, 30, 330, base)
    label(f, xp + bw / 2, base + 22, "last year", size=11, bold=False)
    label(f, xn + bw / 2, base + 22, "now", size=11, bold=False)
    return f


# ── where guidance stops binding ─────────────────────────────────────────────

@mass("Educational Note", "Four bars of authority against a dashed binding line: "
      "the Rules of Professional Conduct and the Standards of Practice reach past it "
      "in outline, the educational note stops short of it in solid, research and "
      "discussion papers shorter still")
def educational_note():
    f = vcard()
    x0, x1 = 36, 320
    xb = x0 + 0.72 * (x1 - x0)
    for i, (name, weight) in enumerate([("conduct rules", 1.0), ("standards", 0.9),
                                        ("educational note", 0.58),
                                        ("research", 0.34)]):
        y = 112 + i * 66
        label(f, x0, y - 10, name, anchor="start", size=12)
        w = (x1 - x0) * weight
        if i == 2:
            f.rect(x0, y, w, 32, fill=INK)
        else:
            f.rect(x0, y, w, 32, fill="none", stroke=INK, stroke_width="2")
    f.line(xb, 86, xb, 368, cls="", stroke=INK, stroke_width="2.5",
           stroke_dasharray="7 5")
    label(f, xb, 388, "binding", size=12)
    return f


@mass("Duty to Report", "A three-step staircase the Appointed Actuary climbs one "
      "step at a time: first the CEO and CFO, then the directors, and only then "
      "OSFI at the top")
def duty_to_report():
    f = vcard()
    base = 372
    steps = [(110, 310, "CEO & CFO"), (194, 244, "directors"), (278, 178, "OSFI")]
    for x, top, name in steps:
        f.rect(x - 42, top, 84, base - top, fill="none", stroke=INK, stroke_width="2")
        label(f, x, top + 26, name, size=11)
    _aa(f, 36, 334, 44)
    person(f, 96, 284, 32, solid=False)
    person(f, 124, 284, 32, solid=False)
    for x in (172, 194, 216):
        person(f, x, 218, 28, solid=False)
    building(f, 278, 144, 52)
    for (xa, ya), (xb, yb) in (((48, 300), (84, 270)), ((138, 258), (162, 206)),
                               ((228, 196), (254, 138))):
        _bent_arrow(f, xa, ya, xa + 2, yb, xb, yb)
    return f


# ── who checks the actuary ───────────────────────────────────────────────────

@mass("Peer Review", "An independent reviewer outside the insurer, drawn in "
      "outline, examining the Appointed Actuary's opinion and sending a challenge "
      "back to the actuary, who keeps the opinion")
def peer_review():
    f = vcard()
    y = 266
    f.rect(26, 186, 180, 186, fill="none", stroke=INK, stroke_width="2",
           stroke_dasharray="6 4")
    label(f, 38, 208, "insurer", anchor="start", size=11)
    _aa(f, 74, y, 62)
    document(f, 166, y, 62)
    label(f, 166, y + 52, "opinion", size=12)
    person(f, 296, y, 62, solid=False)
    label(f, 296, y + 52, "reviewer", size=12)
    f.arrow(264, y, 202, y, colour=INK, width=2)
    label(f, 238, y - 14, "review", size=11)
    _bent_arrow(f, 292, 222, 190, 66, 84, 222)
    label(f, 188, 134, "challenge", size=12)
    return f


@mass("External Auditor", "The actuary and the auditor facing each other, the "
      "valuation passing one way and the data the other, both reporting down to "
      "the audit committee")
def external_auditor():
    f = vcard()
    y = 150
    _aa(f, 62, y, 64, name="actuary")
    person(f, 298, y, 64, solid=False)
    label(f, 298, y + 52, "auditor", size=12)
    f.arrow(100, y - 16, 258, y - 16, colour=INK, width=2)
    label(f, BCX, y - 28, "valuation", size=12)
    f.arrow(258, y + 18, 100, y + 18, colour=INK, width=2)
    label(f, BCX, y + 42, "data", size=12)
    building(f, BCX, 318, 70)
    label(f, BCX, 380, "audit committee", size=12)
    f.arrow(80, 216, 136, 296, colour=INK, width=2)
    f.arrow(280, 216, 224, 296, colour=INK, width=2)
    return f


@mass("Corporate Governance", "The board over three lines: the business, the "
      "insurer itself, reporting through management, while the oversight functions "
      "and internal audit each report straight to the board")
def corporate_governance():
    f = vcard()
    building(f, BCX, 112, 64)
    label(f, BCX + 44, 124, "board", anchor="start", size=13)
    person(f, 64, 196, 44, solid=False)
    label(f, 64, 236, "management", size=11)
    y = 318
    tower(f, 64, y, 56)
    person(f, BCX, y, 52, solid=False)
    person(f, 296, y, 52, solid=False)
    for k, (x, name) in enumerate(((64, "business"), (BCX, "oversight"),
                                   (296, "audit"))):
        label(f, x, y + 48, f"{k + 1}  {name}", size=12)
    f.arrow(64, y - 32, 64, 250, colour=INK, width=2)
    f.arrow(88, 180, 140, 136, colour=INK, width=2)
    f.arrow(BCX, y - 30, BCX, 152, colour=INK, width=2)
    f.arrow(290, y - 32, 216, 140, colour=INK, width=2)
    return f
