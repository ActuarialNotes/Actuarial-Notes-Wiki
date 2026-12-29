"""Direction A, "Mass": Exam 6C figures, set 2 (the auto product and the start of
insurance law).

Conventions in this set:
- the auto pages share one picture of a collision: two kit cars meeting nose to
  nose, the insured's ("you") solid and the other driver's an outline, with the
  parties as persons and their insurers as towers;
- what a party is paid, or the subject of the page, is solid; context is an
  outline; what is taken off, unpaid or over a cap is hatched; a claim that is
  removed (the right to sue, a claim against the other insurer) is a dashed
  arrow struck out with an ink cross;
- a cap or a limit is a dashed line, or a heavy ink stop at the end of a bar;
- court pages draw the court with the kit's building, the ruling or code with
  its document.

Numbers are the old builders' (`scripts/figures_exam_6c.py`) and the concept
pages' worked examples: the $45,000 tort deductible against awards of $18,000,
$40,000, $120,000 and $350,000; DCPD paying 75% of the damage with 25% fault;
the $3,500 MIG cap; the $65,000 non-catastrophic and $1,000,000 catastrophic
limits; medical $65,000 (paid $41,000) and attendant care $36,000 (paid
$22,000); the bad-faith award of $320k benefit, $100k aggravated, $1M punitive
and $180k costs, $1.6M in all; Whiten's $1M on a $345k claim.
"""
from __future__ import annotations

from mass_kit import (mass, label, hatch, baseline, vcard, knockout_lines,
                      person, building, tower, document, car, house, INK, SURF,
                      BX0, BY0, BX1, BY1, BCX, BCY)


# ── shared pieces ────────────────────────────────────────────────────────────

def _car_left(f, cx, cy, s, solid=True):
    """The kit's car, mirrored to face left."""
    f.raw(f'<g transform="translate({2 * cx:g},0) scale(-1,1)">')
    car(f, cx, cy, s, solid=solid)
    f.raw("</g>")


def _collision(f, cx, cy, L=110):
    """The shared collision: your car (solid) nose to nose with the other
    driver's (outline)."""
    car(f, cx - L / 2 - 2, cy, L, solid=True)
    _car_left(f, cx + L / 2 + 2, cy, L, solid=False)


def _strike(f, cx, cy, r=10, width=3):
    """An ink cross over a removed claim."""
    for dx in (-r, r):
        f.line(cx - dx, cy - r, cx + dx, cy + r, cls="", stroke=SURF,
               stroke_width=str(width + 4), stroke_linecap="round")
        f.line(cx - dx, cy - r, cx + dx, cy + r, cls="", stroke=INK,
               stroke_width=str(width), stroke_linecap="round")


def _dash_arrow(f, x1, y1, x2, y2):
    f.arrow(x1, y1, x2, y2, colour=INK, width=2, dash=True)


# ── the auto product ─────────────────────────────────────────────────────────

@mass("Take-All-Comers Rule", "An applicant and their car checked against the "
      "insurer's filed rules: an applicant who meets them leads to a solid insurer "
      "that must write the policy, one who fails them by a dashed arrow to the "
      "Facility Association drawn as an outline")
def take_all_comers_rule():
    f = vcard()
    # the applicant comes forward; they are checked against the filed rules;
    # meeting them, the insurer must write; failing them, the Facility Association
    with f.phase(1), f.together():
        person(f, 56, 124, 56)
        car(f, 116, 140, 56, solid=False)
        label(f, 84, 186, "applicant", size=12)
    with f.phase(2):
        f.arrow(152, 128, 216, 128, colour=INK, width=2)
        document(f, 256, 124, 58, solid=False)
        label(f, 256, 186, "filed rules", size=12)
    with f.phase(3):
        f.arrow(236, 204, 136, 260, colour=INK, width=2)
        label(f, 176, 222, "meets", anchor="end", size=12)
    with f.phase(4):
        _dash_arrow(f, 266, 204, 276, 260)
        label(f, 284, 236, "fails", anchor="start", size=12)
    with f.phase(3):
        with f.emph(1.1):
            tower(f, 104, 308, 72)
        label(f, 104, 368, "must write", size=12)
    with f.phase(4):
        tower(f, 280, 312, 56, solid=False)
        label(f, 280, 368, "Facility Assoc.", size=11)
    return f


