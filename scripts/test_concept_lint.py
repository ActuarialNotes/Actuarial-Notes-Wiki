"""Tests for scripts/concept_lint.py — the concept-page shape lint.

Run: python3 -m unittest scripts.test_concept_lint  (or discover -s scripts)
"""

from __future__ import annotations

import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import concept_lint as cl  # noqa: E402

FRONT = """---
aliases:
  - Perm
verification:
  status: unverified
---
"""

GOOD = FRONT + """
![[Media/Figures/Permutation.svg|340]]

A **Permutation** is an ordered arrangement of distinct objects. The number of them, ${}_{n}P_{k}$, is

> $${}_{n}P_{k} = \\frac{n!}{(n-k)!}$$

- $k \\le n$.

> [!idea] The idea
> Order is what separates a permutation from a combination.

> [!example]- In a race with 10 runners, how many ways are there to award three medals? {Example}
> - ${}_{10}P_{3} = 720$.

> [!example]- How many ways are there to award them? {Example}
> The race has 10 runners, and the gold, silver and bronze medals go to three different runners, one each, in the order they finish the race, with no ties allowed at all.
>
> > [!answer]-
> > - $720$.

## Arrangements around a circle

> [!trap] Rotations are the same arrangement
> Divide by $n$.
"""


def lint(text: str, name: str = "Concepts/Permutation.md", figures: tuple[str, ...] = ("Permutation",)):
    with tempfile.TemporaryDirectory() as root:
        os.makedirs(os.path.join(root, "Media", "Figures"))
        for f in figures:
            open(os.path.join(root, "Media", "Figures", f"{f}.svg"), "w").close()
        report = cl.Report()
        cl.lint_text(name, text, report, root)
        return report


def codes(report: cl.Report, severity: str | None = None) -> list[str]:
    return [f.code for f in report.items if severity is None or f.severity == severity]


class ConceptLintTest(unittest.TestCase):
    def test_good_page_passes(self):
        self.assertEqual(codes(lint(GOOD)), [])

    def test_page_without_figure_file_may_open_on_the_definition(self):
        text = GOOD.replace("![[Media/Figures/Permutation.svg|340]]\n", "")
        self.assertEqual(codes(lint(text, figures=())), [])

    def test_missing_figure_embed(self):
        text = GOOD.replace("![[Media/Figures/Permutation.svg|340]]\n", "")
        self.assertEqual(codes(lint(text), "error"), ["figure-missing"])

    def test_figure_below_the_definition(self):
        text = GOOD.replace("![[Media/Figures/Permutation.svg|340]]\n", "").replace(
            "- $k \\le n$.\n", "- $k \\le n$.\n\n![[Media/Figures/Permutation.svg|340]]\n")
        self.assertEqual(codes(lint(text), "error"), ["figure-first"])

    def test_figure_that_does_not_exist(self):
        self.assertIn("figure-first", codes(lint(GOOD, figures=())))

    def test_extra_frontmatter_key_and_order(self):
        text = GOOD.replace("aliases:", "tags: [a]\naliases:")
        self.assertEqual(codes(lint(text), "error"), ["frontmatter"])
        text = GOOD.replace("aliases:\n  - Perm\nverification:\n  status: unverified\n",
                            "verification:\n  status: unverified\naliases:\n  - Perm\n")
        self.assertEqual(codes(lint(text), "error"), ["frontmatter"])

    def test_opening_must_be_the_definition(self):
        text = GOOD.replace("A **Permutation** is", "> [!note] Hi\n\nA **Permutation** is")
        self.assertEqual(codes(lint(text), "error"), ["opening"])

    def test_definition_needs_a_bold_term(self):
        text = GOOD.replace("A **Permutation** is", "A Permutation is")
        self.assertEqual(codes(lint(text), "error"), ["definition"])

    def test_definition_term_against_title_and_alias(self):
        self.assertEqual(codes(lint(GOOD.replace("**Permutation**", "**Perm**"))), [])
        self.assertEqual(codes(lint(GOOD.replace("**Permutation**", "**Arrangement**"))), ["definition-term"])

    def test_title_heading(self):
        text = GOOD.replace("## Arrangements", "# Arrangements")
        self.assertEqual(codes(lint(text), "error"), ["title-heading"])

    def test_retired_parts(self):
        for extra in ("## Try it\n\nText.", "> [!warning]- Exam traps\n> - Slip.",
                      "> [!info]- How it appears on the exam\n> - Often."):
            with self.subTest(extra=extra):
                self.assertIn("retired", codes(lint(GOOD + "\n" + extra + "\n"), "error"))

    def test_example_must_be_folded_and_tagged(self):
        self.assertEqual(codes(lint(GOOD.replace("[!example]- In a race", "[!example] In a race")), "error"),
                         ["example-form"])
        self.assertEqual(codes(lint(GOOD.replace("three medals? {Example}", "three medals?")), "error"),
                         ["example-form"])

    def test_example_title_is_a_question(self):
        text = GOOD.replace("award three medals? {Example}", "Awarding medals {Example}")
        self.assertEqual(codes(lint(text)), ["example-question"])

    def test_long_example_must_be_split(self):
        long_q = " ".join(["word"] * 30) + "?"
        text = GOOD.replace("In a race with 10 runners, how many ways are there to award three medals?", long_q)
        self.assertEqual(codes(lint(text)), ["long-example"])
        # The split one in GOOD has a short title and a nested answer: no finding.

    def test_idea_rules(self):
        self.assertEqual(codes(lint(GOOD.replace("[!idea] The idea", "[!idea] Big idea")), "error"), ["idea"])
        self.assertEqual(codes(lint(GOOD.replace("[!idea] The idea", "[!idea]- The idea")), "error"), ["idea"])
        two = GOOD.replace("> Order is what separates a permutation from a combination.",
                           "> Order matters. Replacement matters too.")
        self.assertEqual(codes(lint(two)), ["idea-length"])
        second = GOOD + "\n> [!idea] The idea\n> Again.\n"
        self.assertEqual(codes(lint(second), "error"), ["idea"])

    def test_trap_rules(self):
        self.assertEqual(codes(lint(GOOD.replace("[!trap] Rotations", "[!trap]- Rotations")), "error"), ["trap"])
        self.assertEqual(codes(lint(GOOD + "\n> [!trap] Another\n> Slip.\n"), "error"), ["trap"])

    def test_table_in_bullet(self):
        text = GOOD.replace("> - ${}_{10}P_{3} = 720$.", "> - | a | b |")
        self.assertEqual(codes(lint(text), "error"), ["table-in-bullet"])

    def test_unboxed_formula(self):
        text = GOOD.replace("- $k \\le n$.\n", "- $k \\le n$.\n\n$$x = 1$$\n")
        self.assertEqual(codes(lint(text)), ["unboxed-formula"])

    def test_credential_marker_is_not_the_opening(self):
        text = GOOD.replace("A **Permutation** is", "%%credential-path ACAS%%\n\nA **Permutation** is")
        self.assertEqual(codes(lint(text)), [])

    def test_old_shape(self):
        self.assertTrue(cl.old_shape({"figure-first"}))
        self.assertFalse(cl.old_shape({"long-example", "definition-term"}))


if __name__ == "__main__":
    unittest.main()
