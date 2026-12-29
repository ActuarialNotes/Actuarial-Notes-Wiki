"""Direction A, "Mass": Exam MAS-II credibility, set 1.

One family, one class. Every figure prices the same 300-claim class against the
1,082-claim full credibility standard, Z = √(300/1,082) = 0.527, its own pure
premium 420 against a complement of 380, so the estimate is 401
(the Partial Credibility page's example). A credibility estimate is one bar
split in two: Z of it the class's own experience, solid, and 1 − Z the
complement, an outline. Each figure changes only what its concept is about:

- how Z is set: the claim volume against the standard (Limited Fluctuation),
  the square-root rule as a square whose area is n/n_F and whose side is Z
  (Partial), the normal band that sets the standard (Full Credibility
  Standard), n years of the class beside k years' worth of complement
  (Bühlmann), and the years as wide as their exposure (Bühlmann-Straub);
- what k is made of: the spread within each risk (EPV, v) against the spread
  of the risks' means (VHM, a), the same three risks in both, and the same
  picture read off observed data (Empirical Bayes, v̂ and â);
- the Bayesian side: the prior, an outline, becoming the posterior, solid, its
  mean between the prior mean and the class's own (Bayesian Credibility), the
  same family before and after (Conjugate Prior), and the next year's count
  (Predictive Distribution).

The numbers are the existing builders' (scripts/figures_exam_mas_ii.py) and the
concept pages'.
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, baseline, density, knockout_lines,
                      INK, SURF, BX0, BY0, BX1, BY1, BCX, BCY, vcard)

N_CLASS, N_FULL = 300, 1082
Z = math.sqrt(N_CLASS / N_FULL)          # 0.527
OWN, COMP = 420, 380                      # the class's pure premium, the complement
EST = Z * OWN + (1 - Z) * COMP            # 401


def _npdf(x, mu=0.0, sd=1.0):
    return math.exp(-((x - mu) ** 2) / (2 * sd * sd)) / (sd * math.sqrt(2 * math.pi))


def _gamma_pdf(x, alpha, theta):
    if x <= 0:
        return 0.0
    return x ** (alpha - 1) * math.exp(-x / theta) / (theta ** alpha * math.gamma(alpha))


def _out(**kw):
    d = {"fill": "none", "stroke": INK, "stroke_width": "2"}
    d.update(kw)
    return d


def _span(f, x0, x1, y, text, below=False, size=13, tick=7):
    """A dimension line from x0 to x1 with end ticks, its label above (or below)."""
    f.line(x0, y, x1, y, cls="", stroke=INK, stroke_width="2")
    for x in (x0, x1):
        f.line(x, y - tick, x, y + tick, cls="", stroke=INK, stroke_width="2")
    label(f, (x0 + x1) / 2, y + 26 if below else y - 12, text, size=size)


def _split_bar(f, x0, y, w, h, z, gap=3):
    """The credibility estimate as one bar: Z of it solid, 1 − Z an outline."""
    xz = x0 + w * z
    f.rect(x0, y, xz - x0, h, fill=INK)
    f.rect(xz + gap, y + 1, x0 + w - xz - gap - 1, h - 2, **_out())
    return xz


# ═══════════════════════════════════════════════════════════════════════════

@mass("Credibility Theory", "Three bars: the class's own 420, solid for the Z of it that "
      "counts, and the complement 380, outlined for the 1 − Z of it that counts; the two "
      "used parts placed end to end make the estimate, one bar of 401")
def credibility_theory():
    f = vcard()
    x0, s, h = 44, 262 / OWN, 40
    used_own, used_comp = Z * OWN * s, (1 - Z) * COMP * s
    rows = (128, 212, 320)
    # the class's own 420 and the Z of it that counts, then the complement and its
    # 1 − Z; the two kept parts then travel down and stand end to end as the estimate
    # the class's own experience: Z of it kept
    y = rows[0]
    with f.phase(1):
        label(f, x0, y - 12, "own data", anchor="start", size=13)
        with f.motion("R", dur=0.6, gap=0.5):
            f.rect(x0, y, used_own, h, fill=INK)
        f.rect(x0 + used_own, y + 1, OWN * s - used_own - 1, h - 2,
               **_out(stroke_dasharray="5 4"))
        label(f, x0 + used_own / 2, y + 27, "Z", size=15, on_ink=True)
        label(f, x0 + OWN * s + 8, y + 27, "420", anchor="start", size=14)
    # the complement: 1 − Z of it kept
    y = rows[1]
    with f.phase(2):
        label(f, x0, y - 12, "complement", anchor="start", size=13)
        with f.motion("R", dur=0.6, gap=0.5):
            f.rect(x0 + 1, y + 1, used_comp - 2, h - 2, **_out(stroke_width="3"))
        f.rect(x0 + used_comp, y + 1, COMP * s - used_comp - 1, h - 2,
               **_out(stroke_dasharray="5 4"))
        label(f, x0 + used_comp / 2, y + 27, "1 − Z", size=14)
        label(f, x0 + COMP * s + 8, y + 27, "380", anchor="start", size=14)
    # the estimate: the two kept parts, end to end
    y, h2 = rows[2], 48
    with f.phase(3):
        label(f, x0, y - 12, "estimate", anchor="start", size=13)
    w = used_own + used_comp + 3
    xz = x0 + w * (used_own / w)
    drop = dict(sy=h / h2, origin="0 100%", dur=1.1)
    with f.phase(3), f.motion("M", y=rows[0] + h - (y + h2), gap=0.7, **drop):
        f.rect(x0, y, xz - x0, h2, fill=INK)
    with f.phase(3), f.motion("M", x=x0 + 1 - (xz + 3), y=rows[1] + h - (y + h2), **drop):
        f.rect(xz + 3, y + 1, x0 + w - xz - 3 - 1, h2 - 2, **_out())
    with f.phase(4):
        label(f, (x0 + xz) / 2, y + 31, f"{Z * OWN:.0f}", size=14, on_ink=True)
        label(f, xz + used_comp / 2 + 2, y + 31, f"{(1 - Z) * COMP:.0f}", size=14)
        with f.emph(1.2):
            label(f, x0 + used_own + used_comp + 12, y + 31, "401", anchor="start", size=17)
    return f


@mass("Limited Fluctuation Credibility", "Three classes' claim counts as bars against a "
      "dashed line at the 1,082-claim standard: 300 claims earn Z = 0.53, 1,082 earn full "
      "credibility, and the part of 1,500 above the standard, an outline, earns nothing more")
def limited_fluctuation_credibility():
    f = vcard()
    yb, s, w = 318, 150 / N_FULL, 58
    ys = yb - N_FULL * s
    # the standard is set first; each class's claims then rise against it and earn
    # their Z, and what 1,500 has above the line is added last, earning nothing more
    baseline(f, BX0 + 14, BX1 - 14, yb)
    for i, (x, n, z) in enumerate(((92, 300, "Z = 0.53"), (180, 1082, "Z = 1"),
                                   (268, 1500, "Z = 1"))):
        top = yb - n * s
        with f.phase(2 + i):
            with f.motion("U", dur=0.4 + 0.5 * min(n, N_FULL) / N_FULL, gap=0.5):
                f.rect(x - w / 2, max(top, ys), w, yb - max(top, ys), fill=INK)
            if top < ys:
                with f.motion("U", dur=0.5, gap=0.5):
                    f.rect(x - w / 2 + 1, top + 1, w - 2, ys - top - 4, **_out())
            with f.together():
                label(f, x, yb + 22, f"{n:,}", size=13, bold=False)
                label(f, x, yb + 46, z, size=14)
    with f.phase(1):
        with f.motion("D", dur=0.7):
            f.line(BX0 + 14, ys, BX1 - 14, ys, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="7 5")
    with f.phase(3):
        knockout_lines(f, ys=[ys], box=(180 - w / 2, 0, 180 + w / 2, 0), width=3)
    with f.phase(1):
        label(f, BX0 + 16, ys - 12, "n_F = 1,082", anchor="start", size=14)
    return f


@mass("Full Credibility Standard", "A normal curve with the 90% of its area within 5% "
      "of the mean solid and the two tails outlined; that band, p = 90% and k = 5%, is "
      "what sets the standard at 1,082 expected claims")
def full_credibility_standard():
    f = vcard()
    yb, x0, x1, top = 318, 34, 326, 128
    px = lambda v: x0 + (v + 3.4) / 6.8 * (x1 - x0)
    py = lambda d: yb - d / _npdf(0) * (yb - top)
    # the claims' distribution about its mean; the band of 5% either side is marked,
    # the 90% that must fall inside it fills in, and that requirement is the standard
    with f.together():
        density(f, _npdf, -3.4, 3.4, px, py, yb, fill="none", stroke=INK)
    with f.phase(2):
        density(f, _npdf, -1.645, 1.645, px, py, yb, sub=(-1.645, 1.645))
    with f.together():
        baseline(f, BX0 + 8, BX1 - 8, yb)
    for v, s in ((-1.645, "−5%"), (0, "μ"), (1.645, "+5%")):
        with f.phase(1 if v else 0), f.together():
            f.line(px(v), yb, px(v), yb + 7, cls="", stroke=INK, stroke_width="2")
            label(f, px(v), yb + 27, s, size=14)
    with f.phase(2):
        label(f, px(0), py(0.17), "90%", size=18, on_ink=True)
    with f.phase(3), f.emph(1.15):
        label(f, px(0), top - 22, "λ₀ = 1,082", size=15)
    return f


@mass("Partial Credibility", "The standard as an outlined square and the class as a solid "
      "square in its corner with 300/1,082 = 0.28 of its area; the solid square's side is "
      "the square-root credibility, Z = 0.53")
def partial_credibility():
    f = vcard()
    S, x0, y1 = 236, 74, 316                  # the standard's square, side 1
    y0 = y1 - S
    side = S * Z
    # the standard is a square of side 1; the class's 300 claims grow from its corner
    # to 0.28 of its area, and the side that area has is measured off as Z
    with f.phase(1):
        f.rect(x0, y0, S, S, **_out())
    with f.phase(2), f.motion("S", origin="0 100%", dur=1.0):
        f.rect(x0, y1 - side, side, side, fill=INK)
    with f.phase(2):
        label(f, x0 + side / 2, y1 - side / 2 + 6, "n = 300", size=14, on_ink=True)
    with f.phase(1):
        label(f, x0 + S - 12, y0 + 30, "n_F = 1,082", anchor="end", size=14)
    with f.phase(3), f.together(), f.emph(1.15):
        _span(f, x0, x0 + side, y1 + 20, "Z = 0.53", below=True, size=14)
    # the standard's side, 1
    xr = x0 + S + 18
    with f.phase(1), f.together():
        f.line(xr, y0, xr, y1, cls="", stroke=INK, stroke_width="2")
        for y in (y0, y1):
            f.line(xr - 7, y, xr + 7, y, cls="", stroke=INK, stroke_width="2")
        label(f, xr + 12, (y0 + y1) / 2 + 6, "1", anchor="start", size=15)
    return f


@mass("Bühlmann Credibility", "Two bars, each a row of the class's own years, solid, "
      "beside k = 4 years' worth of the complement, outlined: 3 years earn Z = 3/7 and "
      "12 years Z = 12/16, rising toward 1 but never reaching it")
def buhlmann_credibility():
    f = vcard()
    x0, w, k = 40, 280, 4
    # 3 years of the class run in beside k = 4 years' worth of complement: Z = 3/7.
    # With 12 years the same four blocks come down and are squeezed into a smaller share
    u1 = w / (3 + k)
    for r, (y, n, z) in enumerate(((150, 3, "Z = 3/7"), (282, 12, "Z = 12/16"))):
        u = w / (n + k)
        with f.phase(1 + 2 * r):
            with f.motion("R", dur=0.5 + 0.06 * n, gap=0.3 + 0.06 * n):
                f.rect(x0, y, n * u, 52, fill=INK)
            with f.together():
                knockout_lines(f, xs=[x0 + j * u for j in range(1, n)],
                               box=(0, y, 0, y + 52), width=3)
        for j in range(k):
            with f.phase(2 + 2 * r):
                if r == 0:
                    with f.motion("P", gap=0.2):
                        f.rect(x0 + (n + j) * u + 3, y + 1, u - 4, 50, **_out())
                else:
                    with f.together(), f.motion(
                            "M", x=(3 + j) * u1 - (n + j) * u, y=150 - y,
                            sx=(u1 - 4) / (u - 4), origin="0 100%", dur=1.1):
                        f.rect(x0 + (n + j) * u + 3, y + 1, u - 4, 50, **_out())
        with f.phase(1 + 2 * r):
            label(f, x0, y - 14, f"n = {n}", anchor="start", size=14)
        with f.phase(2 + 2 * r):
            label(f, x0 + w, y - 14, "k = 4", anchor="end", size=14)
            label(f, x0 + n * u / 2, y + 78, z, size=14)
    return f


ROWS = (128, 218, 308)                     # the three risks
MEANS = (0.6, 2.0, 3.6)                    # their hypothetical means
SD = 0.62                                  # each risk's own spread: v = 0.38
DRAWS = (-1.6, -0.75, 0.75, 1.6)          # each risk's years, in SDs from its mean


def _vx(v):
    return 70 + (v + 0.4) / 5.0 * 252


def _risks(f, solid_dots=False):
    """The three risks' years, a row at a time, each year in turn."""
    for y, m in zip(ROWS, MEANS):
        label(f, BX0 + 4, y + 6, f"{ROWS.index(y) + 1}", anchor="start", size=14)
        with f.motion("P", gap=0.12):
            for d in DRAWS:
                x = _vx(m + d * SD)
                if solid_dots:
                    f.circle(x, y, 7.5, fill=INK)
                else:
                    f.circle(x, y, 7, fill=SURF, stroke=INK, stroke_width="2.4")
        f.beat(0.2)


