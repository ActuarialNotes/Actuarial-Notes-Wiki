"""Direction A, "Mass": Exam MAS-II figures, set 4 (clustering, neural networks
and model evaluation).

Shared pictures:
- The clustering pages draw one point set: three groups of solid dots. A
  cluster is drawn by what holds it together (an outline around it, or the
  spokes to its centroid); a centroid is a ringed point.
- The dendrogram pages draw a tree as joined brackets standing on a baseline,
  the fusion each page is about drawn heavy.
- A network is layers of discs joined by lines.
- The lift family (Lift, Quantile Plot, Double Lift Chart) is bars per quantile
  on one baseline, as MAS-I's plots: actual solid, a model's prediction an
  outline, a second model hatched. The numbers are the pages' own quintiles
  (actual 0.68 to 1.42 against predicted 0.71 to 1.33).
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, vcard, INK, SURF,
                      BX0, BY0, BX1, BY1, BCX, BCY)


# ── helpers ──────────────────────────────────────────────────────────────────
def _rng(seed: int):
    """A tiny LCG, reproducible across Python builds (as in mass_mas1_5)."""
    state = seed

    def nxt() -> float:
        nonlocal state
        state = (1103515245 * state + 12345) % 2147483648
        return state / 2147483648

    return nxt


def _normals(seed: int, n: int) -> list[tuple[float, float]]:
    u = _rng(seed)
    out = []
    for _ in range(n):
        r = math.sqrt(-2 * math.log(u() + 1e-9))
        t = 2 * math.pi * u()
        out.append((r * math.cos(t), r * math.sin(t)))
    return out


def _line(f, x1, y1, x2, y2, width=2.0, dash=None, colour=INK, cap="round"):
    kw = {"stroke_dasharray": dash} if dash else {}
    f.line(x1, y1, x2, y2, cls="", stroke=colour, stroke_width=str(width),
           stroke_linecap=cap, **kw)


def _arrow(f, x1, y1, x2, y2, width=2.4, head=11.0):
    """A heavy arrow: a line and a solid head ending at (x2, y2). The kit's
    `f.arrow` sets its line with the `.thin` class, which holds it at the
    floor whatever width is asked for."""
    d = math.hypot(x2 - x1, y2 - y1)
    ux, uy = (x2 - x1) / d, (y2 - y1) / d
    bx, by = x2 - head * ux, y2 - head * uy
    _line(f, x1, y1, bx + 1 * ux, by + 1 * uy, width=width, cap="butt")
    w = head * 0.55
    f.polygon([(x2, y2), (bx - uy * w, by + ux * w), (bx + uy * w, by - ux * w)], fill=INK)


def _dot(f, x, y, r=5.5):
    f.circle(x, y, r, fill=INK)


def _centroid(f, x, y):
    """A centroid: a solid point inside a ring, the ring cut off the spokes."""
    f.circle(x, y, 13, fill=SURF, stroke=INK, stroke_width="3")
    f.circle(x, y, 6, fill=INK)


# ── one point set for the clustering pages ──────────────────────────────────
# Three subgroups in a 10 × 10 feature space, eight observations each.
CENTRES = [(2.6, 7.4), (7.5, 7.2), (5.0, 2.6)]


def _points() -> list[list[tuple[float, float]]]:
    groups = []
    for k, (cx, cy) in enumerate(CENTRES):
        zs = _normals(211 + 37 * k, 8)
        groups.append([(cx + 0.78 * a, cy + 0.68 * b) for a, b in zs])
    return groups


def _px(v):
    return BX0 + 22 + (BX1 - BX0 - 44) * v / 10


def _py(v):
    return BY1 - 18 - (BY1 - BY0 - 36) * v / 10


@mass("Clustering", "Twenty-four observations with no response fall into three "
      "groups of solid dots, each drawn round with an outline: close together "
      "inside a group, far apart from the other groups")
def clustering():
    f = vcard()
    for k, g in enumerate(_points()):
        cx = sum(x for x, _ in g) / len(g)
        cy = sum(y for _, y in g) / len(g)
        r = max(math.hypot(_px(x) - _px(cx), _py(y) - _py(cy)) for x, y in g) + 15
        f.circle(_px(cx), _py(cy), r, fill="none", stroke=INK, stroke_width="2")
        for x, y in g:
            _dot(f, _px(x), _py(y))
        ly = _py(cy) - r - 10 if k < 2 else _py(cy) + r + 24
        label(f, _px(cx), ly, f"C_{k + 1}", size=14)
    return f


@mass("K-Means Clustering", "The same twenty-four observations with K = 3: each "
      "joined by a spoke to the nearest of three centroids, drawn as ringed points, "
      "and each centroid's arrow in from the dashed ring where it started")
def kmeans_clustering():
    f = vcard()
    pts = [p for g in _points() for p in g]
    cents = [(4.2, 5.4), (9.0, 4.6), (2.0, 1.6)]     # deliberately poor starts
    start = list(cents)
    groups: list[list[tuple[float, float]]] = []
    for _ in range(20):                               # assign, recentre, repeat
        groups = [[] for _ in cents]
        for x, y in pts:
            k = min(range(3), key=lambda j: (x - cents[j][0]) ** 2 + (y - cents[j][1]) ** 2)
            groups[k].append((x, y))
        new = [(sum(x for x, _ in g) / len(g), sum(y for _, y in g) / len(g)) for g in groups]
        if new == cents:
            break
        cents = new
    for g, (cx, cy) in zip(groups, cents):
        for x, y in g:
            _line(f, _px(x), _py(y), _px(cx), _py(cy), width=2)
    for (sx, sy), (cx, cy) in zip(start, cents):
        f.circle(_px(sx), _py(sy), 11, fill="none", stroke=INK, stroke_width="2",
                 stroke_dasharray="4 3")
        d = math.hypot(_px(cx) - _px(sx), _py(cy) - _py(sy))
        ux, uy = (_px(cx) - _px(sx)) / d, (_py(cy) - _py(sy)) / d
        _arrow(f, _px(sx) + 15 * ux, _py(sy) + 15 * uy, _px(cx) - 17 * ux,
               _py(cy) - 17 * uy, width=2.4, head=10)
    for g in groups:
        for x, y in g:
            _dot(f, _px(x), _py(y))
    for cx, cy in cents:
        _centroid(f, _px(cx), _py(cy))
    label(f, _px(start[0][0]) - 2, _py(start[0][1]) + 30, "start", size=12)
    label(f, BX1 - 8, BY0 + 6, "K = 3", anchor="end", size=14)
    return f


# ── trees of brackets ────────────────────────────────────────────────────────
def _bracket(f, x1, y1, x2, y2, y, width=2.0, dash=None):
    """A fusion: two legs up from (x1, y1) and (x2, y2) joined at height y.
    Returns the middle of the join, where the next fusion's leg starts."""
    kw = {"stroke_dasharray": dash} if dash else {}
    f.path(f"M{x1:.1f},{y1:.1f} V{y:.1f} H{x2:.1f} V{y2:.1f}", cls="", fill="none",
           stroke=INK, stroke_width=str(width), stroke_linejoin="miter", **kw)
    return (x1 + x2) / 2, y


