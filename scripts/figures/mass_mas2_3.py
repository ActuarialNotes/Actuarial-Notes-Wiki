"""Direction A, "Mass": Exam MAS-II, set 3 — trees, ensembles and PCA.

Conventions in this set:
- The tree pages are one family. Every one draws the same small tree: a root
  split on age at 25, its yes-branch split again on power at 150 into leaves
  R1 and R2, its no-branch the leaf R3 (the regions of the old Decision Tree
  figure). Boxes are nodes, lines are branches; the path, split or node the
  concept is about is solid, the rest outline. A removed part is dashed.
- Gini Index and Entropy draw the tree's top split with each node as a split
  bar: the class-1 share solid, the rest outline, so a pure node is all solid.
  Their mixes are the pages' worked nodes (30:70 for Gini, 40:60 for entropy).
- The ensembles draw several small copies of the tree (or, for boosting, its
  top split as a stump) combined into one prediction, a solid disc ŷ.
- The PCA pages share one point cloud (rings) stretched along the direction
  (0.6, 0.8), the page's loading vector; PC1 is the long heavy solid line
  through it, PC2 the short one at right angles. The eigenvalue pages keep the
  builders' numbers: 3.6, 1.9, 1.0, ... of 8 (PVE) and 2.9, 1.6, 0.7, 0.4, 0.3,
  0.1 (scree).
"""
from __future__ import annotations

import math

from mass_kit import (mass, label, hatch, baseline, density, disc, square,  # noqa: F401
                      knockout_lines, vcard, INK, GREY, DIM, SURF, SOFT, EDGE,
                      BX0, BY0, BX1, BY1, BCX, BCY)

OUT = dict(fill="none", stroke=INK, stroke_width="2")
DASH = dict(fill="none", stroke=INK, stroke_width="2", stroke_dasharray="5 4")


def _rng(seed: int):
    """A tiny LCG — reproducible across Python builds, unlike `random`."""
    state = seed

    def nxt() -> float:
        nonlocal state
        state = (1103515245 * state + 12345) % 2147483648
        return state / 2147483648

    return nxt


def _normal(u):
    def n():
        a, b = max(u(), 1e-9), u()
        return math.sqrt(-2 * math.log(a)) * math.cos(2 * math.pi * b)
    return n


# ═══════════════════════════════════════════════════════════════════════════
# The tree family
# ═══════════════════════════════════════════════════════════════════════════
# node id -> (dx, dy) from the root's centre, and whether it is a leaf (a
# narrower box). Full size: the tree is about 280 wide and 230 tall.
NODES = {"root": (0, 0, False), "L": (-80, 98, False), "R": (82, 98, True),
         "LL": (-128, 194, True), "LR": (-30, 194, True)}
PARENT = {"L": "root", "R": "root", "LL": "L", "LR": "L"}
IW, LW, NH = 112, 52, 36          # internal width, leaf width, node height


def _box(f, x, y, w, h, kind, rx=4):
    if kind == "solid":
        f.rect(x - w / 2, y - h / 2, w, h, rx=rx, fill=INK)
    elif kind == "dash":
        f.rect(x - w / 2, y - h / 2, w, h, rx=rx, **DASH)
    else:
        f.rect(x - w / 2, y - h / 2, w, h, rx=rx, **OUT)


def _branch(f, x1, y1, x2, y2, kind, s=1.0):
    kw = dict(cls="", stroke=INK, stroke_linecap="round")
    if kind == "solid":
        kw["stroke_width"] = f"{max(4.0 * s, 2.4):g}"
    else:
        kw["stroke_width"] = "2"
    if kind == "dash":
        kw["stroke_dasharray"] = "5 4"
        kw["stroke_linecap"] = "butt"
    f.line(x1, y1, x2, y2, **kw)


