"""A tiny dependency-free SVG toolkit for the concept-page figures.

`generate_concept_figures.py` draws every concept-page illustration through
this module. It exists instead of matplotlib for three reasons:

1. **Theme.** The quiz app defaults to a *dark* canvas, and the vault is also read
   in Obsidian, on GitHub, and on the published light site. A figure is embedded
   as `<img src="...svg">`, so it cannot inherit the app's CSS variables — it has
   to carry its own palette. Every figure here ships a `<style>` block holding
   *both* palettes and two ways to choose between them:

   - **On its own** (Obsidian, GitHub, a direct file open) it follows the
     reader's OS setting, via `@media (prefers-color-scheme: dark)`.
   - **In the app** the OS setting is the wrong signal: the theme is a user
     toggle that defaults to dark and never consults the OS (`useTheme`, a
     `.dark` class on `<html>`), so an OS-light reader on the default dark app
     got a white figure on a black card. The host therefore *names* the theme
     in the embed URL — `…/Exposure_Base.svg#dark` — and the `:target` rules
     below override the media query. A fragment is the only channel into an
     `<img>`: the referenced document is isolated, so the host's class and
     custom properties are invisible to it, and it runs no script.

   A host that passes no fragment, or a renderer that ignores `:target`, falls
   back to the media query — i.e. to exactly the old behaviour — so the figures
   stay self-contained everywhere else.
2. **Diagrams, not just plots.** Most of these figures are timelines, Venn
   diagrams, step functions and stacked bars rather than data plots.
3. **Size.** Hand-written SVG is ~2 KB per figure; matplotlib's is ~40 KB.

Coordinates are plain user units and the viewBox is unscaled, so a figure
authored at 360×470 renders at whatever width the `![[...|340]]` embed asks for.

Every concept figure is one picture and nothing else — no title, no formula, no
caption, no table. The concept page around it already says all of those in
words; the figure is the part that has to be *seen*. `vcard()` makes the card,
and builders draw into the fixed box `(BX0, BY0)-(BX1, BY1)` inside it.
"""

from __future__ import annotations

import math
import re
from contextlib import contextmanager
from dataclasses import dataclass, field
from pathlib import Path
from xml.sax.saxutils import escape

# ── palette ──────────────────────────────────────────────────────────────────
# Black and white (docs/image-refresh-plan.md, decision I1). A figure has no hue
# of its own: green, red and amber mean answer states in the app, and the exam's
# colour belongs to its logo alone (docs/redesign-spec.md §2.1). What a hue used
# to tell apart is told by three inks, by pattern (`Fig.hatch`) and by labels
# written where the thing is.
#
#     INK   ← --foreground   the one thing the figure is about
#     GREY  ← --level-2      the second series, the rest of the picture
#     DIM   ← --level-1      the third series, context
#
# Each clears 3:1 (the WCAG bar for a graphical object) against the ground in
# both themes; `--level-1` only just. The line colour does not, so it is kept
# for gridlines and hairlines. They swap by theme like the neutrals, so the
# constants are CSS variables, not hexes.
INK = "var(--s1)"
GREY = "var(--s2)"
DIM = "var(--s3)"

# The six hue names every builder was written with, mapped onto the three inks
# so an untouched builder still draws. A builder whose meaning rode on telling
# two of these apart is redrawn rather than left to the mapping.
BLUE = INK
ROSE = INK
AMBER = GREY
VIOLET = GREY
GREEN = DIM
TEAL = DIM
SERIES = [BLUE, AMBER, GREEN, VIOLET, ROSE, TEAL]   # six long, as builders index it

# The neutrals are not a palette of this module's own: they are the quiz app's
# tokens, read out of `quiz/src/index.css` as hex. Those tokens are achromatic
# (`0 0% L%`), so this is an exact transcription rather than a match by eye.
# Keep the two in step: move a token in index.css and you move it here, then
# regenerate. `--surf` is the ground, not a card: the redesign draws no filled
# surfaces, so a figure sits on the page and its `--edge` hairline is its frame.
#
#     --surf  ← --ground            --grid  ← --accent
#     --edge  ← --border            --soft  ← --muted
#     --ink   ← --foreground        --axis  ← --input
#     --dim   ← --muted-foreground  --s1    ← --foreground
#     --s2    ← --level-2           --s3    ← --level-1
LIGHT = """--surf: #ffffff; --edge: #c7c7c7; --ink: #000000; --dim: #424242;
  --grid: #dedede; --soft: #e8e8e8; --axis: #8c8c8c;
  --s1: #000000; --s2: #575757; --s3: #949494;"""

DARK = """--surf: #000000; --edge: #424242; --ink: #ffffff; --dim: #c7c7c7;
  --grid: #333333; --soft: #242424; --axis: #6b6b6b;
  --s1: #ffffff; --s2: #a8a8a8; --s3: #5c5c5c;"""

def _indent(block: str) -> str:
    """Re-indent a palette block's continuation lines by one more level."""
    return block.replace("\n  ", "\n    ")


# The two anchors the `:target` rules hang off. They are empty and paint
# nothing; all they do is give the embed URL something to name. Emitted
# *before* `<defs>` and the drawing so the sibling combinator reaches both —
# a marker lives in `<defs>` and inherits from there, not from the element
# that references it, so an arrowhead drawn in `var(--axis)` would otherwise
# keep the media query's value while the rest of the figure switched.
THEME_ANCHORS = '<g id="light"/><g id="dark"/>'

# Which of the two palettes applies, and how the host names one. Kept apart
# from the rules below so the rest of the sheet stays a plain string.
_THEME_RULES = f"""
:root {{
  {LIGHT}
}}
@media (prefers-color-scheme: dark) {{
  :root {{
    {_indent(DARK)}
  }}
}}
/* Named by the host in the embed URL (`…svg#dark`), and beats the media query
   above because a value set here lands on the drawing rather than on the root
   it inherits from. See the module docstring. */
#light:target ~ * {{ {LIGHT} }}
#dark:target ~ * {{ {DARK} }}"""

_RULES = """
text {
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto,
               "Helvetica Neue", Arial, sans-serif;
  fill: var(--ink);
  font-size: 12px;
}
.dim { fill: var(--dim); }
.sm  { font-size: 10.5px; }
.bold { font-weight: 600; }
.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
}
.card { fill: var(--surf); stroke: var(--edge); }
.axis { stroke: var(--axis); stroke-width: 1.1; fill: none; }
.grid { stroke: var(--grid); stroke-width: 1; fill: none; }
.tick { stroke: var(--axis); stroke-width: 1; }
.rule { stroke: var(--edge); stroke-width: 1; fill: none; }
.soft { fill: var(--soft); }
.curve { fill: none; stroke-width: 2; stroke-linecap: round;
         stroke-linejoin: round; }
.thin  { fill: none; stroke-width: 1.4; stroke-linecap: round; }
.dash  { stroke-dasharray: 4 3; }
.dot   { stroke-dasharray: 1.5 3; stroke-linecap: round; }
"""

STYLE = (_THEME_RULES + _RULES).strip()