def _leaf(f, x, y, solid=True, r=9):
    if solid:
        f.circle(x, y, r, fill=INK)
    else:
        f.circle(x, y, r, fill=SURF, stroke=INK, stroke_width="2.4")


@mass("Hierarchical Clustering", "Four territories fused bottom-up under complete "
      "linkage: 1 and 2 at height 2, 3 and 4 at height 4, the two pairs at 10; a "
      "dashed cut at 7 leaves the two heavy subtrees as two clusters")
def hierarchical_clustering():
    f = vcard()
    xs = [62, 122, 222, 282]
    base, k = BY1 - 52, 23.0                    # leaves' line; px per unit of height
    hy = lambda h: base - h * k
    a = _bracket(f, xs[0], base, xs[1], base, hy(2), width=4.4)
    b = _bracket(f, xs[2], base, xs[3], base, hy(4), width=4.4)
    _bracket(f, a[0], a[1], b[0], b[1], hy(10), width=2)
    for x in xs:
        _leaf(f, x, base)
    for i, x in enumerate(xs):
        label(f, x, base + 32, str(i + 1), size=13)
    for (cx, y), h, xl in ((a, 2, xs[0]), (b, 4, xs[2])):
        label(f, xl - 10, y + 6, str(h), anchor="end", size=13)
    label(f, BCX, hy(10) - 10, "10", size=13)
    yc = hy(7)
    _line(f, BX0 + 8, yc, BX1 - 8, yc, width=2.4, dash="7 5", cap="butt")
    label(f, BX1 - 8, yc - 10, "cut", anchor="end", size=13)
    return f