def _tree(f, cx, cy, s=1.0, kinds=None, texts=None, nodes=None, parent=None,
          leaves=None):
    """The family tree with its root centred at (cx, cy), scaled by s.
    `kinds[node]` is 'solid', 'out' or 'dash' (the branch into a node takes
    its node's kind); `texts[node]` is a label set in the box."""
    kinds = kinds or {}
    texts = texts or {}
    nodes = nodes or NODES
    parent = parent or PARENT
    pos = {k: (cx + dx * s, cy + dy * s, leaf) for k, (dx, dy, leaf) in nodes.items()}
    h = NH * s
    for k, p in parent.items():
        x1, y1, _ = pos[p]
        x2, y2, _ = pos[k]
        _branch(f, x1, y1 + h / 2, x2, y2 - h / 2, kinds.get(k, "out"), s)
    for k, (x, y, leaf) in pos.items():
        if leaves is not None:
            leaf = k in leaves
        w = (LW if leaf else IW) * s
        _box(f, x, y, w, h, kinds.get(k, "out"), rx=max(4 * s, 2))
        if k in texts:
            label(f, x, y + 5.5, texts[k], size=12,
                  on_ink=kinds.get(k) == "solid")
    return pos


@mass("Decision Tree", "A small tree: the root splits on age at 25, the younger drivers "
      "split again on power at 150 into leaves R1 and R2, the older drivers form leaf R3; "
      "one young, low-powered driver's path from the root to R1 is solid")
def decision_tree():
    f = vcard()
    path = {"root": "solid", "L": "solid", "LL": "solid"}
    pos = _tree(f, BCX, 120, kinds=path,
                texts={"root": "age < 25", "L": "power < 150", "R": "R₃",
                       "LL": "R₁", "LR": "R₂"})
    # yes / no on the root's two branches
    rx, ry, _ = pos["root"]
    label(f, rx - 66, ry + 48, "yes", size=12)
    label(f, rx + 66, ry + 48, "no", size=12)
    x, y, _ = pos["LL"]
    label(f, x, y + 44, "ŷ = mean", size=12)
    return f


@mass("Tree Pruning", "The same tree grown one split deeper under R3; that split's two "
      "leaves and branches are dashed, cut away, and R3 is solid, a leaf again")
def tree_pruning():
    f = vcard()
    nodes = dict(NODES)
    nodes["RL"] = (40, 194, True)
    nodes["RR"] = (124, 194, True)
    parent = dict(PARENT, RL="R", RR="R")
    pos = _tree(f, BCX, 112, nodes=nodes, parent=parent,
                kinds={"RL": "dash", "RR": "dash", "R": "solid"},
                texts={"R": "R₃"})
    x1, _, _ = pos["RL"]
    x2, y2, _ = pos["RR"]
    label(f, (x1 + x2) / 2, y2 + 50, "pruned", size=13)
    label(f, BX0 + 8, BY1 - 14, "|T| = 3", anchor="start", size=13)
    return f


def _split_bar(f, cx, cy, share, w=110, h=34, nums=None):
    """A node as a bar: the class-1 share solid from the left, the rest outline."""
    x0 = cx - w / 2
    if share > 0:
        f.rect(x0, cy - h / 2, w * share, h, fill=INK)
    f.rect(x0, cy - h / 2, w, h, **OUT)
    if nums:
        a, b = nums
        if share > 0:
            label(f, x0 + w * share / 2, cy + 5.5, a, size=12, on_ink=True)
        if share < 1:
            label(f, x0 + w * share + w * (1 - share) / 2, cy + 5.5, b, size=12)


def _purity_tree(f, shares, nums, values):
    root, left, right = (BCX, 132), (100, 262), (260, 262)
    for (x, y) in (left, right):
        f.line(root[0], root[1] + 17, x, y - 17, cls="", stroke=INK, stroke_width="2")
    for (x, y), s, n, v in zip((root, left, right), shares, nums, values):
        _split_bar(f, x, y, s, nums=n)
        label(f, x, y - 30 if y == root[1] else y + 46, v, size=13)


@mass("Gini Index", "A node split in two, each node a bar of its two classes with class "
      "1 solid: the 50:50 root has G = 0.50, the pure left child is all solid with "
      "G = 0, the 30:70 right child has G = 0.42")
def gini_index():
    f = vcard()
    _purity_tree(f, (0.5, 1.0, 0.3), (("50", "50"), ("100", ""), ("30", "70")),
                 ("G = 0.50", "G = 0", "G = 0.42"))
    return f


@mass("Entropy", "A node split in two, each node a bar of its two classes with class 1 "
      "solid: the 50:50 root has entropy ln 2 = 0.693, the pure left child is all solid "
      "with entropy 0, the 40:60 right child 0.673")