@mass("Automobile Insurance Reform", "Ten years of claim cost as bars under the "
      "approved rate drawn as a stepped line, the first bar named claim cost: cost climbs past the rate, the gap "
      "above it hatched as the crisis, a dashed reform line cuts the cost back "
      "below the rate, and the climb starts again")
def automobile_insurance_reform():
    f = vcard()
    base, w, step, x0 = 352, 20, 29, 42
    cost = [100, 122, 148, 178, 212, 120, 138, 160, 186, 214]
    rate = [104, 104, 134, 134, 164, 164, 164, 164, 190, 190]
    # the approved rate is laid down; year by year the cost climbs past it (the
    # crisis); the reform drops and the next year's cost starts at the last
    # year's height and is cut back below the rate; then the climb starts again
    for k, (c, r) in enumerate(zip(cost, rate)):
        x = x0 + k * step
        low = min(c, r)
        if k == 5:
            how = f.motion("M", sy=cost[4] / low, dur=1.1, gap=0.4)
        else:
            how = f.motion("U", gap=0.2)
        with f.phase(2 if k < 5 else 4):
            with how:
                f.rect(x, base - low, w, low, fill=INK)
            if c > r:
                with f.motion("U", dur=0.4, gap=0.2):
                    f.rect(x, base - c, w, c - r, fill=hatch(f, gap=4), stroke=INK,
                           stroke_width="2")
    # the approved rate, a step trailing the cost
    d = []
    for k, r in enumerate(rate):
        xa, xb = x0 + k * step - 4, x0 + k * step + w + 5
        d.append(f"{'M' if k == 0 else 'L'}{xa:.1f},{base - r:.1f} L{xb:.1f},{base - r:.1f}")
    with f.phase(1), f.motion("W", dur=1.0):
        f.path(" ".join(d), cls="", fill="none", stroke=INK, stroke_width="2.5",
               stroke_linejoin="round")
    with f.together():
        baseline(f, 32, 334, base)
    xr = x0 + 4 * step + w + (step - w) / 2
    with f.phase(3):
        with f.motion("T", dur=0.6):
            f.line(xr, 112, xr, base, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="5 4")
        label(f, xr, 100, "reform", size=12)
    # the crisis named on its first hatched block; the bars named once, along
    # the first of them
    with f.phase(2):
        label(f, x0 + step - 4, base - cost[1] + 4, "crisis", anchor="end", size=12)
        xc, yc = x0 + w / 2 + 4.5, base - cost[0] / 2
        f.raw(f'<g transform="rotate(-90 {xc:.1f} {yc:.1f})">')
        label(f, xc, yc, "claim cost", size=11, on_ink=True)
        f.raw("</g>")
    with f.phase(1):
        label(f, x0 + 6 * step + w / 2, base - 164 - 12, "rate", size=12)
    with f.together():
        label(f, 183, base + 24, "years", size=11, bold=False)
    return f


@mass("No-Fault Insurance", "The shared collision, then the injured driver paid "
      "benefits by their own insurer, a solid arrow from tower to person, while "
      "the dashed arrow of a lawsuit against the driver at fault is struck out")
def no_fault_insurance():
    f = vcard()
    # the collision; the two drivers; your own insurer pays you benefits; the
    # lawsuit against the driver at fault is reached for and struck out
    with f.phase(1), f.together():
        _collision(f, BCX, 140)
    with f.phase(3):
        tower(f, 52, 290, 64)
        label(f, 52, 350, "own insurer", size=11)
        with f.emph(1.15):
            f.arrow(88, 290, 130, 290, colour=INK, width=2)
        label(f, 109, 270, "benefits", size=11)
    with f.phase(2), f.together():
        person(f, 166, 290, 62)
        label(f, 166, 350, "you", size=12)
    with f.phase(4):
        with f.motion("R", dur=0.7, gap=0.5):
            _dash_arrow(f, 204, 300, 268, 300)
        with f.motion("P", gap=0):
            _strike(f, 236, 300)
        label(f, 236, 276, "sue", size=12)
    with f.phase(2), f.together():
        person(f, 306, 290, 62, solid=False)
        label(f, 306, 350, "at fault", size=12)
    return f


