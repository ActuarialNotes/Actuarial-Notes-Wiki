"""Two directions for the concept figures, drawn on the same six concepts.
# Design exploration for docs/image-refresh-plan.md: not wired into the generator.

A — Mass: solid forms, cut-outs and areas. The value is how much of a shape there is.
B — Line: a drafting sheet. Thin even lines, dimension marks, construction lines,
    and one solid element: the thing the concept is about.

Run: python3 directions.py OUT_DIR
"""
import math
import sys
from pathlib import Path

sys.path.insert(0, "/home/user/Actuarial-Notes-Wiki/scripts")
from figure_kit import INK, GREY, DIM, vcard, BX0, BY0, BX1, BY1, BCX, BCY  # noqa: E402

SURF = "var(--surf)"
LW = "1.6"          # B's one line weight


def label(f, x, y, s, anchor="middle", size=None, bold=True, on_ink=False):
    style = []
    if size:
        style.append(f"font-size:{size}px")
    if on_ink:
        style.append("fill:var(--surf)")
    f.text(x, y, s, cls="bold" if bold else "sm dim", anchor=anchor,
           style=";".join(style) or None)


def dim_line(f, x1, y1, x2, y2, text, side=-1, gap=12):
    """An architect's dimension: a line with ticks at both ends, its value beside it."""
    f.line(x1, y1, x2, y2, cls="", stroke=INK, stroke_width="1.1")
    horiz = abs(y2 - y1) < abs(x2 - x1)
    for x, y in ((x1, y1), (x2, y2)):
        if horiz:
            f.line(x, y - 5, x, y + 5, cls="", stroke=INK, stroke_width="1.1")
        else:
            f.line(x - 5, y, x + 5, y, cls="", stroke=INK, stroke_width="1.1")
    if horiz:
        label(f, (x1 + x2) / 2, y1 + side * gap + (4 if side > 0 else 0), text, size=12)
    else:
        label(f, x1 + side * gap, (y1 + y2) / 2 + 4, text, anchor="end" if side < 0 else "start",
              size=12)


# ── Covariance ───────────────────────────────────────────────────────────────
# The idea: Cov(X, Y) is the average signed area of the rectangles each point
# makes with the means. Same-sign deviations add area, opposite signs take it away.
COV_PTS = [(2.0, 1.7), (1.3, 0.6), (0.5, 1.2), (-1.6, -1.4), (-0.7, -0.5), (-0.9, 0.7), (1.1, -0.45)]


def a_covariance():
    f = vcard()
    cx, cy, s = BCX, BCY + 6, 62
    off = f.hatch(INK, gap=5, width=1.2)
    # largest first, so the small ones sit on top and every edge shows
    for x, y in sorted(COV_PTS, key=lambda p: -abs(p[0] * p[1])):
        px, py = cx + x * s, cy - y * s
        pos = x * y > 0
        f.rect(min(cx, px), min(cy, py), abs(px - cx), abs(py - cy),
               fill=INK if pos else off, stroke=INK if not pos else SURF,
               stroke_width="1.4" if not pos else "2")
    f.line(BX0 + 10, cy, BX1 - 10, cy, cls="", stroke=INK, stroke_width="2")
    f.line(cx, BY0 + 8, cx, BY1 - 8, cls="", stroke=INK, stroke_width="2")
    for x, y in COV_PTS:
        f.circle(cx + x * s, cy - y * s, 6.5, fill=SURF, stroke=INK, stroke_width="2.4")
    label(f, BX1 - 8, cy - 10, "X", anchor="end")
    label(f, cx + 10, BY0 + 18, "Y", anchor="start")
    return f


