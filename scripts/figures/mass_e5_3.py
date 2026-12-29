"""Direction A, "Mass": Exam 5, the overall indication, implementing it, and
classification.

Every figure prices the running personal-auto book of `figures_exam_5.py`: a
pure premium of $360, fixed expense $25, variable expense 26%, profit 5%, so the
permissible loss ratio is 0.69 and the indicated rate is $385 / 0.69 = $557.97
against a current $520, +7.3%. A rate is one bar standing on the baseline, cut
from the bottom into its pieces in one order: losses, fixed expense, variable
expense, profit. Each figure makes its own piece (or relationship) solid ink;
the rest of the bar is an outline. What is taken off is hatched, a value that
is only hypothetical is a dashed outline.
"""
from __future__ import annotations

from contextlib import ExitStack, contextmanager

from mass_kit import (mass, label, hatch, baseline, knockout_lines, vcard,
                      person, building, document, car,
                      INK, SURF, BCX)

# ── the running ratemaking book ──────────────────────────────────────────────
PP = 360.0
FIXED = 25.0
VAR = 0.26
PROF = 0.05
PLR = 1 - VAR - PROF                 # 0.69
CUR_RATE = 520.0
IND_RATE = (PP + FIXED) / PLR        # 557.97
IND_CHG = IND_RATE / CUR_RATE - 1    # +7.3%

YB = 352                             # the usual baseline


def _money(v: float) -> str:
    return f"${v:,.0f}"


