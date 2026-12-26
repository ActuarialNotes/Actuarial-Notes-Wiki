"""Direction A, "Mass": Exam 6C figures, set 3 (insurance law and the first
government programs).

Conventions in this set:
- damages are bars whose height is the amount: what is paid is solid, what is
  assessed but not paid (over a cap, deducted, apportioned) is hatched, and a
  cap is a dashed line;
- interest is stacked solid on the bar it grew on, as in the FM figures, and a
  settlement's payments stand on one time axis (`time_axis`, `payment`);
- parties are the kit's pictograms: a person a claimant or policyholder, a
  building a court or government, a tower an insurer; the party the concept is
  about is solid, the context outlined, a failed insurer an outline crossed out.

Numbers are the concept pages' worked examples, and the old builders' in
`scripts/figures_exam_6c.py` where the page has none.
"""
from __future__ import annotations

from mass_kit import (mass, label, hatch, baseline, vcard, knockout_lines,
                      time_axis, payment, person, building, tower, shield, house,
                      car, INK, SURF, BX0, BY0, BX1, BY1, BCX, BCY)


def _bar(f, x, y_base, w, h, kind="solid", dashed=False):
    """A bar standing on y_base: solid, outline or hatched."""
    if kind == "solid":
        f.rect(x, y_base - h, w, h, fill=INK)
    elif kind == "hatch":
        f.rect(x, y_base - h, w, h, fill=hatch(f), stroke=INK, stroke_width="2")
    else:
        kw = {"stroke_dasharray": "5 4"} if dashed else {}
        f.rect(x, y_base - h, w, h, fill="none", stroke=INK, stroke_width="2", **kw)


def _cross(f, cx, cy, r):
    """Cross out a failed party."""
    for d in (1, -1):
        f.line(cx - r, cy - d * r, cx + r, cy + d * r, cls="", stroke=INK,
               stroke_width="3.5", stroke_linecap="round")


def _dash(f, x0, x1, y, width=2.5):
    f.line(x0, y, x1, y, cls="", stroke=INK, stroke_width=str(width),
           stroke_dasharray="7 5")


# ── damages ──────────────────────────────────────────────────────────────────

@mass("Cap on Non-Pecuniary Damages", "Two bars of damages: pecuniary damages of "
      "$5.2M for income and care paid in full, and non-pecuniary damages assessed "
      "at $1.5M cut at the dashed $374k cap, the excess above it hatched")
def cap_on_non_pecuniary_damages():
    f = vcard()
    base, s, w = 352, 262 / 5200, 84
    xa, xb = 44, 172
    _bar(f, xa, base, w, 5200 * s)
    label(f, xa + w / 2, base - 5200 * s / 2 - 4, "paid", on_ink=True, size=13)
    label(f, xa + w / 2, base - 5200 * s / 2 + 16, "in full", on_ink=True, size=13)
    label(f, xa + w / 2, base - 5200 * s - 10, "$5.2M", size=13)
    cap, assessed = 374, 1500
    _bar(f, xb, base, w, cap * s)
    f.rect(xb, base - assessed * s, w, (assessed - cap) * s, fill=hatch(f),
           stroke=INK, stroke_width="2")
    label(f, xb + w / 2, base - assessed * s - 10, "assessed $1.5M", size=12)
    _dash(f, xb - 22, xb + w + 8, base - cap * s, width=3)
    label(f, xb + w + 14, base - cap * s + 5, "cap $374k", anchor="start", size=11)
    baseline(f, 30, 330, base)
    label(f, xa + w / 2, base + 24, "pecuniary", size=12)
    label(f, xb + w / 2, base + 24, "non-pecuniary", size=12)
    return f


@mass("Prejudgment Interest", "The $250,000 of damages PJI runs on as an outline bar "
      "at the 2020 accident, carried 5.5 years to the 2025 judgment, where $68,750 "
      "of interest at 5% stands on it solid")
