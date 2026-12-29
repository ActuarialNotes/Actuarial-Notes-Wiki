"""Direction A, "Mass": the shared pieces every redrawn figure uses.

docs/image-refresh-plan.md chose this direction on 2026-11-29. A figure is a few
simple objects (disc, square, bar, slice, line) whose relationships carry the
idea: how much of a shape there is, what is cut out of it, what is pulled apart
from it, what sits inside what. Everything here draws through `figure_kit`.

A builder module registers figures with `@mass("Concept", "alt")`; the renderer
(`mass_render.py`) draws every registered figure and checks it.
"""
from __future__ import annotations

import math
import re
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Callable

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from figure_kit import (  # noqa: E402
    INK, GREY, DIM, Fig, BX0, BY0, BX1, BY1, BCX, BCY, BW, BH,
)
import figure_kit as _fk  # noqa: E402

# No line in a Mass figure is lighter than this: a hairline beside 2 px shapes
# and bold labels reads as a mistake at phone size. The hatch patterns (in
# <defs>) and the card's own edge are not drawing and keep their weight.
MIN_STROKE = 1.8


class MassFig(Fig):
    def raw(self, s: str) -> None:
        def floor(m):
            return f'stroke-width="{max(float(m.group(1)), MIN_STROKE):g}"'
        super().raw(re.sub(r'stroke-width="([\d.]+)"', floor, s))

    def arrow(self, x1, y1, x2, y2, colour=INK, width=2, dash=False) -> None:
        """figure_kit's arrow without its `.thin` class, which fixed every
        arrow's line at one weight whatever width was asked for."""
        mid = self._marker(colour)
        w = max(float(width), MIN_STROKE)
        dashes = ' stroke-dasharray="4 3"' if dash else ''
        self.raw(
            f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" fill="none" '
            f'stroke="{colour}" stroke-width="{w:g}" stroke-linecap="round"'
            f'{dashes} marker-end="url(#{mid})"/>'
        )

    def svg(self) -> str:
        # figure_kit's `.thin` class fixes a line at 1.4 px whatever width the
        # builder asked for; here it is the floor instead
        return super().svg().replace(".thin  { fill: none; stroke-width: 1.4;",
                                     f".thin  {{ fill: none; stroke-width: {MIN_STROKE};")


def vcard(alt: str = "") -> MassFig:
    """The figure card (figure_kit.vcard), with the Mass line-weight floor."""
    return MassFig(_fk.VW, _fk.VH, alt=alt, oy=_fk.OY, animate=True)

SURF = "var(--surf)"   # the ground: knock-outs, cut lines, a hole in a shape
SOFT = "var(--soft)"   # the one faint fill, for a frame such as S; use sparingly
EDGE = "var(--edge)"   # a hairline, below 3:1 — never for meaning

__all__ = [
    "INK", "GREY", "DIM", "SURF", "SOFT", "EDGE", "Fig", "vcard",
    "BX0", "BY0", "BX1", "BY1", "BCX", "BCY", "BW", "BH",
    "mass", "MASS", "label", "hatch", "baseline", "density", "disc", "square",
    "knockout_lines", "time_axis", "payment", "carry",
    "person", "building", "tower", "document", "house", "car", "shield",
]


@dataclass
class MassSpec:
    concept: str
    alt: str
    build: Callable[[], Fig]


MASS: list[MassSpec] = []


def mass(concept: str, alt: str):
    """Register a Direction A figure for `concept` (the Concepts/<name>.md name)."""
    def wrap(fn):
        MASS.append(MassSpec(concept, alt, fn))
        return fn
    return wrap