def b_covariance():
    f = vcard()
    cx, cy, s = BCX, BCY + 6, 62
    f.line(BX0 + 10, cy, BX1 - 10, cy, cls="", stroke=GREY, stroke_width="1")
    f.line(cx, BY0 + 8, cx, BY1 - 8, cls="", stroke=GREY, stroke_width="1")
    hi, lo = COV_PTS[0], COV_PTS[5]
    # one point that adds: its rectangle solid; one that takes away: hatched
    px, py = cx + hi[0] * s, cy - hi[1] * s
    f.rect(cx, py, px - cx, cy - py, fill=INK, fill_opacity="0.9")
    qx, qy = cx + lo[0] * s, cy - lo[1] * s
    f.rect(qx, qy, cx - qx, cy - qy, fill=f.hatch(INK, gap=5, width=1), stroke=INK,
           stroke_width="1")
    for x, y in COV_PTS:
        if (x, y) in (hi, lo):
            continue
        px_, py_ = cx + x * s, cy - y * s
        f.path(f"M{px_:.1f},{cy:.1f} V{py_:.1f} H{cx:.1f}", cls="thin dot", stroke=INK,
               stroke_width="1.2")
    for x, y in COV_PTS:
        f.circle(cx + x * s, cy - y * s, 4.5, fill=SURF, stroke=INK, stroke_width=LW)
    label(f, cx + hi[0] * s / 2, cy - hi[1] * s / 2 + 7, "+", size=22, on_ink=True)
    label(f, cx + lo[0] * s / 2, cy - lo[1] * s / 2 + 7, "−", size=22)
    f.subtext(BX1 - 8, cy + 18, "μ", "X", cls="sm dim", anchor="end")
    f.subtext(cx - 8, BY0 + 18, "μ", "Y", cls="sm dim", anchor="end")
    return f


# ── Law of Total Probability ─────────────────────────────────────────────────
LTP = [("F₁", 0.30, "0.03"), ("F₂", 0.25, "0.10"), ("F₃", 0.25, "0.05"), ("F₄", 0.20, "0.01")]


def a_ltp():
    """E cut along the partition and the slices pulled apart: E is their sum."""
    f = vcard()
    r, cy, gap = 112, BCY + 18, 12
    x0 = BCX - r - gap * 1.5
    f.defs.append(f'<clipPath id="ltpA"><circle cx="{BCX}" cy="{cy}" r="{r}"/></clipPath>')
    x = BCX - r
    for i, (name, frac, p) in enumerate(LTP):
        w = 2 * r * frac
        shift = (i - 1.5) * gap
        # the column of the partition, as an outline, carries the slice
        f.rect(x + shift, BY0 + 30, w, BY1 - BY0 - 40, fill="none", stroke=GREY,
               stroke_width="1")
        f.raw(f'<g transform="translate({shift:.1f},0)"><g clip-path="url(#ltpA)">'
              f'<rect x="{x:.1f}" y="{cy - r}" width="{w:.1f}" height="{2 * r}" fill="{INK}"/>'
              f'</g></g>')
        label(f, x + shift + w / 2, BY0 + 20, name)
        label(f, x + shift + w / 2, cy + 5, p, size=13, on_ink=True)
        x += w
    label(f, BCX - r - 2 * gap - 8, cy + 5, "E", anchor="end", size=14)
    return f


def b_ltp():
    """The partition as columns, E as one outline, one piece of it solid."""
    f = vcard()
    x0, y0, w, h = BX0 + 10, BY0 + 34, BX1 - BX0 - 20, BY1 - BY0 - 50
    ecx, ecy, erx, ery = BCX, y0 + h / 2 + 6, w / 2 - 10, 84
    f.rect(x0, y0, w, h, fill="none", stroke=INK, stroke_width=LW)
    f.defs.append(f'<clipPath id="ltpB2"><ellipse cx="{ecx}" cy="{ecy}" rx="{erx}" ry="{ery}"/></clipPath>')
    x = x0
    for i, (name, frac, p) in enumerate(LTP):
        pw = w * frac
        if i == 1:
            f.raw(f'<g clip-path="url(#ltpB2)"><rect x="{x:.1f}" y="{y0}" width="{pw:.1f}" '
                  f'height="{h}" fill="{INK}"/></g>')
        if i:
            f.line(x, y0, x, y0 + h, cls="", stroke=INK, stroke_width="1")
        label(f, x + pw / 2, y0 - 10, name)
        label(f, x + pw / 2, ecy + 5, p, size=12, on_ink=(i == 1))
        x += pw
    f.ellipse(ecx, ecy, erx, ery, fill="none", stroke=INK, stroke_width=LW)
    label(f, ecx - erx - 6, ecy - ery * 0.55, "E", anchor="end", size=13)
    return f


