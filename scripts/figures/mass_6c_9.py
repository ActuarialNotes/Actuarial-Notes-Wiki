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
    # the Appointed Actuary and the result; the report is passed to another
    # actuary; that actuary redoes the work and the bar rises to the same height
    with f.phase(1):
        _aa(f, 60, y)
    with f.phase(2):
        document(f, BCX, y, 72)
        label(f, BCX, y + 56, "report", size=12)
    with f.phase(3):
        person(f, 300, y, 60, solid=False)
        with f.together():
            label(f, 300, y + 50, "another", size=12)
            label(f, 300, y + 66, "actuary", size=12)
    with f.phase(2):
        f.arrow(92, y, 140, y, colour=INK, width=2)
    with f.phase(3):
        f.arrow(220, y, 268, y, colour=INK, width=2)
    base, top, w = 360, 250, 56
    with f.phase(1), f.motion("U", dur=0.7):
        f.rect(60 - w / 2, top, w, base - top, fill=INK)
    with f.phase(4), f.motion("U", dur=1.1):
        f.rect(300 - w / 2, top, w, base - top, fill="none", stroke=INK, stroke_width="2")
    with f.phase(5):
        with f.motion("R", dur=0.7):
            f.line(60 + w / 2, top, 300 - w / 2, top, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="5 4")
        with f.together(), f.emph():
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
    # the actuary; the two documents that bind come down on them one at a time;
    # a line is drawn; the two that only guide follow, dashed
    with f.phase(2):
        label(f, 96, 86, "binding", size=13)
    with f.phase(4):
        label(f, 264, 86, "guidance", size=13)
    for x, name, solid in ((56, "conduct", True), (136, "standards", True),
                           (224, "notes", False), (304, "research", False)):
        with f.phase(2 if solid else 4):
            document(f, x, dy, 52, solid=solid)
            label(f, x, dy + 46, name, size=11)
            with f.motion(None, gap=0.3):
                f.arrow(x + (BCX - x) * 0.08, dy + 60, BCX + (x - BCX) * 0.2, 282,
                        colour=INK, width=2, dash=not solid)
    with f.phase(3), f.motion("T", dur=0.6):
        f.line(BCX, 76, BCX, 196, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="4 4")
    with f.phase(1):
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
    # the materiality line is set first; 3 rises and stays under it; 9 rises
    # through it; then eleven slices of 0.8 pile up one on another and cross it
    # the $3M difference: immaterial, an outline under the line
    with f.phase(2):
        with f.motion("U", dur=0.6):
            f.rect(xs[0], base - 3 * s, bw, 3 * s, fill="none", stroke=INK, stroke_width="2")
        label(f, xs[0] + bw / 2, base - 3 * s - 10, "3", size=14)
    # the $9M understatement: material, solid through the line
    with f.phase(3):
        with f.motion("U", dur=0.8):
            f.rect(xs[1], base - 9 * s, bw, 9 * s, fill=INK)
        label(f, xs[1] + bw / 2, base - 9 * s - 10, "9", size=14)
    # eleven $0.8M approximations: each small, together material
    with f.phase(4), f.motion("U", dur=1.6):
        f.rect(xs[2], base - 8.8 * s, bw, 8.8 * s, fill=INK)
    # (the cuts between the slices are there before the bar, so it rises slice by slice)
    with f.together():
        knockout_lines(f, ys=[base - k * 0.8 * s for k in range(1, 11)],
                       box=(xs[2], 0, xs[2] + bw, 0))
    f.beat(1.2)
    with f.phase(4), f.emph():
        label(f, xs[2] + bw / 2, base - 8.8 * s - 10, "11 × 0.8", size=13)
    with f.phase(1), f.motion("R", dur=0.7):
        f.line(30, yt, 330, yt, cls="", stroke=INK, stroke_width="2.5",
               stroke_dasharray="7 5")
    with f.phase(3):
        knockout_lines(f, ys=[yt], box=(xs[1], 0, xs[1] + bw, 0), width=3)
    with f.phase(4):
        knockout_lines(f, ys=[yt], box=(xs[2], 0, xs[2] + bw, 0), width=3)
    with f.phase(1), f.together():
        label(f, xs[0] + bw / 2, yt - 30, "materiality", size=12)
        label(f, xs[0] + bw / 2, yt - 12, "≈ 6", size=12)
    with f.together():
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
    # the window opens from the valuation date to the report date; the ruling
    # lands in it and is carried back to the valuation; the windstorm lands
    # later and is carried forward to the report
    with f.together():
        baseline(f, 30, 334, y)
    with f.phase(1), f.motion("R", dur=1.0):
        f.rect(xv, y - 9, xr - xv, 18, fill="none", stroke=INK, stroke_width="2")
    with f.together():
        f.line(xv, y - 22, xv, y + 22, cls="", stroke=INK, stroke_width="4")
    with f.phase(1), f.motion("F"):
        f.line(xr, y - 22, xr, y + 22, cls="", stroke=INK, stroke_width="4")
    with f.together():
        label(f, xv, y + 44, "valuation", size=12)
        label(f, xv, y + 62, "Dec 31", size=11, bold=False)
    with f.phase(1), f.together():
        label(f, xr, y - 48, "report", size=12)
        label(f, xr, y - 30, "Mar 15", size=11, bold=False)
    # the court ruling: evidence of a condition at the valuation date
    xe = px(20)
    with f.phase(2):
        f.circle(xe, y, 8, fill=INK)
        building(f, xe + 6, 130, 58)
        with f.motion("F"):
            f.line(xe, 166, xe, y - 12, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="4 3")
        f.beat()
        with f.motion("D", dur=0.9):
            _bent_arrow(f, xe - 30, 118, xv - 8, 120, xv - 2, y - 28)
        label(f, xv - 4, 96, "adjust", size=12)
    # the windstorm: a new condition after it
    xn = px(39)
    with f.phase(3):
        f.circle(xn, y, 8, fill=INK)
        house(f, xn, 330, 54, solid=False)
        with f.motion("F"):
            f.line(xn, y + 12, xn, 300, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="4 3")
        f.beat()
        with f.motion("D", dur=0.9):
            _bent_arrow(f, xn + 30, 336, xr, 344, xr, y + 30)
        label(f, xr + 4, 374, "disclose", anchor="end", size=12)
    return f