# ── motion ───────────────────────────────────────────────────────────────────
# A figure that animates builds itself up in the order its builder drew it, one
# piece after another, and then holds: the finished picture is the plain SVG,
# and each piece only has a hidden *start* (`from`) it plays in from, held
# through its delay (`backwards`). So a renderer that runs no animation (a
# rasteriser, a print, a canvas) and a reader who asked for less motion both get
# the finished figure, never an empty card. CSS animation is the only motion an
# `<img>` allows: the embedded document runs no script.
#
# The kinds, by the class a piece's wrapper carries:
#     aF  fade     a label, a dashed line, a cut in the ground's colour
#     aD  draw     a line or an outline, drawn from its start to its end
#     aU  rise     a bar growing up from the line it stands on
#     aT  drop     a bar growing down from its top edge
#     aR  run      a bar growing rightwards from its left edge
#     aL  run back a bar growing leftwards from its right edge
#     aP  pop      a disc or a pictogram, from its centre, fading in
#     aS  swell    a shape growing from a point (its centre unless `origin` says), solid throughout
#     aW  sweep    an area revealed left to right, as it accumulates
#     aA  travel   an arrow, moving a short way along its own direction
#     aM  move     a piece that starts somewhere else, at another size, and
#                  travels to its place: the value carried, the part pulled out
#     aH  hold and move   the same, but it stands at its start for a moment
#                  first, so where it came from is seen
#     aV  stand and move  the same, but it is THERE from the first frame, standing
#                  at its start until its turn: a member of a group that later leaves
#     aG  grow     a move from no size at all (written for "M" with sx or sy of 0)
# and around any of them, aE: a pulse once the piece has landed, for the result.
MOTION_EASE = "cubic-bezier(0.25, 0.6, 0.3, 1)"   # the app's travel curve (style guide §9)
MOTION_START = 0.15       # s before the first piece
MOTION_SPAN = 2.8         # s by which the last piece has started, however many there are
MOTION_STORY_SPAN = 5.5   # ...for a figure whose builder set out its steps (phases, beats)
MOTION_MIN_SPAN = 1.3     # ...and no sooner than this, so a figure of five pieces can be followed
MOTION_STRETCH = 2.5      # the most a short figure's gaps are stretched to get there
MOTION_BEAT = 0.4         # the pause `Fig.beat()` adds
# kind → (seconds it takes, seconds before the next piece starts)
MOTION = {"F": (0.35, 0.05), "D": (0.6, 0.12), "U": (0.5, 0.09), "T": (0.5, 0.09),
          "R": (0.5, 0.09), "L": (0.5, 0.09), "P": (0.4, 0.10), "S": (0.6, 0.12),
          "W": (0.7, 0.15), "A": (0.45, 0.15), "M": (1.1, 0.3), "H": (1.5, 0.4),
          "G": (1.1, 0.3), "V": (1.2, 0.3)}
_ORIGIN = {"U": "50% 100%", "T": "50% 0", "R": "0 50%", "L": "100% 50%",
           "P": "50% 50%", "S": "50% 50%", "M": "50% 100%", "H": "50% 100%", "G": "50% 100%", "V": "50% 100%"}

MOTION_STYLE = f"""
@media (prefers-reduced-motion: no-preference) {{
  .aF, .aD, .aU, .aT, .aR, .aL, .aP, .aS, .aW, .aA, .aM, .aH, .aG, .aV {{
    animation: aF 0.35s {MOTION_EASE} var(--d, 0s) backwards;
    transform-box: fill-box;
  }}
  .aD {{ animation-name: aD; animation-duration: 0.6s; }}
  .aU {{ animation-name: aU; animation-duration: 0.5s; transform-origin: 50% 100%; }}
  .aT {{ animation-name: aU; animation-duration: 0.5s; transform-origin: 50% 0; }}
  .aR {{ animation-name: aR; animation-duration: 0.5s; transform-origin: 0 50%; }}
  .aL {{ animation-name: aR; animation-duration: 0.5s; transform-origin: 100% 50%; }}
  .aP {{ animation-name: aP; animation-duration: 0.4s; transform-origin: 50% 50%; }}
  .aS {{ animation-name: aS; animation-duration: 0.6s; transform-origin: 50% 50%; }}
  .aW {{ animation-name: aW; animation-duration: 0.7s; }}
  .aA {{ animation-name: aA; animation-duration: 0.45s; }}
  .aM {{ animation-name: aM; animation-duration: 1.1s; transform-origin: 50% 100%; }}
  .aH {{ animation-name: aH; animation-duration: 1.5s; transform-origin: 50% 100%; }}
  .aG {{ animation-name: aG; animation-duration: 1.1s; transform-origin: 50% 100%; }}
  .aV {{ animation-name: aV; animation-duration: 1.2s; transform-origin: 50% 100%; }}
  .aE {{ animation: aE 0.7s ease-in-out var(--d, 0s); transform-box: fill-box;
        transform-origin: 50% 50%; }}
  @keyframes aF {{ from {{ opacity: 0; }} }}
  @keyframes aD {{
    from {{ stroke-dasharray: var(--l, 1); stroke-dashoffset: var(--l, 1); opacity: 0; }}
    10% {{ opacity: 1; }}
    to {{ stroke-dasharray: var(--l, 1); stroke-dashoffset: 0; }}
  }}
  @keyframes aU {{ from {{ transform: scaleY(0); }} }}
  @keyframes aR {{ from {{ transform: scaleX(0); }} }}
  @keyframes aP {{ from {{ transform: scale(0.4); opacity: 0; }} }}
  @keyframes aS {{ from {{ transform: scale(0); }} }}
  @keyframes aW {{
    from {{ clip-path: inset(-6px 100% -6px -6px); opacity: 0; }}
    4% {{ opacity: 1; }}
    to {{ clip-path: inset(-6px); }}
  }}
  @keyframes aA {{ from {{ transform: translate(var(--x, 0), var(--y, 0)); opacity: 0; }} }}
  @keyframes aM {{
    from {{ transform: translate(var(--x, 0), var(--y, 0)) scale(var(--sx, 1), var(--sy, 1)); opacity: 0; }}
    6%, 24% {{ transform: translate(var(--x, 0), var(--y, 0)) scale(var(--sx, 1), var(--sy, 1)); opacity: 1; }}
  }}
  @keyframes aH {{
    from {{ transform: translate(var(--x, 0), var(--y, 0)) scale(var(--sx, 1), var(--sy, 1)); opacity: 0; }}
    6%, 40% {{ transform: translate(var(--x, 0), var(--y, 0)) scale(var(--sx, 1), var(--sy, 1)); opacity: 1; }}
  }}
  @keyframes aG {{
    from {{ transform: translate(var(--x, 0), var(--y, 0)) scale(var(--sx, 1), var(--sy, 1)); }}
  }}
  @keyframes aV {{
    from, 20% {{ transform: translate(var(--x, 0), var(--y, 0)) scale(var(--sx, 1), var(--sy, 1)); }}
  }}
  @keyframes aE {{ 45% {{ transform: scale(var(--k, 1.12)); }} }}
}}"""

