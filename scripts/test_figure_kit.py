#!/usr/bin/env python3
"""
test_figure_kit.py — tests for the concept-figure palette and theming.

Standard library `unittest` so CI needs no dependencies:

    python3 -m unittest discover -s scripts -p 'test_*.py' -v

The cases here are the two claims `figure_kit`'s docstring makes and that a
reader has no way to check by eye:

1. **The neutrals are the app's tokens.** They are transcribed out of
   `quiz/src/index.css`, so a drift there has to be a deliberate, matching edit
   here rather than something noticed in a screenshot months later.
2. **The palettes are legible.** Every series colour clears the WCAG 3:1 bar
   for a graphical object against *both* surfaces, and the two text greys clear
   4.5:1 against the surface they are drawn on.

Plus the structural rule that makes host theming work at all: `<defs>` and the
drawing both have to sit after the `:target` anchors — and the rule that a
concept figure is one picture and nothing else (docs/concept-figures.md): the
card carries no title or formula, and no figure carries a line of prose.
"""

from __future__ import annotations

import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import figure_kit as fk  # noqa: E402
from figure_registry import load_registry  # noqa: E402

REGISTRY = load_registry()

INDEX_CSS = Path(__file__).resolve().parents[1] / "quiz" / "src" / "index.css"


def luminance(hex_colour: str) -> float:
    h = hex_colour.lstrip("#")
    channels = [int(h[i : i + 2], 16) / 255 for i in (0, 2, 4)]
    linear = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in channels]
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]