def prejudgment_interest():
    f = vcard()
    y = 336
    xs = time_axis(f, 86, 274, y, 1, ["2020", "2025"])
    s, w = 0.8, 84
    owed, pji = 250, 68.75
    payment(f, xs[0], y, owed * s, width=w, solid=False)
    payment(f, xs[1], y, owed * s, width=w, solid=False)
    payment(f, xs[1], y - owed * s, pji * s, width=w)
    for x in xs:
        label(f, x, y - owed * s / 2 + 6, "$250,000", size=11)
    label(f, xs[1], y - (owed + pji) * s - 10, "+$68,750", size=13)
    f.arrow(xs[0] + w / 2 + 4, 236, xs[1] - w / 2 - 4, 236, colour=INK, width=2)
    label(f, (xs[0] + xs[1]) / 2, 222, "5.5 yrs", size=12)
    label(f, (xs[0] + xs[1]) / 2, 260, "at 5%", size=12)
    return f


@mass("Collateral Benefits", "Three heads of a tort award as bars: income loss of "
      "$220k and future care of $130k each with the accident benefits already paid "
      "for the same loss, $85k and $40k, hatched off its end, and non-pecuniary "
      "damages of $150k with nothing deducted")
def collateral_benefits():
    f = vcard()
    rows = [("income loss", 220, 85), ("future care", 130, 40),
            ("non-pecuniary", 150, 0)]
    x0, s, h = 44, 1.18, 40
    for i, (head, gross, off) in enumerate(rows):
        y = 118 + i * 96
        label(f, x0, y, head, anchor="start", size=12)
        net = gross - off
        f.rect(x0, y + 12, net * s, h, fill=INK)
        label(f, x0 + net * s / 2, y + 12 + h / 2 + 6, f"${net}k", on_ink=True,
              size=12)
        if off:
            f.rect(x0 + net * s, y + 12, off * s, h, fill=hatch(f), stroke=INK,
                   stroke_width="2")
            label(f, x0 + gross * s + 8, y + 12 + h / 2 + 6, f"−${off}k",
                  anchor="start", size=12)
    return f


@mass("Tort Litigation", "A bodily injury award as a waterfall: $1.85M of damages "
      "for income, care and pain outlined, 20% contributory negligence and $95k of "
      "accident benefits hatched off, and the $1.38M paid solid")
def tort_litigation():
    f = vcard()
    base, s = 350, 250 / 1847
    cols = [("damages", 0, 1847, "line"), ("fault", 1477, 1847, "hatch"),
            ("benefits", 1382, 1477, "hatch"), ("paid", 0, 1382, "solid")]
    slot, w, x0 = 72, 52, 36
    for i, (name, lo, hi, kind) in enumerate(cols):
        x = x0 + i * slot + (slot - w) / 2
        f.rect(x, base - hi * s, w, (hi - lo) * s,
               fill={"line": "none", "hatch": hatch(f), "solid": INK}[kind],
               stroke=INK, stroke_width="2")
        if i < 3:
            yv = base - (lo if i else hi) * s
            f.line(x + w, yv, x + slot, yv, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="4 3")
        label(f, x + w / 2, base + 24, name, size=11)
    # the damages' three heads (income, care, pain), cut where they stack
    xd = x0 + (slot - w) / 2
    for v in (1367, 1667):
        f.line(xd, base - v * s, xd + w, base - v * s, cls="", stroke=INK,
               stroke_width="2")
    label(f, xd + w / 2, base - 1847 * s - 10, "$1.85M", size=12)
    label(f, x0 + slot + slot / 2, base - 1847 * s - 10, "−20%", size=12)
    label(f, x0 + 2 * slot + slot / 2, base - 1477 * s - 10, "−95k", size=12)
    label(f, x0 + 3 * slot + slot / 2, base - 1382 * s / 2 + 6, "$1.38M",
          on_ink=True, size=11)
    baseline(f, 30, 330, base)
    return f


@mass("Tort Reform", "Claim ratios for accident years 2020 to 2024 as bars: the two "
      "years before the reform cut by 25%, 88% and 92% down to a solid 66% and "
      "69% with the cut hatched, level with the 70%, 72% and 74% of the years "
      "after the dashed reform line")