_LINE_CLASSES = {"curve", "thin", "axis", "tick", "rule", "grid"}


def _attr(tag: str, name: str) -> str | None:
    m = re.search(rf'\s{name}="([^"]*)"', tag)
    return m.group(1) if m else None


def stroke_length(part: str) -> float | None:
    """The length of a line or outline, for the dash that draws it. At least
    the true length (a longer dash draws the same line); None for a `<path>`,
    whose length is not worked out here and is set with `pathLength` instead."""
    m = re.match(r"\s*<(\w+)[^>]*>", part)
    tag, head = m.group(1), m.group(0)
    num = lambda k: float(_attr(head, k) or 0)
    if tag == "line":
        return math.hypot(num("x2") - num("x1"), num("y2") - num("y1"))
    if tag == "rect":
        return 2 * (num("width") + num("height"))
    if tag == "circle":
        return 2 * math.pi * num("r")
    if tag == "ellipse":
        return 2 * math.pi * max(num("rx"), num("ry"))
    if tag in ("polyline", "polygon"):
        pts = [tuple(map(float, p.split(","))) for p in (_attr(head, "points") or "").split()]
        if tag == "polygon" and pts:
            pts.append(pts[0])
        return sum(math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(pts, pts[1:]))
    return None


def infer_motion(part: str) -> tuple[str, dict]:
    """How a drawn piece plays in when its builder did not say: read off what
    the piece is. A bar rises, a line draws, an area sweeps, a label fades."""
    m = re.match(r"\s*<(\w+)[^>]*>", part)
    if not m:
        return "F", {}
    tag, head = m.group(1), m.group(0)
    if tag in ("text", "g"):
        return "F", {}
    classes = set((_attr(head, "class") or "").split())
    fill = _attr(head, "fill")
    stroke = _attr(head, "stroke")
    dashed = "stroke-dasharray" in head or bool(classes & {"dash", "dot"})
    stroked = (stroke not in (None, "none")) or bool(classes & _LINE_CLASSES)
    if tag in ("line", "polyline") or (tag == "path" and "curve" in classes and fill is None):
        filled = False
    else:
        filled = fill != "none"
    if "marker-end" in head and tag == "line":
        x1, y1, x2, y2 = (float(_attr(head, k) or 0) for k in ("x1", "y1", "x2", "y2"))
        d = math.hypot(x2 - x1, y2 - y1) or 1
        back = min(16.0, d * 0.4)
        return "A", {"x": -(x2 - x1) / d * back, "y": -(y2 - y1) / d * back}
    if not filled:
        return ("F", {}) if dashed or not stroked else ("D", {})
    if fill == "var(--surf)":
        return "F", {}
    if tag == "rect":
        w, h = float(_attr(head, "width") or 0), float(_attr(head, "height") or 0)
        return ("R" if w > 2 * h else "U"), {}
    if tag in ("circle", "ellipse"):
        return "P", {}
    return "W", {}


def _fmt(v: float) -> str:
    """Trim float noise so the SVG stays small and diff-friendly."""
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def _attrs(**kw) -> str:
    out = []
    for k, v in kw.items():
        if v is None:
            continue
        out.append(f'{k.replace("_", "-")}="{v}"')
    return " ".join(out)