def contrast(a: str, b: str) -> float:
    la, lb = luminance(a), luminance(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def palette(block: str) -> dict[str, str]:
    return dict(re.findall(r"(--[\w-]+):\s*(#[0-9a-fA-F]{6})", block))


LIGHT = palette(fk.LIGHT)
DARK = palette(fk.DARK)


def token_hexes() -> dict[str, tuple[str, str]]:
    """Read `index.css`'s achromatic tokens as (light, dark) hex pairs.

    The app's scheme is `0 0% L%` throughout, so a token is one lightness and
    converts to hex exactly — no approximation, which is what lets this be an
    equality assertion instead of a tolerance.
    """
    css = INDEX_CSS.read_text(encoding="utf-8")
    # `:root { … }` is the light scheme, `.dark { … }` the dark one. Both are
    # the first occurrence of each selector in the file.
    def block(selector: str) -> str:
        start = css.index(selector)
        return css[start : css.index("}", start)]

    def hexes(chunk: str) -> dict[str, str]:
        out = {}
        for name, lightness in re.findall(r"(--[\w-]+):\s*0 0% ([\d.]+)%", chunk):
            v = round(float(lightness) / 100 * 255)
            out[name] = f"#{v:02x}{v:02x}{v:02x}"
        return out

    light, dark = hexes(block(":root {")), hexes(block(".dark {"))
    return {name: (light[name], dark[name]) for name in light if name in dark}


# Which app token each figure variable is a transcription of. This map *is* the
# contract in `figure_kit`'s palette comment, written where a test can hold it.
MIRRORS = {
    "--surf": "--ground",
    "--edge": "--border",
    "--ink": "--foreground",
    "--dim": "--muted-foreground",
    "--grid": "--accent",
    "--soft": "--muted",
    "--axis": "--input",
    "--s1": "--foreground",
    "--s2": "--level-2",
    "--s3": "--level-1",
}


class PaletteMirrorsTheApp(unittest.TestCase):
    def test_every_neutral_matches_its_token(self):
        tokens = token_hexes()
        for figure_var, token in MIRRORS.items():
            with self.subTest(figure_var):
                self.assertIn(token, tokens, f"{token} is gone from index.css")
                light, dark = tokens[token]
                self.assertEqual(
                    LIGHT[figure_var],
                    light,
                    f"{figure_var} drifted from {token} (light). Update figure_kit "
                    f"and regenerate: python3 scripts/generate_concept_figures.py",
                )
                self.assertEqual(DARK[figure_var], dark, f"{figure_var} drifted from {token} (dark)")

    def test_both_palettes_define_the_same_variables(self):
        self.assertEqual(set(LIGHT), set(DARK))
        self.assertEqual(set(LIGHT), set(MIRRORS))


class ContrastHolds(unittest.TestCase):
    def test_series_colours_clear_3_to_1_on_both_surfaces(self):
        # 3:1 is the WCAG bar for a graphical object; these are strokes, fills
        # and chips, never body text.
        for scheme in (LIGHT, DARK):
            for ink in ("--s1", "--s2", "--s3"):
                with self.subTest(scheme=scheme["--surf"], ink=ink):
                    self.assertGreaterEqual(round(contrast(scheme[ink], scheme["--surf"]), 2), 3.0)

    def test_text_greys_clear_4_5_to_1(self):
        for scheme in (LIGHT, DARK):
            for ink in ("--ink", "--dim"):
                with self.subTest(scheme=scheme["--surf"], ink=ink):
                    self.assertGreaterEqual(round(contrast(scheme[ink], scheme["--surf"]), 2), 4.5)

    def test_the_card_edge_is_a_hairline_not_an_outline(self):
        # The app's rule (docs/style-guide.md §2.2): a border is a dim grey,
        # never the foreground. A figure that outlined itself in ink would read
        # as a boxed cut-out on the page.
        for scheme in (LIGHT, DARK):
            self.assertLess(contrast(scheme["--edge"], scheme["--surf"]), 3.0)


class HostCanNameTheTheme(unittest.TestCase):
    def setUp(self):
        fig = fk.Fig(w=100, h=60, alt="t")
        fig.arrow(10, 10, 90, 10)  # forces a <defs> marker
        self.svg = fig.svg()

    def test_carries_both_palettes_and_both_ways_to_choose(self):
        self.assertIn("@media (prefers-color-scheme: dark)", self.svg)
        self.assertIn("#light:target ~ *", self.svg)
        self.assertIn("#dark:target ~ *", self.svg)

    def test_defs_and_drawing_both_follow_the_anchors(self):
        # A sibling combinator only reaches forward, so anything that has to
        # see the chosen palette must be emitted after the anchors. `<defs>` is
        # the one that bites: a marker inherits from where it is defined.
        anchors = self.svg.index(fk.THEME_ANCHORS)
        self.assertIn("<defs>", self.svg)
        self.assertGreater(self.svg.index("<defs>"), anchors)
        self.assertGreater(self.svg.index('<g class="art">'), anchors)

    def test_the_card_surface_is_inside_the_themed_group(self):
        art = self.svg.index('<g class="art">')
        self.assertGreater(self.svg.index('class="card"'), art)


class AFigureIsOnlyAPicture(unittest.TestCase):
    """The card holds the picture and nothing else; the words live in the alt."""

    def test_the_card_carries_no_text_of_its_own(self):
        svg = fk.vcard(alt="t").svg()
        self.assertNotIn("<text", svg)

    def test_the_card_is_the_drawing_box_plus_its_margin(self):
        svg = fk.vcard().svg()
        m = fk.MARGIN
        self.assertIn(f'viewBox="0 {fk.BY0 - m} {fk.BX1 + m} {fk.BY1 - fk.BY0 + 2 * m}"',
                      svg)

    def test_no_figure_carries_a_line_of_prose(self):
        # A label is one to three words. Four or more, or a run long enough to
        # wrap on a phone, is a caption, a subtitle or a formula written out —
        # which belongs on the concept page, not in the picture. Mathematics is
        # held to length only: its symbols are not words.
        for spec in REGISTRY:
            for t in re.findall(r"<text[^>]*>(.*?)</text>", spec.build().svg(), re.S):
                t = re.sub(r"<[^>]+>", "", t).replace("\u2005", " ")
                with self.subTest(figure=spec.concept, text=t):
                    self.assertLess(len(re.findall(r"[A-Za-z]{2,}", t)), 4)
                    self.assertLess(len(t), 28)

    def test_no_figure_is_drawn_in_grey(self):
        # The figures are ink and ground only (docs/concept-figures.md): what a
        # grey or a tint used to separate is told by outline, hatching or a
        # dash. The card's own hairline is the one grey, and it is in the
        # stylesheet, not the drawing.
        grey = re.compile(r'var\(--(s2|s3|soft|dim|grid|axis)\)|opacity="|class="[^"]*\b(dim|grid|soft)\b')
        for spec in REGISTRY:
            svg = spec.build().svg()
            drawing = svg[svg.index('<g class="art">'):]
            with self.subTest(figure=spec.concept):
                self.assertIsNone(grey.search(drawing), grey.search(drawing) and grey.search(drawing).group(0))

class AFigurePlaysIn(unittest.TestCase):
    """A concept figure builds itself up and holds (docs/concept-figures.md,
    "Motion"). What must stay true is that the finished picture is the plain
    SVG: a renderer that runs no animation, and a reader who asked for less
    motion, see the whole figure."""

    def setUp(self):
        self.fig = fk.Fig(w=100, h=60, animate=True)
        self.fig.rect(10, 20, 10, 30, fill=fk.INK)
        self.fig.line(0, 50, 100, 50, cls="", stroke=fk.INK)
        self.fig.text(50, 10, "x")
        self.svg = self.fig.svg()

    def test_a_plain_fig_is_still(self):
        fig = fk.Fig(w=100, h=60)
        fig.rect(10, 20, 10, 30, fill=fk.INK)
        self.assertNotIn("animation", fig.svg())
        self.assertIsNone(re.search(r'class="a[A-Z]"', fig.svg()))

    def test_motion_is_only_for_a_reader_who_has_not_asked_for_less(self):
        css = self.svg[self.svg.index("<style>"):self.svg.index("</style>")]
        gate = css.index("@media (prefers-reduced-motion: no-preference)")
        self.assertGreater(css.index("animation"), gate)
        self.assertGreater(css.index("@keyframes"), gate)

    def test_every_piece_ends_as_it_was_drawn(self):
        # Each animation holds its start through the delay and ends on the
        # element's own attributes. `forwards` or `both` would mean the picture
        # depends on the animation having run.
        self.assertIn("backwards", fk.MOTION_STYLE)
        self.assertNotIn("forwards", fk.MOTION_STYLE)
        self.assertNotIn(" both", fk.MOTION_STYLE)
        self.assertNotIn("infinite", fk.MOTION_STYLE)

    def test_pieces_play_in_the_order_they_were_drawn(self):
        delays = [float(d) for d in re.findall(r'--d:([\d.]+)s', self.svg)]
        self.assertEqual(len(delays), 3)
        self.assertEqual(delays, sorted(delays))
        self.assertEqual(re.findall(r'<g class="a(\w)"', self.svg), ["U", "D", "F"])

    def test_the_last_piece_starts_inside_the_span(self):
        for spec in REGISTRY:
            delays = [float(d) for d in re.findall(r'--d:([\d.]+)s', spec.build().svg())]
            with self.subTest(figure=spec.concept):
                self.assertTrue(delays)
                self.assertLessEqual(max(delays), fk.MOTION_START + fk.MOTION_STORY_SPAN + 1.6)

    def test_what_a_piece_is_decides_how_it_plays_in(self):
        ink = fk.INK
        cases = {
            f'<rect x="0" y="0" width="10" height="40" fill="{ink}"/>': "U",
            f'<rect x="0" y="0" width="90" height="10" fill="{ink}"/>': "R",
            f'<rect x="0" y="0" width="10" height="40" fill="none" stroke="{ink}"/>': "D",
            f'<rect x="0" y="0" width="10" height="40" fill="none" stroke="{ink}" stroke-dasharray="4 3"/>': "F",
            '<rect x="0" y="0" width="10" height="40" fill="var(--surf)"/>': "F",
            f'<circle cx="0" cy="0" r="5" fill="{ink}"/>': "P",
            f'<polygon points="0,0 5,5 0,5" fill="{ink}"/>': "W",
            f'<line x1="0" y1="0" x2="9" y2="0" stroke="{ink}"/>': "D",
            f'<line x1="0" y1="0" x2="9" y2="0" stroke="{ink}" marker-end="url(#a)"/>': "A",
            '<text x="0" y="0">x</text>': "F",
        }
        for part, kind in cases.items():
            with self.subTest(part=part):
                self.assertEqual(fk.infer_motion(part)[0], kind)

    def test_a_group_of_the_builders_own_is_left_whole(self):
        fig = fk.Fig(w=100, h=60, animate=True)
        fig.raw('<g clip-path="url(#c)">')
        fig.rect(10, 20, 10, 30, fill=fk.INK)
        fig.raw("</g>")
        self.assertIn('<g clip-path="url(#c)">\n    <g class="aU"', fig.svg())

    def test_every_figure_is_still_well_formed(self):
        from xml.dom import minidom
        for spec in REGISTRY:
            with self.subTest(figure=spec.concept):
                minidom.parseString(spec.build().svg())


if __name__ == "__main__":
    unittest.main()