@mass("Dendrogram", "Leaves B, A, C, D on a height scale: A and C, drawn apart, "
      "fuse lowest at 3 in a heavy bracket, D joins at 6, and B, drawn right beside "
      "A, joins only at 9")
def dendrogram():
    f = vcard()
    x0 = BX0 + 44                               # the height scale
    base, k = BY1 - 46, 28.0
    hy = lambda h: base - h * k
    xb, xa, xc, xd = 104, 164, 236, 300
    ac = _bracket(f, xa, base, xc, base, hy(3), width=5)
    acd = _bracket(f, ac[0], ac[1], xd, base, hy(6), width=2)
    _bracket(f, xb, base, acd[0], acd[1], hy(9), width=2)
    _line(f, x0, base + 2, x0, hy(9) - 6, width=2, cap="butt")
    for h in (0, 3, 6, 9):
        _line(f, x0 - 7, hy(h), x0, hy(h), width=2, cap="butt")
        label(f, x0 - 12, hy(h) + 5, str(h), anchor="end", size=12, bold=False)
    for name, x, solid in (("B", xb, False), ("A", xa, True), ("C", xc, True),
                           ("D", xd, False)):
        _leaf(f, x, base, solid)
        label(f, x, base + 32, name, size=14)
    return f


# Complete linkage on the page's three observations: d12 = 2, d13 = 6, d23 = 5,
# placed so that the distances on the card are those dissimilarities.
@mass("Linkage", "The cluster {1, 2} and the observation 3, with d₁₃ = 6 and "
      "d₂₃ = 5: complete linkage joins them by the farthest pair, a solid line of "
      "6, single linkage by the nearest, a dashed line of 5")
def linkage():
    f = vcard()
    s = 44.0                                    # px per unit of dissimilarity
    x3 = (36 - 25 + 4) / 4                      # 3.75
    y3 = math.sqrt(36 - x3 ** 2)
    ox, oy = BX0 + 44, BY1 - 70                 # observation 1
    p1, p2 = (ox, oy), (ox + 2 * s, oy)
    p3 = (ox + x3 * s, oy - y3 * s)
    f.rect(p1[0] - 26, oy - 26, 2 * s + 52, 52, rx=26, fill="none", stroke=INK,
           stroke_width="2")
    f.circle(p3[0], p3[1], 26, fill="none", stroke=INK, stroke_width="2")
    _line(f, *p1, *p3, width=4.4)
    _line(f, *p2, *p3, width=2.6, dash="7 5", cap="butt")
    for p, n in ((p1, "1"), (p2, "2"), (p3, "3")):
        _dot(f, *p, r=8)
    label(f, p1[0], oy + 50, "1", size=13)
    label(f, p2[0], oy + 50, "2", size=13)
    label(f, p3[0] + 38, p3[1] + 6, "3", anchor="start", size=13)
    m1 = ((p1[0] + p3[0]) / 2, (p1[1] + p3[1]) / 2)
    m2 = ((p2[0] + p3[0]) / 2, (p2[1] + p3[1]) / 2)
    label(f, m1[0] - 14, m1[1] - 8, "complete 6", anchor="end", size=13)
    label(f, m2[0] + 14, m2[1] + 22, "single 5", anchor="start", size=13)
    return f