# ── labels and math ──────────────────────────────────────────────────────────
# Every label is set in the figure's one sans face, at LABEL_SCALE of the size a
# builder asks for (the figures are read at phone width). A label that is
# mathematics keeps that face but gets the typesetting a formula needs: set
# symbols drawn larger and centred on the letters, room around an operator,
# and sub- and superscripts set small at their own height. `is_math` decides
# which a label is.
LABEL_SCALE = 1.2
FUNCS = {"Var", "Cov", "Corr", "Beta", "Gamma", "ln", "log", "exp", "Pr", "CV", "SD"}
OPS = "=+−×÷∩∪\\≤≥<>·|"
# symbols whose glyph in a sans face is small or sits low: drawn larger and
# lifted so their middle meets the letters' middle
# (scale, lift, outline): ∩ and ∪ stay shorter than a capital, since a heavy
# ∪ as tall as the letters is a U; the outline brings their stroke up to the
# bold letters' weight
BIG = {"∩": (1.08, -0.02, 0.05), "∪": (1.08, -0.02, 0.05), "\\": (1.0, 0.0, 0.03),
       "×": (1.0, 0.0, 0.0), "≤": (1.1, 0.0, 0.04), "≥": (1.1, 0.0, 0.04)}
_SUB = dict(zip("₀₁₂₃₄₅₆₇₈₉₍₎ᵢⱼₙₓ", "0123456789()ijnx"))
_SUP = dict(zip("⁰¹²³⁴⁵⁶⁷⁸⁹ᶜⁿ⁻", "0123456789cn−"))
_GREEK = "αβγδεζηθικλμνξπρστυφχψωΓΔΘΛΞΠΣΦΨΩ"


def _words(s: str) -> list[str]:
    return re.findall(r"[A-Za-z" + _GREEK + r"]+", s)


def is_math(s: str) -> bool:
    """True when a label is mathematics rather than words."""
    if "_" in s or "^" in s:
        return True                        # written as mathematics on purpose
    if any(len(w) > 1 and w not in FUNCS and not all(c in _GREEK for c in w)
           for w in _words(s)):
        return False                       # prose, even with a letter in it
    return any(c in OPS or c in _SUB or c in _SUP or c in _GREEK or c in "^_"
               for c in s) or any(len(w) == 1 or w in FUNCS for w in _words(s))


def _esc(t: str) -> str:
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def _runs(s: str) -> list[tuple[str, str]]:
    """Split a label into (kind, text) runs, kind base / sub / sup, reading the
    Unicode sub- and superscript characters and `_x`, `^x`, `_{..}`, `^{..}`."""
    runs: list[tuple[str, str]] = []
    i = 0
    while i < len(s):
        c = s[i]
        if c in _SUB or c in _SUP:
            kind, table = ("sub", _SUB) if c in _SUB else ("sup", _SUP)
            j = i
            while j < len(s) and s[j] in table:
                j += 1
            runs.append((kind, "".join(table[ch] for ch in s[i:j]))); i = j
        elif c in "_^" and i + 1 < len(s):
            kind = "sub" if c == "_" else "sup"
            if s[i + 1] == "{":
                j = s.index("}", i)
                runs.append((kind, s[i + 2:j])); i = j + 1
            else:
                runs.append((kind, s[i + 1])); i += 2
        else:
            if runs and runs[-1][0] == "base":
                runs[-1] = ("base", runs[-1][1] + c)
            else:
                runs.append(("base", c))
            i += 1
    return runs


HAT = "\u0302"   # combining circumflex: θ̂, λ̂, β̂


def _put_hatted(text, size, put, out):
    """Put `text`, drawing each combining hat over the letter before it. A
    combining hat lands beside its letter in many sans faces, so the hat is set
    as its own glyph (ˆ), stepped back over the letter and a little up, and the
    text after it steps forward again (in em: a letter about 0.6 wide, the hat
    0.33)."""
    parts = text.split(HAT)
    after_hat = False
    for k, part in enumerate(parts):
        if part:
            put(part, size, 0.0, dx="0.13em" if after_hat else None)
            after_hat = False
        if k < len(parts) - 1:
            put("ˆ", size, -0.14 * size, dx="-0.47em")
            after_hat = True
    if after_hat:
        out.append('<tspan dx="0.13em"></tspan>')


