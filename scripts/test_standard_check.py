"""The concept-page comparison (.claude/skills/actuarial-concept-definitions/standard_check.py)."""
import importlib.util
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / ".claude/skills/actuarial-concept-definitions/standard_check.py"
spec = importlib.util.spec_from_file_location("standard_check", SCRIPT)
SC = importlib.util.module_from_spec(spec)
spec.loader.exec_module(SC)


def kinds(text):
    diff, _, _ = SC.differences(text)
    return {k for k, v in diff.items() if v}


EXAMPLE = "> [!example]- What is it? {Example}\n> - It is 2."


class Differences(unittest.TestCase):
    def test_a_page_in_the_standard_differs_in_nothing(self):
        page = f"---\nverification:\n  status: verified\n---\n\nA **Mean** is a number.\n\n> $$m = 2$$\n\n{EXAMPLE}"
        self.assertEqual(kinds(page), set())

    def test_a_formula_says_what_it_gives(self):
        self.assertEqual(kinds(f"> $$\\frac{{a}}{{b}}$$\n\n{EXAMPLE}"), {"unnamed"})
        for tex in (r"a \le b", r"X_n \xrightarrow{p} c", r"T \in S"):
            self.assertEqual(kinds(f"> $${tex}$$\n\n{EXAMPLE}"), set(), tex)
        # \left and \infty are not relations.
        self.assertEqual(kinds(f"> $$\\left(\\infty\\right)$$\n\n{EXAMPLE}"), {"unnamed"})

    def test_two_formulas_in_one_box(self):
        self.assertEqual(kinds(f"> $$a = 1 \\qquad b = 2$$\n\n{EXAMPLE}"), {"two-in-a-box"})
        aligned = "> $$\n> \\begin{aligned}\n> & a = 1 \\\\\n> & \\qquad + b\n> \\end{aligned}\n> $$"
        self.assertEqual(kinds(f"{aligned}\n\n{EXAMPLE}"), set())

    def test_a_formula_has_an_example_in_its_own_part(self):
        self.assertEqual(kinds(f"> $$a = 1$$\n\n## Case\n\n{EXAMPLE}"), {"main-no-ex"})
        self.assertEqual(kinds(f"{EXAMPLE}\n\n## Case\n\n> $$a = 1$$"), {"sec-no-ex"})

    def test_a_setup_keeps_its_working_in_an_answer_box(self):
        setup = "> " + "word " * 25
        self.assertEqual(kinds(f"> [!example]- What is it? {{Example}}\n{setup}\n>\n> - It is 2."), {"no-answer-box"})
        boxed = f"> [!example]- What is it? {{Example}}\n{setup}\n>\n> > [!answer]-\n> > - It is 2."
        self.assertEqual(kinds(boxed), set())

    def test_a_long_paragraph_counts_a_formula_as_one_word(self):
        self.assertEqual(kinds("word " * 101), {"long-para"})
        self.assertEqual(kinds("word " * 90 + "$" + "a + " * 30 + "a$"), set())

    def test_conditions_are_counted(self):
        _, boxes, stated = SC.differences("> $$a = 1 \\quad \\text{if } b > 0$$\n\n> $$a = 2$$")
        self.assertEqual((boxes, stated), (2, 1))


if __name__ == "__main__":
    unittest.main()