# ── neural networks ──────────────────────────────────────────────────────────
@mass("Neural Network", "Four input units, five hidden units and one output, each "
      "unit joined to every unit in the next layer; the hidden layer, where the "
      "activation is applied, is solid")
def neural_network():
    f = vcard()
    layers = [(BX0 + 46, 4, "inputs"), (BCX, 5, "hidden"), (BX1 - 46, 1, "output")]
    step, r = 58, 15
    yc = BCY + 18
    coords = [[yc - (n - 1) * step / 2 + i * step for i in range(n)] for _, n, _ in layers]
    for a in range(2):
        xa, xb = layers[a][0], layers[a + 1][0]
        for ya in coords[a]:
            for yb in coords[a + 1]:
                d = math.hypot(xb - xa, yb - ya)
                ux, uy = (xb - xa) / d, (yb - ya) / d
                _line(f, xa + r * ux, ya + r * uy, xb - r * ux, yb - r * uy, width=1.8)
    for li, ((x, n, name), ys) in enumerate(zip(layers, coords)):
        for y in ys:
            if li == 0:
                f.circle(x, y, r, fill=SURF, stroke=INK, stroke_width="2.4")
            else:
                f.circle(x, y, r + (5 if li == 2 else 0), fill=INK)
        label(f, x, BY0 + 20, name, size=13)
    return f


@mass("Activation Function", "The ReLU, solid, and the sigmoid, dashed, against the "
      "weighted input z; at the page's z = 1.1 the ReLU gives 1.1 and the sigmoid "
      "0.75, each marked with a dot")
def activation_function():
    f = vcard()
    x0, x1 = BX0 + 16, BX1 - 16
    zx = lambda z: BCX + (x1 - x0) / 2 * z / 3.2
    yb = BY1 - 110                              # g = 0
    k = 96.0                                    # px per unit of g
    gy = lambda g: yb - k * g
    baseline(f, x0, x1, yb)
    _line(f, zx(0), gy(-0.08), zx(0), gy(2.05), width=2, cap="butt")
    sig = [(zx(z), gy(1 / (1 + math.exp(-z)))) for z in [-3.2 + i * 0.05 for i in range(129)]]
    f.poly(sig, fill="none", stroke=INK, stroke_width="2.6", stroke_dasharray="8 5")
    f.poly([(zx(-3.2), gy(0)), (zx(0), gy(0)), (zx(2.0), gy(2.0))], fill="none",
           stroke=INK, stroke_width="5", stroke_linejoin="miter")
    z = 1.1
    s = 1 / (1 + math.exp(-z))
    _line(f, zx(z), yb, zx(z), gy(z), width=2, dash="3 4", cap="butt")
    f.circle(zx(z), gy(z), 7, fill=INK, stroke=SURF, stroke_width="2")
    f.circle(zx(z), gy(s), 7, fill=SURF, stroke=INK, stroke_width="2.6")
    label(f, zx(z) - 12, gy(z) - 2, "1.1", anchor="end", size=13)
    label(f, zx(z) + 14, gy(s) + 22, "0.75", anchor="start", size=13)
    label(f, zx(2.0) - 4, gy(2.0) - 14, "ReLU", anchor="middle", size=13)
    label(f, zx(-2.0), gy(0.12) - 16, "sigmoid", anchor="middle", size=13)
    _line(f, zx(z), yb, zx(z), yb + 6, width=2, cap="butt")
    label(f, zx(z), yb + 26, "z = 1.1", size=12, bold=False)
    return f


