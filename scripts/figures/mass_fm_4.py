"""Direction A, "Mass": Exam FM figures, set 4 (bonds).

Every page draws the same bond as `figures_exam_fm.py`: face 1,000, coupons of
50 (5%) for ten periods, redeemed at par. One time axis, at one scale, in one
place on every card: the coupons a row of small solid bars, the redemption a
tall one at maturity. Each figure changes only what its concept is about.

Conventions in this set: a value carried to a date (a price, a book value) is
an outline bar; growth added on top of a value (interest, discount accrued, a
call premium) is solid; a premium written down is hatched; a payment that may
not happen is a dashed outline.
"""
from __future__ import annotations

from mass_kit import (mass, label, hatch, vcard, time_axis, carry,
                      knockout_lines, INK, SURF)

# the bond
F = C = 1000.0
R = 0.05
N = 10
FR = F * R

# the one picture of time
AX0, AX1, AY = 84, 316, 350          # time 0 and time n, and the baseline
S = 0.22                              # pixels per unit of money: 1,000 → 220 px
CW, RW, VW = 10, 16, 16               # widths: a coupon, the redemption, a value
XS = [AX0 + (AX1 - AX0) * k / N for k in range(N + 1)]
TICKS = ["0", "", "", "", "", "5", "", "", "", "", "10"]


def _ann(n, j):
    return (1 - (1 + j) ** -n) / j


def _price(j, n=N, c=C):
    return FR * _ann(n, j) + c * (1 + j) ** -n


def _book(j):
    return [_price(j, N - k) for k in range(N + 1)]


def h(amount):
    return amount * S


def axis(f, labels=TICKS):
    with f.together():
        return time_axis(f, AX0, AX1, AY, N, labels)


def bar(f, cx, y_base, height, width=18, solid=True, dashed=False, kind=None, **opts):
    """`mass_kit.payment` drawn the same, with its motion left to the builder:
    by default it rises (a dashed one fades), `kind` and `opts` say otherwise."""
    kw = {"fill": INK} if solid else {"fill": "none", "stroke": INK, "stroke_width": "2"}
    if dashed:
        kw.update(fill="none", stroke=INK, stroke_width="2", stroke_dasharray="4 3")
    with f.motion(kind or ("F" if dashed else "U"), **opts):
        f.rect(cx - width / 2, y_base - height, width, height, **kw)


def coupons(f, ks=range(1, N + 1), solid=True, dashed=False, **opts):
    for k in ks:
        bar(f, XS[k], AY, h(FR), width=CW, solid=solid, dashed=dashed, **opts)


def redemption(f, amount=C, solid=True, dashed=False, cap=True, width=RW):
    """The redemption at n, with the last coupon standing on it."""
    bar(f, XS[N], AY, h(amount), width=width, solid=solid, dashed=dashed)
    if cap:
        top = AY - h(amount) - 3
        bar(f, XS[N], top, h(FR), width=CW, solid=solid, dashed=dashed)


def row(f, last=N, **opts):
    """The coupons 1..n-1 (the n-th rides on the redemption)."""
    coupons(f, range(1, last), **opts)


DX = XS[1] - XS[0]                    # one period along the axis
SPAN = XS[N] - XS[0]                  # the whole term
COUNT = 0.2                           # the gap that lets a row be counted


# ─────────────────────────────────────────────────────────────────────────────


@mass("Bonds", "One timeline: a row of small solid coupons of 50, a tall redemption "
      "of 1,000 at time 10, and the price P as an outline bar at time 0, their "
      "value carried back at the yield")