# ── canvas ───────────────────────────────────────────────────────────────────
@dataclass
class Fig:
    """An SVG canvas. Draw into it, then `save()`.

    Every figure gets the same rounded card so a page that stacks several of
    them reads as one system. `oy` is the drawing coordinate the canvas's top
    edge sits at — the viewBox starts there rather than at 0, so a builder's
    coordinates don't have to move when the card around its picture does.
    """

    w: float = 560
    h: float = 300
    alt: str = ""
    oy: float = 0
    parts: list[str] = field(default_factory=list)
    defs: list[str] = field(default_factory=list)
    _marker_ids: set[str] = field(default_factory=set)
    # Motion (see MOTION_STYLE). `animate` is off for a plain Fig, so anything
    # else drawn with this kit stays a still. `_motion[i]` is what the builder
    # said about parts[i]: (kind or None, options, pause before it).
    animate: bool = False
    _motion: list[tuple] = field(default_factory=list)
    _kind: str | None = None
    _opts: dict = field(default_factory=dict)
    _pause: float = 0.0
    _phase: int = 0
    _together: int = 0
    _n_together: int = 0
    _emph: float = 0.0
    _story: bool = False

    # -- primitives ----------------------------------------------------------
    def raw(self, s: str) -> None:
        self.parts.append(s)
        self._motion.append(self._meta(self._kind, self._opts))

    def _meta(self, kind, opts) -> dict:
        meta = {"kind": kind, "opts": dict(opts), "pause": self._pause,
                "phase": self._phase, "together": self._together, "emph": self._emph}
        self._pause = 0.0
        return meta

    # -- motion --------------------------------------------------------------
    # A figure plays in, in the order it was drawn, each piece as what it is
    # (`infer_motion`). These are for a builder to say more: the steps of its
    # idea, and what a piece does in them. None of them changes the finished
    # picture.
    def beat(self, pause: float = MOTION_BEAT) -> None:
        """A pause before the next piece: the break between two steps of the idea."""
        self._pause += pause
        self._story = True

    @contextmanager
    def phase(self, n: int):
        """Everything drawn inside belongs to step `n` of the idea. Steps play
        in number order whatever order they were drawn in (drawing order still
        decides what is on top), with a pause between them. A piece outside
        any phase is step 0: the setting, there first."""
        before, self._phase, self._story = self._phase, n, True
        try:
            yield
        finally:
            self._phase = before

    @contextmanager
    def together(self):
        """Everything drawn inside starts at the same moment: an axis with its
        ticks and numbers, a frame, the whole setting at once."""
        before = self._together
        if not before:
            self._n_together += 1
            self._together = self._n_together
        try:
            yield
        finally:
            self._together = before

    @contextmanager
    def motion(self, kind: str | None = None, **opts):
        """Everything drawn inside plays in as `kind` (a key of MOTION), instead
        of what `infer_motion` would read off each piece. Options:

        - `dur`: seconds it takes, and `gap`: seconds before the next piece.
        - `origin`: the point a rise, run, pop, swell or move is scaled about,
          as CSS (`"0 100%"` is the bottom-left corner of the piece).
        - for `"M"`, where the piece starts, relative to where it ends up:
          `x`, `y` in drawing units and `sx`, `sy` as factors of its size.
          For `"A"`, `x`, `y` likewise.

        With `kind=None` the kind is still read off each piece and only the
        options apply.
        """
        before = (self._kind, self._opts)
        self._kind, self._opts = kind, opts
        try:
            yield
        finally:
            self._kind, self._opts = before

    @contextmanager
    def default_motion(self, kind: str, **opts):
        """For a kit helper: its pieces play in as `kind` unless the builder
        calling it has already said how (`motion` around the call wins)."""
        if self._kind is not None:
            yield
        else:
            with self.motion(kind, **opts):
                yield

    @contextmanager
    def emph(self, k: float = 1.12):
        """Everything drawn inside pulses once after it has landed: the result
        the figure is for. Use it once in a figure, twice at most."""
        before, self._emph = self._emph, k
        try:
            yield
        finally:
            self._emph = before

    @contextmanager
    def group(self, kind: str = "P", **opts):
        """Everything drawn inside is one piece (a pictogram, a tile of small
        squares) and plays in together as `kind`."""
        start = len(self.parts)
        # a builder's `motion` around the group wins: a pictogram that travels
        if self._kind is not None:
            kind, opts = self._kind, self._opts
        meta = self._meta(kind, opts)
        try:
            yield
        finally:
            inner = self.parts[start:]
            del self.parts[start:]
            del self._motion[start:]
            if inner:
                self.parts.append("<g>" + "".join(inner) + "</g>")
                self._motion.append(meta)

    def _animated_parts(self) -> list[str]:
        """Each part in a wrapper carrying its kind and its delay.

        The delays run step by step (`phase`), and inside a step in drawing
        order. They are then fitted to the figure: squeezed so that one of
        eighty pieces takes no longer than one of eight, stretched for one of
        very few, with more room when the builder set out its steps."""
        pieces = []
        for i, (part, meta) in enumerate(zip(self.parts, self._motion)):
            if part.count("<g") != part.count("</g>"):
                continue      # a builder's own group, opening or closing: left as it is
            kind, opts = meta["kind"], dict(meta["opts"])
            if kind is None:
                kind, inferred = infer_motion(part)
                opts = {**inferred, **opts}
            pieces.append((meta["phase"], i, kind, opts, meta))
        pieces.sort(key=lambda p: (p[0], p[1]))
        start: dict[int, float] = {}
        t, step, phase, group, landed = 0.0, 0.0, None, 0, 0.0
        for ph, i, kind, opts, meta in pieces:
            dur = opts.get("dur", MOTION[kind][0])
            gap = opts.get("gap", MOTION[kind][1])
            if meta["together"] and meta["together"] == group and ph == phase:
                start[i] = start_of_group
                step = max(step, gap)
            else:
                t += step + meta["pause"]
                if phase is not None and ph != phase:
                    # the next step waits for the last to land
                    t = max(t, landed - 0.15) + MOTION_BEAT
                start[i] = start_of_group = t
                step, group = gap, meta["together"]
            phase = ph
            landed = max(landed, start[i] + dur)
        last = max(start.values(), default=0.0)
        squeeze = 1.0
        if last:
            span = MOTION_STORY_SPAN if self._story else MOTION_SPAN
            squeeze = min(max(1.0, min(MOTION_STRETCH, MOTION_MIN_SPAN / last)), span / last)
        kinds = {i: (kind, opts, meta) for _, i, kind, opts, meta in pieces}
        out = []
        for i, part in enumerate(self.parts):
            if i not in kinds:
                out.append(part)
                continue
            kind, opts, meta = kinds[i]
            at = MOTION_START + start[i] * squeeze
            style = f"--d:{_fmt(at)}s"
            if kind in ("M", "H") and 0 in (opts.get("sx", 1), opts.get("sy", 1)):
                kind = "G"   # it grows from nothing: there is no start to rest at
            if kind in ("A", "M", "H", "G", "V"):
                style += f";--x:{_fmt(opts.get('x', 0))}px;--y:{_fmt(opts.get('y', 0))}px"
            if kind in ("M", "H", "G", "V"):
                style += f";--sx:{_fmt(opts.get('sx', 1))};--sy:{_fmt(opts.get('sy', 1))}"
            if "dur" in opts:
                style += f";animation-duration:{_fmt(opts['dur'])}s"
            if "origin" in opts:
                style += f";transform-origin:{opts['origin']}"
            if kind == "D":
                # one dash as long as the line, slid along it
                length = stroke_length(part)
                if length is None:
                    part = re.sub(r"<path\b", '<path pathLength="1"', part)
                else:
                    style += f";--l:{_fmt(length + 1)}"
            piece = f'<g class="a{kind}" style="{style}">{part}</g>'
            if meta["emph"]:
                dur = opts.get("dur", MOTION[kind][0])
                piece = (f'<g class="aE" style="--d:{_fmt(at + dur + 0.2)}s;'
                         f'--k:{_fmt(meta["emph"])}">{piece}</g>')
            out.append(piece)
        return out

    def rect(self, x, y, w, h, cls="", rx=None, **kw) -> None:
        self.raw(
            f'<rect {_attrs(x=_fmt(x), y=_fmt(y), width=_fmt(w), height=_fmt(h), rx=rx, **({"class": cls} if cls else {}), **kw)}/>'
        )

    def line(self, x1, y1, x2, y2, cls="axis", **kw) -> None:
        self.raw(
            f'<line {_attrs(x1=_fmt(x1), y1=_fmt(y1), x2=_fmt(x2), y2=_fmt(y2), **({"class": cls} if cls else {}), **kw)}/>'
        )

    def path(self, d, cls="curve", **kw) -> None:
        self.raw(f'<path {_attrs(d=d, **({"class": cls} if cls else {}), **kw)}/>')

    def circle(self, cx, cy, r, cls="", **kw) -> None:
        self.raw(
            f'<circle {_attrs(cx=_fmt(cx), cy=_fmt(cy), r=_fmt(r), **({"class": cls} if cls else {}), **kw)}/>'
        )

    def ellipse(self, cx, cy, rx, ry, cls="", **kw) -> None:
        self.raw(
            f'<ellipse {_attrs(cx=_fmt(cx), cy=_fmt(cy), rx=_fmt(rx), ry=_fmt(ry), **({"class": cls} if cls else {}), **kw)}/>'
        )

    def text(self, x, y, s, cls="", anchor="middle", **kw) -> None:
        self.raw(
            f'<text {_attrs(x=_fmt(x), y=_fmt(y), text_anchor=anchor, **({"class": cls} if cls else {}), **kw)}>{escape(str(s))}</text>'
        )

    def subtext(self, x, y, base, subscript, cls="", anchor="middle", **kw) -> None:
        """A label with a subscript, such as μ with X under it: `subtext(x, y, "μ", "X")`."""
        self.raw(
            f'<text {_attrs(x=_fmt(x), y=_fmt(y), text_anchor=anchor, **({"class": cls} if cls else {}), **kw)}>'
            f'{escape(str(base))}<tspan baseline-shift="sub" font-size="72%">{escape(str(subscript))}</tspan></text>'
        )

    def poly(self, pts, cls="curve", **kw) -> None:
        d = " ".join(f"{_fmt(x)},{_fmt(y)}" for x, y in pts)
        self.raw(f'<polyline {_attrs(points=d, **({"class": cls} if cls else {}), **kw)}/>')

    def polygon(self, pts, cls="", **kw) -> None:
        d = " ".join(f"{_fmt(x)},{_fmt(y)}" for x, y in pts)
        self.raw(f'<polygon {_attrs(points=d, **({"class": cls} if cls else {}), **kw)}/>')

    # -- composites ----------------------------------------------------------
    def arrow(self, x1, y1, x2, y2, colour="var(--ink)", width=1.6, dash=False) -> None:
        """A line with a solid head at (x2, y2)."""
        mid = self._marker(colour)
        cls = "thin dash" if dash else "thin"
        self.raw(
            f'<line {_attrs(x1=_fmt(x1), y1=_fmt(y1), x2=_fmt(x2), y2=_fmt(y2))} '
            f'class="{cls}" stroke="{colour}" stroke-width="{width}" marker-end="url(#{mid})"/>'
        )

    def _marker(self, colour: str) -> str:
        mid = "ah" + "".join(c for c in colour if c.isalnum())
        if mid not in self._marker_ids:
            self._marker_ids.add(mid)
            self.defs.append(
                f'<marker id="{mid}" viewBox="0 0 8 8" refX="6.6" refY="4" markerWidth="6" '
                f'markerHeight="6" orient="auto-start-reverse">'
                f'<path d="M0,0.6 L7.4,4 L0,7.4 z" fill="{colour}"/></marker>'
            )
        return mid

    def hatch(self, colour: str = GREY, gap: float = 6, angle: float = 45,
              width: float = 1.3) -> str:
        """A fill of parallel lines, for what a hue used to set apart: a
        negative, a deduction, a region that is *not* the one in question.
        Returns the `url(#…)` to pass as a `fill`."""
        pid = "h" + "".join(c for c in f"{colour}{gap}{angle}{width}" if c.isalnum())
        if pid not in self._marker_ids:
            self._marker_ids.add(pid)
            self.defs.append(
                f'<pattern id="{pid}" patternUnits="userSpaceOnUse" width="{_fmt(gap)}" '
                f'height="{_fmt(gap)}" patternTransform="rotate({_fmt(angle)})">'
                f'<line x1="0" y1="0" x2="0" y2="{_fmt(gap)}" stroke="{colour}" '
                f'stroke-width="{_fmt(width)}"/></pattern>'
            )
        return f"url(#{pid})"

    def legend(self, x, y, items, gap=16, swatch=13) -> None:
        """items: list of (colour, label). Stacked vertically, left-aligned."""
        for i, (colour, label) in enumerate(items):
            yy = y + i * gap
            self.line(x, yy, x + swatch, yy, cls="", stroke=colour, stroke_width="2.4",
                      stroke_linecap="round")
            self.text(x + swatch + 6, yy + 3.6, label, cls="sm", anchor="start")

    def legend_row(self, x, y, items, gap=110, swatch=13) -> None:
        for i, (colour, label) in enumerate(items):
            xx = x + i * gap
            self.line(xx, y, xx + swatch, y, cls="", stroke=colour, stroke_width="2.4",
                      stroke_linecap="round")
            self.text(xx + swatch + 6, y + 3.6, label, cls="sm", anchor="start")

    def note(self, x, y, s, anchor="middle", cls="sm dim") -> None:
        self.text(x, y, s, cls=cls, anchor=anchor)

    def chip(self, cx, cy, label, colour=BLUE, w=None, h=22, cls="sm"):
        """A rounded pill with centred text — used for flow/step diagrams."""
        w = w if w is not None else max(52, 7.0 * len(label) + 18)
        self.rect(cx - w / 2, cy - h / 2, w, h, rx=h / 2, fill=colour, fill_opacity="0.14",
                  stroke=colour, stroke_width="1.2")
        self.text(cx, cy + 4, label, cls=cls)
        return w

    def box(self, x, y, w, h, label=None, colour=None, rx=7, fill_opacity="0.12",
            label_cls="sm", sub=None):
        stroke = colour or "var(--edge)"
        fill = colour if colour else "var(--soft)"
        fo = fill_opacity if colour else "1"
        self.rect(x, y, w, h, rx=rx, fill=fill, fill_opacity=fo, stroke=stroke,
                  stroke_width="1.2")
        if label is not None:
            self.text(x + w / 2, y + h / 2 + (0 if sub else 4) - (6 if sub else 0),
                      label, cls=label_cls)
        if sub is not None:
            self.text(x + w / 2, y + h / 2 + 12, sub, cls="sm dim")

    # -- output --------------------------------------------------------------
    def svg(self) -> str:
        """Serialise the figure.

        Document order matters and is not free to change: `<style>`, then the
        two theme anchors, then `<defs>`, then the drawing. The `:target` rules
        reach forward with a sibling combinator, so anything that needs to see
        the chosen palette has to come *after* the anchors — `<defs>` included,
        since a marker takes its custom properties from where it is defined
        rather than from the element referencing it.
        """
        body = "\n    ".join(self._animated_parts() if self.animate else self.parts)
        style = STYLE + (MOTION_STYLE if self.animate else "")
        defs = ("\n  <defs>\n    " + "\n    ".join(self.defs) + "\n  </defs>") if self.defs else ""
        title = f"\n  <title>{escape(self.alt)}</title>" if self.alt else ""
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" '
            f'viewBox="0 {_fmt(self.oy)} {_fmt(self.w)} {_fmt(self.h)}" '
            f'width="{_fmt(self.w)}" height="{_fmt(self.h)}" role="img">{title}\n'
            f"  <style>{style}</style>\n"
            f"  {THEME_ANCHORS}{defs}\n"
            f'  <g class="art">\n'
            f'    <rect class="card" x="0.6" y="{_fmt(self.oy + 0.6)}" width="{_fmt(self.w - 1.2)}" '
            f'height="{_fmt(self.h - 1.2)}" rx="18"/>\n'
            f"    {body}\n  </g>\n</svg>\n"
        )

    def save(self, out_dir: Path, name: str) -> Path:
        path = out_dir / f"{name}.svg"
        path.write_text(self.svg(), encoding="utf-8")
        return path