def entropy():
    f = vcard()
    _purity_tree(f, (0.5, 1.0, 0.4), (("50", "50"), ("100", ""), ("40", "60")),
                 ("D = 0.693", "D = 0", "D = 0.673"))
    return f


def _arrow(f, x1, y1, x2, y2):
    f.arrow(x1, y1, x2, y2, colour=INK, width=2)


def _yhat(f, cx, cy, r=22, text="ŷ"):
    f.circle(cx, cy, r, fill=INK)
    label(f, cx, cy + 6, text, size=14, on_ink=True)


@mass("Tree Ensemble", "Three small copies of the tree, each grown differently, their "
      "predictions flowing into one solid disc, the combined prediction")
def tree_ensemble():
    f = vcard()
    s = 0.38
    for x in (72, 180, 288):
        _tree(f, x + 23 * s, 106, s)
        _arrow(f, x, 202, BCX + (x - BCX) * 0.22, 278)
    _yhat(f, BCX, 306, 24)
    label(f, BCX, 358, "combined", size=13)
    return f


@mass("Bagging", "Six observations numbered 1 to 6 drawn with replacement into three "
      "bootstrap samples, some numbers twice and some not at all; each sample grows its "
      "own tree, and the trees' predictions are averaged into one solid disc")
def bagging():
    f = vcard()
    c, x0 = 21, 34
    def cells(y, digits, dashed=False):
        for j, d in enumerate(digits):
            f.rect(x0 + j * c, y, c - 3, c - 3, rx=2, **(DASH if dashed else OUT))
            label(f, x0 + j * c + (c - 3) / 2, y + 14.5, d, size=11, bold=True)
    cells(84, "123456")
    label(f, x0 + 6 * c + 8, 100, "data", anchor="start", size=12)
    draws = ("315362", "224461", "655134")
    ys = (158, 230, 302)
    for d, y in zip(draws, ys):
        cells(y - 9, d)
        _arrow(f, x0 + 6 * c + 4, y, 186, y)
        _tree(f, 224 + 23 * 0.28, y - 31, 0.28)
        _arrow(f, 266, y, 292, 230 + (y - 230) * 0.4)
    _yhat(f, 316, 230, 20)
    label(f, 316, 300, "average", size=12)
    return f


def _predictor_row(f, cx, cy, eligible, chosen):
    """A split node: nine predictors; the m eligible outlined, the one used
    solid, the others dashed (not available at this split)."""
    sq, gap = 12, 3
    w = 9 * sq + 8 * gap
    f.rect(cx - w / 2 - 6, cy - sq / 2 - 6, w + 12, sq + 12, rx=5, **OUT)
    for j in range(9):
        x = cx - w / 2 + j * (sq + gap)
        if j == chosen:
            f.rect(x, cy - sq / 2, sq, sq, rx=1.5, fill=INK)
        elif j in eligible:
            f.rect(x + 1, cy - sq / 2 + 1, sq - 2, sq - 2, rx=1.5, fill="none",
                   stroke=INK, stroke_width="2")
        else:
            f.circle(x + sq / 2, cy, 2.2, fill=INK)
    return w / 2 + 6


@mass("Random Forest", "The tree's three split nodes, each a row of the p = 9 predictors: "
      "at every node a different random m = 3 are outlined as eligible and the one "
      "the split uses is solid")
def random_forest():
    f = vcard()
    nodes = [(BCX, 124, {1, 4, 7}, 4), (98, 228, {0, 5, 6}, 5), (262, 228, {2, 3, 8}, 2)]
    for x, y, _, _ in nodes[1:]:
        f.line(BCX, 136, x, y - 12, cls="", stroke=INK, stroke_width="2")
        for dx in (-34, 34):
            f.line(x, y + 12, x + dx, 308, cls="", stroke=INK, stroke_width="2")
            f.rect(x + dx - 15, 308, 30, 22, rx=3, **OUT)
    halves = [_predictor_row(f, x, y, e, c) for x, y, e, c in nodes]
    label(f, BCX - halves[0] - 6, 92, "m = 3", anchor="start", size=13)
    label(f, BCX + halves[0] + 6, 92, "p = 9", anchor="end", size=13)
    return f


@mass("Boosting", "Three stumps fitted in turn, each to the residuals left by the ones "
      "before it: the solid residual bars halve from one round to the next, and the "
      "stumps are added together")