@mass("Backpropagation", "A chain from the input x through a hidden unit h and the "
      "prediction ŷ to the loss L, solid: the forward pass runs left to right above "
      "it, and the gradients of the loss run back from L below it")
def backpropagation():
    f = vcard()
    xs = [BX0 + 38, BX0 + 120, BX1 - 120, BX1 - 38]
    y, r = BCY + 4, 26
    names = ["x", "h", "ŷ", "L"]
    for a, b in zip(xs, xs[1:]):
        _line(f, a + r, y, b - r, y, width=2.4, cap="butt")
    for i, (x, n) in enumerate(zip(xs, names)):
        if i == 3:
            f.circle(x, y, r + 4, fill=INK)
            label(f, x, y + 8, n, size=17, on_ink=True)
        else:
            f.circle(x, y, r, fill=SURF, stroke=INK, stroke_width="2.4")
            label(f, x, y + 8, n, size=17)
    yt, ybk = y - 78, y + 78
    _arrow(f, xs[0] - 8, yt, xs[-1] + 8, yt, width=2.4)
    label(f, BCX, yt - 14, "forward", size=13)
    # the backward pass: one heavy arrow back from the loss, a step to each unit
    for a, b in zip(xs[::-1], xs[::-1][1:]):
        _arrow(f, a, ybk, b + 4, ybk, width=4.4, head=15)
    for x in xs[:-1]:
        _line(f, x, ybk - 6, x, y + r + 6, width=2, dash="3 4", cap="butt")
    label(f, BCX, ybk + 32, "∂L/∂w", size=14)
    return f


# ── model evaluation ─────────────────────────────────────────────────────────
@mass("Confusion Matrix", "A two-by-two grid of actual against predicted fraud on "
      "1,000 claims, each cell holding a square whose area is its count: true "
      "positives 45 and true negatives 895 solid, false negatives 15 and false "
      "positives 45 hatched")
def confusion_matrix():
    f = vcard()
    cw = 118                                    # a cell
    x0, y0 = BX1 - 10 - 2 * cw, BY0 + 66
    off = hatch(f)
    for i in range(3):
        _line(f, x0, y0 + i * cw, x0 + 2 * cw, y0 + i * cw, width=2, cap="square")
        _line(f, x0 + i * cw, y0, x0 + i * cw, y0 + 2 * cw, width=2, cap="square")
    label(f, x0 + cw, BY0 + 18, "predicted", size=13)
    label(f, x0 + cw / 2, y0 - 14, "+", size=16)
    label(f, x0 + 1.5 * cw, y0 - 14, "−", size=16)
    label(f, x0 - 34, y0 - 14, "actual", size=13)
    label(f, x0 - 18, y0 + cw / 2 + 7, "+", size=16, anchor="end")
    label(f, x0 - 18, y0 + 1.5 * cw + 7, "−", size=16, anchor="end")
    big = cw - 14                               # side of the 895 square
    cells = [(0, 0, "TP", 45, True), (0, 1, "FN", 15, False),
             (1, 0, "FP", 45, False), (1, 1, "TN", 895, True)]
    for r, c, name, n, right in cells:
        side = big * math.sqrt(n / 895)
        cx, cy = x0 + c * cw + cw / 2, y0 + r * cw + cw / 2
        if n == 895:
            f.rect(cx - side / 2, cy - side / 2, side, side, fill=INK)
            label(f, cx, cy - 4, name, size=14, on_ink=True)
            label(f, cx, cy + 18, "895", size=14, on_ink=True)
            continue
        ys = cy - 16
        if right:
            f.rect(cx - side / 2, ys - side / 2, side, side, fill=INK)
        else:
            f.rect(cx - side / 2, ys - side / 2, side, side, fill=off, stroke=INK,
                   stroke_width="2")
        label(f, cx, cy + 30, f"{name} {n}", size=13)
    return f