# ── cartesian axes ───────────────────────────────────────────────────────────
@dataclass
class Axes:
    """Maps data coordinates onto a rectangular plot area inside a `Fig`."""

    fig: Fig
    x0: float
    y0: float
    x1: float
    y1: float  # pixel box (top-left → bottom-right)
    xmin: float
    xmax: float
    ymin: float
    ymax: float

    def px(self, x: float) -> float:
        return self.x0 + (x - self.xmin) / (self.xmax - self.xmin) * (self.x1 - self.x0)

    def py(self, y: float) -> float:
        return self.y1 - (y - self.ymin) / (self.ymax - self.ymin) * (self.y1 - self.y0)

    def p(self, x: float, y: float) -> tuple[float, float]:
        return self.px(x), self.py(y)

    # -- frame ---------------------------------------------------------------
    def frame(self, xlabel=None, ylabel=None, xticks=None, yticks=None,
              xfmt=None, yfmt=None, grid=False, arrows=True) -> None:
        f = self.fig
        if grid:
            for t in (xticks or []):
                f.line(self.px(t), self.y0, self.px(t), self.y1, cls="grid")
            for t in (yticks or []):
                f.line(self.x0, self.py(t), self.x1, self.py(t), cls="grid")
        ybase = self.py(max(self.ymin, min(0, self.ymax))) if self.ymin < 0 < self.ymax else self.y1
        if arrows:
            f.arrow(self.x0, ybase, self.x1 + 10, ybase, colour="var(--axis)", width=1.1)
            f.arrow(self.x0, self.y1, self.x0, self.y0 - 10, colour="var(--axis)", width=1.1)
        else:
            f.line(self.x0, ybase, self.x1, ybase, cls="axis")
            f.line(self.x0, self.y0, self.x0, self.y1, cls="axis")
        for t in (xticks or []):
            x = self.px(t)
            f.line(x, ybase, x, ybase + 4, cls="tick")
            lab = xfmt(t) if xfmt else _fmt(t)
            if lab != "":
                f.text(x, ybase + 16, lab, cls="sm dim")
        for t in (yticks or []):
            y = self.py(t)
            f.line(self.x0 - 4, y, self.x0, y, cls="tick")
            lab = yfmt(t) if yfmt else _fmt(t)
            if lab != "":
                f.text(self.x0 - 8, y + 3.6, lab, cls="sm dim", anchor="end")
        if xlabel:
            # Below the tick row and inside the plot box — an x-label hung off the
            # right end lands in whatever notes column sits beside the plot.
            f.text(self.x1, ybase + 32, xlabel, cls="sm dim", anchor="end")
        if ylabel:
            f.text(self.x0 - 4, self.y0 - 14, ylabel, cls="sm dim", anchor="start")

    # -- data ----------------------------------------------------------------
    def curve(self, fn, colour=BLUE, n=180, xa=None, xb=None, width=2, dash=False,
              clip_top=None):
        xa = self.xmin if xa is None else xa
        xb = self.xmax if xb is None else xb
        pts = []
        for i in range(n + 1):
            x = xa + (xb - xa) * i / n
            try:
                y = fn(x)
            except (ValueError, ZeroDivisionError, OverflowError):
                continue
            if y is None or not math.isfinite(y):
                continue
            if clip_top is not None:
                y = min(y, clip_top)
            y = max(self.ymin, min(self.ymax, y))
            pts.append(self.p(x, y))
        cls = "curve dash" if dash else "curve"
        self.fig.poly(pts, cls=cls, stroke=colour, stroke_width=str(width))
        return pts

    def area(self, fn, xa, xb, colour=BLUE, n=120, opacity="0.16", base=None):
        base = self.ymin if base is None else base
        pts = [self.p(xa, base)]
        for i in range(n + 1):
            x = xa + (xb - xa) * i / n
            y = max(self.ymin, min(self.ymax, fn(x)))
            pts.append(self.p(x, y))
        pts.append(self.p(xb, base))
        self.fig.polygon(pts, fill=colour, fill_opacity=opacity, stroke="none")

    def polyline(self, points, colour=BLUE, width=2, dash=False):
        cls = "curve dash" if dash else "curve"
        self.fig.poly([self.p(x, y) for x, y in points], cls=cls, stroke=colour,
                      stroke_width=str(width))

    def stems(self, points, colour=BLUE, dot=3.2, width=2):
        base = self.py(max(self.ymin, 0))
        for x, y in points:
            px_, py_ = self.p(x, y)
            self.fig.line(px_, base, px_, py_, cls="", stroke=colour,
                          stroke_width=str(width), stroke_linecap="round")
            self.fig.circle(px_, py_, dot, fill=colour)

    def bars(self, points, colour=BLUE, bw=None, opacity="0.75", base=0.0):
        if bw is None and len(points) > 1:
            bw = abs(self.px(points[1][0]) - self.px(points[0][0])) * 0.66
        bw = bw or 12
        yb = self.py(base)
        for x, y in points:
            px_, py_ = self.p(x, y)
            self.fig.rect(px_ - bw / 2, min(py_, yb), bw, abs(yb - py_), rx=1.5,
                          fill=colour, fill_opacity=opacity)

    def vline(self, x, colour="var(--dim)", dash=True, y_top=None, label=None,
              label_dy=-6, label_cls="sm dim"):
        px_ = self.px(x)
        top = self.py(y_top) if y_top is not None else self.y0
        self.fig.line(px_, self.y1, px_, top, cls="thin dash" if dash else "thin",
                      stroke=colour, stroke_width="1.3")
        if label:
            self.fig.text(px_, top + label_dy, label, cls=label_cls)

    def hline(self, y, colour="var(--dim)", dash=True, x_to=None, label=None,
              label_dx=4, label_cls="sm dim", anchor="start"):
        py_ = self.py(y)
        right = self.px(x_to) if x_to is not None else self.x1
        self.fig.line(self.x0, py_, right, py_, cls="thin dash" if dash else "thin",
                      stroke=colour, stroke_width="1.3")
        if label:
            self.fig.text(right + label_dx, py_ + 3.6, label, cls=label_cls, anchor=anchor)

    def point(self, x, y, colour=BLUE, r=3.6, label=None, dx=0, dy=-8, cls="sm"):
        px_, py_ = self.p(x, y)
        self.fig.circle(px_, py_, r, fill=colour)
        if label:
            self.fig.text(px_ + dx, py_ + dy, label, cls=cls)

    def label(self, x, y, s, cls="sm", anchor="middle", dx=0, dy=0, **kw):
        px_, py_ = self.p(x, y)
        self.fig.text(px_ + dx, py_ + dy, s, cls=cls, anchor=anchor, **kw)