@mass("Model Risk", "Data into a model and its answer out to the person who uses "
      "it, a warning over each of the three places it can go wrong, and an "
      "independent validator checking the model from below")
def model_risk():
    f = vcard()
    y = 200
    # data, model and user stand in a row and the answer flows through them;
    # a warning lands on each of the three places in turn; the validator
    # arrives last and checks the model
    with f.phase(1), f.motion(None, gap=0.2):
        document(f, 56, y, 60, solid=False)
        with f.motion("P", gap=0.2):
            f.rect(148, y - 32, 64, 64, fill=INK)
        with f.motion(None, gap=0.2):
            label(f, 180, y + 6, "model", size=12, on_ink=True)
        person(f, 304, y, 60, solid=False)
    with f.phase(2), f.motion(None, gap=0.35):
        f.arrow(86, y, 140, y, colour=INK, width=2)
        f.arrow(220, y, 270, y, colour=INK, width=2)
    for x, name in ((56, "input"), (180, ""), (304, "use")):
        if name:
            with f.phase(1):
                label(f, x, y + 54, name, size=12)
        with f.phase(3), f.together(), f.motion("T", gap=0.4, dur=0.4):
            f.polygon([(x, 92), (x - 17, 122), (x + 17, 122)], fill=INK,
                      stroke=INK, stroke_width="2", stroke_linejoin="round")
            label(f, x, 118, "!", size=14, on_ink=True)
    with f.phase(4):
        person(f, 180, 330, 56, solid=False)
        label(f, 180, 380, "validator", size=12)
        f.beat(0.2)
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
    # the 220 block and its expense cap stand at year 0; each year the block
    # steps right and is paid down from last year's height, the cap riding on it
    # and shrinking far less
    for k in range(8):
        x, w = xs[k], ws[k]
        hc, he = left[k] * s, exp[k] * s
        if k == 0:
            with f.phase(1), f.motion("U", dur=0.7):
                f.rect(x, base - hc, w, hc, fill=INK)
            with f.phase(2), f.motion("F"):
                f.rect(x, base - hc - he, w, he, fill=hatch(f, gap=4), stroke=INK,
                       stroke_width="2")
            continue
        dx = (xs[k - 1] + ws[k - 1] / 2) - (x + w / 2)
        sx = ws[k - 1] / w
        with f.phase(3), f.together():
            with f.motion("M", x=dx, sx=sx, sy=left[k - 1] / left[k], dur=0.6, gap=0.32):
                f.rect(x, base - hc, w, hc, fill=INK)
            with f.motion("M", x=dx, y=-(left[k - 1] - left[k]) * s, sx=sx,
                          sy=exp[k - 1] / exp[k], dur=0.6, gap=0.32):
                f.rect(x, base - hc - he, w, he, fill=hatch(f, gap=4), stroke=INK,
                       stroke_width="2")
    with f.phase(1), f.together():
        label(f, xs[0] + 28, base - 100, "220", size=13, on_ink=True)
        label(f, xs[0] + 28, base - 80, "claims", size=11, on_ink=True)
    top0 = base - (left[0] + exp[0]) * s
    with f.phase(2):
        label(f, xs[0] + 66, top0 + 12, "expenses 26.3", anchor="start", size=12)
    with f.together():
        baseline(f, 20, 336, base)
        label(f, xs[0] + 28, base + 22, "year 0", size=11, bold=False)
    with f.phase(4):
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
    # last year's 420; a year on it is carried across and settles at 402, which
    # is 180 paid and 222 still owed; the old line is drawn over and the gap
    # under it is the excess, 18 of 420
    with f.phase(1):
        with f.motion("U", dur=0.7):
            f.rect(xp, base - prior * s, bw, prior * s, fill="none", stroke=INK,
                   stroke_width="2")
        label(f, xp + bw / 2, base - prior * s - 12, "420", size=14)
    yp = base - prior * s
    yc = base - (paid + rem) * s
    with f.phase(2), f.motion("M", x=xp - xn, sy=prior / (paid + rem), dur=1.3):
        f.rect(xn, yc, bw, (paid + rem) * s, fill=INK)
    with f.phase(3):
        knockout_lines(f, ys=[base - paid * s], box=(xn, 0, xn + bw, 0))
        with f.together():
            label(f, xn + bw / 2, base - paid * s / 2 - 4, "paid", size=12, on_ink=True)
            label(f, xn + bw / 2, base - paid * s / 2 + 14, "180", size=12, on_ink=True)
        f.beat(0.25)
        with f.together():
            label(f, xn + bw / 2, base - (paid + rem / 2) * s - 4, "still owed", size=12,
                  on_ink=True)
            label(f, xn + bw / 2, base - (paid + rem / 2) * s + 14, "222", size=12,
                  on_ink=True)
    with f.phase(4):
        with f.motion("T", dur=0.6):
            f.rect(xn, yp, bw, yc - yp, fill=hatch(f, gap=4), stroke=INK, stroke_width="2")
        with f.motion("R", dur=0.5):
            f.line(xp + bw, yp, xn, yp, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="5 4")
        label(f, xn + bw + 12, yp + 2, "excess 18", anchor="start", size=13)
        with f.emph():
            label(f, xn + bw + 12, yp + 22, f"{excess / prior:.1%}", anchor="start", size=13)
    with f.together():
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
    # the binding line is set; the conduct rules and the standards run past it;
    # the educational note runs out and stops short; research stops shorter still
    for i, (name, weight) in enumerate([("conduct rules", 1.0), ("standards", 0.9),
                                        ("educational note", 0.58),
                                        ("research", 0.34)]):
        y = 112 + i * 66
        with f.phase((2, 2, 3, 4)[i]):
            label(f, x0, y - 10, name, anchor="start", size=12)
            w = (x1 - x0) * weight
            if i == 2:
                with f.motion("R", dur=0.9), f.emph(1.06):
                    f.rect(x0, y, w, 32, fill=INK)
            else:
                with f.motion("R", dur=0.9 if i < 2 else 0.6, gap=0.35):
                    f.rect(x0, y, w, 32, fill="none", stroke=INK, stroke_width="2")
    with f.phase(1):
        with f.motion("T", dur=0.7):
            f.line(xb, 86, xb, 368, cls="", stroke=INK, stroke_width="2.5",
                   stroke_dasharray="7 5")
        label(f, xb, 388, "binding", size=12)
    return f