def tort_reform():
    f = vcard()
    base, s, w = 340, 2.3, 38
    years = [("2020", 88, True), ("2021", 92, True), ("2022", 70, False),
             ("2023", 72, False), ("2024", 74, False)]
    x0, slot = 70, 52
    for i, (yr, cr, pre) in enumerate(years):
        x = x0 + i * slot + (slot - w) / 2
        kept = round(cr * 0.75) if pre else cr
        f.rect(x, base - kept * s, w, kept * s, fill=INK)
        label(f, x + w / 2, base - kept * s / 2 + 6, f"{kept}%", on_ink=True, size=11)
        if pre:
            f.rect(x, base - cr * s, w, (cr - kept) * s, fill=hatch(f), stroke=INK,
                   stroke_width="2")
            label(f, x + w / 2, base - cr * s - 10, f"{cr}%", size=11)
        label(f, x + w / 2, base + 24, yr, size=11, bold=False)
    xr = x0 + 2 * slot
    f.line(xr, 84, xr, base, cls="", stroke=INK, stroke_width="2.5",
           stroke_dasharray="7 5")
    label(f, xr + 10, 96, "reform", anchor="start", size=13)
    # the cut, named beside the 2020 bar's hatched top
    x20 = x0 + (slot - w) / 2
    label(f, x20 - 6, base - (88 + 66) / 2 * s + 5, "× 0.75", anchor="end", size=12)
    label(f, BX0 + 4, 96, "claim ratio", anchor="start", size=12)
    baseline(f, 30, 330, base)
    return f


# ── the law of liability ─────────────────────────────────────────────────────

@mass("Duty to Defend", "A large solid shield of everything alleged, which the "
      "insurer must defend, with a smaller disc cut out of it for what is proven, "
      "the only part it must indemnify")
def duty_to_defend():
    f = vcard()
    shield(f, BCX, 226, 316)
    r = 56
    f.circle(BCX, 268, r, fill=SURF)
    label(f, BCX, 132, "defend", on_ink=True, size=16)
    label(f, BCX, 160, "all alleged", on_ink=True, size=12)
    label(f, BCX, 264, "indemnify", size=13)
    label(f, BCX, 286, "proven", size=12, bold=False)
    return f


@mass("Vicarious Liability", "A careless driver drawn in outline beside the car, "
      "with liability arrows running up to the car's owner, who consented, and to "
      "the employer, for driving at work, both solid")
def vicarious_liability():
    f = vcard()
    person(f, 104, 300, 66, solid=False)
    label(f, 104, 366, "driver", size=13)
    car(f, 238, 322, 104, solid=False)
    person(f, 76, 128, 62)
    label(f, 76, 180, "owner", size=13)
    tower(f, 282, 128, 66)
    label(f, 282, 180, "employer", size=13)
    f.arrow(96, 262, 80, 196, colour=INK, width=2.5)
    label(f, 82, 238, "consent", anchor="end", size=11)
    f.arrow(124, 262, 256, 194, colour=INK, width=2.5)
    label(f, 196, 248, "at work", anchor="start", size=11)
    return f


@mass("Limitation Period", "A time line from the act to fifteen years: the two-year "
      "basic period from discovery as a solid bar lying on the line under the "
      "outlined fifteen-year ultimate period, a claim marked inside the window solid "
      "and one after it outlined and barred")
def limitation_period():
    f = vcard()
    y = 300
    x0, px = 44, 18                      # 18 px a year, act at year 0
    disc_yr = 5

    def X(t):
        return x0 + t * px

    # the ultimate period above the line, the basic one lying on it
    f.rect(X(0), 176, X(15) - X(0), 36, fill="none", stroke=INK, stroke_width="2")
    label(f, X(15) - 10, 200, "ultimate 15 yrs", anchor="end", size=12)
    for t in (0, 15):
        f.line(X(t), 216, X(t), y - 2, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="3 4")
    f.rect(X(disc_yr), y - 30, 2 * px, 30, fill=INK)
    label(f, X(disc_yr + 2) + 8, y - 10, "basic 2 yrs", anchor="start", size=12)
    baseline(f, x0 - 8, X(15) + 8, y)
    for t, name in ((0, "act"), (disc_yr, "discovery"), (15, "15 yrs")):
        f.line(X(t), y, X(t), y + 6, cls="", stroke=INK, stroke_width="2")
        label(f, X(t), y + 40, name, size=11)
    # two claims as marks under the line: one started in time, one barred
    for t, solid in ((disc_yr + 1, True), (10, False)):
        pts = [(X(t), y + 4), (X(t) - 8, y + 18), (X(t) + 8, y + 18)]
        if solid:
            f.polygon(pts, fill=INK)
        else:
            f.polygon(pts, fill="none", stroke=INK, stroke_width="2")
    label(f, X(10), y + 40, "barred", size=12)
    return f