def _math_tspans(s: str, size: float, ink: str = INK) -> str:
    out, level = [], 0.0          # level: the baseline offset in force
    def put(text, fs, want, weight=None, thicken=0.0, dx=None):
        nonlocal level
        attrs = f'font-size="{fs:.1f}"'
        if dx:
            attrs += f' dx="{dx}"'
        if weight:
            attrs += f' font-weight="{weight}"'
        if thicken:
            # outlined in its own colour: as heavy as the bold letters beside
            # it, without the bold face's ∪ turning into a U
            attrs += (f' stroke="{ink}" stroke-width="{thicken:.2f}"'
                      ' stroke-linejoin="round" paint-order="stroke"')
        if abs(want - level) > 0.01:
            attrs += f' dy="{want - level:.2f}"'
            level = want
        out.append(f"<tspan {attrs}>{_esc(text)}</tspan>")
    for kind, text in _runs(s):
        if kind == "sub":
            put(text, size * 0.72, size * 0.26); continue
        if kind == "sup":
            put(text, size * 0.72, -size * 0.42); continue
        # a quarter em either side of an operator, whatever spacing was typed
        # A minus with nothing before it (or after another operator or an
        # opening bracket) is a sign, not an operator: −2 keeps its digits.
        # A sign with nothing after it (a rating's A−) is not an operator either.
        text = re.sub(r"(?<=[^\s(" + re.escape(OPS) + r"])\s*([" + re.escape(OPS) + r"])\s*(?=[^\s)\]])",
                      lambda m: "\u2005" + m.group(1) + "\u2005", text)
        if text.strip("\u2005") in OPS:
            text = text.strip("\u2005")
        for tok in re.findall("[" + re.escape("".join(BIG)) + "]|[^" + re.escape("".join(BIG)) + "]+", text):
            if tok in BIG:
                k, lift, heavy = BIG[tok]
                # regular weight: in a bold sans a large ∪ reads as the letter U
                put(tok, size * k, lift * size, weight=400, thicken=size * heavy)
            else:
                _put_hatted(tok, size, put, out)
    if abs(level) > 0.01:
        out.append(f'<tspan dy="{-level:.2f}"></tspan>')
    return "".join(out)


def label(f: Fig, x, y, s, anchor="middle", size=13, bold=True, on_ink=False):
    """A label: one to three words, or a piece of mathematics. `on_ink` sets it
    in the ground's colour, for text standing on a solid ink shape."""
    size = round(size * LABEL_SCALE, 1)
    style = f"font-size:{size}px" + (";fill:var(--surf)" if on_ink else "")
    cls = ' class="bold"' if bold else ""
    s = str(s)
    body = _math_tspans(s, size, SURF if on_ink else INK) if is_math(s) else _esc(s)
    f.raw(f'<text x="{x:.2f}" y="{y:.2f}" text-anchor="{anchor}"{cls} style="{style}">{body}</text>')


def hatch(f: Fig, gap=5, width=1.2) -> str:
    """The fill for what is negative, excluded or taken off."""
    return f.hatch(INK, gap=gap, width=width)


def baseline(f: Fig, x0, x1, y, width=2):
    """The one axis a figure may need: a plain ink line, no arrow, no grid."""
    f.line(x0, y, x1, y, cls="", stroke=INK, stroke_width=str(width))


def density(f: Fig, fn, xa, xb, px, py, y_base, fill=INK, stroke=None, n=120,
            sub=None):
    """A density as a solid shape standing on `y_base`.

    `fn` is the density, `px`/`py` map data to the canvas. `sub=(lo, hi)` draws
    only that slice of the area (the part in question), so a builder can draw
    the whole curve as an outline and the slice solid on top of it.
    """
    lo, hi = sub if sub else (xa, xb)
    pts = [(px(lo), y_base)]
    for i in range(n + 1):
        x = lo + (hi - lo) * i / n
        pts.append((px(x), py(fn(x))))
    pts.append((px(hi), y_base))
    kw = {"fill": fill}
    if stroke:
        kw.update(stroke=stroke, stroke_width="2", stroke_linejoin="round")
    else:
        kw.update(stroke="none")
    # an area accumulates from the left, whatever its fill
    with f.default_motion("W"):
        f.polygon(pts, **kw)