@mass("Statutory Accident Benefits", "A regulation fixing the caps on two benefit "
      "bars: attendant care paid $22,000 against a $36,000 cap and medical paid "
      "$41,000 against a $65,000 cap, each paid part solid and the rest of the way "
      "to its cap an outline")
def statutory_accident_benefits():
    f = vcard()
    # the regulation comes first; it fixes each benefit's cap; then what is paid
    # runs along each bar and stops short of its cap
    with f.phase(1):
        document(f, 150, 112, 56)
        label(f, 190, 116, "regulation", anchor="start", size=12)
    x0, s = 50, 250 / 65
    for y, cap, paid, name in ((210, 36, 22, "attendant care"),
                               (306, 65, 41, "medical")):
        h = 38
        with f.phase(3):
            with f.motion("D", dur=0.7):
                f.rect(x0, y, cap * s, h, fill="none", stroke=INK, stroke_width="2")
        with f.phase(4):
            with f.motion("R", dur=0.9, gap=0.3):
                f.rect(x0, y, paid * s, h, fill=INK)
            label(f, x0 + paid * s / 2, y + h / 2 + 6, f"{paid},000", size=12, on_ink=True)
        xc = x0 + cap * s
        with f.phase(3):
            with f.motion("P"):
                f.line(xc, y - 8, xc, y + h + 8, cls="", stroke=INK, stroke_width="5")
            label(f, xc, y + h + 26, f"cap {cap},000", size=11)
            label(f, x0, y - 12, name, anchor="start", size=12)
    with f.phase(2):
        f.arrow(176, 146, 186, 192, colour=INK, width=2)
        f.arrow(186, 142, 292, 288, colour=INK, width=2)
    return f


@mass("Minor Injury Guideline", "Claims inside the MIG as bars cut flat at a "
      "dashed $3,500 cap, the treatment above it hatched as unpaid, beside two "
      "taller solid claims that escaped the guideline and are not capped")
def minor_injury_guideline():
    f = vcard()
    base, cap = 340, 88
    inside = [64, 124, 96, 150, 80, 118]
    w, step = 22, 30
    x0 = 36
    # the cap is set; the claims inside the MIG rise one by one and stop at it;
    # the treatment above it is left unpaid; the claims outside it rise past it
    for k, h in enumerate(inside):
        x = x0 + k * step
        with f.phase(2), f.motion("U", gap=0.2):
            f.rect(x, base - min(h, cap), w, min(h, cap), fill=INK)
        if h > cap:
            with f.phase(3), f.motion("F", dur=0.5, gap=0.2):
                f.rect(x, base - h, w, h - cap, fill=hatch(f, gap=4), stroke=INK,
                       stroke_width="2")
    xe = x0 + 5 * step + w
    with f.phase(1):
        with f.motion("R", dur=0.6):
            f.line(x0 - 8, base - cap, xe + 8, base - cap, cls="", stroke=INK,
                   stroke_width="2.5", stroke_dasharray="6 4")
        label(f, x0 - 6, base - cap - 76, "$3,500 cap", anchor="start", size=12)
        f.line(x0 + 30, base - cap - 66, x0 + 30, base - cap - 6, cls="", stroke=INK,
               stroke_width="2")
    with f.phase(4), f.motion("U", dur=0.8, gap=0.3):
        for x, h in ((250, 196), (290, 250)):
            f.rect(x, base - h, 26, h, fill=INK)
    with f.together():
        baseline(f, 26, 330, base)
        label(f, (x0 + xe) / 2, base + 24, "inside the MIG", size=12)
    with f.phase(4):
        label(f, 283, base + 24, "outside it", size=12)
    return f


@mass("Catastrophic Impairment", "A solid square of area $1,000,000, the "
      "catastrophic limit, with the $65,000 non-catastrophic limit as a small "
      "square cut out of its corner: the designation raises the limit fifteen-fold")