def axes(fig: Fig, xmin, xmax, ymin, ymax, left=48, right=24, top=52, bottom=40) -> Axes:
    return Axes(fig, left, top, fig.w - right, fig.h - bottom, xmin, xmax, ymin, ymax)


# ── the card ─────────────────────────────────────────────────────────────────
# One shape for every concept figure: the picture, and nothing around it. The
# title, the formula, the captions and the tallies these figures used to carry
# all say in words what the concept page beside the figure already says — and
# at phone size a line of prose inside an image is unreadable anyway.
#
# The drawing box is where it has always been, in the coordinates every builder
# is written in; the card is that box plus a 20-unit margin, so the viewBox
# starts at y = OY rather than at 0 (see `Fig.oy`).
BX0, BY0, BX1, BY1 = 20, 66, 340, 392   # the box a builder draws into
BW, BH = BX1 - BX0, BY1 - BY0
BCX, BCY = (BX0 + BX1) / 2, (BY0 + BY1) / 2
MARGIN = 20
OY = BY0 - MARGIN                       # the card's top edge
VW, VH = BW + 2 * MARGIN, BH + 2 * MARGIN   # 360 × 366


def vcard(alt: str = "") -> Fig:
    """The figure card: a bare surface around the drawing box.

    The box is the same rectangle in every figure, so a reader flipping through
    concept pages sees the picture land in the same place each time.
    """
    return Fig(VW, VH, alt=alt, oy=OY)


def vaxes(fig: Fig, xmin, xmax, ymin, ymax, left=44, right=14, top=20, bottom=42) -> Axes:
    """Cartesian axes inset into the portrait drawing box."""
    return Axes(fig, BX0 + left, BY0 + top, BX1 - right, BY1 - bottom,
                xmin, xmax, ymin, ymax)