def bonds():
    f = vcard()
    axis(f)
    # what the bond pays: the coupons one by one, then the redemption; all of it
    # is carried back at the yield, and what lands at time 0 is the price
    with f.phase(1):
        row(f, gap=COUNT)
    with f.phase(2):
        redemption(f)
    with f.phase(4):
        bar(f, XS[0], AY, h(C), width=VW, solid=False, kind="M", x=SPAN, dur=1.4)
    with f.phase(3):
        carry(f, XS[N] - 12, XS[0] + 12, AY - h(C) - 34, "at yield j")
    with f.phase(4), f.emph(1.25):
        label(f, XS[0] - 14, AY - h(C) / 2 + 5, "P", anchor="end", size=15)
    with f.phase(1):
        label(f, XS[1], AY - h(FR) - 10, "Fr", size=13)
    with f.phase(2):
        label(f, XS[N] - 14, AY - h(C) / 2 + 5, "C", anchor="end", size=15)
    return f


@mass("Bond Price", "The price of 1,081 at time 0 as an outline bar in two pieces: "
      "the redemption carried back, C vⁿ = 676, and the coupons carried back, "
      "Fr aₙ = 406")
def bond_price():
    f = vcard()
    j = 0.04
    pv_c = C * (1 + j) ** -N
    pv_r = FR * _ann(N, j)
    axis(f)
    # the payments; the redemption travels back ten periods and shrinks to
    # C vⁿ; the coupons' 500 travels back and shrinks to Fr aₙ on top of it;
    # the two pieces together are the price
    with f.phase(1):
        row(f)
        redemption(f)
    x = XS[0]
    with f.phase(2), f.motion("M", x=SPAN, sy=C / pv_c, dur=1.3):
        f.rect(x - VW / 2, AY - h(pv_c), VW, h(pv_c), fill="none", stroke=INK,
               stroke_width="2")
    # the ten coupons are paid at 1..10, so their 500 starts at their mean date, 5.5
    with f.phase(3), f.motion("M", x=DX * (N + 1) / 2, y=h(pv_c), sy=N * FR / pv_r,
                              dur=1.3):
        f.rect(x - VW / 2, AY - h(pv_c + pv_r), VW, h(pv_r), fill="none", stroke=INK,
               stroke_width="2")
    with f.phase(2):
        carry(f, XS[N] - 12, x + 12, AY - h(pv_c) / 2)
    with f.phase(3):
        carry(f, XS[N] - 12, x + 12, AY - h(pv_c) - h(pv_r) / 2)
    with f.phase(2):
        label(f, x - 14, AY - h(pv_c) / 2 + 5, "C vⁿ", anchor="end", size=13)
    with f.phase(3):
        label(f, x - 14, AY - h(pv_c) - h(pv_r) / 2 + 5, "F\u200ar a_n", anchor="end",
              size=13)
    with f.phase(4), f.emph(1.2):
        label(f, x, AY - h(pv_c + pv_r) - 12, "P = 1,081", anchor="start", size=13)
    with f.phase(2):
        label(f, (x + XS[N]) / 2, AY - h(pv_c) / 2 - 10, "at 4%", size=12)
    return f


@mass("Book Value", "Outline bars at every date stepping down from a book value of "
      "1,171 to the redemption of 1,000, which is paid in solid at time 10")
def book_value():
    f = vcard()
    book = _book(0.03)
    axis(f)
    # the price paid is the first book value; each date's book value steps out
    # of the one before it, a little lower, until what is left is the redemption
    with f.phase(1):
        bar(f, XS[0], AY, h(book[0]), width=VW, solid=False)
    with f.phase(2):
        for k in range(1, N):
            bar(f, XS[k], AY, h(book[k]), width=VW, solid=False, kind="M", x=-DX,
                sy=book[k - 1] / book[k], dur=0.5, gap=0.28)
    with f.phase(3):
        bar(f, XS[N], AY, h(C), width=VW)
    with f.phase(1):
        label(f, XS[0] - 2, AY - h(book[0]) - 12, "1,171", anchor="start", size=12)
    with f.phase(3), f.emph(1.25):
        label(f, XS[N] + 12, AY - h(C) + 16, "C", anchor="start", size=13)
    return f


