"""Direction A, "Mass": Exam P figures, set 4 (inflation, the multivariate pages,
linear combinations and the central limit theorem)."""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, density, disc,
                      knockout_lines, vcard, INK, SURF,
                      BX0, BY0, BX1, BY1, BCX, BCY)


def _npdf(x, mu=0.0, sd=1.0):
    return math.exp(-((x - mu) ** 2) / (2 * sd * sd)) / (sd * math.sqrt(2 * math.pi))


# The joint PMF shared by the discrete multivariate pages (`JOINT` in
# figures_exam_p.py). JOINT[i][j] = P(X = i, Y = j).
JOINT = [
    [0.10, 0.08, 0.02],
    [0.06, 0.20, 0.14],
    [0.04, 0.12, 0.24],
]

# One lattice for all four discrete pages: same place, same cell, same scale,
# so a student turning the pages sees one table.
LX0, LY1, CELL = 46, 360, 68      # left edge, bottom edge, cell size
KR = 52                           # a disc of probability p has radius KR·√p


def _cx(i):
    return LX0 + (i + 0.5) * CELL


def _cy(j):
    return LY1 - (j + 0.5) * CELL


def _rad(p):
    return KR * math.sqrt(p)


def _lattice_axes(f, nx=3, ny=3):
    """Two plain ink baselines with the values 0, 1, 2 and the names X, Y."""
    right, top = LX0 + nx * CELL, LY1 - ny * CELL
    with f.together():
        baseline(f, LX0, right, LY1)
        f.line(LX0, LY1, LX0, top, cls="", stroke=INK, stroke_width="2")
        for k in range(nx):
            f.line(_cx(k), LY1, _cx(k), LY1 + 5, cls="", stroke=INK, stroke_width="2")
            label(f, _cx(k), LY1 + 20, str(k), size=12)
        for k in range(ny):
            f.line(LX0 - 5, _cy(k), LX0, _cy(k), cls="", stroke=INK, stroke_width="2")
            label(f, LX0 - 10, _cy(k) + 4, str(k), anchor="end", size=12)
        label(f, right + 8, LY1 + 5, "X", anchor="start")
        label(f, LX0, top - 10, "Y")


def _joint_disc(f, i, j, solid=True, p=None):
    p = JOINT[i][j] if p is None else p
    if solid:
        disc(f, _cx(i), _cy(j), _rad(p), fill=INK)
    else:
        disc(f, _cx(i), _cy(j), _rad(p), fill="none", stroke=INK, stroke_width="2")


def _pval(p):
    return f"{p:.2f}"


# ─────────────────────────────────────────────────────────────────────────────


@mass("Inflation", "Two bars: a loss of 1,000 and the same loss after 10% inflation, "
      "each starting with the same hatched deductible of 500, so the payment grows "
      "from 500 to 600")
def inflation():
    f = vcard()
    x0, scale = 34, 0.27            # 1,100 → 297 px
    d, loss, r = 500, 1000, 0.10
    h = 66
    # the loss of 1,000 runs out past the deductible; then the same bar comes
    # down as next year's loss, its paid part stretching by 1.1 from the
    # deductible, which has not moved; the payment is now 600
    for k, (amt, name) in enumerate(((loss, "X"), (loss * (1 + r), "1.1X"))):
        y = 128 + k * 130
        wd, wa = d * scale, amt * scale
        if k == 0:
            with f.phase(1), f.motion("R", gap=0.3):
                f.rect(x0, y, wd, h, fill=hatch(f), stroke=INK, stroke_width="2")
                f.rect(x0 + wd, y, wa - wd, h, fill=INK)
        else:
            with f.phase(2), f.together():
                with f.motion("M", y=-130, dur=1.4):
                    f.rect(x0, y, wd, h, fill=hatch(f), stroke=INK, stroke_width="2")
                with f.motion("M", y=-130, sx=(loss - d) / (amt - d), origin="0 50%",
                              dur=1.4):
                    f.rect(x0 + wd, y, wa - wd, h, fill=INK)
        if k == 0:
            with f.phase(1):
                label(f, x0 + wd + (wa - wd) / 2, y + h / 2 + 5, f"{amt - d:,.0f}",
                      on_ink=True, size=15)
                label(f, x0, y - 12, name, anchor="start", size=14)
                label(f, x0 + wa, y - 12, f"{amt:,.0f}", anchor="end", size=12)
        else:
            with f.phase(3), f.emph(1.25):
                label(f, x0 + wd + (wa - wd) / 2, y + h / 2 + 5, f"{amt - d:,.0f}",
                      on_ink=True, size=15)
            with f.phase(3):
                label(f, x0, y - 12, name, anchor="start", size=14)
                label(f, x0 + wa, y - 12, f"{amt:,.0f}", anchor="end", size=12)
    # the deductible stays where it was: one line through both bars
    xd = x0 + d * scale
    with f.phase(1), f.together():
        f.line(xd, 104, xd, 128 + 130 + h + 14, cls="", stroke=INK, stroke_width="2",
               stroke_dasharray="5 4")
        label(f, xd, 360, "d = 500", size=13)
    return f