# ── Present Value ────────────────────────────────────────────────────────────
# 1,000 at time 5, 6% a year: 747.26 at time 0. Area is value.
PV_V = 1 / 1.06


def a_pv():
    """The same payment as a disc at every date, shrinking as it is carried back."""
    f = vcard()
    base, x0, x1 = BY1 - 70, BX0 + 40, BX1 - 46
    R5 = 44
    f.line(BX0 + 6, base, BX1 - 6, base, cls="", stroke=INK, stroke_width="2")
    for k in range(6):
        x = x0 + (x1 - x0) * k / 5
        r = R5 * math.sqrt(PV_V ** (5 - k))
        end = k in (0, 5)
        if end:
            f.circle(x, base - r, r, fill=INK)
        else:
            f.circle(x, base - r, r, fill="none", stroke=INK, stroke_width="1.2",
                     stroke_dasharray="3 3")
        f.line(x, base, x, base + 6, cls="", stroke=INK, stroke_width="2")
        label(f, x, base + 24, str(k), size=12, bold=False)
    label(f, x1, base - 2 * R5 - 14, "1,000")
    r0 = R5 * math.sqrt(PV_V ** 5)
    label(f, x0, base - 2 * r0 - 14, "747")
    f.arrow(x1 - 10, BY0 + 70, x0 + 10, BY0 + 70, colour=INK, width=2)
    label(f, BCX, BY0 + 58, "× v⁵", size=14)
    return f


def b_pv():
    f = vcard()
    base, x0, x1 = BY1 - 40, BX0 + 40, BX1 - 30
    H = 210
    f.line(BX0 + 10, base, BX1 - 6, base, cls="", stroke=INK, stroke_width="1.2")
    pts = []
    for i in range(51):
        t = 5 * i / 50
        pts.append((x0 + (x1 - x0) * t / 5, base - H * PV_V ** (5 - t)))
    f.poly(pts, cls="thin dot", stroke=INK, stroke_width="1.3")
    for k in range(6):
        x = x0 + (x1 - x0) * k / 5
        f.line(x, base, x, base + 5, cls="", stroke=INK, stroke_width="1.2")
        label(f, x, base + 20, str(k), size=12, bold=False)
    f.rect(x1 - 9, base - H, 18, H, fill="none", stroke=INK, stroke_width=LW)
    h0 = H * PV_V ** 5
    f.rect(x0 - 9, base - h0, 18, h0, fill=INK)
    label(f, x1, base - H - 12, "1,000")
    label(f, x0, base - h0 - 12, "747.26")
    dim_line(f, x0 + 26, base - h0, x0 + 26, base - H, "× v⁵", side=1, gap=8)
    f.line(x0 + 12, base - H, x1 - 14, base - H, cls="thin dash", stroke=GREY, stroke_width="1")
    return f