def boosting():
    f = vcard()
    base = [0.9, -0.7, 1.0, -0.45, 0.8, -0.9]
    xs = [72, 180, 288]
    y0 = 166
    for i, x in enumerate(xs):
        shrink = 0.5 ** i
        f.line(x - 44, y0, x + 44, y0, cls="", stroke=INK, stroke_width="2")
        for j, v in enumerate(base):
            h = 52 * v * shrink
            bx = x - 39 + j * 13.5
            f.rect(bx, min(y0, y0 - h), 9.5, max(abs(h), 2), fill=INK)
        label(f, x, 96, f"r{'₁₂₃'[i]}", size=14)
        _arrow(f, x, 228, x, 254)
        # a stump: the tree's top split
        f.line(x, 278, x - 24, 304, cls="", stroke=INK, stroke_width="2")
        f.line(x, 278, x + 24, 304, cls="", stroke=INK, stroke_width="2")
        _box(f, x, 272, 44, 18, "out", rx=3)
        _box(f, x - 24, 312, 26, 18, "out", rx=3)
        _box(f, x + 24, 312, 26, 18, "out", rx=3)
    for k in range(2):
        label(f, (xs[k] + xs[k + 1]) / 2, 300, "+", size=18)
    return f


@mass("Out-of-Bag Error", "Six observations against seven trees, each cell in the "
      "tree's bootstrap sample (outline) or out of it (solid), about a third; one "
      "observation's row is framed, and only its out-of-bag trees give its prediction")
def oob_error():
    f = vcard()
    rows, cols, cw, ch = 6, 7, 36, 32
    x0, y0 = 30, 132
    focus = 2
    pattern = ["0100100", "1000010", "0010100", "0001001", "1100000", "0010011"]
    for j in range(cols):
        x = x0 + j * cw + cw / 2
        f.line(x, y0 - 34, x - 8, y0 - 18, cls="", stroke=INK, stroke_width="2")
        f.line(x, y0 - 34, x + 8, y0 - 18, cls="", stroke=INK, stroke_width="2")
        _box(f, x, y0 - 37, 14, 9, "out", rx=1.5)
        _box(f, x - 8, y0 - 15, 9, 8, "out", rx=1.5)
        _box(f, x + 8, y0 - 15, 9, 8, "out", rx=1.5)
    for i in range(rows):
        for j in range(cols):
            x, y = x0 + j * cw, y0 + i * ch
            if pattern[i][j] == "1":
                f.rect(x + 5, y + 5, cw - 10, ch - 10, rx=2, fill=INK)
            else:
                f.rect(x + 7, y + 7, cw - 14, ch - 14, rx=2, **OUT)
    yf = y0 + focus * ch
    f.rect(x0, yf, cols * cw, ch, rx=4, fill="none", stroke=INK, stroke_width="3")
    xe = x0 + cols * cw
    _arrow(f, xe + 2, yf + ch / 2, xe + 22, yf + ch / 2)
    _yhat(f, xe + 38, yf + ch / 2, 15)
    label(f, BCX - 10, y0 + rows * ch + 34, "out ≈ 37%", size=13)
    return f


@mass("Variable Importance", "Six claim predictors as solid bars ranked by the impurity "
      "they remove, scaled so the largest is 100: prior claims longest, gender barely "
      "there")
def variable_importance():
    f = vcard()
    items = [("prior claims", 100), ("claim amount", 71), ("days to report", 64),
             ("territory", 12), ("policy age", 9), ("gender", 2)]
    x0, w, y0, step, bh = 138, 168, 92, 46, 28
    for i, (lab, v) in enumerate(items):
        y = y0 + i * step
        label(f, x0 - 10, y + bh / 2 + 5, lab, anchor="end", size=11)
        bw = max(w * v / 100, 3)
        f.rect(x0, y, bw, bh, fill=INK)
        if bw > 40:
            label(f, x0 + bw - 6, y + bh / 2 + 5, str(v), anchor="end", size=12,
                  on_ink=True)
        else:
            label(f, x0 + bw + 6, y + bh / 2 + 5, str(v), anchor="start", size=12)
    f.line(x0, y0 - 10, x0, y0 + 6 * step - 8, cls="", stroke=INK, stroke_width="2")
    return f