@mass("Expected Value of Process Variance", "Three risks as rows of their yearly results, "
      "each row's own spread drawn as a solid bar under it; the bars are the spread within "
      "each risk, and their average is v = 0.38")
def expected_value_of_process_variance():
    f = vcard()
    # each risk's years land along its row; the spread of each row is then measured
    # under it, opening out from the row's middle, and the three average to v
    for y, m in zip(ROWS, MEANS):
        a, b = _vx(m + DRAWS[0] * SD), _vx(m + DRAWS[-1] * SD)
        with f.phase(2), f.motion("R", origin="50% 50%", dur=0.7, gap=0.45):
            f.rect(a - 7, y + 16, b - a + 14, 14, fill=INK)
    with f.phase(1):
        _risks(f)
    with f.phase(3), f.emph(1.2):
        label(f, BCX, ROWS[-1] + 64, "v = 0.38", size=16)
    label(f, BX0 + 4, BY0 + 18, "risk", anchor="start", size=12)
    return f


@mass("Variance of Hypothetical Means", "The same three risks with each one's mean as a "
      "solid disc and dashed drops to a solid bar beneath spanning the means; that bar, the "
      "spread between the risks, is a = 1.50")
def variance_of_hypothetical_means():
    f = vcard()
    yb = ROWS[-1] + 44
    # the same years; each risk's mean is marked in its row, the three means are
    # dropped to one line, and the spread between them there is a
    for y, m in zip(ROWS, MEANS):
        with f.phase(3), f.motion("T", dur=0.6, gap=0.25):
            f.line(_vx(m), y, _vx(m), yb, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="4 4")
    with f.phase(1):
        _risks(f)
    for y, m in zip(ROWS, MEANS):
        with f.phase(2), f.motion("P", gap=0.35):
            f.circle(_vx(m), y, 10, fill=INK)
    with f.phase(4), f.motion("R", dur=0.8):
        f.rect(_vx(MEANS[0]), yb, _vx(MEANS[-1]) - _vx(MEANS[0]), 14, fill=INK)
    with f.phase(4), f.emph(1.2):
        label(f, BCX, yb + 40, "a = 1.50", size=16)
    label(f, BX0 + 4, BY0 + 18, "risk", anchor="start", size=12)
    return f