# ── Pure Premium ─────────────────────────────────────────────────────────────
def a_pure_premium():
    """$36,000 of losses as a block over 100 car-years; one car-year's share is the
    pure premium."""
    f = vcard()
    side, n = 220, 10
    x0, y0 = BX0 + 18, BY0 + 26
    c = side / n
    f.rect(x0, y0, side, side, fill=INK)
    for k in range(1, n):
        f.line(x0 + k * c, y0, x0 + k * c, y0 + side, cls="", stroke=SURF, stroke_width="1.6")
        f.line(x0, y0 + k * c, x0 + side, y0 + k * c, cls="", stroke=SURF, stroke_width="1.6")
    # the cell taken out: a hole in the block, and the cell itself set beside it
    f.rect(x0 + side - c, y0 + side - c, c, c, fill=SURF, stroke=INK, stroke_width="1.2",
           stroke_dasharray="3 2")
    bx, by = x0 + side + 30, y0 + side + 26
    f.rect(bx, by, c * 1.6, c * 1.6, fill=INK)
    f.arrow(x0 + side - c / 2 + 8, y0 + side - c / 2 + 8, bx - 6, by - 6, colour=INK, width=1.4)
    label(f, x0 + side / 2, y0 + side + 22, "100 car-years", size=12)
    label(f, x0 - 8, y0 + side / 2, "$36,000", anchor="end", size=12)
    f.raw(f'<text x="{x0 - 10}" y="{y0 + side / 2}" text-anchor="middle" class="bold" '
          f'transform="rotate(-90 {x0 - 10} {y0 + side / 2})" style="font-size:12px">$36,000</text>')
    f.parts.pop(-2)   # keep the rotated one only
    label(f, bx + c * 0.8, by + c * 1.6 + 22, "$360")
    return f


def b_pure_premium():
    """Frequency × severity as a rectangle's sides, the pure premium as its area."""
    f = vcard()
    x0, y1 = BX0 + 70, BY1 - 70
    w, h = 190, 220
    f.rect(x0, y1 - h, w, h, fill=f.hatch(INK, gap=6, width=1), stroke=INK, stroke_width=LW)
    f.rect(BCX + 15 - 44, y1 - h / 2 - 22, 88, 40, fill=SURF)
    label(f, BCX + 15, y1 - h / 2 + 5, "$360", size=18)
    dim_line(f, x0, y1 + 22, x0 + w, y1 + 22, "0.06 frequency", side=1, gap=16)
    dim_line(f, x0 - 22, y1, x0 - 22, y1 - h, "$6,000", side=-1, gap=8)
    return f


# ── Capital Available ────────────────────────────────────────────────────────
def a_capital_available():
    """Equity as a square; goodwill and intangibles cut out of its corner and set
    beside it."""
    f = vcard()
    k = 13.0                         # side per √$M
    S = math.sqrt(260) * k
    x0, y0 = BX0 + 16, BY1 - S - 34
    g, i = math.sqrt(8) * k, math.sqrt(4) * k
    off = f.hatch(INK, gap=4.5, width=1.1)
    f.rect(x0, y0, S, S, fill=INK)
    f.rect(x0 + S - g, y0, g, g, fill=SURF, stroke=INK, stroke_width="1",
           stroke_dasharray="3 2")
    f.rect(x0 + S - g - i, y0, i, i, fill=SURF, stroke=INK, stroke_width="1",
           stroke_dasharray="3 2")
    gx, gy = x0 + S + 22, y0 - g - 22
    f.rect(gx, gy, g, g, fill=off, stroke=INK, stroke_width="1.4")
    ix, iy = x0 + S - g - i - 6, y0 - i - 34
    f.rect(ix, iy, i, i, fill=off, stroke=INK, stroke_width="1.4")
    f.arrow(x0 + S - g / 2 + 6, y0 + 4, gx + 6, gy + g + 2, colour=INK, width=1.3)
    label(f, gx + g / 2, gy - 8, "−8")
    label(f, ix + i / 2, iy - 8, "−4")
    label(f, x0 + S / 2, y0 + S / 2 + 6, "248", size=30, on_ink=True)
    label(f, x0 + S / 2, y0 + S / 2 + 26, "available", size=12, on_ink=True)
    label(f, x0, y0 + S + 22, "260 equity", anchor="start", size=12)
    return f