def catastrophic_impairment():
    f = vcard()
    side = 236
    x0, y1 = 62, 344
    small = side * (65_000 / 1_000_000) ** 0.5     # 60 px
    # the $65,000 limit is the small square; the designation grows the limit out
    # of that corner, from the small square's size to fifteen times its area
    with f.phase(2), f.motion("M", sx=small / side, sy=small / side,
                              origin="0 100%", dur=1.5):
        f.rect(x0, y1 - side, side, side, fill=INK)
    with f.phase(1):
        with f.motion("P"):
            f.rect(x0, y1 - small, small, small, fill=SURF, stroke=INK, stroke_width="2")
    with f.phase(3):
        label(f, x0 + small / 2 + 4, y1 - small - 12, "$65,000", size=12, on_ink=True)
        with f.emph(1.15):
            label(f, x0 + side / 2 + 20, y1 - side / 2, "$1,000,000", size=17, on_ink=True)
    with f.phase(1):
        label(f, x0 + small / 2, y1 + 26, "non-cat.", size=12)
    with f.phase(3):
        label(f, x0 + side, y1 + 26, "catastrophic", anchor="end", size=12)
    return f


@mass("Tort Threshold and Deductible", "Four assessed awards as bars: $350,000, "
      "$120,000 and $40,000 above the threshold line, each with the $45,000 "
      "deductible hatched off its start so $305,000, $75,000 and $0 are paid, and "
      "the $18,000 claim below the line dashed, failing the threshold; each row is "
      "named by its award")
def tort_threshold_and_deductible():
    f = vcard()
    x0, s, h = 70, 0.74, 28
    xd = x0 + 45 * s
    rows = [(96, 350, "$350k", "$305,000"), (166, 120, "$120k", "$75,000"),
            (236, 40, "$40k", "$0")]
    # four awards; the threshold sorts them and the one below it gets nothing;
    # the deductible is set; each award that passed runs out from zero, its
    # first $45,000 hatched off and only the rest paid
    for y, amt, award, paid in rows:
        with f.together():
            label(f, x0 - 8, y + h / 2 + 5, award, anchor="end", size=11)
        with f.phase(3):
            with f.motion("R", dur=0.4, gap=0.4):
                f.rect(x0, y, min(amt, 45) * s, h, fill=hatch(f, gap=4), stroke=INK,
                       stroke_width="2")
            if amt > 45:
                with f.motion("R", dur=0.3 + amt / 350 * 0.6, gap=0.3):
                    f.rect(xd, y, (amt - 45) * s, h, fill=INK)
            f.beat(0.1)
            if amt > 200:
                label(f, xd + (amt - 45) * s / 2, y + h / 2 + 6, paid, size=12, on_ink=True)
            else:
                label(f, x0 + amt * s + 10, y + h / 2 + 6, paid, anchor="start", size=12)
            f.beat(0.2)
    # the threshold: a divider set apart from the bars, passing above it and
    # failing below; a claim below it never reaches the deductible
    ty = 304
    with f.phase(1):
        with f.motion("R", dur=0.6):
            f.line(28, ty, 332, ty, cls="", stroke=INK, stroke_width="3")
        label(f, 332, ty - 10, "meets threshold", anchor="end", size=12)
        label(f, 332, ty + 22, "fails", anchor="end", size=12)
    y = 330
    with f.together():
        label(f, x0 - 8, y + h / 2 + 5, "$18k", anchor="end", size=11)
    with f.phase(1):
        f.rect(x0, y, 18 * s, h, fill="none", stroke=INK, stroke_width="2",
               stroke_dasharray="4 3")
        label(f, x0 + 18 * s + 10, y + h / 2 + 6, "$0", anchor="start", size=12)
    with f.phase(2):
        with f.motion("T", dur=0.6):
            f.line(xd, 84, xd, 278, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="5 4")
        label(f, xd + 6, 80, "deductible", anchor="start", size=12)
    return f


@mass("Direct Compensation Property Damage", "The shared collision, then the "
      "insured's damage as one bar, 75% solid and paid by their own insurer and "
      "25% hatched for their own share of fault, while the claim against the other "
      "driver's insurer is a dashed arrow struck out")