# ── cash-flow timeline ───────────────────────────────────────────────────────
def timeline(fig: Fig, y, x0, x1, n, labels=None, tick_cls="sm dim", label_dy=17,
             show_axis_label=None):
    """A horizontal time axis with `n+1` evenly spaced integer nodes.

    Returns the list of pixel x-positions, one per node. Nearly every FM figure
    is built on top of this.
    """
    xs = [x0 + (x1 - x0) * k / n for k in range(n + 1)]
    fig.arrow(x0 - 8, y, x1 + 18, y, colour="var(--axis)", width=1.2)
    for k, x in enumerate(xs):
        fig.line(x, y - 4, x, y + 4, cls="tick")
        lab = labels[k] if labels is not None else str(k)
        if lab != "":
            fig.text(x, y + label_dy, lab, cls=tick_cls)
    if show_axis_label:
        fig.text(x1 + 22, y + label_dy, show_axis_label, cls="sm dim", anchor="start")
    return xs


def cash_arrow(fig: Fig, x, y_base, height, colour=BLUE, label=None, up=True,
               label_cls="sm", label_dy=-6, width=1.8):
    """A payment arrow rising from (up) or falling to (down) the timeline."""
    tip = y_base - height if up else y_base + height
    fig.arrow(x, y_base, x, tip, colour=colour, width=width)
    if label:
        fig.text(x, tip + (label_dy if up else -label_dy + 10), label, cls=label_cls)
    return tip


def brace(fig: Fig, x0, x1, y, depth=8, colour="var(--dim)", label=None, below=True,
          label_cls="sm dim"):
    """A flat curly-ish brace spanning [x0, x1], used to mark a term/period."""
    s = 1 if below else -1
    mid = (x0 + x1) / 2
    d = (
        f"M{_fmt(x0)},{_fmt(y)} v{_fmt(s * depth * 0.6)} "
        f"H{_fmt(mid - 5)} q5,0 5,{_fmt(s * depth * 0.55)} "
        f"q0,{_fmt(-s * depth * 0.55)} 5,{_fmt(-s * depth * 0.55)} "
        f"H{_fmt(x1)} v{_fmt(-s * depth * 0.6)}"
    )
    fig.path(d, cls="thin", stroke=colour, stroke_width="1.2")
    if label:
        fig.text(mid, y + s * (depth + 11) - (0 if below else 2), label, cls=label_cls)
    return mid


# ── venn ─────────────────────────────────────────────────────────────────────
def venn2(fig: Fig, cx, cy, r=58, sep=44, colours=(BLUE, AMBER), labels=("A", "B"),
          opacity="0.18", label_dy=None):
    """Two overlapping circles. Returns (left centre, right centre)."""
    ax, bx = cx - sep / 2, cx + sep / 2
    for x, colour in ((ax, colours[0]), (bx, colours[1])):
        fig.circle(x, cy, r, fill=colour, fill_opacity=opacity, stroke=colour,
                   stroke_width="1.6")
    dy = label_dy if label_dy is not None else -r - 8
    fig.text(ax - r * 0.55, cy + dy + 4, labels[0], cls="bold", fill=colours[0])
    fig.text(bx + r * 0.55, cy + dy + 4, labels[1], cls="bold", fill=colours[1])
    return (ax, cy), (bx, cy)


def universe(fig: Fig, x, y, w, h, label="S", rx=8):
    fig.rect(x, y, w, h, rx=rx, fill="var(--soft)", stroke="var(--edge)", stroke_width="1.2")
    fig.text(x + 13, y + 16, label, cls="sm dim")


# ── misc drawing helpers ─────────────────────────────────────────────────────
def stacked_bars(fig: Fig, x0, ybase, bw, gap, rows, height_scale, colours,
                 labels=None, label_cls="sm dim"):
    """rows: list of per-bar segment lists (bottom→top). Returns bar centres."""
    centres = []
    for i, segs in enumerate(rows):
        x = x0 + i * (bw + gap)
        y = ybase
        for j, v in enumerate(segs):
            hgt = v * height_scale
            fig.rect(x, y - hgt, bw, hgt, rx=1.5, fill=colours[j], fill_opacity="0.8")
            y -= hgt
        centres.append(x + bw / 2)
        if labels:
            fig.text(x + bw / 2, ybase + 15, labels[i], cls=label_cls)
    return centres


# ── icons ────────────────────────────────────────────────────────────────────
# Small pictograms for the figures whose concept is *who does what to whom* —
# a regulator, an insurer, a policyholder, a claim, a car, a house. A picture
# of the parties and the arrows between them says in one glance what a box of
# prose never does. Each is centred on (cx, cy), `s` units tall, drawn in one
# series colour as a tinted fill with a solid outline.
def _ink(colour, opacity="0.18"):
    return dict(fill=colour, fill_opacity=opacity, stroke=colour, stroke_width="1.4",
                stroke_linejoin="round")


def person(fig: Fig, cx, cy, s=40, colour=BLUE):
    """Head and shoulders — a policyholder, a claimant, an actuary."""
    fig.circle(cx, cy - 0.3 * s, 0.18 * s, **_ink(colour))
    w, top, bot = 0.32 * s, cy - 0.04 * s, cy + 0.5 * s
    d = (f"M{_fmt(cx - w)},{_fmt(bot)} V{_fmt(top + 0.16 * s)} "
         f"Q{_fmt(cx - w)},{_fmt(top)} {_fmt(cx - 0.14 * s)},{_fmt(top)} "
         f"H{_fmt(cx + 0.14 * s)} Q{_fmt(cx + w)},{_fmt(top)} {_fmt(cx + w)},{_fmt(top + 0.16 * s)} "
         f"V{_fmt(bot)} Z")
    fig.path(d, cls="", **_ink(colour))


def building(fig: Fig, cx, cy, s=40, colour=BLUE):
    """A pediment on columns — a regulator, a court, a government."""
    hw = 0.5 * s
    fig.polygon([(cx - hw, cy - 0.2 * s), (cx, cy - 0.5 * s), (cx + hw, cy - 0.2 * s)],
                **_ink(colour))
    for k in range(4):
        x = cx - 0.36 * s + k * 0.24 * s
        fig.rect(x - 0.05 * s, cy - 0.14 * s, 0.1 * s, 0.46 * s, **_ink(colour))
    fig.rect(cx - hw, cy + 0.36 * s, s, 0.14 * s, **_ink(colour))


def tower(fig: Fig, cx, cy, s=40, colour=BLUE):
    """An office block — an insurer, a company, a reinsurer."""
    w = 0.56 * s
    fig.rect(cx - w / 2, cy - 0.5 * s, w, s, rx=2, **_ink(colour))
    for r in range(4):
        for c in range(2):
            fig.rect(cx - 0.17 * s + c * 0.22 * s, cy - 0.38 * s + r * 0.2 * s,
                     0.12 * s, 0.1 * s, fill=colour, fill_opacity="0.55")