@mass("Market Value", "Two years in, the book value of 1,000 as an outline bar beside "
      "a solid market value of 938, the remaining coupons and redemption carried back "
      "at the new 6% yield")
def market_value():
    f = vcard()
    axis(f)
    # two years in the bond is on the books at 1,000 and these payments remain;
    # carried back at today's 6% they land beside the book value, lower: 938
    with f.phase(2):
        coupons(f, range(3, N))
        redemption(f)
    x = XS[2]
    mv = _price(0.06, N - 2)
    with f.phase(1):
        bar(f, x - 8, AY, h(C), width=14, solid=False)
    with f.phase(4):
        bar(f, x + 8, AY, h(mv), width=14, kind="M", x=XS[N] - (x + 8), sy=C / mv,
            dur=1.4)
    with f.phase(3):
        carry(f, XS[N] - 12, x + 20, AY - h(C) - 34, "at 6% now")
    with f.phase(1):
        label(f, x - 20, AY - h(C) + 12, "book", anchor="end", size=12)
        label(f, x - 20, AY - h(C) + 30, "1,000", anchor="end", size=12)
    with f.phase(4):
        label(f, x + 20, AY - h(mv) + 12, "market", anchor="start", size=12)
        with f.emph(1.25):
            label(f, x + 20, AY - h(mv) + 30, "938", anchor="start", size=12)
    return f


@mass("Amortization of Premium", "Book values at every date, each an outline bar up "
      "to the redemption of 1,000 with the premium above it hatched, the hatched part "
      "written down from 171 to nothing")
def amortization_of_premium():
    f = vcard()
    book = _book(0.03)
    axis(f)
    hf = hatch(f)
    # bought at 1,000 plus a premium of 171; at each date the premium steps on
    # from the date before, smaller, until at maturity only the 1,000 is left
    for k in range(N + 1):
        x = XS[k] - VW / 2
        prem = book[k] - C
        with f.phase(1 if k == 0 else 2), f.together():
            step = {} if k == 0 else {"x": -DX}
            with f.motion("M" if k else "U", dur=0.5, gap=0.28, **step):
                f.rect(x, AY - h(C), VW, h(C), fill="none", stroke=INK, stroke_width="2")
            if prem > 0.5:
                move = {} if k == 0 else {"x": -DX, "sy": (book[k - 1] - C) / prem}
                with f.motion("M" if k else "U", dur=0.5, gap=0.28, **move):
                    f.rect(x, AY - h(book[k]), VW, h(prem), fill=hf, stroke=INK,
                           stroke_width="2")
    with f.phase(1):
        label(f, XS[0] - 2, AY - h(book[0]) - 12, "premium 171", anchor="start", size=12)
    with f.phase(3), f.emph(1.25):
        label(f, XS[N] + 8, AY - h(C) - 12, "C", anchor="end", size=13)
    return f


@mass("Accumulation of Discount", "Book values at every date, each an outline bar of "
      "the 860 paid with the discount accrued since stacked on it in solid, growing "
      "until the bar reaches the redemption of 1,000")
def accumulation_of_discount():
    f = vcard()
    book = _book(0.07)
    b0 = book[0]
    axis(f)
    # 860 is paid; at each date the 860 is carried on from the date before and
    # the discount accrued on top of it has grown, until the bar reaches 1,000
    for k in range(N + 1):
        x = XS[k] - VW / 2
        grown = book[k] - b0
        with f.phase(1 if k == 0 else 2), f.together():
            carried = {"kind": "U"} if k == 0 else {"kind": "M", "x": -DX}
            with f.motion(carried.pop("kind"), dur=0.5, gap=0.28, **carried):
                f.rect(x, AY - h(b0), VW, h(b0), fill="none", stroke=INK,
                       stroke_width="2")
            if grown > 0.5:
                move = {"sy": 0} if k == 1 else {"sy": (book[k - 1] - b0) / grown}
                with f.motion("M", x=-DX, dur=0.5, gap=0.28, **move):
                    f.rect(x, AY - h(book[k]), VW, h(grown), fill=INK)
    with f.phase(1):
        label(f, XS[0] - 2, AY - h(b0) - 12, "860", anchor="start", size=12)
    with f.phase(3), f.emph(1.2):
        label(f, XS[N] + 8, AY - h(C) - 12, "C = 1,000", anchor="end", size=12)
    return f