def direct_compensation_property_damage():
    f = vcard()
    # the collision; your damage is one bar, split by your share of the fault;
    # your own insurer pays the rest; the claim on the other insurer is struck out
    with f.phase(1), f.together():
        _collision(f, BCX, 120)
    x0, x1, y, h = 50, 310, 182, 40
    xs = x0 + 0.75 * (x1 - x0)
    with f.phase(2):
        with f.motion("R", dur=0.75, gap=0.75):
            f.rect(x0, y, xs - x0, h, fill=INK)
        with f.motion("R", dur=0.3):
            f.rect(xs, y, x1 - xs, h, fill=hatch(f), stroke=INK, stroke_width="2")
    with f.phase(3), f.emph(1.15):
        label(f, (x0 + xs) / 2, y + h / 2 + 6, "75% paid", size=13, on_ink=True)
    with f.phase(2):
        label(f, (xs + x1) / 2, y + h + 22, "25% fault", size=11)
    with f.phase(3):
        tower(f, 92, 318, 66)
        label(f, 92, 376, "own insurer", size=11)
        f.arrow(102, 280, 122, y + h + 8, colour=INK, width=2)
    with f.phase(4):
        tower(f, 272, 318, 66, solid=False)
        label(f, 272, 376, "other insurer", size=11)
        with f.motion("F", dur=0.5, gap=0.6):
            _dash_arrow(f, 196, y + h + 40, 248, 280)
        with f.motion("P", gap=0):
            _strike(f, 222, 262)
    return f


@mass("Fault Determination Rules", "A rear-end collision on a road, both cars "
      "facing the same way: under the car behind, four solid quarter blocks for "
      "100% at fault; under the car in front, four empty ones for 0%")
def fault_determination_rules():
    f = vcard()
    road = 168
    # the scenario: one car behind another, hit from the rear; the rule then
    # counts fault out in quarters, all four to the car behind, none to the other
    with f.together():
        baseline(f, 26, 334, road)
    with f.phase(1):
        car(f, 116, road - 20, 96, solid=True)
    with f.together():
        car(f, 216, road - 20, 96, solid=False)
    with f.phase(1):
        f.arrow(282, road - 32, 326, road - 32, colour=INK, width=2)
        label(f, 116, 108, "behind", size=12)
    with f.together():
        label(f, 216, 108, "in front", size=12)
    for cx, k_solid, pct in ((96, 4, "100%"), (264, 0, "0%")):
        c, gap = 26, 6
        xa = cx - (4 * c + 3 * gap) / 2
        with f.phase(2 if k_solid else 3):
            for k in range(4):
                x = xa + k * (c + gap)
                if k < k_solid:
                    with f.motion("U", gap=0.3):
                        f.rect(x, 232, c, 60, fill=INK)
                else:
                    with f.motion("F", gap=0.15):
                        f.rect(x, 232, c, 60, fill="none", stroke=INK, stroke_width="2")
            if k_solid:
                with f.emph(1.15):
                    label(f, cx, 330, pct, size=18)
            else:
                label(f, cx, 330, pct, size=18)
            label(f, cx, 356, "at fault", size=11)
    return f


@mass("Uninsured Automobile Coverage", "An uninsured car, drawn as an outline, and "
      "a hit-and-run car, dashed because it is never identified, both striking the "
      "insured's solid car, and the insured's own insurer paying for it")
def uninsured_automobile_coverage():
    f = vcard()
    # the insured; struck by a car with no insurance; or by one never identified;
    # with no one else to claim from, the insured's own insurer pays
    with f.phase(2):
        car(f, 76, 118, 82, solid=False)
        label(f, 76, 162, "uninsured", size=12)
    with f.phase(3):
        with f.together():
            f.raw('<g stroke-dasharray="5 4">')
            _car_left(f, 284, 118, 82, solid=False)
            f.raw("</g>")
            for x in (284 - 0.28 * 82, 284 + 0.28 * 82):     # its wheels, undashed
                f.circle(x, 118 + 0.1 * 82, 0.1 * 82, fill=INK, stroke=SURF, stroke_width="2.5")
        label(f, 284, 162, "hit-and-run", size=12)
    with f.phase(1):
        car(f, BCX, 228, 92)
        label(f, BCX, 270, "insured", size=12)
    with f.phase(2):
        f.arrow(100, 176, 138, 206, colour=INK, width=2)
    with f.phase(3):
        f.arrow(260, 176, 222, 206, colour=INK, width=2)
    with f.phase(4):
        tower(f, 96, 326, 60, solid=False)
        label(f, 96, 382, "own insurer", size=12)
        with f.emph(1.15):
            f.arrow(128, 318, 162, 278, colour=INK, width=2)
        label(f, 154, 316, "pays", anchor="start", size=12)
    return f


@mass("Insurance Bureau of Canada", "Four member insurers as outline towers feeding "
      "up into the IBC drawn solid, and the IBC's arrows out to government, to "
      "industry data and to consumers")