@mass("Class Action", "A crowd of claimants drawn in outline behind one solid "
      "representative plaintiff, whose single action goes to the court, with one "
      "claimant standing apart after opting out")
def class_action():
    f = vcard()
    for r in range(3):
        for c in range(3):
            person(f, 40 + c * 34, 126 + r * 48, 34, solid=False)
    label(f, 74, 264, "class", size=13)
    person(f, 184, 178, 84)
    label(f, 184, 244, "representative", size=11)
    f.arrow(222, 178, 252, 178, colour=INK, width=2.5)
    building(f, 294, 172, 70)
    label(f, 294, 230, "court", size=13)
    person(f, 44, 340, 34, solid=False)
    label(f, 70, 348, "opts out", anchor="start", size=12)
    return f


@mass("Structured Settlement", "A dashed $1M lump sum beside the outlined $900k "
      "annuity cost that buys an annuity instead, the annuity turned into a row of solid $52k "
      "payments standing on a time line for 30 years")
def structured_settlement():
    f = vcard()
    y, s = 330, 216 / 1_000_000
    w = 34
    _bar(f, 30, y, w, 1_000_000 * s, kind="line", dashed=True)
    top1 = y - 1_000_000 * s
    label(f, 30 + w / 2, top1 - 26, "lump sum", size=11)
    label(f, 30 + w / 2, top1 - 10, "$1M", size=12)
    _bar(f, 104, y, w, 900_000 * s, kind="line")
    top9 = y - 900_000 * s
    label(f, 104 + w / 2, top9 - 26, "annuity cost", size=11)
    label(f, 104 + w / 2, top9 - 10, "$900k", size=12)
    x0, x1 = 172, 330
    baseline(f, 18, x1 + 4, y)
    h = 52_000 * s
    for k in range(1, 31):
        payment(f, x0 + (x1 - x0) * (k - 0.5) / 30, y, h, width=3.2)
    ya = y - 60
    f.arrow(142, ya, x0 + 2, ya, colour=INK, width=2.5)
    f.line(x0 + 2, ya, x0 + 2, y - h - 6, cls="", stroke=INK, stroke_width="2")
    label(f, (142 + x0) / 2, ya - 8, "buys", size=11)
    for k, t in ((1, "1"), (30, "30")):
        xk = x0 + (x1 - x0) * (k - 0.5) / 30
        f.line(xk, y, xk, y + 6, cls="", stroke=INK, stroke_width="2")
        label(f, xk, y + 24, t, size=11, bold=False)
    label(f, (x0 + x1) / 2, y + 24, "years", size=11, bold=False)
    label(f, (x0 + x1) / 2 + 12, y - h - 14, "$52k a year", size=12)
    return f


@mass("Agricultural Insurance", "A column of four programs stacked up a rising "
      "loss: AgriInvest's savings at the bottom, then AgriStability, the solid "
      "AgriInsurance layer, and the dashed AgriRecovery for disasters at the top")
def agricultural_insurance():
    f = vcard()
    layers = [("AgriInvest", 42, "line"), ("AgriStability", 60, "line"),
              ("AgriInsurance", 82, "solid"), ("AgriRecovery", 94, "dash")]
    x, w, y = 84, 100, 374
    for name, h, kind in layers:
        top = y - h + 4
        if kind == "solid":
            f.rect(x, top, w, h - 4, fill=INK)
        else:
            f.rect(x, top, w, h - 4, fill="none", stroke=INK, stroke_width="2",
                   **({"stroke_dasharray": "6 4"} if kind == "dash" else {}))
        label(f, x + w + 12, top + (h - 4) / 2 + 5, name, anchor="start", size=12)
        y -= h
    f.arrow(56, 374, 56, y + 8, colour=INK, width=2.5)
    label(f, 56, y - 6, "loss", size=12)
    return f


