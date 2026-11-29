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

from mass_kit import (mass, label, hatch, vcard, time_axis, payment, carry,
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
    return time_axis(f, AX0, AX1, AY, N, labels)


def coupons(f, ks=range(1, N + 1), solid=True, dashed=False):
    for k in ks:
        payment(f, XS[k], AY, h(FR), width=CW, solid=solid, dashed=dashed)


def redemption(f, amount=C, solid=True, dashed=False, cap=True, width=RW):
    """The redemption at n, with the last coupon standing on it."""
    payment(f, XS[N], AY, h(amount), width=width, solid=solid, dashed=dashed)
    if cap:
        top = AY - h(amount) - 3
        payment(f, XS[N], top, h(FR), width=CW, solid=solid, dashed=dashed)


def row(f, last=N):
    """The coupons 1..n-1 (the n-th rides on the redemption)."""
    coupons(f, range(1, last))


# ─────────────────────────────────────────────────────────────────────────────


@mass("Bonds", "One timeline: a row of small solid coupons of 50, a tall redemption "
      "of 1,000 at time 10, and the price P as an outline bar at time 0, their "
      "value carried back at the yield")
def bonds():
    f = vcard()
    axis(f)
    row(f)
    redemption(f)
    payment(f, XS[0], AY, h(C), width=VW, solid=False)
    carry(f, XS[N] - 12, XS[0] + 12, AY - h(C) - 34, "at yield j")
    label(f, XS[0] - 14, AY - h(C) / 2 + 5, "P", anchor="end", size=15)
    label(f, XS[1], AY - h(FR) - 10, "Fr", size=13)
    label(f, XS[N] - 14, AY - h(C) / 2 + 5, "C", anchor="end", size=15)
    return f


@mass("Bond Price", "The price of 1,081 at time 0 as an outline bar in two pieces: "
      "the redemption carried back, C vⁿ = 676, and the coupons carried back, "
      "Fr aₙ = 405")
def bond_price():
    f = vcard()
    j = 0.04
    pv_c = C * (1 + j) ** -N
    pv_r = FR * _ann(N, j)
    axis(f)
    row(f)
    redemption(f)
    x = XS[0]
    f.rect(x - VW / 2, AY - h(pv_c), VW, h(pv_c), fill="none", stroke=INK, stroke_width="2")
    f.rect(x - VW / 2, AY - h(pv_c + pv_r), VW, h(pv_r), fill="none", stroke=INK,
           stroke_width="2")
    carry(f, XS[N] - 12, x + 12, AY - h(pv_c) / 2)
    carry(f, XS[N] - 12, x + 12, AY - h(pv_c) - h(pv_r) / 2)
    label(f, x - 14, AY - h(pv_c) / 2 + 5, "C vⁿ", anchor="end", size=13)
    label(f, x - 14, AY - h(pv_c) - h(pv_r) / 2 + 5, "F\u200ar a_n", anchor="end", size=13)
    label(f, x, AY - h(pv_c + pv_r) - 12, "P = 1,081", anchor="start", size=13)
    label(f, (x + XS[N]) / 2, AY - h(pv_c) / 2 - 10, "at 4%", size=12)
    return f


@mass("Book Value", "Outline bars at every date stepping down from a book value of "
      "1,171 to the redemption of 1,000, which is paid in solid at time 10")
def book_value():
    f = vcard()
    book = _book(0.03)
    axis(f)
    for k in range(N):
        payment(f, XS[k], AY, h(book[k]), width=VW, solid=False)
    payment(f, XS[N], AY, h(C), width=VW)
    label(f, XS[0] - 2, AY - h(book[0]) - 12, "1,171", anchor="start", size=12)
    label(f, XS[N] + 12, AY - h(C) + 16, "C", anchor="start", size=13)
    return f


@mass("Market Value", "Two years in, the book value of 1,000 as an outline bar beside "
      "a solid market value of 938, the remaining coupons and redemption carried back "
      "at the new 6% yield")
def market_value():
    f = vcard()
    axis(f)
    coupons(f, range(3, N))
    redemption(f)
    x = XS[2]
    mv = _price(0.06, N - 2)
    payment(f, x - 8, AY, h(C), width=14, solid=False)
    payment(f, x + 8, AY, h(mv), width=14)
    carry(f, XS[N] - 12, x + 20, AY - h(C) - 34, "at 6% now")
    label(f, x - 20, AY - h(C) + 12, "book", anchor="end", size=12)
    label(f, x - 20, AY - h(C) + 30, "1,000", anchor="end", size=12)
    label(f, x + 20, AY - h(mv) + 12, "market", anchor="start", size=12)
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
    for k in range(N + 1):
        x = XS[k] - VW / 2
        f.rect(x, AY - h(C), VW, h(C), fill="none", stroke=INK, stroke_width="2")
        prem = book[k] - C
        if prem > 0.5:
            f.rect(x, AY - h(book[k]), VW, h(prem), fill=hf, stroke=INK,
                   stroke_width="2")
    label(f, XS[0] - 2, AY - h(book[0]) - 12, "premium 171", anchor="start", size=12)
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
    for k in range(N + 1):
        x = XS[k] - VW / 2
        f.rect(x, AY - h(b0), VW, h(b0), fill="none", stroke=INK, stroke_width="2")
        grown = book[k] - b0
        if grown > 0.5:
            f.rect(x, AY - h(book[k]), VW, h(grown), fill=INK)
    label(f, XS[0] - 2, AY - h(b0) - 12, "860", anchor="start", size=12)
    label(f, XS[N] + 8, AY - h(C) - 12, "C = 1,000", anchor="end", size=12)
    return f


@mass("Face Value", "The face value of 1,000 at maturity as a solid bar cut into twenty "
      "slices of 50, each slice the size of one of the coupons in the row")
def face_value():
    f = vcard()
    axis(f)
    row(f)
    w = 22
    x = XS[N]
    f.rect(x - w / 2, AY - h(C), w, h(C), fill=INK)
    knockout_lines(f, ys=[AY - h(FR) * k for k in range(1, 20)],
                   box=(x - w / 2, AY - h(C), x + w / 2, AY), width=2)
    payment(f, x, AY - h(C) - 3, h(FR), width=CW)
    label(f, x - w / 2 - 8, AY - h(C) + 6, "F = 1,000", anchor="end", size=13)
    label(f, XS[1], AY - h(FR) - 10, "Fr = 50", anchor="start", size=12)
    return f


@mass("Coupon Rate", "The face of 1,000 as an outline bar at maturity with its top "
      "twentieth solid: r = 5% of the face, the size of every coupon in the row")
def coupon_rate():
    f = vcard()
    axis(f)
    row(f)
    w = 22
    x = XS[N]
    f.rect(x - w / 2, AY - h(C), w, h(C), fill="none", stroke=INK, stroke_width="2")
    f.rect(x - w / 2, AY - h(C), w, h(FR), fill=INK)
    label(f, x - w / 2 - 8, AY - h(C) + 9, "r = 5%", anchor="end", size=14)
    label(f, x - w / 2 - 8, AY - h(C) / 2 + 5, "F", anchor="end", size=14)
    label(f, XS[1], AY - h(FR) - 10, "Fr = 50", anchor="start", size=12)
    return f


@mass("Redemption Value", "The row of coupons and, at maturity, a solid redemption "
      "of 1,050 standing above the dashed face-value level of 1,000")
def redemption_value():
    f = vcard()
    axis(f)
    row(f)
    cv = 1050
    redemption(f, cv, width=20)
    yF = AY - h(F)
    f.line(XS[N] - 70, yF, XS[N] + 14, yF, cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="5 4")
    label(f, XS[N] - 76, yF + 5, "F", anchor="end", size=14)
    label(f, XS[N] - 14, AY - h(cv) - 22, "C = 1,050", anchor="end", size=13)
    return f


@mass("Coupon", "Ten equal coupons of 50 in solid along the timeline, the redemption "
      "at maturity only an outline behind them")
def coupon():
    f = vcard()
    axis(f)
    coupons(f, range(1, N + 1))
    payment(f, XS[N], AY - h(FR) - 3, h(C), width=RW, solid=False)
    label(f, (XS[1] + XS[N - 1]) / 2, AY - h(FR) - 16, "Fr = 50", size=14)
    return f


@mass("Yield Rate", "The coupons and redemption carried back at the yield j = 6.1% "
      "land exactly on the solid price of 920 at time 0")
def yield_rate():
    f = vcard()
    axis(f)
    row(f)
    redemption(f)
    pr = 920
    payment(f, XS[0], AY, h(pr), width=VW)
    carry(f, XS[N] - 12, XS[0] + 12, AY - h(pr) + 14, "at j = 6.1%")
    label(f, XS[0] - 14, AY - h(pr) / 2 + 5, "P = 920", anchor="end", size=12)
    return f


@mass("Term of Bond", "A solid band along the timeline from issue at 0 to maturity at "
      "10, the span that holds every coupon and ends in the redemption")
def term_of_bond():
    f = vcard()
    axis(f)
    row(f)
    redemption(f)
    yb = AY - 92
    f.rect(XS[0], yb - 13, XS[N] - RW / 2 - 4 - XS[0], 26, fill=INK)
    f.line(XS[0], yb - 24, XS[0], AY, cls="", stroke=INK, stroke_width="2")
    label(f, (XS[0] + XS[N]) / 2 - 6, yb + 6, "term n = 10", on_ink=True, size=13)
    return f


@mass("Callable Bond", "The row of coupons with the redemption possible at any call "
      "date from 5 on: dashed bars where the row may stop early, a solid one at "
      "maturity")
def callable_bond():
    f = vcard()
    axis(f)
    row(f)
    for k in range(5, N):
        payment(f, XS[k], AY, h(C), width=14, dashed=True)
    redemption(f)
    label(f, (XS[5] + XS[N - 1]) / 2, AY - h(C) - 14, "call dates", size=13)
    return f


@mass("Non-Callable Bond", "The full row of coupons and the redemption at 10, all solid: "
      "nothing can end the bond before maturity")
def non_callable_bond():
    f = vcard()
    axis(f)
    row(f)
    redemption(f)
    label(f, XS[N] - 14, AY - h(C) / 2 + 5, "only at n", anchor="end", size=13)
    label(f, XS[1], AY - h(FR) - 10, "every coupon", anchor="start", size=12)
    return f


@mass("Call Price", "Called at time 6: a solid call price of 1,050 there, the coupons "
      "up to it solid and the coupons and redemption it cancels dashed")
def call_price():
    f = vcard()
    axis(f)
    kc, cp = 6, 1050
    coupons(f, range(1, kc))
    coupons(f, range(kc + 1, N), dashed=True)
    redemption(f, dashed=True)
    payment(f, XS[kc], AY, h(cp), width=RW)
    payment(f, XS[kc], AY - h(cp) - 3, h(FR), width=CW)
    label(f, XS[kc] - 14, AY - h(cp) + 14, "call price", anchor="end", size=13)
    label(f, XS[kc] - 14, AY - h(cp) + 34, "1,050", anchor="end", size=12)
    return f


@mass("Call Premium", "Call prices at dates 4 to 10, each an outline bar of the face "
      "1,000 with the premium over it solid on top, shrinking from 60 to nothing at "
      "maturity")
def call_premium():
    f = vcard()
    axis(f)
    prices = {4: 1060, 5: 1050, 6: 1040, 7: 1030, 8: 1020, 9: 1010, 10: 1000}
    for k, cp in prices.items():
        x = XS[k] - VW / 2
        f.rect(x, AY - h(F), VW, h(F), fill="none", stroke=INK, stroke_width="2")
        if cp > F:
            f.rect(x, AY - h(cp), VW, h(cp - F), fill=INK)
    label(f, XS[4] - 14, AY - h(1060) + 8, "60", anchor="end", size=13)
    label(f, XS[4] - 14, AY - h(F) / 2 + 5, "F", anchor="end", size=14)
    label(f, (XS[4] + XS[N]) / 2, AY - h(1060) - 14, "call premium", size=13)
    return f


@mass("Reinvestment of Coupons", "Each coupon of 50 reinvested at 5% until maturity, "
      "where the ten coupons stack into an outline bar of 500 with 129 of interest "
      "solid on top")
def reinvestment_of_coupons():
    f = vcard()
    axis(f)
    coupons(f, range(1, N))
    w = 24
    x = XS[N]
    for k in range(N):
        f.rect(x - w / 2, AY - h(FR) * (k + 1), w, h(FR), fill="none", stroke=INK,
               stroke_width="2")
    acc = FR * ((1 + R) ** N - 1) / R
    top = AY - h(acc)
    f.rect(x - w / 2, top, w, h(acc - N * FR), fill=INK)
    carry(f, XS[1] + 8, x - w / 2 - 4, AY - 28, "at 5%", size=12)
    label(f, x - w / 2 - 10, top + h(acc - N * FR) / 2 + 5, "interest 129",
          anchor="end", size=12)
    label(f, x - w / 2 - 10, AY - h(N * FR) / 2 - 2, "10 × 50", anchor="end", size=12)
    return f
