"""Tests for cia_extract.py — the CIA's papers and sample solutions → question files.

Run: python3 -m unittest scripts.test_cia_extract   (or discover -s scripts)

The pure parts only: reading a paper's markdown into questions and parts, the
solutions into per-part answers, and a workbook's cells into what Excel shows.
Nothing here opens a PDF or a workbook file.
"""

from __future__ import annotations

import datetime
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import cia_extract as ce  # noqa: E402


class TabKeyTest(unittest.TestCase):
    def test_english_french_and_short_names_meet(self):
        self.assertEqual(ce.tab_key("F1PC Q5a"), "Q5a")
        self.assertEqual(ce.tab_key("F1IARD Q5a"), "Q5a")
        self.assertEqual(ce.tab_key("F1Q5d"), "Q5d")

    def test_a_data_tab_keeps_its_word(self):
        self.assertEqual(ce.tab_key("F1PC Q7 data"), "Q7 data")

    def test_a_tab_naming_no_question_has_no_key(self):
        self.assertIsNone(ce.tab_key("Instructions"))


class ExcelDisplayTest(unittest.TestCase):
    def test_number_formats(self):
        self.assertEqual(ce.excel_display(0.0475, "0.00%"), "4.75%")
        self.assertEqual(ce.excel_display(1234567.4, "#,##0"), "1,234,567")
        self.assertEqual(ce.excel_display(-2500, "$#,##0"), "-$2,500")
        self.assertEqual(ce.excel_display(2500.5, "$#,##0.00"), "$2,500.50")

    def test_general(self):
        self.assertEqual(ce.excel_display(3.0), "3")
        self.assertEqual(ce.excel_display(0.04742587318), "0.04742587318")
        self.assertEqual(ce.excel_display(None), "")
        self.assertEqual(ce.excel_display(True), "TRUE")
        self.assertEqual(ce.excel_display(datetime.datetime(2025, 10, 1)), "2025-10-01")

    def test_text_is_one_line(self):
        self.assertEqual(ce.excel_display("Claim\ncounts "), "Claim counts")


class JoiningTest(unittest.TestCase):
    def test_runs_on_in_lower_case(self):
        self.assertTrue(ce._runs_on("losses for the", "next year"))
        self.assertFalse(ce._runs_on("The end.", "next year"))

    def test_a_capital_continues_only_across_a_page(self):
        self.assertFalse(ce._runs_on("located in location", "A and built"))
        self.assertTrue(ce._runs_on("located in location", "A and built", across_page=True))

    def test_a_question_heading_never_continues(self):
        self.assertFalse(ce._runs_on("the deductible", "Question 8", across_page=True))
        self.assertFalse(ce._runs_on("the deductible", "F1PC Question 8 (7 points)", across_page=True))

    def test_a_wrapped_first_cell_is_joined(self):
        md = ("| Location | Coefficient |\n|---|---|\n"
              "| B: area with no hailstorms in the past 20 | -0.10 |\n| years |  |")
        self.assertIn("| B: area with no hailstorms in the past 20 years | -0.10 |", ce.merge_wrapped_rows(md))
        self.assertNotIn("| years |", ce.merge_wrapped_rows(md))

    def test_a_label_row_is_not_joined(self):
        md = "| Year | Losses |\n|---|---|\n| 2024 | 100 |\n| Total |  |"
        self.assertEqual(ce.merge_wrapped_rows(md), md)


PAPER = """F1PC Question 1 (5 points)

The company writes auto.

(a) (2 points) Calculate the premium. Please use the “F1PC Q1a” tab in the Excel sheet to provide your answer.

The CRO then asks for more.

(b) (3 points) Answer both:

i. (2 points) Describe two reasons.

ii.
(1 point) Recommend one.

F1PC Question 2 (1 point)

Stem two.

(a) (1 point) Calculate the indicated premium for a house located in location

A and built with material E."""


class SplitPaperTest(unittest.TestCase):
    def setUp(self):
        self.questions = ce.split_paper(PAPER)

    def test_questions_and_parts(self):
        self.assertEqual([(q.num, q.points) for q in self.questions], [(1, 5.0), (2, 1.0)])
        self.assertEqual([(p.label, p.points) for p in self.questions[0].parts], [("a", 2.0), ("b", 3.0)])
        self.assertEqual(self.questions[0].stem, "The company writes auto.")

    def test_a_paragraph_after_a_part_sets_up_the_next(self):
        a, b = self.questions[0].parts
        self.assertNotIn("The CRO", a.prompt)
        self.assertTrue(b.prompt.startswith("The CRO then asks for more."))

    def test_sub_parts_are_marked_and_kept_with_their_part(self):
        b = self.questions[0].parts[1]
        self.assertIn("**i.** (2 points) Describe two reasons.", b.prompt)
        self.assertIn("**ii.** (1 point) Recommend one.", b.prompt)

    def test_a_broken_sentence_is_one_paragraph(self):
        a = self.questions[1].parts[0]
        self.assertIn("located in location A and built with material E.", a.prompt)


SOLUTIONS = """Question 1

Reminder: Some answers may contain inaccurate calculations or content. … dans leur langue originale.

(a)

No solutions deemed sufficient were available. / Aucune solution jugée suffisante n’était disponible.

(b)

(i)

Two reasons.

(ii)

1.
First one.

Question 2

(a)

Please see the “F1PC Q2a” tab in the Excel answer sheet."""


class SplitSolutionsTest(unittest.TestCase):
    def setUp(self):
        self.sols = ce.split_solutions(SOLUTIONS)

    def test_parts_by_question(self):
        self.assertEqual(sorted(self.sols), [1, 2])
        self.assertEqual(sorted(self.sols[1]), ["a", "b"])

    def test_no_solution_is_said_once_in_english(self):
        self.assertEqual(self.sols[1]["a"], ce.NO_SOLUTION)

    def test_the_reminder_is_left_out(self):
        self.assertNotIn("Reminder", "".join(self.sols[1].values()))

    def test_sub_parts_and_list_items(self):
        b = self.sols[1]["b"]
        self.assertIn("**(i)**", b)
        self.assertIn("**(ii)**", b)
        self.assertIn("1. First one.", b)

    def test_a_tab_reference_survives_for_filling(self):
        self.assertTrue(ce.SEE_TAB_RE.search(self.sols[2]["a"]))


class CellsTest(unittest.TestCase):
    def test_blocks_split_on_gaps(self):
        cells = {(1, 1): "Year", (1, 2): "Losses", (2, 1): "2024", (2, 2): "100",
                 (10, 1): "Note", (10, 2): "x"}
        blocks = ce._components(cells)
        self.assertEqual(len(blocks), 2)

    def test_a_table_renders_as_gfm(self):
        cells = {(1, 1): "Year", (1, 2): "Losses", (2, 1): "2024", (2, 2): "100"}
        self.assertEqual(ce.render_cells(cells), "| Year | Losses |\n|---|---|\n| 2024 | 100 |")


if __name__ == "__main__":
    unittest.main()