@mass("Multivariate Distribution", "A solid tilted ellipse for one joint distribution "
      "and a dashed ellipse tilted the other way for another, both casting the same "
      "two bars on the axes, so the marginals do not fix the joint")
def multivariate_distribution():
    f = vcard()
    x0, y1 = 70, 330                 # axis corner
    cx, cy = 200, 200
    a, b = 104, 40                   # semi-axes, tilted ±45°
    half = math.sqrt((a * a + b * b) / 2)   # half-width of the shadow on each axis
    # one joint distribution; its shadow drops onto each axis, the marginals;
    # then a second joint, tilted the other way, turns out to cast the same two
    with f.phase(1), f.motion("S", dur=0.7):
        f.raw(f'<ellipse cx="{cx}" cy="{cy}" rx="{a}" ry="{b}" '
              f'transform="rotate(-45 {cx} {cy})" fill="{INK}"/>')
    with f.phase(3), f.together(), f.motion("F", dur=0.9):
        f.raw(f'<ellipse cx="{cx}" cy="{cy}" rx="{a}" ry="{b}" '
              f'transform="rotate(45 {cx} {cy})" fill="none" stroke="{SURF}" '
              f'stroke-width="6"/>')
        f.raw(f'<ellipse cx="{cx}" cy="{cy}" rx="{a}" ry="{b}" '
              f'transform="rotate(45 {cx} {cy})" fill="none" stroke="{INK}" '
              f'stroke-width="2" stroke-dasharray="6 4"/>')
    with f.together():
        baseline(f, x0, BX1 - 10, y1)
        f.line(x0, y1, x0, BY0 + 8, cls="", stroke=INK, stroke_width="2")
    # the shadows: the same marginal for both joints
    with f.phase(2):
        with f.motion("M", y=cy - (y1 + 17), dur=1.1, gap=0.5):
            f.rect(cx - half, y1 + 10, 2 * half, 14, fill=INK)
        with f.motion("M", x=cx - (x0 - 17), dur=1.1):
            f.rect(x0 - 24, cy - half, 14, 2 * half, fill=INK)
    with f.together():
        label(f, BX1 - 10, y1 - 10, "X", anchor="end")
        label(f, x0 + 10, BY0 + 18, "Y", anchor="start")
    return f


@mass("Joint Probability Function", "A three-by-three lattice of pairs (x, y), each "
      "carrying a solid disc whose area is the probability of that pair")
def joint_probability_function():
    f = vcard()
    _lattice_axes(f)
    # the pairs are there; each is given its probability, one pair at a time,
    # as a disc of that area; then three of them are read
    with f.phase(1), f.motion("S", dur=0.45, gap=0.22):
        for i in range(3):
            for j in range(3):
                _joint_disc(f, i, j)
    with f.phase(2), f.motion("F", gap=0.25):
        label(f, _cx(2), _cy(2) + 5, "0.24", on_ink=True, size=12)
        label(f, _cx(1), _cy(1) + 5, "0.20", on_ink=True, size=12)
        label(f, _cx(0) + _rad(0.02) + 4, _cy(2) + 4, "0.02", anchor="start", size=11)
    return f