@mass("Duty to Report", "The Appointed Actuary, solid, reports to the CEO and CFO "
      "and to the directors at once, two solid arrows; a dashed arrow goes up to "
      "OSFI, for when suitable action is not taken")
def duty_to_report():
    f = vcard()
    # the actuary, the officers and the directors; the report goes to both at
    # the same moment; only then, if nothing is done, a copy goes up to OSFI
    with f.phase(1):
        _aa(f, BCX, 326, 62)
        with f.together():
            for x in (54, 86):
                person(f, x, 224, 40, solid=False)
            label(f, 72, 266, "CEO & CFO", size=12)
        with f.together():
            for x in (260, 290, 320):
                person(f, x, 224, 38, solid=False)
            label(f, 290, 266, "directors", size=12)
    with f.phase(3):
        building(f, BCX, 104, 62, solid=False)
        label(f, BCX + 42, 110, "OSFI", size=13, anchor="start")
    with f.phase(2), f.together(), f.motion(None, dur=0.7):
        f.arrow(150, 310, 100, 280, colour=INK, width=2)
        f.arrow(210, 310, 260, 280, colour=INK, width=2)
    with f.phase(4):
        with f.motion(None, dur=0.9, y=40):
            f.arrow(BCX, 286, BCX, 146, colour=INK, width=2, dash=True)
        label(f, BCX + 10, 176, "if no action", size=11, anchor="start")
    return f