@mass("Employment Insurance", "Weekly earnings of $700, $1,200 and $2,400 as "
      "outline bars (earnings), the part above the $1,200 maximum hatched, and inside "
      "each the 55% benefit solid: $385, $660 and $660, each with the share it "
      "replaces under it, 55%, 55% and 27.5%")
def employment_insurance():
    f = vcard()
    base, s, w = 346, 236 / 2400, 64
    cap = 1200
    workers = [(700, "55%"), (1200, "55%"), (2400, "27.5%")]
    x0, slot = 44, 96
    for i, (earn, rate) in enumerate(workers):
        x = x0 + i * slot
        insured = min(earn, cap)
        f.rect(x, base - insured * s, w, insured * s, fill="none", stroke=INK,
               stroke_width="2")
        if earn > cap:
            f.rect(x, base - earn * s, w, (earn - cap) * s, fill=hatch(f), stroke=INK,
                   stroke_width="2")
        b = 0.55 * insured
        f.rect(x, base - b * s, w, b * s, fill=INK)
        # the benefit and, under it, the share of earnings it replaces
        yb = base - b * s / 2
        if i == 1:
            # the middle worker names the two parts of a bar
            label(f, x + w / 2, base - (insured + b) * s / 2 + 5, "earnings", size=11)
            label(f, x + w / 2, yb - 13, "benefit", on_ink=True, size=11)
            yb += 8
        label(f, x + w / 2, yb - 1, f"{b:.0f}", on_ink=True, size=12)
        label(f, x + w / 2, yb + 15, rate, on_ink=True, size=11, bold=False)
        label(f, x + w / 2, base + 24, f"${earn:,}", size=11, bold=False)
    _dash(f, 30, 330, base - cap * s)
    label(f, 36, base - cap * s - 8, "max", anchor="start", size=11)
    baseline(f, 30, 330, base)
    return f


@mass("Flood Insurance", "A riverbank in cross-section stepping down to the solid "
      "river, two flood levels dashed, a rare flood above and a frequent one below: homes high on the bank above both are "
      "insurable, one between the levels is priced high, and one at the water's "
      "edge, crossed out, is not")
def flood_insurance():
    f = vcard()
    bank = [(20, 168), (120, 168), (170, 268), (216, 268), (250, 322), (280, 322),
            (320, 388)]
    river, lv1, lv2 = 328, 222, 276
    xr = 280 + (river - 322) * 40 / 66
    f.polygon([(xr, river), (340, river), (340, 388), (320, 388)], fill=INK)
    for lv, xa in ((lv1, 120 + (lv1 - 168) * 0.5), (lv2, 216 + (lv2 - 268) * 34 / 54)):
        f.line(xa, lv, 338, lv, cls="", stroke=INK, stroke_width="2.5",
               stroke_dasharray="7 5")
    f.poly(bank, cls="", fill="none", stroke=INK, stroke_width="2.5")
    s = 36
    for x in (44, 88):
        house(f, x, 168 - s / 2 - 1, s)
    label(f, 66, 128, "insurable", size=12)
    for xh, base_y, crossed in ((193, 268, False), (265, 322, True)):
        house(f, xh, base_y - s / 2 - 1, s, solid=False)
        if crossed:
            _cross(f, xh, base_y - s / 2, 16)
    label(f, 214, 242, "priced high", anchor="start", size=12)
    label(f, 235, 316, "uninsurable", anchor="end", size=12)
    # which flood each line is: the higher water comes more rarely
    label(f, 338, lv1 - 8, "rare flood", anchor="end", size=12)
    label(f, 338, lv2 - 8, "frequent flood", anchor="end", size=12)
    return f


@mass("Guaranty Funds", "A failed insurer crossed out above the shortfall it leaves, "
      "the shortfall split into four solid pieces paid by the surviving insurers "
      "below in proportion to their market shares of 40%, 30%, 20% and 10%")