@mass("Bühlmann-Straub Credibility", "One bar of five years, solid, each as wide as its "
      "exposure, 1,320 in all, beside the complement as an outline 480 wide, k = 480; the "
      "years' share is Z = 1,320/1,800 = 0.73")
def buhlmann_straub_credibility():
    f = vcard()
    exposures, k = (140, 260, 190, 410, 320), 480
    m = sum(exposures)
    x0, w, y, h = 40, 280, 176, 84
    s = w / (m + k)
    xz = x0 + m * s
    # the five years run in, each cut off at its own exposure, and total m; the
    # complement's k is set beside them in the same units; the years' share is Z
    with f.phase(1), f.motion("R", dur=1.5, gap=0.25):
        f.rect(x0, y, m * s, h, fill=INK)
    cuts, x = [], x0
    for e in exposures[:-1]:
        x += e * s
        cuts.append(x)
    with f.phase(1), f.motion(None, gap=0.3):
        knockout_lines(f, xs=cuts, box=(0, y, 0, y + h), width=3)
    with f.phase(2), f.motion("R", dur=0.7, gap=0.5):
        f.rect(xz + 3, y + 1, k * s - 4, h - 2, **_out())
    with f.phase(1), f.together():
        _span(f, x0, xz, y - 26, "m = 1,320", size=14)
    with f.phase(2), f.together():
        _span(f, xz + 3, x0 + w, y - 26, "k = 480", size=14)
    with f.phase(3), f.emph(1.2):
        label(f, (x0 + xz) / 2, y + h + 40, "Z = 0.73", size=15)
    return f