# ── who checks the actuary ───────────────────────────────────────────────────

@mass("Peer Review", "An independent reviewer outside the insurer, drawn in "
      "outline, examining the Appointed Actuary's opinion and sending a challenge "
      "back to the actuary, who keeps the opinion")
def peer_review():
    f = vcard()
    y = 266
    # inside the insurer, the actuary and the opinion; a reviewer from outside
    # examines the opinion; the challenge goes back to the actuary
    with f.together():
        f.rect(26, 186, 180, 186, fill="none", stroke=INK, stroke_width="2",
               stroke_dasharray="6 4")
        label(f, 38, 208, "insurer", anchor="start", size=11)
    with f.phase(1):
        _aa(f, 74, y, 62)
        document(f, 166, y, 62)
        label(f, 166, y + 52, "opinion", size=12)
    with f.phase(2):
        person(f, 296, y, 62, solid=False)
        label(f, 296, y + 52, "reviewer", size=12)
    with f.phase(3):
        with f.motion(None, dur=0.7):
            f.arrow(264, y, 202, y, colour=INK, width=2)
        label(f, 238, y - 14, "review", size=11)
    with f.phase(4):
        with f.motion("D", dur=1.2):
            _bent_arrow(f, 292, 222, 190, 66, 84, 222)
        with f.emph():
            label(f, 188, 134, "challenge", size=12)
    return f


@mass("External Auditor", "The actuary and the auditor facing each other, the "
      "valuation passing one way and the data the other, both reporting down to "
      "the audit committee")
def external_auditor():
    f = vcard()
    y = 150
    # the actuary and the auditor; the valuation goes across to the auditor;
    # the audited data comes back; both then report down to the audit committee
    with f.phase(1):
        _aa(f, 62, y, 64, name="actuary")
        person(f, 298, y, 64, solid=False)
        label(f, 298, y + 52, "auditor", size=12)
    with f.phase(2):
        with f.motion(None, dur=0.8, x=-60):
            f.arrow(100, y - 16, 258, y - 16, colour=INK, width=2)
        label(f, BCX, y - 28, "valuation", size=12)
    with f.phase(3):
        with f.motion(None, dur=0.8, x=60):
            f.arrow(258, y + 18, 100, y + 18, colour=INK, width=2)
        label(f, BCX, y + 42, "data", size=12)
    with f.phase(4):
        building(f, BCX, 318, 70)
        label(f, BCX, 380, "audit committee", size=12)
        f.beat(0.2)
        with f.together(), f.motion(None, dur=0.7):
            f.arrow(80, 216, 136, 296, colour=INK, width=2)
            f.arrow(280, 216, 224, 296, colour=INK, width=2)
    return f


@mass("Corporate Governance", "The board over three lines: the business, the "
      "insurer itself, reporting through management, while the oversight functions "
      "and internal audit each report straight to the board")
def corporate_governance():
    f = vcard()
    # the board; the three lines counted off below it; the business reports up
    # through management; oversight and audit each go straight to the board
    with f.phase(1):
        building(f, BCX, 112, 64)
        label(f, BCX + 44, 124, "board", anchor="start", size=13)
    with f.phase(3):
        person(f, 64, 196, 44, solid=False)
        label(f, 64, 236, "management", size=11)
    y = 318
    with f.phase(2):
        with f.motion(None, gap=0.3):
            tower(f, 64, y, 56)
            person(f, BCX, y, 52, solid=False)
            person(f, 296, y, 52, solid=False)
    with f.phase(2), f.together():
        for k, (x, name) in enumerate(((64, "business"), (BCX, "oversight"),
                                       (296, "audit"))):
            label(f, x, y + 48, f"{k + 1}  {name}", size=12)
    with f.phase(3):
        f.arrow(64, y - 32, 64, 250, colour=INK, width=2)
    with f.phase(4):
        f.arrow(88, 180, 140, 136, colour=INK, width=2)
    with f.phase(5), f.motion(None, dur=0.8, gap=0.4):
        f.arrow(BCX, y - 30, BCX, 152, colour=INK, width=2)
        f.arrow(290, y - 32, 216, 140, colour=INK, width=2)
    return f