# ═══════════════════════════════════════════════════════════════════════════
# The PCA family: one cloud, its two axes
# ═══════════════════════════════════════════════════════════════════════════
PC_C = (BCX, 222)
U = (0.6, -0.8)          # PC1 on screen (the math direction (0.6, 0.8))
V = (0.8, 0.6)           # PC2, at right angles


def _cloud(f, cx=PC_C[0], cy=PC_C[1], k=1.0):
    u = _rng(41)
    n = _normal(u)
    for _ in range(44):
        a, b = n() * 66 * k, n() * 18 * k
        a = max(min(a, 120 * k), -120 * k)
        x, y = cx + a * U[0] + b * V[0], cy + a * U[1] + b * V[1]
        f.circle(x, y, 4.2, fill="none", stroke=INK, stroke_width="2")


def _axis_line(f, length, vec, width, halo=True, cx=PC_C[0], cy=PC_C[1]):
    x1, y1 = cx - vec[0] * length, cy - vec[1] * length
    x2, y2 = cx + vec[0] * length, cy + vec[1] * length
    if halo:
        f.line(x1, y1, x2, y2, cls="", stroke=SURF, stroke_width=f"{width + 5:g}",
               stroke_linecap="round")
    f.line(x1, y1, x2, y2, cls="", stroke=INK, stroke_width=f"{width:g}",
           stroke_linecap="round")
    return (x1, y1), (x2, y2)


@mass("Principal Components Analysis", "A point cloud stretched along one direction: "
      "the first principal component is the long heavy line along its longest spread, "
      "the second a short line at right angles to it")
def pca():
    f = vcard()
    _cloud(f)
    _axis_line(f, 66, V, 3)
    _, end1 = _axis_line(f, 150, U, 6)
    label(f, end1[0] + 14, end1[1] + 8, "PC1", anchor="start", size=14)
    p2 = (PC_C[0] + V[0] * 66, PC_C[1] + V[1] * 66)
    label(f, p2[0] + 8, p2[1] + 16, "PC2", anchor="start", size=13)
    return f


@mass("Loading Vector", "The shared point cloud with the first loading vector drawn as "
      "a solid unit arrow along its spread, its two legs dashed: 0.6 along X1 and 0.8 "
      "along X2, so 0.6² + 0.8² = 1")
def loading_vector():
    f = vcard()
    _cloud(f)
    cx, cy = PC_C
    L = 150
    tx, ty = cx + U[0] * L, cy + U[1] * L
    # the two legs: 0.6 L across, 0.8 L up
    f.line(cx, cy, tx, cy, cls="", stroke=SURF, stroke_width="7")
    f.line(tx, cy, tx, ty, cls="", stroke=SURF, stroke_width="7")
    f.line(cx, cy, tx, cy, cls="", stroke=INK, stroke_width="2.4",
           stroke_dasharray="6 4")
    f.line(tx, cy, tx, ty, cls="", stroke=INK, stroke_width="2.4",
           stroke_dasharray="6 4")
    f.line(cx, cy, tx, ty, cls="", stroke=SURF, stroke_width="10", stroke_linecap="round")
    f.arrow(cx, cy, tx, ty, colour=INK, width=5)
    f.circle(cx, cy, 5, fill=INK)
    label(f, (cx + tx) / 2, cy + 26, "0.6", size=14)
    label(f, tx + 10, (cy + ty) / 2 + 6, "0.8", anchor="start", size=14)
    label(f, tx - 12, ty - 4, "φ₁", anchor="end", size=15)
    return f


@mass("Proportion of Variance Explained", "The total variance, 8, as one bar cut into "
      "the eight components' eigenvalues: the first component's piece, 3.6, is solid, "
      "45% of the bar; the second and third are 24% and 13%")
def pve():
    f = vcard()
    lam = [3.6, 1.9, 1.0, 0.6, 0.4, 0.3, 0.2]
    total = 8.0
    x0, w, y0, h = 30, 300, 168, 110
    f.rect(x0, y0, w * lam[0] / total, h, fill=INK)
    f.rect(x0, y0, w, h, **OUT)
    x = x0
    for k, v in enumerate(lam):
        x += w * v / total
        if k < len(lam) - 1:
            f.line(x, y0, x, y0 + h, cls="", stroke=SURF if k == 0 else INK,
                   stroke_width="2")
    w1 = w * lam[0] / total
    label(f, x0 + w1 / 2, y0 + h / 2 + 7, "45%", size=17, on_ink=True)
    w2 = w * lam[1] / total
    label(f, x0 + w1 + w2 / 2, y0 + h / 2 + 6, "24%", size=13)
    w3 = w * lam[2] / total
    label(f, x0 + w1 + w2 + w3 / 2, y0 + h + 24, "13%", size=12)
    label(f, x0 + w1 / 2, y0 - 16, "λ₁ = 3.6", size=13)
    label(f, x0 + w, y0 - 16, "total 8", anchor="end", size=13)
    return f