@mass("Bayesian Credibility", "A dashed Gamma prior and the solid posterior it becomes "
      "after three years with one claim; the posterior mean 0.231, cut through it, sits "
      "between the prior mean μ = 0.20 and the class's own mean x̄ = 0.333")
def bayesian_credibility():
    f = vcard()
    yb, x0, x1, top = 318, 40, 330, 120
    px = lambda t: x0 + t / 0.72 * (x1 - x0)
    py = lambda d: yb - d / 3.7 * (yb - top)
    prior = lambda t: _gamma_pdf(t, 2, 0.10)
    post = lambda t: _gamma_pdf(t, 3, 0.10 / 1.3)
    # the prior and its mean μ are the belief before; the class's own mean x̄ is the
    # data; the posterior forms from the two, and its mean lands between them
    with f.phase(3), f.motion(None, dur=1.1):
        f.beat(0.5)
        density(f, post, 0.0, 0.72, px, py, yb)
    pts = [(px(0.72 * i / 120), py(prior(0.72 * i / 120))) for i in range(121)]
    with f.phase(1), f.motion("W", dur=0.9):
        f.poly(pts, cls="", fill="none", stroke=INK, stroke_width="2.4",
               stroke_dasharray="6 4", stroke_linejoin="round")
    # where the dashed prior crosses the solid posterior, it is cut in the ground
    f.defs.append('<clipPath id="m2b-post"><polygon points="'
                  + " ".join(f"{px(0.72 * i / 120):.1f},{py(post(0.72 * i / 120)):.1f}"
                             for i in range(121))
                  + f' {px(0.72):.1f},{yb} {px(0):.1f},{yb}"/></clipPath>')
    f.raw('<g clip-path="url(#m2b-post)">')
    with f.phase(3), f.motion("F", dur=0.6):
        f.poly(pts, cls="", fill="none", stroke=SURF, stroke_width="2.4",
               stroke_dasharray="6 4", stroke_linejoin="round")
    f.raw("</g>")
    est = 0.231
    with f.phase(4):
        knockout_lines(f, xs=[px(est)], box=(0, py(post(est)) + 3, 0, yb - 1), width=3)
    baseline(f, BX0 + 8, BX1 - 8, yb)
    for ph, (t, s) in ((1, (0.20, "μ")), (2, (1 / 3, "x̄"))):
        with f.phase(ph), f.together():
            f.line(px(t), yb, px(t), top - 14, cls="", stroke=INK, stroke_width="2",
                   stroke_dasharray="3 4")
            label(f, px(t), top - 24, s, size=16)
    with f.phase(4):
        f.line(px(est), yb, px(est), yb + 7, cls="", stroke=INK, stroke_width="2")
        with f.emph(1.2):
            label(f, px(est), yb + 27, "0.231", size=14)
    with f.phase(1):
        label(f, px(0.47), py(prior(0.47)) - 16, "prior", anchor="start", size=13)
    with f.phase(3):
        label(f, px(0.40), py(post(0.40)) - 50, "posterior", anchor="start", size=13)
    return f