@mass("Marginal Probability Function", "The joint probabilities as outlined discs on "
      "a three-by-three lattice; each column's discs merged into one solid disc above "
      "it and each row's into one beside it")
def marginal_probability_function():
    f = vcard()
    _lattice_axes(f)
    # the joint table is given; each column's total is gathered out of its
    # column and carried up, one column at a time, and named once it is there;
    # then each row's, to the side
    with f.phase(1), f.together():
        for i in range(3):
            for j in range(3):
                _joint_disc(f, i, j, solid=False)
    top_y = LY1 - 3 * CELL - 58
    right_x = LX0 + 3 * CELL + 54
    for k in range(3):
        px = sum(JOINT[k])
        py = sum(JOINT[i][k] for i in range(3))
        # each starts as the middle cell of its line and grows as it gathers the rest
        g = math.sqrt(JOINT[k][1] / px)
        # the total is named only once the disc has landed: on the way it
        # stands on one cell, whose probability is not the total
        up = dict(y=_cy(1) - top_y, sx=g, sy=g, origin="50% 50%", dur=1.0)
        with f.phase(2), f.motion("M", **up):
            disc(f, _cx(k), top_y, _rad(px), fill=INK)
        with f.phase(3), f.motion("F", gap=0.2):
            label(f, _cx(k), top_y + 5, _pval(px), on_ink=True, size=12)
        g = math.sqrt(JOINT[1][k] / py)
        out = dict(x=_cx(1) - right_x, sx=g, sy=g, origin="50% 50%", dur=1.0)
        with f.phase(4), f.motion("M", **out):
            disc(f, right_x, _cy(k), _rad(py), fill=INK)
        with f.phase(5), f.motion("F", gap=0.2):
            label(f, right_x, _cy(k) + 5, _pval(py), on_ink=True, size=12)
    return f


@mass("Conditional Probability Function", "The joint probabilities as outlined discs "
      "on a three-by-three lattice; the column x = 1 drawn solid and grown so its three "
      "discs make the whole, 0.15, 0.50 and 0.35")
def conditional_probability_function():
    f = vcard()
    _lattice_axes(f)
    col = JOINT[1]
    tot = sum(col)
    # the joint table; X = 1 is given, so its column is all there is: its
    # three discs grow from their joint size by 1 / 0.40 until they make 1
    with f.phase(1), f.together():
        for i in range(3):
            for j in range(3):
                if i != 1:
                    _joint_disc(f, i, j, solid=False)
    k = math.sqrt(tot)             # joint radius / conditional radius
    for j in range(3):
        q = col[j] / tot
        with f.phase(2), f.motion("M", sx=k, sy=k, origin="50% 50%", dur=1.5,
                                  gap=0):
            _joint_disc(f, 1, j, p=q)
        with f.phase(3), f.motion("F", gap=0.3):
            label(f, _cx(1), _cy(j) + 5, _pval(q), on_ink=True, size=12)
    return f


@mass("Joint Cumulative Distribution Function", "A square plane with the rectangle "
      "below and to the left of the point (x, y) solid: that corner's probability is "
      "F(x, y)")
def joint_cdf():
    f = vcard()
    x0, y0, side = 60, 96, 250
    y1 = y0 + side
    xq, yq = x0 + side * 0.62, y0 + side * 0.38
    # the plane, then a point (x, y); probability piles up from the far
    # lower-left corner until it reaches the point, and that much is F(x, y)
    f.rect(x0, y0, side, side, fill="none", stroke=INK, stroke_width="2")
    with f.phase(2), f.motion("S", origin="0 100%", dur=1.3):
        f.rect(x0, yq, xq - x0, y1 - yq, fill=INK)
    with f.phase(1), f.motion("P"):
        f.circle(xq, yq, 7, fill=SURF, stroke=INK, stroke_width="2.4")
    with f.phase(3), f.emph(1.2):
        label(f, (x0 + xq) / 2, (yq + y1) / 2 + 6, "F(x, y)", on_ink=True, size=16)
    with f.phase(1), f.together():
        f.line(xq, y1, xq, y1 + 6, cls="", stroke=INK, stroke_width="2")
        label(f, xq, y1 + 22, "x", size=14)
        f.line(x0 - 6, yq, x0, yq, cls="", stroke=INK, stroke_width="2")
        label(f, x0 - 12, yq + 5, "y", anchor="end", size=14)
    return f