def guaranty_funds():
    f = vcard()
    tower(f, 70, 110, 64, solid=False)
    _cross(f, 70, 110, 26)
    label(f, 112, 116, "failed", anchor="start", size=13)
    x0, x1, y0, h = 36, 324, 166, 38
    shares = (0.40, 0.30, 0.20, 0.10)
    f.rect(x0, y0, x1 - x0, h, fill=INK)
    cuts, acc = [], x0
    for sh in shares[:-1]:
        acc += (x1 - x0) * sh
        cuts.append(acc)
    knockout_lines(f, xs=cuts, box=(x0, y0, x1, y0 + h), width=3)
    label(f, 230, 150, "shortfall $78M", size=12)
    acc = x0
    for sh in shares:
        cx = acc + (x1 - x0) * sh / 2
        acc += (x1 - x0) * sh
        s = 40 + 90 * sh
        tower(f, cx, 352 - s / 2, s)
        f.arrow(cx, 350 - s - 4, cx, y0 + h + 8, colour=INK, width=2.5)
        label(f, cx, 374, f"{sh:.0%}", size=12)
    return f


@mass("PACICC", "A failed member insurer crossed out, its policyholders covered by "
      "PACICC's shield, which the surviving member insurers pay into by assessments "
      "sized by market share")
def pacicc():
    f = vcard()
    tower(f, 64, 122, 60, solid=False)
    _cross(f, 64, 122, 24)
    label(f, 64, 176, "failed", size=12)
    for x in (246, 280, 314):
        person(f, x, 126, 36, solid=False)
    label(f, 280, 92, "policyholders", size=12)
    shield(f, BCX, 210, 64)
    label(f, BCX + 40, 216, "PACICC", anchor="start", size=13)
    f.arrow(BCX + 28, 190, 250, 158, colour=INK, width=2.5)
    for i, share in enumerate((0.40, 0.30, 0.20, 0.10)):
        x, s = 64 + 77 * i, 40 + 90 * share
        tower(f, x, 356 - s / 2, s)
        f.arrow(x + (BCX - x) * 0.1, 352 - s - 4, BCX + (x - BCX) * 0.2, 254,
                colour=INK, width=1.8 + share * 6)
    return f


@mass("Health Care Insurance", "A household's health spending as one bar: the "
      "tax-funded province, a solid building, paying the larger hospital and doctor "
      "share solid, and a private insurer, an outline tower, paying the drugs and "
      "dental rest in outline")
def health_care_insurance():
    f = vcard()
    x0, x1 = 36, 324
    split = x0 + (x1 - x0) * 0.68
    building(f, (x0 + split) / 2, 116, 64)
    label(f, (x0 + split) / 2, 170, "province", size=12)
    tower(f, (split + x1) / 2, 116, 64, solid=False)
    label(f, (split + x1) / 2, 170, "insurer", size=12)
    y0, h = 212, 60
    f.arrow((x0 + split) / 2, 178, (x0 + split) / 2, y0 - 6, colour=INK, width=2.5)
    f.arrow((split + x1) / 2, 178, (split + x1) / 2, y0 - 6, colour=INK, width=2.5)
    f.rect(x0, y0, split - x0, h, fill=INK)
    f.rect(split, y0, x1 - split, h, fill="none", stroke=INK, stroke_width="2")
    label(f, (x0 + split) / 2, y0 + h / 2 + 6, "hospital, doctor", on_ink=True, size=12)
    label(f, (split + x1) / 2, y0 + h / 2 - 3, "drugs,", size=11)
    label(f, (split + x1) / 2, y0 + h / 2 + 15, "dental", size=11)
    yb = y0 + h + 10
    f.path(f"M{x0:.1f},{yb:.1f} V{yb + 10:.1f} H{x1:.1f} V{yb:.1f}", cls="",
           fill="none", stroke=INK, stroke_width="2")
    f.line(BCX, yb + 10, BCX, yb + 24, cls="", stroke=INK, stroke_width="2")
    person(f, BCX, 338, 52)
    label(f, BCX, 386, "household", size=12)
    return f