def insurance_bureau_of_canada():
    f = vcard()
    # the member insurers, one by one, feed up into the IBC; the IBC then
    # speaks for them to government, in data and to consumers
    outs = [(64, "government", building), (BCX, "data", document),
            (296, "consumers", person)]
    for x, name, fn in outs:
        with f.phase(4), f.together():
            label(f, x, 80, name, size=11)
            fn(f, x, 116, 44, solid=False)
        with f.phase(3):
            f.arrow(BCX + (x - BCX) * 0.16, 184, x + (BCX - x) * 0.08, 148,
                    colour=INK, width=2)
    with f.phase(2):
        with f.emph(1.1):
            tower(f, BCX, 222, 68)
        label(f, BCX + 30, 228, "IBC", anchor="start", size=14)
    with f.phase(1):
        for x in (66, 142, 218, 294):
            tower(f, x, 330, 42, solid=False)
            f.arrow(x + (BCX - x) * 0.12, 304, BCX + (x - BCX) * 0.14, 264,
                    colour=INK, width=2)
        label(f, BCX, 378, "members", size=12)
    return f


@mass("Code of Consumer Rights and Responsibilities", "A voluntary code as a solid "
      "document over an insurer and a consumer, rights running to the consumer and "
      "duties back to the insurer, the way to a court struck out: no statutory "
      "remedy")
def code_of_consumer_rights():
    f = vcard()
    # the insurer and the consumer; the code set over them; rights run one way
    # and duties back; the way on to a court is tried and struck out
    with f.phase(2):
        document(f, BCX, 110, 52)
        label(f, BCX + 32, 114, "code", anchor="start", size=13)
    with f.phase(1), f.together():
        tower(f, 58, 210, 72, solid=False)
        label(f, 58, 268, "insurer", size=12)
        person(f, 302, 212, 64, solid=False)
        label(f, 302, 268, "consumer", size=12)
    with f.phase(3):
        with f.motion("R", dur=0.8, gap=0.4):
            f.arrow(96, 190, 262, 190, colour=INK, width=2)
        label(f, BCX, 180, "rights", size=12)
        f.beat(0.3)
        with f.motion("L", dur=0.8, gap=0.4):
            f.arrow(262, 230, 96, 230, colour=INK, width=2)
        label(f, BCX, 252, "duties", size=12)
    with f.phase(4):
        with f.motion("F", dur=0.5):
            _dash_arrow(f, BCX, 272, BCX, 314)
    with f.phase(5), f.motion("P", gap=0):
        _strike(f, BCX, 292)
    with f.phase(4):
        building(f, BCX, 348, 50, solid=False)
    with f.phase(5):
        label(f, BCX + 36, 350, "no court remedy", anchor="start", size=11)
    return f


# ── insurance law ────────────────────────────────────────────────────────────

@mass("Court Case", "A court's building with its ruling, arrows fanning out to four "
      "open claims, each reserve an outline column topped with the solid increment "
      "the ruling added, one column labelled reserve and + ruling")
def court_case():
    f = vcard()
    # four open claims stand at their reserves; the court rules; the ruling
    # reaches each claim, and each reserve grows by what the ruling added
    with f.phase(2):
        building(f, BCX - 26, 110, 58)
        document(f, BCX + 38, 114, 44, solid=False)
        label(f, BCX + 66, 118, "ruling", anchor="start", size=12)
    base, w = 348, 56
    for i, old in enumerate([58, 82, 48, 70]):
        x = 78 + 68 * i
        new = old * 1.6
        with f.phase(3):
            f.arrow(BCX + (x - BCX) * 0.2, 152, x, base - new - 10, colour=INK, width=2)
        with f.phase(1), f.motion("U", gap=0.15):
            f.rect(x - w / 2, base - old, w, old, fill="none", stroke=INK, stroke_width="2")
        with f.phase(4), f.motion("U", dur=0.7, gap=0.25):
            f.rect(x - w / 2, base - new, w, new - old - 2, fill=INK)
        if i == 1:
            # one column names its two parts
            with f.phase(1):
                label(f, x, base - old / 2 + 5, "reserve", size=11)
            with f.phase(4):
                label(f, x, base - old - (new - old) / 2 + 5, "+ ruling", size=11, on_ink=True)
    with f.together():
        baseline(f, 30, 330, base)
        label(f, BCX, base + 24, "open claims", size=12)
    return f