@mass("Joint Probability Density Function", "The unit square with the triangle above "
      "the line y = x solid, the support of the density, and one vertical strip at x "
      "cut out of it from the line to the top")
def joint_pdf():
    f = vcard()
    x0, y1, side = 74, 352, 250
    x1, y0 = x0 + side, y1 - side
    # the unit square; the density lives only above y = x; then one x is
    # picked and its strip of y runs from the line up to 1
    f.rect(x0, y0, side, side, fill="none", stroke=INK, stroke_width="2")
    with f.phase(1), f.motion("W", dur=1.1):
        f.polygon([(x0, y1), (x1, y0), (x0, y0)], fill=INK)
    xv = 0.4
    xs = x0 + side * xv
    w = 16
    # the strip of y for one x: from the line y = x up to 1
    with f.phase(3), f.motion("U", dur=1.2):
        f.polygon([(xs - w / 2, y1 - side * (xv - w / 2 / side)),
                   (xs + w / 2, y1 - side * (xv + w / 2 / side)),
                   (xs + w / 2, y0), (xs - w / 2, y0)],
                  fill="none", stroke=SURF, stroke_width="2.4")
    with f.phase(2), f.together():
        label(f, xs, y1 + 22, "x", size=14)
        f.line(xs, y1, xs, y1 + 6, cls="", stroke=INK, stroke_width="2")
    with f.together():
        for v, lab in ((0, "0"), (1, "1")):
            label(f, x0 + v * side, y1 + 22, lab, size=12)
            label(f, x0 - 10, y1 - v * side + 4, lab, anchor="end", size=12)
    with f.phase(1):
        label(f, x0 + side * 0.72 + 14, y1 - side * 0.72 + 24, "y = x", anchor="start",
              size=13)
    return f


@mass("Moments for Joint Distributions", "The joint probabilities as solid discs on a "
      "three-by-three lattice, with their balance point, E[X] = 1.2 and "
      "E[Y] = 1.2, marked and read off on each axis")
def moments_for_joint():
    f = vcard()
    _lattice_axes(f)
    # the joint probabilities are laid on the table as weights; the point they
    # balance on appears; it is read off down and across as the two means
    with f.phase(1), f.motion("S", dur=0.4, gap=0.12):
        for i in range(3):
            for j in range(3):
                _joint_disc(f, i, j)
    ex = sum(i * sum(JOINT[i]) for i in range(3))
    ey = sum(j * JOINT[i][j] for i in range(3) for j in range(3))
    px, py = LX0 + (ex + 0.5) * CELL, LY1 - (ey + 0.5) * CELL
    # the balance point, read off on each axis
    for (a, b), kind in zip((((px, LY1 + 24), (px, py)), ((LX0 - 6, py), (px, py))),
                            "TL"):
        # each line runs from the point to its axis
        with f.phase(3), f.together(), f.motion(kind, dur=0.8, gap=0.2):
            f.line(*a, *b, cls="", stroke=SURF, stroke_width="6")
            f.line(*a, *b, cls="", stroke=INK, stroke_width="2", stroke_dasharray="5 4")
    with f.phase(2), f.together(), f.motion("P", dur=0.6):
        f.circle(px, py, 16, fill=SURF)
        f.circle(px, py, 11.5, fill=INK)
        f.circle(px, py, 5, fill=SURF)
    with f.phase(4), f.together(), f.emph(1.25):
        label(f, px, LY1 + 38, "1.2", size=12)
        label(f, LX0 - 10, py - 7, "1.2", anchor="end", size=12)
    return f


# Correlation: the covariance figure's seven points, in standard units.
COV_PTS = [(2.0, 1.7), (1.3, 0.6), (0.5, 1.2), (-1.6, -1.4), (-0.7, -0.5), (-0.9, 0.7),
           (1.1, -0.45)]