def _piece(f, x, y_top, w, h, style):
    """One piece of a bar: solid, outline, hatch or dashed."""
    if h <= 0:
        return
    if style == "solid":
        f.rect(x, y_top, w, h, fill=INK)
    elif style == "hatch":
        f.rect(x, y_top, w, h, fill=hatch(f), stroke=INK, stroke_width="2")
    elif style == "dashed":
        f.rect(x, y_top, w, h, fill="none", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
    else:
        f.rect(x, y_top, w, h, fill="none", stroke=INK, stroke_width="2")


@contextmanager
def _step(f, phase=None, kind=None, **opts):
    """The step of the idea a piece belongs to, and how it plays in."""
    with ExitStack() as st:
        if phase is not None:
            st.enter_context(f.phase(phase))
        if kind:
            st.enter_context(f.motion(kind, **opts))
        yield


def _stack(f, cx, w, y_base, pieces, k, play=None, cut=None):
    """A bar of pieces [(value, style), ...] from the bottom up; returns the
    y of the top of each piece. Two solid pieces touching are cut apart.
    `play` gives each piece its (phase, motion, options); `cut` is the phase of
    the cut between two solid pieces, the upper piece's own unless given."""
    x = cx - w / 2
    y = y_base
    tops = []
    prev = None
    for j, (value, style) in enumerate(pieces):
        h = value * k
        ph, kind, opts = play[j] if play else (None, None, {})
        with _step(f, ph, kind, **opts):
            _piece(f, x, y - h, w, h, style)
        if prev == "solid" and style == "solid":
            with _step(f, ph if cut is None else cut):
                knockout_lines(f, ys=[y], box=(x, 0, x + w, 0), width=2.5)
        y -= h
        tops.append(y)
        prev = style
    return tops


def _rate_pieces():
    """The indicated rate's four pieces in dollars."""
    return [PP, FIXED, VAR * IND_RATE, PROF * IND_RATE]


# ═══════════════════════════════════════════════════════════════════════════
# the pieces of a rate

@mass("Expense Ratio", "The premium as one bar, losses an outline at the bottom and the "
      "expenses above them solid: 4.8% of fixed general expense and 26% that varies with "
      "premium, 30.8% of the premium in all")
def expense_ratio():
    f = vcard()
    w, cx, k = 104, 150, 2.7          # per percentage point of premium
    loss = 100 * PP / CUR_RATE        # 69.2
    fx = 100 * FIXED / CUR_RATE       # 4.8
    # the premium pays its losses first; each expense is then laid on them, the
    # fixed and then the variable, and the two together are the ratio
    tops = _stack(f, cx, w, YB, [(loss, "outline"), (fx, "solid"), (26.0, "solid")], k,
                  play=[(1, "U", {}), (2, "U", {}), (3, "U", {})])
    with f.together():
        baseline(f, 40, 320, YB)
    with f.phase(1):
        label(f, cx, (YB + tops[0]) / 2 + 6, "losses", size=13)
    xr = cx + w / 2 + 12
    with f.phase(2):
        label(f, xr, (tops[0] + tops[1]) / 2 + 6, "fixed 4.8%", anchor="start", size=12)
    with f.phase(3):
        label(f, xr, (tops[1] + tops[2]) / 2 + 6, "variable 26%", anchor="start", size=12)
    with f.phase(4), f.emph(1.15):
        label(f, cx, tops[2] - 12, "expenses 30.8%", size=13)
    with f.together():
        label(f, cx, YB + 24, "premium $520", size=12)
    return f


@mass("Profit and Contingency Provision", "The indicated rate of $558 as one bar: "
      "losses and fixed expense, 69%, and variable expense, 26%, as outlines, and the 5% "
      "profit provision on top solid, $28 of the rate")
def profit_and_contingency():
    f = vcard()
    w, cx, k = 104, 150, 0.47
    p = _rate_pieces()
    # the costs come first, losses and then expenses; the profit provision is
    # loaded on top of them, and only then is the bar the whole rate
    tops = _stack(f, cx, w, YB, [(p[0] + p[1], "outline"), (p[2], "outline"),
                                 (p[3], "solid")], k,
                  play=[(1, "U", {}), (2, "U", {}), (3, "U", {"dur": 0.7})])
    baseline(f, 40, 320, YB)
    with f.phase(1):
        label(f, cx, (YB + tops[0]) / 2 + 6, "69%", size=14)
    with f.phase(2):
        label(f, cx, (tops[0] + tops[1]) / 2 + 6, "26%", size=14)
    xr = cx + w / 2 + 12
    with f.phase(1):
        label(f, xr, (YB + tops[0]) / 2 + 6, "losses", anchor="start", size=12)
    with f.phase(2):
        label(f, xr, (tops[0] + tops[1]) / 2 + 6, "expenses", anchor="start", size=12)
    with f.phase(3), f.emph(1.15):
        label(f, xr, (tops[1] + tops[2]) / 2 + 7, "profit 5%", anchor="start", size=14)
    with f.phase(4):
        label(f, cx, tops[2] - 12, _money(IND_RATE), size=13)
    return f


@mass("Underwriting Profit", "Premium of $558 as an outline bar beside the costs taken out "
      "of it, hatched: $300 of losses, $60 of LAE and $170 of expenses; what is left on "
      "top, solid, is $28 of underwriting profit")
def underwriting_profit():
    f = vcard()
    k, w = 0.47, 92
    costs = [(300, "losses"), (60, "LAE"), (FIXED + VAR * IND_RATE, "expenses")]
    xa, xb = 96, 220
    # the premium is earned; its level is carried across; each cost is taken
    # out of it in turn, and the slice of premium left over is the profit
    with f.phase(1):
        with f.motion("U"):
            _piece(f, xa - w / 2, YB - IND_RATE * k, w, IND_RATE * k, "outline")
        label(f, xa, YB - IND_RATE * k / 2 + 6, "premium", size=13)
        label(f, xa, YB - IND_RATE * k - 12, _money(IND_RATE), size=13)
    y = YB
    for v, name in costs:
        h = v * k
        with f.phase(3):
            with f.motion("M", x=xa - xb, dur=0.7, gap=0.4):
                _piece(f, xb - w / 2, y - h, w, h, "hatch")
            f.rect(xb - w / 2 + w / 2 - 34, y - h / 2 - 11, 68, 20, fill=SURF)
            label(f, xb, y - h / 2 + 5, name, size=11)
        y -= h
    profit = IND_RATE - sum(v for v, _ in costs)
    with f.phase(4), f.motion("M", x=xa - xb, dur=0.9, gap=0.6):
        _piece(f, xb - w / 2, y - profit * k, w, profit * k, "solid")
    with f.phase(2), f.motion("W", dur=0.5):
        f.line(xa + w / 2, YB - IND_RATE * k, xb - w / 2, YB - IND_RATE * k, cls="",
               stroke=INK, stroke_width="2", stroke_dasharray="4 3")
    with f.phase(4):
        label(f, xb + w / 2 + 10, y - profit * k / 2 + 6, "profit", anchor="start", size=13)
        with f.emph(1.2):
            label(f, xb, y - profit * k - 12, _money(profit), size=13)
    baseline(f, 36, 324, YB)
    return f


@mass("Overall Rate Level Indication", "The current average rate of $520 as an outline "
      "bar beside the indicated $558; on the indicated bar the $38 that rises above the "
      "current rate is solid, +7.3%")
def overall_rate_level_indication():
    f = vcard()
    k, w = 0.47, 96
    xa, xb = 104, 236
    # the current rate stands and its level is carried across; the indicated
    # rate rises beside it, past that level, and the part above it is the change
    with f.phase(1), f.motion("U"):
        _piece(f, xa - w / 2, YB - CUR_RATE * k, w, CUR_RATE * k, "outline")
    _stack(f, xb, w, YB, [(CUR_RATE, "outline"), (IND_RATE - CUR_RATE, "solid")], k,
           play=[(3, "U", {"dur": 0.7, "gap": 0.65}), (3, "U", {"dur": 0.6, "gap": 0.5})])
    with f.phase(2), f.motion("W", dur=0.5):
        f.line(xa + w / 2, YB - CUR_RATE * k, xb - w / 2, YB - CUR_RATE * k, cls="",
               stroke=INK, stroke_width="2", stroke_dasharray="4 3")
    with f.phase(1):
        label(f, xa, YB - CUR_RATE * k / 2 + 6, "current", size=13)
    with f.phase(3):
        label(f, xb, YB - CUR_RATE * k / 2 + 6, "indicated", size=13)
    with f.phase(1):
        label(f, xa, YB - CUR_RATE * k - 12, _money(CUR_RATE), size=13)
    with f.phase(3):
        label(f, xb, YB - IND_RATE * k - 12, _money(IND_RATE), size=13)
    with f.phase(4), f.emph(1.2):
        label(f, xb + w / 2 + 6, YB - (CUR_RATE + IND_RATE) / 2 * k + 6, "+7.3%",
              anchor="start", size=13)
    baseline(f, 36, 324, YB)
    return f


@mass("Pure Premium Method", "The $360 pure premium and $25 of fixed expense, solid, "
      "divided by the permissible loss ratio 0.69: the same $385 becomes the bottom of a "
      "$558 rate whose variable expense and profit are an outline on top")
def pure_premium_method():
    f = vcard()
    k, w = 0.47, 84
    xa, xb = 92, 240
    p = _rate_pieces()
    # the pure premium, then the fixed expense on it; divided by 0.69, the same
    # $385 travels across to be the bottom of a rate, and V + Q grows on top
    ta = _stack(f, xa, w, YB, [(PP, "solid"), (FIXED, "solid")], k,
                play=[(1, "U", {}), (2, "U", {})])
    over = {"x": xa - xb, "dur": 1.0, "gap": 0}
    tb = _stack(f, xb, w, YB, [(PP, "solid"), (FIXED, "solid"), (p[2] + p[3], "outline")], k,
                play=[(4, "M", over), (4, "M", {**over, "gap": 0.9}),
                      (5, "U", {"dur": 0.7})])
    with f.phase(1):
        label(f, xa, YB - PP * k / 2 + 6, "$360", size=13, on_ink=True)
    with f.phase(4):
        label(f, xb, YB - PP * k / 2 + 6, "$360", size=13, on_ink=True)
    with f.phase(2):
        label(f, xa, ta[1] - 12, "+ $25", size=13)
    with f.phase(5):
        label(f, xb, (tb[1] + tb[2]) / 2 + 6, "V + Q", size=13)
        with f.emph(1.2):
            label(f, xb, tb[2] - 12, _money(IND_RATE), size=13)
    ya = ta[1] - 40
    with f.phase(3):
        f.arrow(xa + w / 2 + 4, ya, xb - w / 2 - 6, ya, colour=INK, width=2)
        label(f, (xa + xb) / 2, ya - 12, "÷ 0.69", size=13)
    baseline(f, 36, 324, YB)
    return f


@mass("Loss Ratio Method", "The projected loss and fixed-expense ratio, 74.0, as a solid "
      "bar beside the permissible 69.0 as an outline; the 5.0 points by which it stands "
      "above it are cut off at the dashed line, and 74.0 / 69.0 is +7.3%")
def loss_ratio_method():
    f = vcard()
    k, w = 3.2, 96
    lr = 100 * (PP + FIXED) / CUR_RATE   # 74.0
    xa, xb = 104, 236
    # what the losses need of the premium, 74.0; what the premium leaves for
    # them, 69.0; that level is run back across the 74.0 and cuts off the excess
    _stack(f, xa, w, YB, [(100 * PLR, "solid"), (lr - 100 * PLR, "solid")], k,
           play=[(1, "U", {"dur": 0.7, "gap": 0.65}), (1, "U", {"dur": 0.4, "gap": 0.35})],
           cut=3)
    with f.phase(2), f.motion("U"):
        _piece(f, xb - w / 2, YB - 100 * PLR * k, w, 100 * PLR * k, "outline")
    yp = YB - 100 * PLR * k
    with f.phase(3), f.motion("L", dur=0.7, gap=0.5):
        f.line(xa - w / 2 - 8, yp, xb - w / 2, yp, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="4 3")
    with f.phase(1):
        label(f, xa, YB - 50 * PLR * k + 6, "projected", size=13, on_ink=True)
    with f.phase(2):
        label(f, xb, YB - 50 * PLR * k + 6, "permissible", size=13)
    with f.phase(1):
        label(f, xa, YB - lr * k - 12, "74.0", size=14)
    with f.phase(2):
        label(f, xb, yp - 12, "69.0", size=14)
    with f.phase(4), f.emph(1.2):
        label(f, BCX, 96, "+7.3%", size=16)
    baseline(f, 36, 324, YB)
    return f


@mass("Permissible Loss Ratio", "The premium as one bar: the 26% variable expense and 5% "
      "profit slices pulled off its top to the side as outlines, leaving 69%, solid, for "
      "losses and fixed expense")
def permissible_loss_ratio():
    f = vcard()
    k, w = 2.6, 100
    xa, xb = 110, 250
    yp = YB - 100 * PLR * k
    # the whole premium stands; the variable expense and then the profit are
    # pulled off its top, from where they sat, and what is left is the PLR
    with f.phase(1):
        with f.motion("U", dur=0.6, gap=0.5):
            _piece(f, xa - w / 2, yp, w, 100 * PLR * k, "solid")
        _piece(f, xa - w / 2, YB - 100 * k, w, 100 * (1 - PLR) * k, "dashed")
    with f.phase(5), f.emph(1.15):
        label(f, xa, (YB + yp) / 2 + 7, "PLR 69%", size=15, on_ink=True)
    # the two slices lifted off to the side, a gap above their old place
    hv, hq = 100 * VAR * k, 100 * PROF * k
    yv = yp - hv + 10
    with f.phase(3), f.motion("M", x=xa - xb, y=(yp - hv) - yv, dur=1.0, gap=0.8):
        _piece(f, xb - w / 2, yv, w, hv, "outline")
    yq = yv - hq - 14
    with f.phase(4), f.motion("M", x=xa - xb, y=(YB - 100 * k) - yq, dur=1.0, gap=0.8):
        _piece(f, xb - w / 2, yq, w, hq, "outline")
    with f.phase(3):
        label(f, xb, yv + hv / 2 + 6, "variable 26%", size=12)
    with f.phase(4):
        label(f, xb + w / 2 + 6, yq + hq / 2 + 6, "5%", anchor="start", size=12)
        label(f, xb, yq - 10, "profit", size=12)
    with f.phase(2):
        f.arrow(xa + w / 2 + 6, yp - hv / 2, xb - w / 2 - 8, yv + hv / 2, colour=INK, width=2)
    baseline(f, 36, 324, YB)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# implementing it

@mass("Rate Change", "Five years of rate changes, 2021 to 2025: each year's indicated "
      "change an outline bar and the selected change, the one filed, solid inside it; "
      "in 2025 +7.3% indicated and +5% selected")
def rate_change():
    f = vcard()
    ind = [11.4, 9.8, 13.2, 8.6, 100 * IND_CHG]
    sel = [7.0, 7.0, 9.0, 7.0, 5.0]
    k, w = 17.0, 36
    xs = [72 + 54 * j for j in range(5)]
    # year by year the indication comes out of the analysis; then each year's
    # filed change starts as that indication and is brought down to what was selected
    for x, a, b in zip(xs, ind, sel):
        with f.phase(1), f.motion("U", gap=0.22):
            _piece(f, x - w / 2, YB - a * k, w, a * k, "outline")
        with f.phase(2), f.motion("M", sy=a / b, dur=0.7, gap=0.28):
            f.rect(x - w / 2, YB - b * k, w, b * k, fill=INK)
    with f.together():
        baseline(f, 36, 324, YB)
        for j, x in enumerate(xs):
            label(f, x, YB + 22, f"{2021 + j}", size=11, bold=False)
    with f.phase(1):
        label(f, xs[2], YB - ind[2] * k - 12, "indicated", size=12)
        label(f, xs[4], YB - ind[4] * k - 12, "+7.3%", size=12)
    with f.phase(2):
        with f.emph(1.25):
            label(f, xs[4], YB - sel[4] * k + 22, "+5%", size=12, on_ink=True)
        label(f, xs[0], YB - sel[0] * k + 22, "filed", size=11, on_ink=True)
    return f


@mass("Ratemaking Constraints", "The +7.3% indication as a dashed bar held under a lid at "
      "+5%: a regulator, the law and the market press the lid down, and the filed change "
      "beside it, solid, stops at the lid")
def ratemaking_constraints():
    f = vcard()
    k, w = 20.0, 66
    xa, xb = 126, 236
    # the indication asks for +7.3%; the regulator, the law and the market press
    # a lid down from above it to +5%, and the filed change rises only to the lid
    with f.phase(1), f.motion("U"):
        _piece(f, xa - w / 2, YB - 100 * IND_CHG * k, w, 100 * IND_CHG * k, "dashed")
    with f.phase(4), f.motion("U", dur=0.7):
        f.rect(xb - w / 2, YB - 5 * k, w, 5 * k, fill=INK)
    ylid = YB - 5 * k
    with f.phase(3), f.motion("M", y=-(100 * IND_CHG - 5) * k - 12, dur=0.9, gap=0):
        f.rect(54, ylid - 6, 252, 6, fill=INK)
    with f.phase(1):
        label(f, xa, YB - 100 * IND_CHG * k - 12, "+7.3%", size=13)
    with f.phase(4), f.emph(1.2):
        label(f, xb, YB - 2.5 * k + 6, "+5%", size=14, on_ink=True)
    with f.phase(1):
        label(f, xa, YB + 24, "indicated", size=12)
    with f.phase(4):
        label(f, xb, YB + 24, "filed", size=12)
    for cx, icon, name in ((64, building, "regulator"), (196, document, "law"),
                           (290, person, "market")):
        with f.phase(2):
            icon(f, cx, 122, 42, solid=True)
            label(f, cx, 166, name, size=11)
        with f.phase(3), f.motion("A", y=-40, dur=0.9, gap=0):
            f.arrow(cx, 176, cx, ylid - 12, colour=INK, width=2)
    baseline(f, 36, 324, YB)
    return f


@mass("Considerations for Implementing Rates", "The overall +7.3% change as one bar: "
      "the new relativities supply × 1.030 of it, an outline, so the base rate is moved "
      "only by the solid rest, × 1.042")
def considerations_for_implementing_rates():
    f = vcard()
    import math
    tot = math.log(1 + IND_CHG)
    rel = math.log(1.030)
    k, w, cx = 250 / tot, 110, 140
    # the whole +7.3% is to be delivered; the new relativities already supply
    # the bottom of it, so the solid draws back to the rest, the base rate's share
    tops = _stack(f, cx, w, YB, [(rel, "outline"), (tot - rel, "solid")], k,
                  play=[(2, "U", {"dur": 0.6}),
                        (1, "M", {"sy": tot / (tot - rel), "origin": "50% 0",
                                  "dur": 1.5, "gap": 0})])
    xr = cx + w / 2 + 12
    with f.phase(2):
        label(f, xr, (YB + tops[0]) / 2 - 4, "relativities", anchor="start", size=12)
        label(f, xr, (YB + tops[0]) / 2 + 16, "× 1.030", anchor="start", size=13)
    with f.phase(3):
        label(f, xr, (tops[0] + tops[1]) / 2 - 4, "base rate", anchor="start", size=12)
        with f.emph(1.2):
            label(f, xr, (tops[0] + tops[1]) / 2 + 16, "× 1.042", anchor="start", size=13)
    with f.phase(1):
        label(f, cx, tops[1] - 12, "overall +7.3%", size=13)
    baseline(f, 36, 324, YB)
    return f


@mass("Minimum Premium", "Six risks' premiums as bars rising with their exposure at the "
      "$558 rate; the floor at $150 is an ink line, and the two smallest risks are topped "
      "up to it, the top-up solid on their outline bars")
def minimum_premium():
    f = vcard()
    k, w = 0.42, 32
    mp = 150.0
    exps = [0.1, 0.2, 0.4, 0.6, 0.8, 1.0]
    xs = [64 + 46 * j for j in range(6)]
    # each risk's rated premium rises with its exposure; the floor is laid
    # across them; the two that fall short of it are topped up to it
    for x, e in zip(xs, exps):
        rated = IND_RATE * e
        with f.phase(1), f.motion("U", gap=0.22):
            _piece(f, x - w / 2, YB - rated * k, w, rated * k, "outline")
        if rated < mp:
            with f.phase(3), f.motion("U", dur=0.7, gap=0.45), f.emph(1.12):
                f.rect(x - w / 2, YB - mp * k, w, (mp - rated) * k, fill=INK)
    ym = YB - mp * k
    with f.phase(2):
        with f.motion("W", dur=0.9, gap=0.6):
            f.line(40, ym, 322, ym, cls="", stroke=INK, stroke_width="2.5",
                   stroke_dasharray="7 4")
        label(f, (xs[0] + xs[1]) / 2, ym - 34, "minimum", size=12)
        label(f, (xs[0] + xs[1]) / 2, ym - 14, "$150", size=12)
    with f.together():
        baseline(f, 36, 324, YB)
        for x, e in zip(xs, exps):
            label(f, x, YB + 22, f"{e:g}", size=11, bold=False)
        label(f, BCX, YB + 44, "exposures", size=11, bold=False)
    return f


@mass("Rating Algorithm", "A chain of bars: the $558 base rate, solid, then the premium "
      "after each step in order, × 1.25 class, × 0.90 territory, + $40, − 5% discount and "
      "+ $25 fee; what a step adds is solid, what it takes off hatched, ending at $659")
def rating_algorithm():
    f = vcard()
    k, w = 0.36, 30
    steps = [("× 1.25", lambda p: p * 1.25), ("× 0.9", lambda p: p * 0.90),
             ("+ 40", lambda p: p + 40), ("− 5%", lambda p: p * 0.95),
             ("+ 25", lambda p: p + 25)]
    xs = [48 + 52.8 * j for j in range(6)]
    level = IND_RATE
    # the base rate; then one step at a time, in the manual's order: the
    # premium so far is carried one place along, and the step adds to it or
    # takes off it; the last bar is the premium
    with f.phase(1):
        with f.motion("U"):
            f.rect(xs[0] - w / 2, YB - level * k, w, level * k, fill=INK)
        label(f, xs[0], YB - level * k - 12, "$558", size=11)
        label(f, xs[0], YB + 22, "base", size=11, bold=False)
    for j, (name, op) in enumerate(steps, start=1):
        new = op(level)
        x = xs[j]
        lo = min(level, new)
        with f.phase(2):
            with f.motion("M", x=xs[j - 1] - x, sy=level / lo, dur=0.6, gap=0.4):
                _piece(f, x - w / 2, YB - lo * k, w, lo * k, "outline")
            if new > level:
                with f.motion("U", dur=0.4, gap=0.2):
                    f.rect(x - w / 2, YB - new * k, w, (new - level) * k, fill=INK)
            else:
                with f.motion("F", dur=0.4, gap=0.2):
                    _piece(f, x - w / 2, YB - level * k, w, (level - new) * k, "hatch")
            top = max(level, new)
            label(f, x, YB - top * k - 12, name, size=11)
        level = new
    with f.phase(3), f.emph(1.25):
        label(f, xs[5], YB + 24, f"${level:,.0f}", size=13)
    baseline(f, 24, 336, YB)
    return f


# ═══════════════════════════════════════════════════════════════════════════
# the principles, extraordinary losses, classification

@mass("Principles of Ratemaking", "One risk's expected costs stacked in outline, loss, "
      "LAE, expense and capital; beside it three rates: a dashed one too short "
      "(inadequate), a solid one exactly as tall as all the costs (sound) and one with a "
      "hatched excess above them (excessive)")
def principles_of_ratemaking():
    f = vcard()
    k, w = 2.3, 62
    costs = [(64, "loss"), (8, "LAE"), (20, "expense"), (8, "capital")]
    xa = 72
    y = YB
    # every cost of the risk is stacked, one on another; their total is carried
    # across; a rate short of it, a rate over it, and the sound rate that meets it
    for v, name in costs:
        h = v * k
        with f.phase(1):
            with f.motion("U", dur=0.4, gap=0.15):
                _piece(f, xa - w / 2, y - h, w, h, "outline")
            label(f, xa, y - h / 2 + 5, name, size=11 if v < 20 else 12)
        y -= h
    ytop = y
    with f.phase(2), f.motion("W", dur=0.9, gap=0.6):
        f.line(xa + w / 2, ytop, 330, ytop, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="4 3")
    xs = [156, 222, 288]
    bw = 44
    with f.phase(3), f.motion("U", dur=0.6):
        _piece(f, xs[0] - bw / 2, YB - 82 * k, bw, 82 * k, "dashed")
    with f.phase(5), f.motion("U", dur=0.7, gap=0.6):
        f.rect(xs[1] - bw / 2, ytop, bw, YB - ytop, fill=INK)
    with f.phase(4):
        with f.motion("U", dur=0.6, gap=0.55):
            _piece(f, xs[2] - bw / 2, ytop, bw, YB - ytop, "outline")
        with f.motion("U", dur=0.4, gap=0.3):
            _piece(f, xs[2] - bw / 2, ytop - 22 * k, bw, 22 * k, "hatch")
    with f.phase(5), f.emph(1.25):
        label(f, xs[1], ytop - 12, "sound", size=12)
    with f.phase(3):
        label(f, xs[0], YB + 22, "too low", size=11, bold=False)
    with f.phase(4):
        label(f, xs[2], ytop - 22 * k - 12, "too high", size=11)
    baseline(f, 30, 330, YB)
    return f


@mass("Large Loss", "Five claims as bars against a dashed cap at $500k: the two above it "
      "have their excess hatched and removed; beside them the capped losses as one outline "
      "bar with the excess spread back on top as a solid 8% load")
def large_loss():
    f = vcard()
    k, w = 0.2, 26
    cap = 500
    claims = [220, 340, 1200, 160, 800]
    xs = [54 + 36 * j for j in range(5)]
    ycap = YB - cap * k
    # the claims arrive at their full size; the cap is laid across them and
    # what stands above it is the excess; the capped losses are one bar, and the
    # excess travels over to sit on it, spread thin, as the load
    for x, c in zip(xs, claims):
        capped = min(c, cap)
        with f.phase(1):
            big = c > cap
            with f.motion("U", dur=0.4, gap=0.38 if big else 0.25):
                _piece(f, x - w / 2, YB - capped * k, w, capped * k, "outline")
            if big:
                with f.motion("U", dur=0.4, gap=0.3):
                    _piece(f, x - w / 2, YB - c * k, w, (c - cap) * k, "hatch")
    with f.phase(2):
        with f.motion("W", dur=0.8, gap=0.6):
            f.line(30, ycap, xs[-1] + w / 2 + 8, ycap, cls="", stroke=INK, stroke_width="2.5",
                   stroke_dasharray="7 4")
        label(f, 30, ycap + 22, "cap", anchor="start", size=11)
    # all claims capped, then the long-run excess put back as a load (8%)
    xt, wt, H = 284, 60, 200
    exc = (claims[2] - cap) * k          # the largest claim's excess, where the load starts
    _stack(f, xt, wt, YB, [(1.0, "outline"), (0.08, "solid")], H,
           play=[(3, "U", {"dur": 0.6}),
                 (4, "M", {"x": xs[2] - xt, "y": ycap - (YB - H), "sx": w / wt,
                           "sy": exc / (0.08 * H), "dur": 1.3, "gap": 1.0})])
    ytop = YB - 1.08 * H
    with f.phase(3):
        label(f, xt, YB - H / 2 + 6, "capped", size=12)
    with f.phase(4), f.emph(1.2):
        label(f, xt, ytop - 12, "load 8%", size=12)
    with f.phase(4), f.motion("A", dur=0.5, gap=0.4):
        f.arrow(xs[2] + w / 2 + 6, YB - 1000 * k, xt - wt / 2 - 8, ytop + 8, colour=INK, width=2)
    with f.phase(2):
        label(f, xs[2] + 4, YB - 1200 * k - 12, "excess", size=12)
    baseline(f, 30, 326, YB)
    return f


@mass("Catastrophe Loss", "Twenty years of catastrophe loss ratios as solid bars, most "
      "near zero and two of them huge, against the long-run load of 7% spread evenly "
      "over every year as an outline band")
def catastrophe_loss():
    f = vcard()
    ratios = [2, 1, 4, 0, 58, 3, 1, 0, 6, 2, 1, 41, 2, 0, 3, 1, 9, 0, 2, 4]
    k = 3.7
    x0, x1 = 40, 320
    step = (x1 - x0) / 20
    w = step * 0.62
    for j, v in enumerate(ratios):
        x = x0 + step * (j + 0.5)
        if v:
            # the years go by one at a time: almost nothing, then a catastrophe
            with f.phase(1), f.motion("U", dur=0.5 if v > 20 else 0.3,
                                      gap=0.45 if v > 20 else 0.12):
                f.rect(x - w / 2, YB - v * k, w, v * k, fill=INK)
    # ...and the load is the same twenty years spread level across every one
    with f.phase(2), f.motion("W", dur=1.3, gap=1.0):
        f.rect(x0, YB - 7 * k, x1 - x0, 7 * k, fill="none", stroke=INK, stroke_width="2.5")
    with f.together():
        baseline(f, x0 - 4, x1 + 4, YB)
    with f.phase(2), f.emph(1.2):
        label(f, x0 + step * 5.2, YB - 7 * k - 10, "load 7%", anchor="start", size=13)
    with f.phase(1):
        label(f, x0 + step * 4.5, YB - 58 * k - 10, "58%", size=12)
        label(f, x0 + step * 11.5, YB - 41 * k - 10, "41%", size=12)
    with f.together():
        for yr in (1, 10, 20):
            label(f, x0 + step * (yr - 0.5), YB + 22, str(yr), size=11, bold=False)
        label(f, BCX, YB + 44, "year", size=11, bold=False)
    return f


@mass("Classification Ratemaking", "Five driver classes' pure premiums as bars against "
      "the adult married base class, solid at $360: each class's relativity is its bar "
      "measured against the base, from 1.70 down to 0.65")
def classification_ratemaking():
    f = vcard()
    classes = [("youthful", 612, 1.70), ("single", 396, 1.10), ("married", PP, 1.00),
               ("mature", 288, 0.80), ("senior", 234, 0.65)]
    x0, scale, hh = 112, 0.31, 34
    for i, (name, pp, rel) in enumerate(classes):
        y = 112 + i * 58
        base = rel == 1.00
        # the base class sets the measure; every other class starts at the
        # base's length and stretches or shrinks to its own: its relativity
        with f.phase(1 if base else 2):
            label(f, x0 - 10, y + 6, name, anchor="end", size=12)
            if base:
                with f.motion("R", dur=0.6, gap=0.5):
                    f.rect(x0, y - hh / 2, pp * scale, hh, fill=INK)
            else:
                with f.motion("M", sx=PP / pp, origin="0 50%", dur=0.8, gap=0.5):
                    _piece(f, x0, y - hh / 2, pp * scale, hh, "outline")
            xl = max(x0 + pp * scale, x0 + PP * scale) + 8
            label(f, xl, y + 6, f"{rel:.2f}", anchor="start", size=12)
    xb = x0 + PP * scale
    with f.phase(1), f.motion("F", gap=0.2):
        f.line(xb, 82, xb, 372, cls="", stroke=INK, stroke_width="2", stroke_dasharray="4 3")
    f.line(x0, 82, x0, 372, cls="", stroke=INK, stroke_width="2")
    with f.phase(1):
        label(f, xb, 392, "base $360", size=11)
    return f