# The page's worked example: six holdout scores 0.9, 0.7, 0.6, 0.4, 0.3, 0.1
# with outcomes 1, 0, 1, 0, 1, 0 — each positive a step up, each negative a step
# right, and the area under the steps 6/9.
@mass("AUROC", "The ROC curve of the page's six holdout scores as a staircase, a step "
      "up for each positive and a step right for each negative; the area under it, "
      "solid, is 0.667, above the dashed diagonal of a model that only guesses")
def auroc():
    f = vcard()
    s = 228.0
    x0, yb = BCX - s / 2 + 14, BY1 - 48
    P = lambda a, b: (x0 + a * s, yb - b * s)
    steps = [(0, 0), (0, 1 / 3), (1 / 3, 1 / 3), (1 / 3, 2 / 3), (2 / 3, 2 / 3),
             (2 / 3, 1), (1, 1), (1, 0)]
    f.polygon([P(a, b) for a, b in steps], fill=INK)
    f.rect(x0, yb - s, s, s, fill="none", stroke=INK, stroke_width="2")
    # the diagonal: ink over the ground, the ground's colour over the ink
    f.defs.append('<clipPath id="aurocA"><polygon points="'
                  + " ".join(f"{x:.1f},{y:.1f}" for x, y in (P(a, b) for a, b in steps))
                  + '"/></clipPath>')
    _line(f, *P(0, 0), *P(1, 1), width=2.4, dash="7 5", cap="butt")
    f.line(*P(0, 0), *P(1, 1), cls="", stroke=SURF, stroke_width="2.4",
           stroke_dasharray="7 5", clip_path="url(#aurocA)")
    lx, ly = P(0.74, 0.14)
    label(f, lx, ly, "0.667", size=17, on_ink=True)
    cx, cy = P(0.66, 0.31)
    label(f, cx, cy, "chance", size=12, on_ink=True)
    for v, t in ((0, "0"), (1, "1")):
        label(f, P(v, 0)[0], yb + 24, t, size=12, bold=False)
    label(f, P(0.5, 0)[0], yb + 26, "FPR", size=12)
    label(f, x0 - 12, P(0, 0.5)[1] + 5, "TPR", size=12, anchor="end")
    return f


ACTUAL = [0.68, 0.84, 0.97, 1.11, 1.42]
PRED = [0.71, 0.86, 0.98, 1.12, 1.33]


def _quantile_axis(f, xs, yb, x0, x1, word="quintile"):
    baseline(f, x0, x1, yb)
    for i, x in enumerate(xs):
        label(f, x, yb + 22, str(i + 1), size=12, bold=False)
    label(f, BCX, yb + 46, word, size=12)


@mass("Lift", "Actual loss cost in five quintiles sorted by the model's prediction, "
      "the first and last solid: the last stands 2.1 times as tall as the first, "
      "the distance the dashed line from the first measures")
def lift():
    f = vcard()
    x0, x1, yb = BX0 + 14, BX1 - 14, BY1 - 56
    k = 176.0
    bw, n = 40, 5
    xs = [x0 + (x1 - x0) * (i + 0.5) / n for i in range(n)]
    for i, (x, v) in enumerate(zip(xs, ACTUAL)):
        h = v * k
        if i in (0, 4):
            f.rect(x - bw / 2, yb - h, bw, h, fill=INK)
        else:
            f.rect(x - bw / 2 + 1, yb - h + 1, bw - 2, h - 1, fill="none", stroke=INK,
                   stroke_width="2")
        if i in (0, 4):
            label(f, x, yb - h - 10, f"{v:.2f}", size=12)
    y1 = yb - ACTUAL[0] * k
    _line(f, xs[0] + bw / 2, y1, xs[4] - bw / 2 - 2, y1, width=2.4, dash="7 5",
          cap="butt")
    xa = xs[4] - bw / 2 - 16
    _arrow(f, xa, y1, xa, yb - ACTUAL[4] * k + 1, width=2.6, head=12)
    label(f, xa - 10, yb - 1.30 * k, "× 2.1", anchor="end", size=15)
    _quantile_axis(f, xs, yb, x0, x1)
    return f