@mass("Correlation Coefficient", "The covariance's rectangles for seven points measured "
      "in standard deviations, set against the dashed one-by-one square of σX σY: the "
      "correlation is their net area as a share of that square")
def correlation_coefficient():
    f = vcard()
    n = len(COV_PTS)
    sx = math.sqrt(sum(x * x for x, _ in COV_PTS) / n)
    sy = math.sqrt(sum(y * y for _, y in COV_PTS) / n)
    pts = [(x / sx, y / sy) for x, y in COV_PTS]
    cx, cy, s = BCX, BCY + 6, 62
    off = hatch(f)
    # the points about their means; each spreads its rectangle from the means
    # out to itself, the products that count for first, then the ones that
    # count against; last the unit they are measured in, one σ by one σ
    for x, y in sorted(pts, key=lambda p: -abs(p[0] * p[1])):
        px, py = cx + x * s, cy - y * s
        pos = x * y > 0
        corner = f"{'0' if x > 0 else '100%'} {'100%' if y > 0 else '0'}"
        with f.phase(2 if pos else 3), f.motion("S", origin=corner, dur=0.6, gap=0.22):
            f.rect(min(cx, px), min(cy, py), abs(px - cx), abs(py - cy),
                   fill=INK if pos else off, stroke=INK if not pos else SURF,
                   stroke_width="1.4" if not pos else "2")
    with f.together():
        f.line(BX0 + 10, cy, BX1 - 10, cy, cls="", stroke=INK, stroke_width="2")
        f.line(cx, BY0 + 8, cx, BY1 - 8, cls="", stroke=INK, stroke_width="2")
    # the unit, one standard deviation each way: cut out of the lower-left
    # rectangle, which holds it whole (a positive product)
    with f.phase(4):
        with f.motion("F", dur=0.6):
            f.rect(cx - s, cy, s, s, fill="none", stroke=SURF, stroke_width="2.4",
                   stroke_dasharray="6 4")
        with f.emph(1.2):
            label(f, cx - s / 2, cy + s - 10, "σ_X σ_Y", on_ink=True, size=12)
    # every point drawn alike, a dot in a ring, so it reads the same on the
    # ground and on a solid rectangle
    with f.phase(1), f.motion("P", gap=0.08):
        for x, y in pts:
            with f.together():
                f.circle(cx + x * s, cy - y * s, 9.5, fill=INK)
                f.circle(cx + x * s, cy - y * s, 7.2, fill=SURF)
                f.circle(cx + x * s, cy - y * s, 4.6, fill=INK)
    with f.together():
        label(f, BX1 - 8, cy - 10, "X", anchor="end")
        label(f, cx + 10, BY0 + 18, "Y", anchor="start")
    return f


@mass("Independent Random Variables", "A unit square cut at P(X ≤ 1) = 0.6 across and "
      "P(Y ≤ 1) = 0.5 up; the corner where both hold is solid and its area is the "
      "product, 0.30")
def independent_random_variables():
    f = vcard()
    x0, y0, side = 74, 86, 250
    y1 = y0 + side
    a, b = 0.6, 0.5
    # the square of all outcomes; 0.6 is marked off across and cuts it, then
    # 0.5 up and cuts it; the corner where both hold fills, 0.6 wide by 0.5 tall
    f.rect(x0, y0, side, side, fill="none", stroke=INK, stroke_width="2")
    with f.phase(3), f.motion("S", origin="0 100%", dur=1.2):
        f.rect(x0, y1 - b * side, a * side, b * side, fill=INK)
    with f.phase(1), f.motion("T", dur=0.7):
        f.line(x0 + a * side, y0, x0 + a * side, y1, cls="", stroke=INK,
               stroke_width="2", stroke_dasharray="5 4")
    with f.phase(2), f.motion("R", dur=0.7):
        f.line(x0, y1 - b * side, x0 + side, y1 - b * side, cls="", stroke=INK,
               stroke_width="2", stroke_dasharray="5 4")
    with f.phase(3), f.emph(1.2):
        label(f, x0 + a * side / 2, y1 - b * side / 2 + 6, "0.30", on_ink=True, size=18)
    # the two marginals as bars along the edges
    with f.phase(1), f.motion("R", dur=0.7):
        f.rect(x0, y1 + 10, a * side, 12, fill=INK)
    with f.phase(2), f.motion("U", dur=0.7):
        f.rect(x0 - 22, y1 - b * side, 12, b * side, fill=INK)
    with f.phase(1):
        label(f, x0 + a * side / 2, y1 + 40, "0.6", size=13)
    with f.phase(2):
        label(f, x0 - 28, y1 - b * side / 2 + 5, "0.5", anchor="end", size=13)
    return f