def document(fig: Fig, cx, cy, s=40, colour=BLUE, lines=3):
    """A page with a folded corner — a policy, a return, a report, a statute."""
    w, h, fold = 0.72 * s, s, 0.2 * s
    x0, y0 = cx - w / 2, cy - h / 2
    fig.polygon([(x0, y0), (x0 + w - fold, y0), (x0 + w, y0 + fold), (x0 + w, y0 + h),
                 (x0, y0 + h)], **_ink(colour))
    fig.path(f"M{_fmt(x0 + w - fold)},{_fmt(y0)} V{_fmt(y0 + fold)} H{_fmt(x0 + w)}",
             cls="", fill="none", stroke=colour, stroke_width="1.2")
    for k in range(lines):
        y = y0 + 0.4 * h + k * 0.17 * h
        x_end = x0 + w - 0.16 * s - (0.14 * s if k == lines - 1 else 0)
        fig.line(x0 + 0.14 * s, y, x_end, y, cls="", stroke=colour, stroke_width="1.4",
                 stroke_linecap="round")


def house(fig: Fig, cx, cy, s=40, colour=BLUE):
    """A house — a homeowner's risk, a dwelling, property."""
    hw = 0.36 * s
    fig.polygon([(cx - hw, cy - 0.06 * s), (cx - hw, cy + 0.5 * s), (cx + hw, cy + 0.5 * s),
                 (cx + hw, cy - 0.06 * s), (cx, cy - 0.46 * s)], **_ink(colour))
    fig.rect(cx - 0.09 * s, cy + 0.18 * s, 0.18 * s, 0.32 * s, fill=colour, fill_opacity="0.55")


def car(fig: Fig, cx, cy, s=40, colour=BLUE):
    """A car, side on — an auto risk, a vehicle, a driver's exposure. `s` is its length."""
    L = s
    d = (f"M{_fmt(cx - 0.5 * L)},{_fmt(cy + 0.1 * L)} V{_fmt(cy - 0.04 * L)} "
         f"L{_fmt(cx - 0.3 * L)},{_fmt(cy - 0.08 * L)} L{_fmt(cx - 0.16 * L)},{_fmt(cy - 0.24 * L)} "
         f"H{_fmt(cx + 0.18 * L)} L{_fmt(cx + 0.32 * L)},{_fmt(cy - 0.08 * L)} "
         f"L{_fmt(cx + 0.5 * L)},{_fmt(cy - 0.02 * L)} V{_fmt(cy + 0.1 * L)} Z")
    fig.path(d, cls="", **_ink(colour))
    for x in (cx - 0.28 * L, cx + 0.28 * L):
        fig.circle(x, cy + 0.12 * L, 0.09 * L, fill="var(--surf)", stroke=colour,
                   stroke_width="1.6")


def coins(fig: Fig, cx, base_y, n=3, r=12, colour=AMBER):
    """A stack of `n` coins standing on `base_y` — premium, a payment, capital."""
    for k in range(n):
        y = base_y - 5 - k * 6
        fig.rect(cx - r, y - 3, 2 * r, 6, fill=colour, fill_opacity="0.25", stroke="none")
        fig.ellipse(cx, y + 3, r, 3.4, fill=colour, fill_opacity="0.25", stroke=colour,
                    stroke_width="1.2")
        fig.ellipse(cx, y - 3, r, 3.4, fill="var(--surf)", stroke=colour, stroke_width="1.2")
        fig.ellipse(cx, y - 3, r, 3.4, fill=colour, fill_opacity="0.3", stroke="none")


def scales(fig: Fig, cx, cy, s=40, colour=BLUE, tilt=0.0):
    """The scales of justice — a court, a ruling, a statute. `tilt` in [-1, 1] dips a pan."""
    hw = 0.46 * s
    dy = tilt * 0.12 * s
    fig.line(cx, cy - 0.42 * s, cx, cy + 0.4 * s, cls="", stroke=colour, stroke_width="1.8")
    fig.rect(cx - 0.22 * s, cy + 0.4 * s, 0.44 * s, 0.1 * s, rx=2, **_ink(colour))
    fig.line(cx - hw, cy - 0.3 * s + dy, cx + hw, cy - 0.3 * s - dy, cls="", stroke=colour,
             stroke_width="1.8", stroke_linecap="round")
    fig.circle(cx, cy - 0.44 * s, 0.05 * s, fill=colour)
    for side, dd in ((-1, dy), (1, -dy)):
        x, y = cx + side * hw, cy - 0.3 * s + dd
        fig.line(x, y, x - 0.16 * s, y + 0.3 * s, cls="", stroke=colour, stroke_width="1")
        fig.line(x, y, x + 0.16 * s, y + 0.3 * s, cls="", stroke=colour, stroke_width="1")
        fig.path(f"M{_fmt(x - 0.2 * s)},{_fmt(y + 0.3 * s)} "
                 f"Q{_fmt(x)},{_fmt(y + 0.44 * s)} {_fmt(x + 0.2 * s)},{_fmt(y + 0.3 * s)} Z",
                 cls="", **_ink(colour))


def shield(fig: Fig, cx, cy, s=40, colour=GREEN):
    """A shield — protection, a guarantee, cover."""
    hw = 0.4 * s
    d = (f"M{_fmt(cx)},{_fmt(cy - 0.5 * s)} L{_fmt(cx + hw)},{_fmt(cy - 0.36 * s)} "
         f"V{_fmt(cy - 0.02 * s)} Q{_fmt(cx + hw)},{_fmt(cy + 0.34 * s)} {_fmt(cx)},{_fmt(cy + 0.5 * s)} "
         f"Q{_fmt(cx - hw)},{_fmt(cy + 0.34 * s)} {_fmt(cx - hw)},{_fmt(cy - 0.02 * s)} "
         f"V{_fmt(cy - 0.36 * s)} Z")
    fig.path(d, cls="", **_ink(colour))


def cross(fig: Fig, cx, cy, s=40, colour=ROSE):
    """A medical cross — health care, injury, a benefit for treatment."""
    a, b = 0.5 * s, 0.17 * s
    pts = [(cx - b, cy - a), (cx + b, cy - a), (cx + b, cy - b), (cx + a, cy - b),
           (cx + a, cy + b), (cx + b, cy + b), (cx + b, cy + a), (cx - b, cy + a),
           (cx - b, cy + b), (cx - a, cy + b), (cx - a, cy - b), (cx - b, cy - b)]
    fig.polygon(pts, **_ink(colour))


def fmt_money(v: float) -> str:
    return f"{v:,.0f}"


__all__ = [
    "Fig", "Axes", "axes", "timeline", "cash_arrow", "brace", "venn2", "universe",
    "stacked_bars", "fmt_money", "INK", "GREY", "DIM", "BLUE", "AMBER", "GREEN", "ROSE", "VIOLET", "TEAL",
    "SERIES", "vcard", "vaxes", "VW", "VH", "BX0", "BY0", "BX1", "BY1",
    "BW", "BH", "BCX", "BCY", "OY", "MARGIN",
    "person", "building", "tower", "document", "house", "car", "coins", "scales",
    "shield", "cross",
]
