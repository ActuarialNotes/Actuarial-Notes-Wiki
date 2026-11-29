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
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Callable

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from figure_kit import (  # noqa: E402
    INK, GREY, DIM, Fig, vcard, BX0, BY0, BX1, BY1, BCX, BCY, BW, BH,
)

SURF = "var(--surf)"   # the ground: knock-outs, cut lines, a hole in a shape
SOFT = "var(--soft)"   # the one faint fill, for a frame such as S; use sparingly
EDGE = "var(--edge)"   # a hairline, below 3:1 — never for meaning

__all__ = [
    "INK", "GREY", "DIM", "SURF", "SOFT", "EDGE", "Fig", "vcard",
    "BX0", "BY0", "BX1", "BY1", "BCX", "BCY", "BW", "BH",
    "mass", "MASS", "label", "hatch", "baseline", "density", "disc", "square",
    "knockout_lines",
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


# ── math ─────────────────────────────────────────────────────────────────────
# A label that is mathematics is typeset the way the concept page's equations
# are (KaTeX): a serif face, a variable in italic, a function name upright,
# room around an operator, and sub- and superscripts set small at their own
# height. Everything else stays in the label face. `is_math` decides which.
MATH_FONT = ("'STIX Two Math', 'STIX Two Text', 'Cambria Math', 'Latin Modern Math', "
             "'Times New Roman', Times, serif")   # single quotes: it sits in a style="…"
FUNCS = {"Var", "Cov", "Corr", "Beta", "Gamma", "ln", "log", "exp", "Pr", "CV", "SD"}
OPS = "=+−×÷∩∪\\≤≥<>·|"
RELATIONS = "=≤≥<>"
_SUB = dict(zip("₀₁₂₃₄₅₆₇₈₉₍₎ᵢⱼₙₓ", "0123456789()ijnx"))
_SUP = dict(zip("⁰¹²³⁴⁵⁶⁷⁸⁹ᶜⁿ⁻", "0123456789cn−"))
_GREEK = "αβγδεζηθικλμνξπρστυφχψωΓΔΘΛΞΠΣΦΨΩ"


def _words(s: str) -> list[str]:
    import re
    return re.findall(r"[A-Za-z" + _GREEK + r"]+", s)


def is_math(s: str) -> bool:
    """True when a label is mathematics rather than words."""
    if any(len(w) > 1 and w not in FUNCS and not all(c in _GREEK for c in w)
           for w in _words(s)):
        return False                       # prose, even with a letter in it
    return any(c in OPS or c in _SUB or c in _SUP or c in _GREEK or c in "^_"
               for c in s) or any(len(w) == 1 or w in FUNCS for w in _words(s))


def _esc(t: str) -> str:
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def _math_tspans(s: str, size: float) -> str:
    """The label as tspans: runs of upright, italic, sub and sup."""
    # Normalise: unicode sub/superscripts and `_x`, `^x`, `_{..}`, `^{..}` to
    # one form, then lay out the operators' spacing ourselves.
    runs: list[tuple[str, str]] = []      # (kind, text): kind in base/sub/sup
    i = 0
    while i < len(s):
        c = s[i]
        if c in _SUB or c in _SUP:
            kind, table = ("sub", _SUB) if c in _SUB else ("sup", _SUP)
            j = i
            while j < len(s) and s[j] in table:
                j += 1
            runs.append((kind, "".join(table[ch] for ch in s[i:j])))
            i = j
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

    import re
    out, shift = [], 0.0
    small = size * 0.7
    for kind, text in runs:
        if kind == "base":
            # operator spacing: a quarter em either side of a binary operator or
            # relation, none from the source's own spaces around it
            text = re.sub(r"\s*([" + re.escape(OPS) + r"])\s*", lambda m: "\u2005" + m.group(1) + "\u2005", text)
            text = text.strip("\u2005") if text.strip("\u2005") in OPS else text
        want = {"base": 0.0, "sub": size * 0.24, "sup": -size * 0.38}[kind]
        dy = want - shift
        shift = want
        fs = size if kind == "base" else small
        for tok in re.findall(r"[A-Za-z" + _GREEK + r"]+|[^A-Za-z" + _GREEK + r"]+", text):
            italic = tok[0].isalpha() and tok not in FUNCS
            if italic and len(tok) > 1 and not all(c in _GREEK for c in tok):
                italic = True
            attrs = f'font-size="{fs:.1f}"'
            if italic:
                attrs += ' font-style="italic"'
            if dy:
                attrs += f' dy="{dy:.2f}"'
                dy = 0.0
            out.append(f"<tspan {attrs}>{_esc(tok)}</tspan>")
    if shift:
        out.append(f'<tspan dy="{-shift:.2f}"></tspan>')
    return "".join(out)


def label(f: Fig, x, y, s, anchor="middle", size=13, bold=True, on_ink=False):
    """A label: one to three words, or a piece of mathematics. `on_ink` sets it
    in the ground's colour, for text standing on a solid ink shape."""
    if is_math(str(s)):
        msize = round(size * 1.22, 1)
        fill = ";fill:var(--surf)" if on_ink else ""
        f.raw(f'<text x="{x:.2f}" y="{y:.2f}" text-anchor="{anchor}" '
              f'style="font-family:{MATH_FONT};font-weight:400;font-size:{msize}px{fill}">'
              f"{_math_tspans(str(s), msize)}</text>")
        return
    style = [f"font-size:{size}px"]
    if on_ink:
        style.append("fill:var(--surf)")
    f.text(x, y, s, cls="bold" if bold else "", anchor=anchor, style=";".join(style))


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
    for x in xs:
        f.line(x, y0, x, y1, cls="", stroke=SURF, stroke_width=str(width))
    for y in ys:
        f.line(x0, y, x1, y, cls="", stroke=SURF, stroke_width=str(width))