@mass("Order Statistics", "A sample of five as bars sorted from shortest to tallest; "
      "the first, the minimum X(1), and the last, the maximum X(5), solid")
def order_statistics():
    f = vcard()
    drawn = [0.62, 0.18, 0.87, 0.41, 0.29]
    sample = sorted(drawn)
    base, hmax = 352, 250
    bw, gap = 42, 18
    x = BCX - (5 * bw + 4 * gap) / 2
    baseline(f, x - 14, x + 5 * bw + 4 * gap + 14, base)
    # the five values stand in the order they were drawn, then slide past one
    # another into order of size; the two ends are the minimum and the maximum
    for k, v in enumerate(sample):
        h = v * hmax / max(sample) * 0.95
        was = (drawn.index(v) - k) * (bw + gap)    # where it stood before sorting
        with f.phase(1), f.motion("M", x=was, dur=1.6, gap=0):
            if k in (0, 4):
                f.rect(x, base - h, bw, h, fill=INK)
            else:
                f.rect(x + 1, base - h + 1, bw - 2, h - 2, fill="none", stroke=INK,
                       stroke_width="2")
        with f.phase(2), f.motion("F", gap=0.3):
            if k == 0:
                label(f, x + bw / 2, base + 22, "X₍₁₎", size=14)
            if k == 4:
                label(f, x + bw / 2, base + 22, "X₍₅₎", size=14)
        x += bw + gap
    return f


@mass("Variance for Conditional and Marginal Distributions", "Three solid group "
      "densities under the outline of the marginal they add up to, with the spread "
      "within one group and the spread between the group means marked")
def conditional_variance():
    f = vcard()
    x0, x1, base = BX0 + 14, BX1 - 14, 330
    lo, hi, ymax = 0.0, 10.0, 0.30
    px = lambda t: x0 + (t - lo) / (hi - lo) * (x1 - x0)
    py = lambda v: base - v / ymax * 190
    groups = [(2.4, 0.62), (5.0, 0.62), (7.6, 0.62)]
    # the three groups, one at a time; the marginal they add up to is drawn
    # over them; its spread is the spread within a group and the spread
    # between the group means
    with f.phase(1):
        for mu, sd in groups:
            density(f, lambda t, m=mu, s=sd: _npdf(t, m, s) / 3, lo, hi, px, py, base)
            f.beat(0.15)
    # the marginal: the sum, as an outline above the three
    marg = lambda t: sum(_npdf(t, m, s) for m, s in groups) / 3
    pts = [(px(lo + (hi - lo) * i / 200), py(marg(lo + (hi - lo) * i / 200)) - 10)
           for i in range(201)]
    with f.phase(2), f.motion("D", dur=1.2):
        f.poly(pts, cls="", fill="none", stroke=INK, stroke_width="2",
               stroke_linejoin="round")
    baseline(f, x0, x1, base)
    # within: across the first group, under the baseline
    wy = base + 18
    with f.phase(3):
        with f.together():
            f.line(px(2.4 - 0.62 * 1.6), wy, px(2.4 + 0.62 * 1.6), wy, cls="",
                   stroke=INK, stroke_width="2")
            for t in (2.4 - 0.62 * 1.6, 2.4 + 0.62 * 1.6):
                f.line(px(t), wy - 6, px(t), wy + 6, cls="", stroke=INK,
                       stroke_width="2")
        label(f, px(2.4), wy + 22, "within", size=13)
    # between: the group means, above the marginal
    by = py(_npdf(0, 0, 0.62) / 3) - 40
    with f.phase(4):
        f.line(px(2.4), by, px(7.6), by, cls="", stroke=INK, stroke_width="2")
        with f.together():
            for mu, _ in groups:
                f.circle(px(mu), by, 6, fill=INK)
        label(f, px(5.0), by - 14, "between", size=13)
    return f