@mass("Conjugate Prior", "A Gamma(2, 0.10) prior, outlined, carried by three years of "
      "data with one claim to a Gamma(3, 0.077) posterior, solid: the same family, its "
      "shape parameter up by the one claim")
def conjugate_prior():
    f = vcard()
    yb = 296
    # the prior, a Gamma; three years of data are counted in, one with a claim; the
    # claim raises α by one, and what comes out is a Gamma again
    for x0, x1, a, th, solid, name, law in (
            (30, 140, 2, 0.10, False, "prior", "Gamma(2, 0.10)"),
            (220, 330, 3, 0.10 / 1.3, True, "posterior", "Gamma(3, 0.077)")):
        px = lambda t, x0=x0, x1=x1: x0 + t / 0.7 * (x1 - x0)
        py = lambda d: yb - d / 3.8 * 150
        fn = lambda t, a=a, th=th: _gamma_pdf(t, a, th)
        with f.phase(4 if solid else 1):
            with f.together():
                if solid:
                    density(f, fn, 0.0, 0.7, px, py, yb)
                else:
                    density(f, fn, 0.0, 0.7, px, py, yb, fill="none", stroke=INK)
                baseline(f, x0 - 4, x1 + 4, yb)
                label(f, (x0 + x1) / 2, 120, name, size=14)
            if solid:
                with f.emph(1.15):
                    label(f, (x0 + x1) / 2, yb + 26, law, size=11)
            else:
                label(f, (x0 + x1) / 2, yb + 26, law, size=11)
    # the data: three years, one with a claim
    with f.phase(2):
        for j in range(3):
            x = 150 + j * 21
            with f.motion("P", gap=0.3):
                f.rect(x, 196, 18, 18, **_out())
            if j == 1:
                with f.together():
                    f.circle(x + 9, 205, 4.5, fill=INK)
        label(f, 180, 184, "3 years", size=11)
    with f.phase(3):
        f.arrow(150, 236, 212, 236, colour=INK, width=2.4)
        label(f, 180, 264, "α + 1", size=14)
    return f