def disc(f: Fig, cx, cy, area_or_r, fill=INK, by_area=False, scale=1.0, **kw):
    """A disc; with `by_area` the radius is chosen so its *area* is the value."""
    r = math.sqrt(area_or_r / math.pi) * scale if by_area else area_or_r
    f.circle(cx, cy, r, fill=fill, **kw)
    return r


def square(f: Fig, x, y, side, fill=INK, **kw):
    f.rect(x, y, side, side, fill=fill, **kw)


def knockout_lines(f: Fig, xs=(), ys=(), box=None, width=2):
    """Cut a solid shape into pieces with lines in the ground's colour."""
    x0, y0, x1, y1 = box
    with f.default_motion("F"):
        for x in xs:
            f.line(x, y0, x, y1, cls="", stroke=SURF, stroke_width=str(width))
        for y in ys:
            f.line(x0, y, x1, y, cls="", stroke=SURF, stroke_width=str(width))


# ── money through time (Exam FM) ─────────────────────────────────────────────
# One picture of time for every FM figure: time runs left to right on one ink
# baseline; a payment is a solid bar standing on its date, its height the
# amount; a value carried to another date is an outline bar there (dashed if
# it is hypothetical), with an arrow from the payment labelled by the factor.
def time_axis(f: Fig, x0, x1, y, n, labels=None, size=12):
    """A baseline from x0 to x1 with n+1 ticks; returns their x positions."""
    baseline(f, x0 - 8, x1 + 8, y)
    xs = [x0 + (x1 - x0) * k / n for k in range(n + 1)]
    for k, x in enumerate(xs):
        f.line(x, y, x, y + 6, cls="", stroke=INK, stroke_width="2")
        lab = labels[k] if labels is not None else str(k)
        if lab != "":
            label(f, x, y + 22, lab, size=size, bold=False)
    return xs


def payment(f: Fig, x, y_base, height, width=18, solid=True, dashed=False):
    """A payment (solid) or a value carried to this date (outline), standing
    on the time axis at x."""
    kw = {"fill": INK} if solid else {"fill": "none", "stroke": INK, "stroke_width": "2"}
    if dashed:
        kw.update(fill="none", stroke=INK, stroke_width="2", stroke_dasharray="4 3")
    # money always rises from the time axis, however short the bar
    with f.default_motion("F" if dashed else "U"):
        f.rect(x - width / 2, y_base - height, width, height, **kw)


def carry(f: Fig, x_from, x_to, y, text=None, size=13):
    """The arrow that moves a value from one date to another, with its factor."""
    f.arrow(x_from, y, x_to, y, colour=INK, width=2)
    if text:
        label(f, (x_from + x_to) / 2, y - 10, text, size=size)


# ── pictograms (Exam 5, 6C) ──────────────────────────────────────────────────
# Who does what to whom, drawn as solid ink objects built from simple shapes,
# so the same insurer, regulator or policyholder appears in every figure. Each
# is centred on (cx, cy) and `s` tall; `solid=False` draws it as an outline
# (context), and details are cut out in the ground's colour.
def _pk(solid, w="2"):
    return {"fill": INK} if solid else {"fill": "none", "stroke": INK, "stroke_width": w}


def _cut(solid):
    return SURF if solid else INK


def person(f: Fig, cx, cy, s=40, solid=True):
    """A policyholder, a claimant, an actuary: a head over shoulders."""
    with f.group():
        f.circle(cx, cy - 0.28 * s, 0.17 * s, **_pk(solid))
        w = 0.32 * s
        f.path(f"M{cx - w:.1f},{cy + 0.5 * s:.1f} V{cy + 0.1 * s:.1f} "
               f"A{w:.1f},{w * 0.75:.1f} 0 0 1 {cx + w:.1f},{cy + 0.1 * s:.1f} V{cy + 0.5 * s:.1f} Z",
               cls="", **_pk(solid))