@mass("Linear Combinations of Random Variables", "Two solid blocks, 10 E[X] = 4 and "
      "5 E[Y] = 3.5, stacked into one bar of 7.5, the expected total cost")
def linear_combinations():
    f = vcard()
    base, unit, bw = 360, 34, 96
    x = BCX - bw / 2
    h1, h2 = 4 * unit, 3.5 * unit
    # the bar is built from the ground up: first the 4 that 10X contributes,
    # then the 3.5 of 5Y on top of it, and the height reached is the 7.5
    with f.phase(1), f.motion("U", dur=1.6):
        f.rect(x, base - h1 - h2, bw, h1 + h2, fill=INK)
    with f.phase(1):
        knockout_lines(f, ys=(base - h1,), box=(x, base - h1 - h2, x + bw, base), width=3)
    baseline(f, x - 60, x + bw + 60, base)
    with f.phase(2), f.together():
        label(f, BCX, base - h1 / 2 + 6, "4", on_ink=True, size=18)
    with f.phase(3), f.together():
        label(f, BCX, base - h1 - h2 / 2 + 6, "3.5", on_ink=True, size=18)
    with f.phase(2), f.together():
        label(f, x - 12, base - h1 / 2 + 5, "10X", anchor="end", size=14)
    with f.phase(3), f.together():
        label(f, x - 12, base - h1 - h2 / 2 + 5, "5Y", anchor="end", size=14)
    with f.phase(4), f.emph(1.25):
        label(f, BCX, base - h1 - h2 - 12, "7.5", size=16)
    return f


@mass("Moments for Linear Combinations", "Two bars on one baseline: the variance of a "
      "sum of independent variables, the two variances stacked, and of correlated ones, "
      "the same two with a 2 Cov block on top")
def moments_for_linear_combinations():
    f = vcard()
    base, scale, bw = 346, 92, 90
    segs = [(1.0, "Var X₁"), (0.7, "Var X₂")]
    cov = 0.7
    baseline(f, BX0 + 16, BX1 - 16, base)
    # independent: the two variances stacked, one then the other. Correlated:
    # the same two carried across, and then a 2 Cov block lands on top
    for k, x in enumerate((60, 210)):
        y = base
        for v, name in segs:
            h = v * scale
            if k == 0:
                with f.phase(1), f.together():
                    with f.motion("U", dur=0.6, gap=0.45):
                        f.rect(x, y - h, bw, h, fill=INK)
                    with f.motion("F", dur=0.6):
                        label(f, x + bw / 2, y - h / 2 + 5, name, on_ink=True, size=12)
            else:
                with f.phase(2), f.motion("M", x=60 - 210, dur=1.4, gap=0):
                    f.rect(x, y - h, bw, h, fill=INK)
                    label(f, x + bw / 2, y - h / 2 + 5, name, on_ink=True, size=12)
            y -= h
            with f.phase(1 if k == 0 else 3):
                knockout_lines(f, ys=(y,), box=(x, y - 1, x + bw, y + 1), width=3)
        if k == 1:
            h = cov * scale
            with f.phase(3), f.motion("M", y=-70, dur=0.9):
                f.rect(x + 1, y - h + 1, bw - 2, h - 2, fill="none", stroke=INK,
                       stroke_width="2")
            with f.phase(3), f.emph(1.2):
                label(f, x + bw / 2, y - h / 2 + 5, "2 Cov", size=13)
        with f.phase(1 if k == 0 else 2):
            label(f, x + bw / 2, base + 20, ("independent", "correlated")[k], size=12)
    return f


# The page's example: X auto claims, Y home claims. P2[x][y].
P2 = [[0.36, 0.18, 0.06], [0.10, 0.20, 0.10]]