@mass("Predictive Distribution", "Next year's claim count: Poisson(1) bars outlined beside "
      "the solid negative binomial bars of the predictive distribution, which mixing over "
      "the unknown λ makes wider, with more at 0 and in the tail")
def predictive_distribution():
    f = vcard()
    yb, top = 318, 98
    py = lambda p: yb - p / 0.46 * (yb - top)
    pois = lambda k: math.exp(-1) / math.factorial(k)
    nb = lambda k: math.comb(k + 1, k) * (2 / 3) ** 2 * (1 / 3) ** k
    # the count if λ were known to be 1, a Poisson, count by count; then each bar steps
    # aside and changes to its height once λ is mixed over: more at 0, less at 1 and 2,
    # more in the tail
    baseline(f, BX0 + 8, BX1 - 8, yb)
    for k in range(7):
        c = 52 + k * 42
        with f.phase(1), f.motion("U", dur=0.45, gap=0.14):
            f.rect(c - 17, py(pois(k)) + 1, 16, yb - py(pois(k)) - 1, **_out())
        with f.phase(2), f.motion("M", x=-18, sy=pois(k) / nb(k), dur=0.9, gap=0.22):
            f.rect(c + 1, py(nb(k)), 16, yb - py(nb(k)), fill=INK)
        with f.motion("F", gap=0):
            label(f, c, yb + 24, str(k), size=13, bold=False)
    with f.phase(3):
        label(f, 52 + 9, py(nb(0)) - 12, "predictive", anchor="start", size=13)
    with f.phase(1):
        label(f, 52 + 42 - 9, py(pois(1)) - 12, "Poisson", anchor="start", size=13)
    with f.motion("F", gap=0):
        label(f, BCX, yb + 50, "claims", size=12, bold=False)
    return f