def building(f: Fig, cx, cy, s=40, solid=True):
    """A regulator, a court, a government: a pediment over a block with columns cut out."""
    with f.group():
        hw = 0.5 * s
        f.polygon([(cx - hw, cy - 0.18 * s), (cx, cy - 0.5 * s), (cx + hw, cy - 0.18 * s)], **_pk(solid))
        f.rect(cx - hw, cy - 0.12 * s, s, 0.62 * s, **_pk(solid))
        for k in range(3):
            x = cx - 0.3 * s + k * 0.3 * s
            f.rect(x - 0.06 * s, cy - 0.02 * s, 0.12 * s, 0.42 * s,
                   fill=_cut(solid) if solid else "none", stroke="none" if solid else INK,
                   stroke_width="2")


def tower(f: Fig, cx, cy, s=40, solid=True):
    """An insurer, a company, a reinsurer: a block with its windows cut out."""
    with f.group():
        w = 0.6 * s
        f.rect(cx - w / 2, cy - 0.5 * s, w, s, rx=2, **_pk(solid))
        for r in range(3):
            for c in range(2):
                f.rect(cx - 0.18 * s + c * 0.24 * s, cy - 0.36 * s + r * 0.24 * s,
                       0.12 * s, 0.12 * s, fill=_cut(solid))


def document(f: Fig, cx, cy, s=40, solid=True):
    """A policy, a return, a statute: a page with its corner folded and lines cut out."""
    with f.group():
        w, h, fold = 0.72 * s, s, 0.22 * s
        x0, y0 = cx - w / 2, cy - h / 2
        f.polygon([(x0, y0), (x0 + w - fold, y0), (x0 + w, y0 + fold), (x0 + w, y0 + h), (x0, y0 + h)],
                  **_pk(solid))
        for k in range(3):
            y = y0 + 0.42 * h + k * 0.17 * h
            f.line(x0 + 0.16 * s, y, x0 + w - 0.16 * s - (0.14 * s if k == 2 else 0), y,
                   cls="", stroke=_cut(solid), stroke_width="2.4", stroke_linecap="round")


def house(f: Fig, cx, cy, s=40, solid=True):
    """A dwelling, property: a roof over walls with the door cut out."""
    with f.group():
        hw = 0.38 * s
        f.polygon([(cx - hw, cy - 0.04 * s), (cx - hw, cy + 0.5 * s), (cx + hw, cy + 0.5 * s),
                   (cx + hw, cy - 0.04 * s), (cx, cy - 0.46 * s)], **_pk(solid))
        f.rect(cx - 0.09 * s, cy + 0.2 * s, 0.18 * s, 0.3 * s, fill=_cut(solid))


def car(f: Fig, cx, cy, s=40, solid=True):
    """A vehicle, an auto risk: a body on two wheels. `s` is its length."""
    with f.group():
        L = s
        f.path(f"M{cx - 0.5 * L:.1f},{cy + 0.08 * L:.1f} V{cy - 0.04 * L:.1f} "
               f"L{cx - 0.3 * L:.1f},{cy - 0.08 * L:.1f} L{cx - 0.16 * L:.1f},{cy - 0.24 * L:.1f} "
               f"H{cx + 0.18 * L:.1f} L{cx + 0.32 * L:.1f},{cy - 0.08 * L:.1f} "
               f"L{cx + 0.5 * L:.1f},{cy - 0.02 * L:.1f} V{cy + 0.08 * L:.1f} Z", cls="", **_pk(solid))
        for x in (cx - 0.28 * L, cx + 0.28 * L):
            f.circle(x, cy + 0.1 * L, 0.1 * L, fill=INK, stroke=SURF, stroke_width="2.5")


def shield(f: Fig, cx, cy, s=40, solid=True):
    """Protection, a guarantee, cover."""
    with f.group():
        hw = 0.4 * s
        f.path(f"M{cx:.1f},{cy - 0.5 * s:.1f} L{cx + hw:.1f},{cy - 0.36 * s:.1f} V{cy - 0.02 * s:.1f} "
               f"Q{cx + hw:.1f},{cy + 0.34 * s:.1f} {cx:.1f},{cy + 0.5 * s:.1f} "
               f"Q{cx - hw:.1f},{cy + 0.34 * s:.1f} {cx - hw:.1f},{cy - 0.02 * s:.1f} "
               f"V{cy - 0.36 * s:.1f} Z", cls="", **_pk(solid))