@mass("Probabilities for Linear Combinations", "The joint probabilities of X and Y as "
      "discs on a lattice; the two on the diagonal X + Y = 2 solid, the rest outlined, "
      "so P(X + Y = 2) = 0.06 + 0.20 = 0.26")
def probabilities_for_linear_combinations():
    f = vcard()
    cell, kr = 82, 52
    x0 = BCX - cell          # two columns, x = 0 and 1
    y1 = 352
    cx = lambda i: x0 + (i + 0.5) * cell
    cy = lambda j: y1 - (j + 0.5) * cell
    # the diagonal X + Y = 2 behind the discs
    # the joint table; the line X + Y = 2 is drawn across it; the cells it
    # passes through are picked out one at a time, and their sum is the answer
    with f.phase(2), f.motion("W", dur=1.0):
        f.line(cx(-0.35), cy(2.35), cx(1.6), cy(0.4), cls="", stroke=INK,
               stroke_width="2", stroke_dasharray="6 5")
    for i in range(2):
        for j in range(3):
            p = P2[i][j]
            r = kr * math.sqrt(p)
            if i + j == 2:
                with f.phase(3), f.motion("S", dur=0.6, gap=0.5):
                    disc(f, cx(i), cy(j), r, fill=INK)
            else:
                with f.phase(1), f.motion("P", gap=0.12):
                    disc(f, cx(i), cy(j), r, fill=SURF, stroke=INK, stroke_width="2")
    with f.phase(4), f.motion("F", gap=0.3), f.emph(1.2):
        label(f, cx(1), cy(1) + 5, "0.20", on_ink=True, size=12)
        label(f, cx(0) + 18, cy(2) - 12, "0.06", anchor="start", size=12)
    with f.together():
        baseline(f, x0, x0 + 2 * cell, y1)
        f.line(x0, y1, x0, y1 - 3 * cell, cls="", stroke=INK, stroke_width="2")
        for k in range(2):
            label(f, cx(k), y1 + 20, str(k), size=12)
        for k in range(3):
            label(f, x0 - 10, cy(k) + 4, str(k), anchor="end", size=12)
        label(f, x0 + 2 * cell + 8, y1 + 5, "X", anchor="start")
        label(f, x0, y1 - 3 * cell - 10, "Y")
    with f.phase(2):
        label(f, cx(1.6) + 4, cy(0.4) + 20, "X + Y = 2", anchor="start", size=12)
    return f


def _clt_density(n):
    """Density of (S − n/2) / √(n/12) for S a sum of n Uniform(0, 1) draws."""
    sd = math.sqrt(n / 12)

    def dens(z):
        s = n / 2 + z * sd
        if not 0 < s < n:
            return 0.0
        tot = sum((-1) ** k * math.comb(n, k) * (s - k) ** (n - 1)
                  for k in range(int(s) + 1))
        return tot / math.factorial(n - 1) * sd
    return dens, math.sqrt(3) * math.sqrt(n)   # density, half-width in z


@mass("Central Limit Theorem", "The standardized sum of n uniform draws for n = 1, 2 "
      "and 5 standing in a row on one baseline: a box, a triangle, a bell")
def central_limit_theorem():
    f = vcard()
    base = 320
    kx, ky = 17.5, 470
    gap = 16
    shapes = [(n, *_clt_density(n)) for n in (1, 2, 5)]
    widths = [2 * min(hw, 3.3) * kx for _, _, hw in shapes]
    x = BCX - (sum(widths) + gap * 2) / 2
    baseline(f, BX0 + 6, BX1 - 6, base)
    # one draw is flat; add a second and the sum is a triangle; by five the
    # sum is a bell. One shape at a time, each named before the next
    for step, ((n, dens, hw), w) in enumerate(zip(shapes, widths), 1):
        h = min(hw, 3.3)
        cx = x + w / 2
        with f.phase(step):
            density(f, dens, -h, h, lambda z, c=cx: c + z * kx, lambda v: base - v * ky,
                    base, n=240)
            label(f, cx, base + 24, f"n = {n}", size=13)
        x += w + gap
    return f