@mass("Duty of Good Faith", "An insurer and an insured facing each other, an arrow "
      "of fair dealing running from insurer to insured above them and an arrow of "
      "disclosure running back below: the duty runs both ways")
def duty_of_good_faith():
    f = vcard()
    # the two parties; fair dealing runs from the insurer to the insured; then
    # disclosure runs back from the insured to the insurer
    with f.phase(2):
        with f.motion("R", dur=1.0):
            f.arrow(76, 140, 284, 140, colour=INK, width=2.5)
        label(f, BCX, 126, "fair dealing", size=13)
    with f.phase(1), f.together():
        tower(f, 76, 236, 92)
        label(f, 76, 304, "insurer", size=13)
        person(f, 284, 236, 84)
        label(f, 284, 304, "insured", size=13)
    with f.phase(3):
        with f.motion("L", dur=1.0):
            f.arrow(284, 334, 76, 334, colour=INK, width=2.5)
        label(f, BCX, 360, "disclosure", size=13)
    return f


@mass("Bad Faith Damages", "One bar of a bad-faith award, $1.6M: the $320k policy "
      "benefit as an outline up to the dashed policy limit, and above it, solid and "
      "unbounded by the limit, $100k aggravated, $1M punitive and $180k costs")
def bad_faith_damages():
    f = vcard()
    base, s = 372, 280 / 1600
    x0, w = 108, 74
    parts = [(320, None), (100, "aggravated $100k"), (1000, "punitive $1M"),
             (180, "costs $180k")]
    # the policy limit, and the benefit that fills it; then the damages pile on
    # above the limit, one head at a time; then the whole award is named
    y = base
    cuts = []
    for amt, name in parts:
        h = amt * s
        top = y - h
        if name is None:
            with f.phase(2):
                f.rect(x0, top, w, h, fill="none", stroke=INK, stroke_width="2")
                label(f, x0 + w / 2, top + h / 2 + 6, "$320k", size=12)
            y_lim = top
        else:
            with f.phase(3):
                with f.motion("U", dur=0.3 + amt / 1000 * 0.6, gap=0.3 + amt / 1000 * 0.4):
                    f.rect(x0, top, w, h, fill=INK)
                label(f, x0 + w + 10, top + h / 2 + 5, name, anchor="start", size=11)
                f.beat(0.15)
            cuts.append(top)
        y = top
    with f.phase(3):
        knockout_lines(f, ys=cuts[:-1], box=(x0, 0, x0 + w, 0), width=2.5)
    with f.phase(1):
        with f.motion("R", dur=0.6):
            f.line(28, y_lim, x0 + w + 4, y_lim, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="6 4")
        label(f, 100, y_lim - 10, "policy limit", anchor="end", size=11)
    with f.phase(4), f.emph(1.2):
        label(f, x0 + w / 2, y - 10, "$1.6M", size=14)
    return f


@mass("Punitive Damages", "Whiten as two bars: the $345k fire claim as an outline "
      "under a house, and the $1M punitive award under the court as a solid bar "
      "nearly three times taller")
def punitive_damages():
    f = vcard()
    base, s = 352, 214 / 1000
    # the fire claim stands at $345k; the punitive award starts as a bar that
    # size on the claim and travels to its place, growing to nearly three times it
    for x, amt, name, solid, icon in ((98, 345, "claim", False, "house"),
                                      (254, 1000, "punitive", True, "court")):
        h = amt * s
        if solid:
            with f.phase(2), f.motion("M", x=98 - 254, sy=345 / 1000, dur=1.5):
                f.rect(x - 40, base - h, 80, h, fill=INK)
            with f.phase(3):
                with f.emph(1.2):
                    label(f, x, base - h / 2 + 6, "$1M", size=16, on_ink=True)
                building(f, x, base - h - 34, 48)
        else:
            with f.phase(1):
                f.rect(x - 40, base - h, 80, h, fill="none", stroke=INK, stroke_width="2")
                label(f, x, base - h / 2 + 6, "$345k", size=14)
                house(f, x, base - h - 34, 48, solid=False)
        with f.together():
            label(f, x, base + 24, name, size=12)
    with f.together():
        baseline(f, 34, 326, base)
    return f