def b_capital_available():
    """One bar of equity on a broken scale, with what is taken off measured along it."""
    f = vcard()
    x0, x1 = BX0 + 14, BX1 - 14
    lo = 200                                   # the scale starts at $200M
    scale = (x1 - x0) / (260 - lo)
    X = lambda v: x0 + (v - lo) * scale
    y, h = BCY - 10, 70
    f.rect(x0, y, X(248) - x0, h, fill=INK)
    off = f.hatch(INK, gap=5, width=1)
    f.rect(X(248), y, X(256) - X(248), h, fill=off, stroke=INK, stroke_width="1.2")
    f.rect(X(256), y, X(260) - X(256), h, fill=off, stroke=INK, stroke_width="1.2")
    # the break: the bar's first $200M is not drawn to scale
    bx = x0 + 18
    for dx in (0, 7):
        f.line(bx + dx - 6, y + h + 6, bx + dx + 6, y - 6, cls="", stroke=SURF, stroke_width="3")
    dim_line(f, x0, y - 26, x1, y - 26, "260 equity", side=-1, gap=12)
    dim_line(f, x0, y + h + 26, X(248), y + h + 26, "248 available", side=1, gap=16)
    label(f, (X(248) + X(256)) / 2, y + h + 22, "8", size=12)
    label(f, (X(256) + X(260)) / 2, y + h + 22, "4", size=12)
    return f


# ── OSFI (intervention stages) ───────────────────────────────────────────────
def a_osfi():
    """Five stages as a staircase of identical blocks: each stage is one more."""
    f = vcard()
    c, gap = 46, 6
    x0, base = BX0 + 22, BY1 - 34
    for stage in range(5):
        x = x0 + stage * (c + gap)
        for k in range(stage + 1):
            y = base - (k + 1) * (c + gap) + gap
            f.rect(x, y, c, c, fill=INK if stage else "none", stroke=INK,
                   stroke_width="0" if stage else "2")
        label(f, x + c / 2, base + 22, str(stage), size=13)
    top = base - 5 * (c + gap)
    f.circle(x0 + 0.5 * c, top + 30, 26, fill=INK)
    label(f, x0 + 0.5 * c, top + 35, "OSFI", size=11, on_ink=True)
    return f


def b_osfi():
    """A stair line climbing to non-viability, a node on each step."""
    f = vcard()
    x0, base, step_w, rise = BX0 + 20, BY1 - 40, 58, 52
    d = [f"M{x0},{base}"]
    for s in range(5):
        x, y = x0 + s * step_w, base - s * rise
        d.append(f"V{y - rise * 0.0:.1f} H{x + step_w:.1f}" if s == 0 else f"V{y:.1f} H{x + step_w:.1f}")
    f.path(" ".join(d), cls="", fill="none", stroke=INK, stroke_width=LW)
    for s in range(5):
        x, y = x0 + s * step_w + step_w / 2, base - s * rise
        f.line(x, y, x, base, cls="thin dot", stroke=GREY, stroke_width="1")
        f.circle(x, y, 11, fill=INK if s == 4 else SURF, stroke=INK, stroke_width=LW)
        label(f, x, y + 4.5, str(s), size=12, on_ink=(s == 4))
    f.line(x0 - 6, base, BX1 - 6, base, cls="", stroke=INK, stroke_width="1")
    label(f, x0 + step_w / 2, base - 22, "normal", size=11, bold=False)
    label(f, x0 + 4.5 * step_w, base - 4 * rise - 22, "non-viable", size=11, bold=False)
    return f


FIGS = {
    "covariance": (a_covariance, b_covariance),
    "ltp": (a_ltp, b_ltp),
    "pv": (a_pv, b_pv),
    "pure_premium": (a_pure_premium, b_pure_premium),
    "capital_available": (a_capital_available, b_capital_available),
    "osfi": (a_osfi, b_osfi),
}

if __name__ == "__main__":
    out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
    for name, (a, b) in FIGS.items():
        a().save(out, f"a_{name}")
        b().save(out, f"b_{name}")
    print("ok")