@mass("Empirical Bayes Credibility", "The three risks' observed years as solid dots, each "
      "risk's sample mean a tall mark and the overall mean X̄ dashed; one risk's own spread "
      "is measured as v̂ and the spread of the means as â, both read off the data")
def empirical_bayes_credibility():
    f = vcard()
    obs = ((-1.2, -0.2, 0.3, 0.9), (-0.9, -0.3, 0.6, 1.2), (-1.4, -0.5, 0.2, 0.8))
    means = [m + SD * sum(d) / len(d) for m, d in zip(MEANS, obs)]
    grand = sum(means) / 3
    yb = ROWS[-1] + 52
    # only data is given: the observed years, then each risk's sample mean, then the
    # mean of those; the spread inside a risk is read off as v̂, between the means as â
    with f.phase(3):
        with f.motion("T", dur=0.7):
            f.line(_vx(grand), BY0 + 26, _vx(grand), yb + 14, cls="", stroke=INK,
                   stroke_width="2", stroke_dasharray="6 4")
        label(f, _vx(grand) + 8, BY0 + 30, "X̄", anchor="start", size=15)
    for y, m, d, xm in zip(ROWS, MEANS, obs, means):
        with f.phase(1):
            label(f, BX0 + 4, y + 6, f"{ROWS.index(y) + 1}", anchor="start", size=14)
            with f.motion("P", gap=0.12):
                for v in d:
                    f.circle(_vx(m + v * SD), y, 7, fill=INK)
            f.beat(0.2)
        with f.phase(2), f.motion("S", dur=0.45, gap=0.35):
            f.rect(_vx(xm) - 2, y - 20, 4, 40, fill=INK)
    # one risk's spread, and the means' spread
    d = [MEANS[2] + v * SD for v in obs[2]]
    xa, xb, yv = _vx(min(d)), _vx(max(d)), ROWS[2] + 30
    with f.phase(4):
        with f.together():
            f.line(xa, yv, xb, yv, cls="", stroke=INK, stroke_width="2")
            for x in (xa, xb):
                f.line(x, yv - 6, x, yv + 6, cls="", stroke=INK, stroke_width="2")
            label(f, xb + 10, yv + 7, "v̂", anchor="start", size=15)
        f.beat(0.5)
        with f.together():
            _span(f, _vx(min(means)), _vx(max(means)), yb + 8, "â", below=True, size=15, tick=6)
    label(f, BX0 + 4, BY0 + 18, "risk", anchor="start", size=12)
    return f


@mass("Complement of Credibility", "Three classes' estimates as bars split into their own "
      "experience, solid, and the complement, outlined: at Z = 0.15 the complement is almost "
      "the whole answer, at the 300-claim class's 0.53 about half, at 0.90 a sliver")
def complement_of_credibility():
    f = vcard()
    x0, w, h = 40, 280, 50
    # one estimate at a time: the class's own experience runs in as far as its Z, and
    # the complement fills whatever is left, less of it each time Z is higher
    for i, (y, z) in enumerate(((120, 0.15), (214, Z), (308, 0.90))):
        with f.phase(1 + i):
            with f.motion("R", dur=0.3 + 0.7 * z, gap=0.3 + 0.7 * z):
                xz = _split_bar(f, x0, y, w, h, z)
        with f.phase(1 + i):
            label(f, x0, y - 12, f"Z = {z:.2f}", anchor="start", size=14)
            if z < 0.2:
                label(f, (xz + x0 + w) / 2 + 2, y + 32, "complement", size=14)
            if z > 0.8:
                label(f, (x0 + xz) / 2, y + 32, "experience", size=14, on_ink=True)
    return f