@mass("Face Value", "The face value of 1,000 at maturity as a solid bar cut into twenty "
      "slices of 50, each slice the size of one of the coupons in the row")
def face_value():
    f = vcard()
    axis(f)
    # the face of 1,000 stands at maturity; it is cut into twenty slices of 50;
    # then the coupons arrive, each the size of one slice
    with f.phase(3):
        row(f, gap=0.15)
    w = 22
    x = XS[N]
    with f.phase(1):
        f.rect(x - w / 2, AY - h(C), w, h(C), fill=INK)
    with f.phase(2):
        knockout_lines(f, ys=[AY - h(FR) * k for k in range(1, 20)],
                       box=(x - w / 2, AY - h(C), x + w / 2, AY), width=2)
    with f.phase(3):
        bar(f, x, AY - h(C) - 3, h(FR), width=CW)
    with f.phase(1):
        label(f, x - w / 2 - 8, AY - h(C) + 6, "F = 1,000", anchor="end", size=13)
    with f.phase(3):
        label(f, XS[1], AY - h(FR) - 10, "Fr = 50", anchor="start", size=12)
    return f


@mass("Coupon Rate", "The face of 1,000 as an outline bar at maturity with its top "
      "twentieth solid: r = 5% of the face, the size of every coupon in the row")
def coupon_rate():
    f = vcard()
    axis(f)
    w = 22
    x = XS[N]
    # the face; the rate marks off 5% of it; that much is what is paid at every
    # date, so each coupon starts as that twentieth and travels to its date
    with f.phase(3):
        for k in range(1, N):
            bar(f, XS[k], AY, h(FR), width=CW, kind="M", x=x - XS[k],
                y=-(h(C) - h(FR)), sx=w / CW, dur=0.7, gap=0.22)
    with f.phase(1):
        f.rect(x - w / 2, AY - h(C), w, h(C), fill="none", stroke=INK, stroke_width="2")
    with f.phase(2), f.motion("T", dur=0.6):
        f.rect(x - w / 2, AY - h(C), w, h(FR), fill=INK)
    with f.phase(2), f.emph(1.2):
        label(f, x - w / 2 - 8, AY - h(C) + 9, "r = 5%", anchor="end", size=14)
    with f.phase(1):
        label(f, x - w / 2 - 8, AY - h(C) / 2 + 5, "F", anchor="end", size=14)
    with f.phase(4):
        label(f, XS[1], AY - h(FR) - 10, "Fr = 50", anchor="start", size=12)
    return f


@mass("Redemption Value", "The row of coupons and, at maturity, a solid redemption "
      "of 1,050 standing above the dashed face-value level of 1,000")