@mass("Quantile Plot", "Five quintiles of holdout data sorted by the model's "
      "prediction, each a solid bar of the actual loss cost beside an outline bar "
      "of the predicted: the two rise together, and the last bucket's actual 1.42 "
      "stands above its 1.33")
def quantile_plot():
    f = vcard()
    x0, x1, yb = BX0 + 10, BX1 - 10, BY1 - 56
    k = 170.0
    bw, n = 24, 5
    xs = [x0 + (x1 - x0) * (i + 0.5) / n for i in range(n)]
    for x, a, p in zip(xs, ACTUAL, PRED):
        f.rect(x - bw - 1, yb - a * k, bw, a * k, fill=INK)
        f.rect(x + 2, yb - p * k + 1, bw - 2, p * k - 1, fill="none", stroke=INK,
               stroke_width="2")
    # the gap the plot is read for: the worst risks under-predicted
    xg = xs[4] + bw + 10
    _line(f, xs[4] + 2, yb - ACTUAL[4] * k, xg + 4, yb - ACTUAL[4] * k, width=2,
          dash="3 3", cap="butt")
    label(f, xs[4] - bw / 2 - 1, yb - ACTUAL[4] * k - 10, "1.42", size=12)
    label(f, xs[0] - 1, yb - ACTUAL[0] * k - 12, "actual", anchor="end", size=12)
    label(f, xs[0] + 2, yb - PRED[0] * k - 34, "predicted", anchor="start", size=12)
    _quantile_axis(f, xs, yb, x0, x1)
    return f


# The page's worked example, both ends given: sorted on ŷ_new / ŷ_current the
# lowest quintile has actual 0.78, new 0.80, current 1.02; the highest 1.31,
# 1.28 and 1.05.
DL_ACTUAL = [0.78, 0.91, 1.00, 1.14, 1.31]
DL_NEW = [0.80, 0.92, 1.01, 1.12, 1.28]
DL_CUR = [1.02, 1.00, 1.00, 1.02, 1.05]


@mass("Double Lift Chart", "Five quintiles sorted on the ratio of a new model's "
      "predictions to the current one's: in each, the actual solid, the new model "
      "an outline bar rising with it, the current model hatched and staying flat")
def double_lift_chart():
    f = vcard()
    x0, x1, yb = BX0 + 8, BX1 - 8, BY1 - 56
    k = 168.0
    bw, gap, n = 17, 2, 5
    off = hatch(f)
    xs = [x0 + (x1 - x0) * (i + 0.5) / n for i in range(n)]
    for x, a, nw, c in zip(xs, DL_ACTUAL, DL_NEW, DL_CUR):
        xc = x - 1.5 * bw - gap                 # current | actual | new
        f.rect(xc + 1, yb - c * k + 1, bw - 2, c * k - 1, fill=off, stroke=INK,
               stroke_width="2")
        f.rect(x - bw / 2, yb - a * k, bw, a * k, fill=INK)
        f.rect(x + bw / 2 + gap + 1, yb - nw * k + 1, bw - 2, nw * k - 1, fill="none",
               stroke=INK, stroke_width="2")
    label(f, xs[0] - bw - gap, yb - DL_CUR[0] * k - 10, "current", size=12,
          anchor="middle")
    label(f, xs[4], yb - DL_ACTUAL[4] * k - 12, "actual", size=12)
    label(f, xs[3] + bw + gap, yb - DL_NEW[3] * k - 12, "new", size=12)
    baseline(f, x0, x1, yb)
    for i, x in enumerate(xs):
        label(f, x, yb + 22, str(i + 1), size=12, bold=False)
    label(f, BCX, yb + 46, "ŷ_{new} / ŷ_{current}", size=12)
    return f