@mass("Scree Plot", "Six eigenvalues as dots joined by a line, falling steeply from 2.9 "
      "to 1.6 and then flattening; the first two, above the line λ = 1, are solid and "
      "kept, the elbow at the second ringed")
def scree_plot():
    f = vcard()
    lam = [2.9, 1.6, 0.7, 0.4, 0.3, 0.1]
    yb, x0, dx, k = 330, 62, 50, 76
    px = lambda i: x0 + i * dx
    py = lambda v: yb - v * k
    baseline(f, 40, 330, yb)
    for i in range(6):
        f.line(px(i), yb, px(i), yb + 6, cls="", stroke=INK, stroke_width="2")
        label(f, px(i), yb + 24, str(i + 1), size=12, bold=False)
    # the eigenvalue rule: keep what stands above 1
    f.line(40, py(1), 330, py(1), cls="", stroke=INK, stroke_width="2",
           stroke_dasharray="6 4")
    label(f, 330, py(1) - 10, "λ = 1", anchor="end", size=13)
    pts = " L".join(f"{px(i):.1f},{py(v):.1f}" for i, v in enumerate(lam))
    f.path("M" + pts, cls="", fill="none", stroke=INK, stroke_width="2.4",
           stroke_linejoin="round")
    for i, v in enumerate(lam):
        if i < 2:
            f.circle(px(i), py(v), 7, fill=INK)
        else:
            f.circle(px(i), py(v), 6, fill=SURF, stroke=INK, stroke_width="2.4")
    f.circle(px(1), py(lam[1]), 15, fill="none", stroke=INK, stroke_width="2.4")
    label(f, px(1) + 22, py(lam[1]) - 12, "elbow", anchor="start", size=13)
    label(f, px(0) + 14, py(lam[0]) + 4, "2.9", anchor="start", size=12)
    return f


@mass("K-Nearest Neighbors", "Points of two classes, solid and ringed, around a query "
      "point x0; a dashed circle reaches its five nearest neighbours, four solid and one "
      "ringed, so x0 is classed solid")
def knn():
    f = vcard()
    u = _rng(31)
    q = (BCX, 222)
    pts = []
    for _ in range(60):
        x, y = 36 + 288 * u(), 86 + 290 * u()
        nz = (u() - 0.5) * 30
        if all(math.dist((x, y), p[:2]) > 22 for p in pts):
            pts.append((x, y, (y - x + nz) > -60))
    pts = [p for p in pts if math.dist(q, p[:2]) > 26]
    # the five nearest, placed so four are solid and one ringed
    near = [(q[0] - 30, q[1] - 22, True), (q[0] + 26, q[1] - 30, True),
            (q[0] + 36, q[1] + 12, True), (q[0] - 8, q[1] + 38, False),
            (q[0] - 40, q[1] + 14, True)]
    rad = max(math.dist(q, p[:2]) for p in near) + 12
    pts = [p for p in pts if math.dist(q, p[:2]) > rad + 10]
    f.circle(q[0], q[1], rad, fill="none", stroke=INK, stroke_width="2",
             stroke_dasharray="6 4")
    for x, y, solid in pts + near:
        if solid:
            f.circle(x, y, 5.5, fill=INK)
        else:
            f.circle(x, y, 5, fill="none", stroke=INK, stroke_width="2.2")
    # the query: a solid square, the class it is given
    f.rect(q[0] - 8, q[1] - 8, 16, 16, fill=INK, stroke=SURF, stroke_width="2")
    label(f, q[0] + 12, q[1] - 12, "x₀", anchor="start", size=13)
    label(f, q[0] + rad * 0.72 + 4, q[1] + rad * 0.72 + 14, "K = 5", anchor="start",
          size=13)
    return f