def redemption_value():
    f = vcard()
    axis(f)
    # the coupons; the face-value level is marked; then the redemption rises at
    # maturity and passes it: the bond is redeemed at 1,050, not at its face
    with f.phase(1):
        row(f)
    cv = 1050
    with f.phase(3):
        redemption(f, cv, width=20)
    yF = AY - h(F)
    with f.phase(2):
        f.line(XS[N] - 70, yF, XS[N] + 14, yF, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
        label(f, XS[N] - 76, yF + 5, "F", anchor="end", size=14)
    with f.phase(3), f.emph(1.2):
        label(f, XS[N] - 14, AY - h(cv) - 22, "C = 1,050", anchor="end", size=13)
    return f


@mass("Coupon", "Ten equal coupons of 50 in solid along the timeline, the redemption "
      "at maturity only an outline behind them")
def coupon():
    f = vcard()
    axis(f)
    # the redemption waits at maturity, only an outline; the coupons are paid
    # one date at a time, ten of them, every one the same 50
    with f.phase(2):
        coupons(f, range(1, N + 1), gap=0.26)
    with f.phase(1):
        bar(f, XS[N], AY - h(FR) - 3, h(C), width=RW, solid=False)
    with f.phase(3), f.emph(1.2):
        label(f, (XS[1] + XS[N - 1]) / 2, AY - h(FR) - 16, "Fr = 50", size=14)
    return f


@mass("Yield Rate", "The coupons and redemption carried back at the yield j = 6.1% "
      "land exactly on the solid price of 920 at time 0")
def yield_rate():
    f = vcard()
    axis(f)
    # what the bond pays; what was paid for it; the yield is the one rate that
    # carries the first back onto the second
    with f.phase(1):
        row(f)
        redemption(f)
    pr = 920
    with f.phase(2):
        bar(f, XS[0], AY, h(pr), width=VW)
    with f.phase(3), f.emph(1.15):
        carry(f, XS[N] - 12, XS[0] + 12, AY - h(pr) + 14, "at j = 6.1%")
    with f.phase(2):
        label(f, XS[0] - 14, AY - h(pr) / 2 + 5, "P = 920", anchor="end", size=12)
    return f


@mass("Term of Bond", "A solid band along the timeline from issue at 0 to maturity at "
      "10, the span that holds every coupon and ends in the redemption")
def term_of_bond():
    f = vcard()
    axis(f)
    # the term runs from issue to maturity; every coupon is paid inside it, and
    # the redemption ends it
    with f.phase(2):
        row(f, gap=0.15)
    with f.phase(3):
        redemption(f)
    yb = AY - 92
    with f.phase(1):
        with f.motion("R", dur=1.3):
            f.rect(XS[0], yb - 13, XS[N] - RW / 2 - 4 - XS[0], 26, fill=INK)
        f.line(XS[0], yb - 24, XS[0], AY, cls="", stroke=INK, stroke_width="2")
        with f.emph(1.15):
            label(f, (XS[0] + XS[N]) / 2 - 6, yb + 6, "term n = 10", on_ink=True, size=13)
    return f


@mass("Callable Bond", "The row of coupons with the redemption possible at any call "
      "date from 5 on: dashed bars where the row may stop early, a solid one at "
      "maturity")
def callable_bond():
    f = vcard()
    axis(f)
    # the coupons and the redemption as scheduled; then, one date at a time,
    # the earlier dates on which the issuer may redeem instead
    with f.phase(1):
        row(f)
    with f.phase(3):
        for k in range(5, N):
            bar(f, XS[k], AY, h(C), width=14, dashed=True, dur=0.45, gap=0.3)
    with f.phase(2):
        redemption(f)
    with f.phase(3), f.emph(1.2):
        label(f, (XS[5] + XS[N - 1]) / 2, AY - h(C) - 14, "call dates", size=13)
    return f


@mass("Non-Callable Bond", "The full row of coupons and the redemption at 10, all solid: "
      "nothing can end the bond before maturity")
def non_callable_bond():
    f = vcard()
    axis(f)
    # every coupon is paid, counted one by one with nothing cutting the row
    # short; the redemption comes only at maturity
    with f.phase(1):
        row(f, gap=0.26)
    with f.phase(2):
        redemption(f)
        with f.emph(1.2):
            label(f, XS[N] - 14, AY - h(C) / 2 + 5, "only at n", anchor="end", size=13)
    with f.phase(1):
        label(f, XS[1], AY - h(FR) - 10, "every coupon", anchor="start", size=12)
    return f


@mass("Call Price", "Called at time 6: a solid call price of 1,050 there, the coupons "
      "up to it solid and the coupons and redemption it cancels dashed")
def call_price():
    f = vcard()
    axis(f)
    kc, cp = 6, 1050
    # the coupons paid before the call; at time 6 the issuer pays the call
    # price with that date's coupon; what would have followed is never paid
    with f.phase(1):
        coupons(f, range(1, kc), gap=COUNT)
    with f.phase(3):
        coupons(f, range(kc + 1, N), dashed=True, gap=0.15)
        redemption(f, dashed=True)
    with f.phase(2):
        bar(f, XS[kc], AY, h(cp), width=RW, dur=0.7)
        bar(f, XS[kc], AY - h(cp) - 3, h(FR), width=CW)
        label(f, XS[kc] - 14, AY - h(cp) + 14, "call price", anchor="end", size=13)
        with f.emph(1.2):
            label(f, XS[kc] - 14, AY - h(cp) + 34, "1,050", anchor="end", size=12)
    return f


@mass("Call Premium", "Call prices at dates 4 to 10, each an outline bar of the face "
      "1,000 with the premium over it solid on top, shrinking from 60 to nothing at "
      "maturity")
def call_premium():
    f = vcard()
    axis(f)
    prices = {4: 1060, 5: 1050, 6: 1040, 7: 1030, 8: 1020, 9: 1010, 10: 1000}
    # the face at every call date; the premium paid over it if called at 4;
    # then date by date the premium steps on, smaller, to nothing at maturity
    for k, cp in prices.items():
        x = XS[k] - VW / 2
        with f.phase(1):
            f.rect(x, AY - h(F), VW, h(F), fill="none", stroke=INK, stroke_width="2")
        if cp > F:
            if k == 4:
                with f.phase(2), f.motion("U", dur=0.6):
                    f.rect(x, AY - h(cp), VW, h(cp - F), fill=INK)
            else:
                with f.phase(3), f.motion("M", x=-DX, sy=(prices[k - 1] - F) / (cp - F),
                                          dur=0.5, gap=0.32):
                    f.rect(x, AY - h(cp), VW, h(cp - F), fill=INK)
    with f.phase(2):
        label(f, XS[4] - 14, AY - h(1060) + 8, "60", anchor="end", size=13)
    with f.phase(1):
        label(f, XS[4] - 14, AY - h(F) / 2 + 5, "F", anchor="end", size=14)
    with f.phase(2), f.emph(1.15):
        label(f, (XS[4] + XS[N]) / 2, AY - h(1060) - 14, "call premium", size=13)
    return f


@mass("Reinvestment of Coupons", "Each coupon of 50 reinvested at 5% until maturity, "
      "where the ten coupons stack into an outline bar of 500 with 129 of interest "
      "solid on top")
def reinvestment_of_coupons():
    f = vcard()
    axis(f)
    # the coupons are paid along the row; each is carried on to maturity, where
    # they stack one on another to 500; the interest they earned on the way
    # stands on top
    with f.phase(1):
        coupons(f, range(1, N), gap=0.12)
    w = 24
    x = XS[N]
    with f.phase(3):
        for k in range(N):
            with f.motion("M", x=XS[k + 1] - x, y=h(FR) * k, sx=CW / w, dur=0.7, gap=0.2):
                f.rect(x - w / 2, AY - h(FR) * (k + 1), w, h(FR), fill="none", stroke=INK,
                       stroke_width="2")
    acc = FR * ((1 + R) ** N - 1) / R
    top = AY - h(acc)
    with f.phase(4), f.motion("U", dur=0.8):
        f.rect(x - w / 2, top, w, h(acc - N * FR), fill=INK)
    with f.phase(2):
        carry(f, XS[1] + 8, x - w / 2 - 4, AY - 28, "at 5%", size=12)
    with f.phase(4), f.emph(1.15):
        label(f, x - w / 2 - 10, top + h(acc - N * FR) / 2 + 5, "interest 129",
              anchor="end", size=12)
    with f.phase(3):
        label(f, x - w / 2 - 10, AY - h(N * FR) / 2 - 2, "10 × 50", anchor="end", size=12)
    return f
