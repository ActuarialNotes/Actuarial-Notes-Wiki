"""Tests for cia_extract.py — the CIA's papers and sample solutions → question files.

Run: python3 -m unittest scripts.test_cia_extract   (or discover -s scripts)

The pure parts only: reading a paper's markdown into questions and parts, the
solutions into per-part answers, and a workbook's cells into what Excel shows.
Nothing here opens a PDF or a workbook file.
"""

from __future__ import annotations

import datetime
import importlib.util
import json
import re
import sys
import unittest
import unittest.mock
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import cia_extract as ce  # noqa: E402


class TabKeyTest(unittest.TestCase):
    def test_a_half_is_rounded_as_excel_rounds_it(self):
        self.assertEqual(ce.excel_display(7731790.5, '"$"#,##0'), "$7,731,791")
        self.assertEqual(ce.excel_display(476.5, '"$"#,##0'), "$477")
        self.assertEqual(ce.excel_display(-476.5, '"$"#,##0'), "-$477")
        self.assertEqual(ce.excel_display(1.005, "0.00"), "1.01")
        self.assertEqual(ce.excel_display(0.125, "0%"), "13%")
        self.assertEqual(ce.excel_display(2.4, "#,##0"), "2")
        self.assertEqual(ce.excel_display(3.6e30, "#,##0.00"), f"{36 * 10 ** 29:,}.00")

    def test_a_blank_as_wide_as_a_dollar_sign_is_not_one(self):
        self.assertEqual(ce.excel_display(0.51, r'_("$"* #,##0.00_)'), "$0.51")
        self.assertEqual(ce.excel_display(0.51, r"_-* #,##0.00\ _$_-;\-* #,##0.00\ _$_-"), "0.51")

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


class TranslationTest(unittest.TestCase):
    FR = "Le taux est de 0,03 et la prime est de 2 400 $ pour les assurés dans cette région."
    EN = "The rate is 0,03 and the premium is 2 400 $ for the insureds in this area."

    def entry(self, **kw):
        return {"source_sha256": ce.text_hash(self.FR), "reviewed": False, "en": self.EN} | kw

    def test_french_is_told_from_english(self):
        self.assertTrue(ce.is_french(self.FR))
        self.assertFalse(ce.is_french(self.EN))
        self.assertFalse(ce.is_french("Le"))

    def test_figures_must_survive(self):
        self.assertTrue(ce.same_figures(self.FR, self.EN))
        self.assertFalse(ce.same_figures(self.FR, self.EN.replace("0,03", "0.03")))

    def test_english_first_the_french_folded(self):
        warnings: list[str] = []
        out = ce.with_translation(self.FR, self.entry(), "q1a", warnings)
        self.assertEqual(warnings, [])
        self.assertTrue(out.startswith("*English translation by Actuarial Notes (not yet checked"))
        self.assertIn(self.EN, out)
        self.assertIn("> [!quote]- Original answer (French)\n>\n> " + self.FR, out)

    def test_a_stale_or_changed_translation_is_left_out(self):
        for entry in (self.entry(source_sha256="0" * 64), self.entry(en=self.EN.replace("0,03", "0,3"))):
            warnings: list[str] = []
            self.assertEqual(ce.with_translation(self.FR, entry, "q1a", warnings), self.FR)
            self.assertEqual(len(warnings), 1)

    def test_a_recorded_decimal_comma_may_become_a_point(self):
        en = self.EN.replace("0,03", "0.03")
        warnings: list[str] = []
        out = ce.with_translation(self.FR, self.entry(en=en, decimals={"0,03": "0.03"}), "q1a", warnings)
        self.assertEqual(warnings, [])
        self.assertIn(en, out)
        self.assertIn(self.FR, out)
        # Only the mark may differ: a changed figure is still refused.
        for changed in ("0.3", "0.04"):
            entry = self.entry(en=self.EN.replace("0,03", changed), decimals={"0,03": changed})
            self.assertEqual(ce.with_translation(self.FR, entry, "q1a", []), self.FR)

    def test_english_is_left_alone(self):
        self.assertEqual(ce.with_translation(self.EN, None, "q1a", []), self.EN)


class ErrorsNoteTest(unittest.TestCase):
    ANSWER = "Indicated rate change = 103.86%"

    def entry(self, **kw):
        return {"source_sha256": ce.text_hash(self.ANSWER), "reviewed": False,
                "errors": ["The trend factor is wrong."]} | kw

    def test_the_note_is_a_warning_callout(self):
        note = ce.errors_note(self.entry(), self.ANSWER, "q5c", [])
        self.assertTrue(note.startswith("> [!warning] Errors in this answer\n"))
        self.assertIn("not yet checked by a person", note)
        self.assertIn("> - The trend factor is wrong.", note)
        self.assertIn("(checked by a person)", ce.errors_note(self.entry(reviewed=True), self.ANSWER, "q5c", []))

    def test_a_note_about_another_answer_is_left_out(self):
        warnings: list[str] = []
        self.assertIsNone(ce.errors_note(self.entry(), self.ANSWER + " (edited)", "q5c", warnings))
        self.assertEqual(len(warnings), 1)
        self.assertIsNone(ce.errors_note(None, self.ANSWER, "q5c", []))
        self.assertIsNone(ce.errors_note(self.entry(errors=[]), self.ANSWER, "q5c", []))

    def test_the_note_follows_the_answer_a_student_reads(self):
        note = ce.errors_note(self.entry(), self.ANSWER, "q5c", [])
        self.assertEqual(ce.with_translation(self.ANSWER, None, "q5c", [], note), f"{self.ANSWER}\n\n{note}")
        fr, en = TranslationTest.FR, TranslationTest.EN
        out = ce.with_translation(fr, {"source_sha256": ce.text_hash(fr), "en": en}, "q5c", [], note)
        self.assertLess(out.index(en), out.index(note))
        self.assertLess(out.index(note), out.index("Original answer (French)"))


class CellsTest(unittest.TestCase):
    def test_a_long_heading_stays_with_its_column(self):
        head = "Reported claims + loss adjustment expenses (LAE)"
        cells = {(1, 1): "Year", (1, 2): head, (2, 1): "2019", (2, 2): "$181,382,000"}
        self.assertIn(f"| Year | {head} |", ce.render_cells(cells))
        note = "Assuming the ULAE ratio of 10% is determined on losses including ALAE"
        out = ce.render_cells({(1, 1): "Total", (1, 2): "5", (1, 3): note})
        self.assertTrue(out.endswith(note))
        self.assertNotIn(f"| {note}", out)

    def test_figures_set_far_from_their_labels_join_them(self):
        # Q8c's "Other relevant information": labels in C, figures in G, the
        # last label long enough to read as a note.
        ulae = "Unallocated loss adjustment expenses (as a % of ground-up losses)"
        cells = {(60, 3): "Other relevant information", (61, 3): "Expenses (as a % of the premium)",
                 (61, 7): "15%", (62, 3): "Profit and contingencies factor", (62, 7): "5%",
                 (63, 3): ulae, (63, 7): "5%"}
        self.assertEqual(ce.render_cells(cells).splitlines()[-1], f"| {ulae} | 5% |")
        # A lone year beside another is no label and value.
        self.assertEqual(len(ce._components({(1, 1): "2022", (1, 5): "2023"})), 2)

    def test_dollars_are_money(self):
        self.assertEqual(ce.money("between $1,000,000 and $2,000,000 or \\$5"),
                         "between \\$1,000,000 and \\$2,000,000 or \\$5")

    def test_blocks_split_on_gaps(self):
        cells = {(1, 1): "Year", (1, 2): "Losses", (2, 1): "2024", (2, 2): "100",
                 (10, 1): "Note", (10, 2): "x"}
        blocks = ce._components(cells)
        self.assertEqual(len(blocks), 2)

    def test_a_table_renders_as_gfm(self):
        cells = {(1, 1): "Year", (1, 2): "Losses", (2, 1): "2024", (2, 2): "100"}
        self.assertEqual(ce.render_cells(cells), "| Year | Losses |\n|---|---|\n| 2024 | 100 |")


def block(kind, md, marker="", x0=0, **kw):
    import fsa_layout as L
    return L.Block(kind, md, 0, x0, 0, marker=marker, **kw)


class TestLayoutReader(unittest.TestCase):
    def test_tab_names(self):
        for name, key in {"F3GB Q1.b.i.": "Q1bi", "F3AIR 10.b": "Q10b", "F3PC Q5(a)(ii)": "Q5aii", "Q8 40.00": "Q8 40.00",
                          "CQ1a": "Q1a", "LTQ1 Valuation 2": "Q1 valuation 2", "F2PC Q1-Q6 data": "Q1-Q6 data",
                          "F2PC Q2 biii": "Q2biii", "Instructions": None}.items():
            self.assertEqual(ce.tab_key(name), key, name)

    def test_shared_tab_covers_its_run(self):
        self.assertTrue(ce.key_covers("Q1-Q6 data", 4))
        self.assertFalse(ce.key_covers("Q1-Q6 data", 7))
        self.assertFalse(ce.key_covers("Q1a", 10))

    def paper(self):
        return [
            block("text", "F3XX Question 1 (6 points)"),
            block("text", "An insurer has a plan."),
            block("text", "(2 points) The tab shows prices.", "(a)"),
            block("text", "Calculate the volatility."),
            block("text", "You now choose a hedge."),
            block("text", "Perform the tasks:", "(b)"),
            block("text", "(1 point) Describe it.", "(i)"),
            block("text", "(3 points) Explain it.", "(ii)"),
            block("text", "Question 2 (4 points)"),
            block("text", "The stem of question 1 also applies to question 2."),
            block("text", "(4 points) Explain. Please use the textbox.", "(a)"),
        ]

    def test_parts_points_and_the_next_parts_setup(self):
        q1, q2 = ce.split_layout_paper(self.paper(), [])
        self.assertEqual([(p.label, p.points) for p in q1.parts], [("a", 2.0), ("b", 4.0)])
        # a part that has only set the scene keeps the ask after it; what follows sets up part b
        self.assertEqual(q1.parts[0].prompt, "The tab shows prices.\n\nCalculate the volatility.")
        self.assertTrue(q1.parts[1].prompt.startswith("You now choose a hedge."))
        self.assertIn("**(ii)** (3 points)", q1.parts[1].prompt)
        self.assertEqual(q2.stem, "An insurer has a plan.")

    def test_one_line_for_a_question_nobody_answered(self):
        paper = ce.split_layout_paper(self.paper(), [])
        none = block("text", "No solutions deemed sufficient were available. / Aucune solution jugée suffisante n’était disponible.")
        got = ce.split_layout_solutions([block("text", "Question 1"), none, block("text", "Question 2"),
                                        block("text", "Because.", "(a)")], paper, [])
        self.assertEqual(got[1], {"a": ce.NO_SOLUTION, "b": ce.NO_SOLUTION})
        self.assertEqual(got[2], {"a": "Because."})

    def test_letters_set_apart(self):
        self.assertEqual([(b.marker, b.md) for b in ce._set_apart(block("line", "(ii)(0.5 points) Calculate."), None)],
                         [("(ii)", "(0.5 points) Calculate.")])
        table = "| (c) | (1 point) | Calculate it. |\n|---|---|---|\n| (d) | (1 point) | Suggest one. |"
        self.assertEqual([(b.marker, b.md) for b in ce._set_apart(block("table", table), None)],
                         [("(c)", "(1 point) Calculate it."), ("(d)", "(1 point) Suggest one.")])

    def test_first_row_out_of_the_heading(self):
        md = "| Month 1 | Price 57.2 |\n|---|---|\n| 2 | 44.9 |\n| 3 | 43.8 |"
        self.assertEqual(ce._set_apart(block("table", md), None)[0].md,
                         "| Month | Price |\n|---|---|\n| 1 | 57.2 |\n| 2 | 44.9 |\n| 3 | 43.8 |")
        years = "| Year 1 | Year 2 |\n|---|---|\n| 100 | 200 |\n| 101 | 201 |"
        self.assertEqual(ce._set_apart(block("table", years), None)[0].md, years)

    def test_triangles_side_by_side_are_tables_of_their_own(self):
        cells = {(r, c): str(r * c) for r in range(1, 5) for c in [*range(1, 9), *range(10, 18)]}
        self.assertEqual(len(ce._components(cells)), 2)

    def test_a_long_table_says_what_it_leaves_out(self):
        md = "\n".join(["| a |", "|---|"] + [f"| {n} |" for n in range(1000)])
        self.assertIn("The first 10 of the 1,000 rows", ce.cut_long(md))
        self.assertLess(len(ce.cut_long(md).split("\n")), 20)


class LongTableTest(unittest.TestCase):
    """F1ILA June 2025 Q7(c), F3ILA April 2025 Q4: the answer marker sits beside row 22 of the data."""

    def sheet(self, rows, title):
        import openpyxl
        ws = openpyxl.Workbook().active
        ws.cell(1, 5, title)
        ws.cell(2, 1, "Scenario")
        ws.cell(2, 2, "Present value")
        for i in range(rows):
            ws.cell(3 + i, 1, i + 1)
            ws.cell(3 + i, 2, 1000 + i)
        ws.cell(24, 6, "Provide your answer in this yellow section")
        return ws

    def test_a_long_table_says_it_is_an_extract(self):
        ws = self.sheet(1000, "Question 7 (3 points)")
        self.assertIsNotNone(ce.sheet_split(ws)[1])
        block = ce.exhibit_blocks(ws, "Scenario")[0]
        self.assertIn("*The first 10 of the 1,000 rows on the CIA's worksheet.*", block)
        self.assertNotIn("Question 7", block)

    def test_a_short_run_past_the_marker_is_an_answer(self):
        block = ce.exhibit_blocks(self.sheet(40, "Data"), "Scenario")[0]
        self.assertTrue(block.startswith("Data"))
        self.assertNotIn("| 22 |", block)


class FilledAboveTest(unittest.TestCase):
    def test_figures_in_the_questions_own_table_join_the_answer(self):
        """F3ILA April 2025 Q1(a): the table above the marker, empty on the blank sheet."""
        import openpyxl

        def sheet(filled):
            ws = openpyxl.Workbook().active
            ws.title = "Q1a"
            ws.cell(3, 3, "Classe" if filled else "Asset class")
            ws.cell(3, 4, "Beta")
            ws.cell(4, 3, "Obligations" if filled else "Bonds")
            if filled:
                ws.cell(4, 4, 0.14)
            ws.cell(8, 2, "Provide your answer in this yellow section")
            return ws

        blank, solution = sheet(False), sheet(True)
        self.assertEqual(ce.render_cells(ce.filled_above(blank, solution)),
                         "| Asset class | Beta |\n|---|---|\n| Bonds | 0.14 |")
        self.assertIn("| Obligations | 0.14 |", ce.render_cells(ce.filled_above(blank, solution, own_labels=True)))
        self.assertEqual(ce.filled_above(blank, blank), {})


class MisnamedTabTest(unittest.TestCase):
    def fill(self, text, tab, asked=""):
        import openpyxl
        ws = openpyxl.Workbook().active
        ws.cell(1, 1, "Provide your answer in this yellow section")
        ws.cell(2, 1, "Answer")
        ws.cell(2, 2, "42")
        return ce.fill_tabs(text, {tab: ws}, {}, [], asked=asked)

    def test_the_tab_the_question_names_stands_in_for_one_that_is_missing(self):
        text = 'Please see the "F1AIR Q2b" tab in the Excel answer sheet.'
        self.assertIn("42", self.fill(text, "Q2c", 'Use the "F1ILA Q2c" tab in the worksheet.'))
        self.assertIn("doesn't have", self.fill(text, "Q2c"))

    def test_a_sub_part_is_on_its_parts_tab(self):
        self.assertIn("42", self.fill('Please see the "F2RET Q2bii" tab in the Excel answer sheet.', "Q2b"))


class PartBoundaryTest(unittest.TestCase):
    """The CIA sets a part's words in from the margin (72) and shared set-up at it."""

    def test_setup_at_the_margin_goes_to_the_next_part(self):
        part = [block("text", "(2 points) Provide one advantage of each plan.", "(c)", x0=88),
                block("text", "The sponsors would like your advice on the SRA:", x0=72),
                block("text", "The SRA is optional.", "i.", x0=108)]
        own, rest = ce._own_and_rest(part, 72)
        self.assertEqual([len(own), len(rest)], [1, 2])

    def test_a_part_that_has_not_asked_yet_keeps_its_text(self):
        part = [block("text", "(2 points) You are given a profile.", "(c)", x0=88),
                block("text", "Using the profile below, predict the claims. Use the textbox to provide your answer.", x0=72),
                block("text", "For the rest of the question, assume a new model.", x0=72)]
        own, rest = ce._own_and_rest(part, 72)
        self.assertEqual([len(own), len(rest)], [2, 1])

    def test_a_letter_set_far_in_is_an_item_of_the_answer(self):
        paper = [ce.Question(7, 10, "", [ce.Part("a", 5, ""), ce.Part("b", 5, "")])]
        got = ce.split_layout_solutions(
            [block("text", "Question 7"), block("text", "", "(a)", x0=101), block("text", "Taxes", "(a)", x0=180),
             block("text", "Payroll", "(b)", x0=180), block("text", "Gaps", "(b)", x0=101)], paper, [])
        self.assertIn("Payroll", got[7]["a"])
        self.assertEqual(got[7]["b"], "Gaps")

    def test_french_paragraph_in_an_english_answer_is_found(self):
        mixed = "The bond is liquid and it is safe.\n\nLa caisse ne peut investir dans des entreprises"
        self.assertTrue(ce.has_french(mixed))
        self.assertFalse(ce.has_french("The bond is liquid and it is safe."))


class PictureFolder(unittest.TestCase):
    def test_only_a_run_into_the_bank_writes_to_the_vault(self):
        import fsa_write as fw
        self.assertEqual(ce.picture_folder(ce.HERE.parent / "questions" / "exam-f1pc"), fw.MEDIA)
        self.assertEqual(ce.picture_folder(Path("/tmp/compare")), Path("/tmp/compare/pictures"))

    def test_a_picture_already_there_is_kept_unless_asked(self):
        import tempfile

        import fsa_write as fw
        slot = {"boxes": [[0, 0, 0, 1, 1]], "alt": "chart"}
        for overwrite, left in ((False, "corrected"), (True, "cut again")):
            with tempfile.TemporaryDirectory() as d:
                (Path(d) / "q-1.png").write_text("corrected")
                pics = fw.Pictures.__new__(fw.Pictures)
                pics.publisher, pics.docs, pics.write, pics.made = "CIA", {"paper": None}, True, []
                pics.folder, pics.overwrite, pics.kept = Path(d), overwrite, []
                pics.cut = lambda doc, box, out, printed=False: out.write_text("cut again")
                with unittest.mock.patch.object(fw, "SLOT", re.compile(r"<<(.*?)>>")):
                    pics.place(f"<<{json.dumps(slot)}>>", "paper", "q")
                self.assertEqual((Path(d) / "q-1.png").read_text(), left)
                self.assertEqual(pics.kept, [] if overwrite else ["q-1.png"])


class OpenPaperTest(unittest.TestCase):
    """A paper published without solutions, laid out in its own ways."""

    def test_part_headings_open_the_parts(self):
        blocks = ce._headings_apart([
            block("text", "**QUESTION 3 (4 POINTS)**"), block("text", "The stem."),
            block("text", "Part A"), block("text", "(1 point) Define it."),
            block("text", "**Part B**"), block("text", "(1 point) List one.", marker="i."), block("text", "(2 points) List two.", marker="ii.")])
        warnings = []
        q, = ce.split_open_paper(blocks, warnings)
        self.assertEqual((q.num, q.points, [(p.label, p.points) for p in q.parts], warnings), (3, 4, [("a", 1), ("b", 3)], []))
        self.assertIn("Define it.", q.parts[0].prompt)

    def test_a_missing_part_a_is_opened_by_the_first_points(self):
        blocks = ce._headings_apart([
            block("text", "Question 10 (3 points)"), block("text", "The stem."), block("text", "(1 point) Describe it."),
            block("text", "Part B"), block("text", "(2 points) Explain it.")])
        q, = ce.split_open_paper(blocks, [])
        self.assertEqual([(p.label, p.points) for p in q.parts], [("a", 1), ("b", 2)])

    def test_a_bulleted_letter_and_two_marks_on_a_line(self):
        out = ce._headings_apart([block("text", "(b) (2 points) Explain.", marker="•"),
                                  block("text", "(2 points) (i) (0.75 point) Compute it.", marker="(c)")])
        self.assertEqual([(b.marker, b.md) for b in out],
                         [("(b)", "(2 points) Explain."), ("(c)", "(2 points)"), ("(i)", "(0.75 point) Compute it.")])

    def test_a_lines_end_is_given_back(self):
        out = ce._carried_on([block("text", "the auto-"), block("text", "regressive model.")])
        self.assertEqual([b.md for b in out], ["the auto-regressive model."])
        out = ce._carried_on([block("text", "(1 point) Your answer could be based on (ii),", marker="(v)"),
                              block("text", "or another value.", marker="(iii)")])
        self.assertEqual([b.md for b in out], ["(1 point) Your answer could be based on (ii), (iii) or another value."])
        out = ce._carried_on([block("text", "(1 point) Explain it.", marker="(ii)"), block("text", "(1 point) Justify it.", marker="(iii)")])
        self.assertEqual(len(out), 2)

    def test_a_digits_hyphen_carries_on_too(self):
        out = ce._carried_on([block("text", "sold to a 40-", marker="•"), block("text", "year-old person.")])
        self.assertEqual([b.md for b in out], ["sold to a 40-year-old person."])

    def test_paragraphs_set_apart_or_given_back_to_their_item(self):
        out = ce._paragraphs_apart([block("text", "It ends here. Then it opens."), block("text", "either:", marker="•"),
                                    block("text", "one option; or", marker="1."), block("text", "“A quote.”")],
                                   [r"ends here\.(?= Then)"], ["one option", "“A quote"])
        self.assertEqual([b.md for b in out], ["It ends here.", "Then it opens.", "either:\n   1. one option; or\n\n  “A quote.”"])

    def test_tables_are_headed_as_the_paper_heads_them(self):
        def set_as(kind, md, first):
            return [b.md for b in ce._tables_set([block("table", md)], {first: kind}, None)]
        self.assertEqual(set_as("none", "| wm | 2% |\n|---|---|\n| r | 3% |", "wm"), ["|  |  |\n|---|---|\n| wm | 2% |\n| r | 3% |"])
        self.assertEqual(set_as("head", "| | |\n|---|---|\n| Age | a |\n| 63 | 9 |", "Age"), ["| Age | a |\n|---|---|\n| 63 | 9 |"])
        self.assertEqual(set_as("title", "| Table 8 | |\n|---|---|\n| D | x |", "Table 8"), ["**Table 8**", "|  |  |\n|---|---|\n| D | x |"])
        self.assertEqual(set_as("spans", "| G | Life | LTD |\n|---|---|---|\n| Lives | 5 | |", "G"),
                         ["| G | Life | LTD |\n|---|---|---|\n| Lives | 5 | 5 |"])
        self.assertEqual(set_as("apart", "| Year | In |\n|---|---|\n| 1 | 5 |\n| Year | Out |\n| 1 | 2 |", "Year"),
                         ["| Year | In |\n|---|---|\n| 1 | 5 |", "| Year | Out |\n|---|---|\n| 1 | 2 |"])

    def test_only_a_zero_shown_as_a_dash_is_one(self):
        dash = '_-* #,##0_-;\\-* #,##0_-;_-* "-"??_-;_-@_-'
        self.assertTrue(ce.shown_as_dash(0, dash))
        self.assertFalse(ce.shown_as_dash(0.06, dash))
        self.assertFalse(ce.shown_as_dash(0, "#,##0"))
        self.assertFalse(ce.shown_as_dash(None, dash))

    def test_lists_taken_for_tables(self):
        out = ce._lists_apart([block("table", "| • | One |\n|---|---|\n| • | Two |"), block("text", "Third.", marker="III.")])
        self.assertEqual([(b.kind, b.marker, b.md) for b in out],
                         [("text", "•", "One"), ("text", "•", "Two"), ("text", "", "III. Third.")])

    def test_a_table_over_two_pages_is_one(self):
        a, b = block("table", "| Year | Loss |\n|---|---|\n| 1 | 5 |"), block("table", "| 2 | 6 |\n|---|---|\n| 3 | 7 |")
        a.page, a.y0, b.page, b.y0 = 0, 600, 1, 72
        one, = ce._tables_joined([a, b])
        self.assertEqual(one.md, "| Year | Loss |\n|---|---|\n| 1 | 5 |\n| 2 | 6 |\n| 3 | 7 |")

    def test_the_capstones_sections(self):
        blocks = ce._headings_apart([block("text", "Question 1 – Common"), block("text", "(25 points) You work in a bank.")])
        if blocks[0].kind != "capstone":
            blocks[0] = block("capstone", "Common 1")
        out = ce.open_sections(blocks)
        self.assertEqual([b.md for b in out["Common"]], ["Question 1 (25 points)", "You work in a bank."])

    def sheet(self, rows):
        import openpyxl
        ws = openpyxl.Workbook().active
        for r in rows:
            ws.append(r)
        return ws

    @unittest.skipUnless(importlib.util.find_spec("openpyxl"), "openpyxl not installed")
    def test_a_workbooks_table_is_shown_only_when_it_is_new(self):
        rows = [["Year", "Loss"], [2021, 105], [2022, 117], [2023, 131]]
        self.assertEqual(ce.open_exhibits(self.sheet(rows), "Year Loss 2021 105 2022 117 2023 131"), [])
        self.assertIn("| 2022 | 117 |", ce.open_exhibits(self.sheet(rows), "Use the losses given.")[0])
        # its symbols are pictures on the sheet, so only `= 0.7` is left of each
        self.assertEqual(ce.open_exhibits(self.sheet([["You get the parameters:"], ["= 0.7"], ["= 5%"]]), "Use the model."), [])

    def test_no_solution_is_said_once_a_part_and_flagged(self):
        import argparse
        args = argparse.Namespace(prefix="cia-x", year=2025, session="Spring", exam="Exam X", reader="layout", source="s")
        q = ce.Question(5, 2.0, "The stem.")
        q.parts.append(ce.Part("a", 2.0, "Explain."))
        meta = {"topic": "T", "learning_objective": "O", "difficulty": "easy", "wiki_link": ["Concepts/T"]}
        sols = {"a": f"**(i)** {ce.NO_SOLUTION}\n\n**(ii)** {ce.NO_SOLUTION}"}
        md = ce.render_question(q, meta, args, {}, {}, sols, "", [], no_solution=True)
        self.assertIn("type: multi-part\nno_solution: true\nyear: 2025", md)
        self.assertTrue(md.endswith(f"### Explanation\n\n{ce.NO_SOLUTION}\n"))
        self.assertNotIn("no_solution", ce.render_question(q, meta, args, {}, {}, {"a": "Because."}, "", []))


class RuledTablesTest(unittest.TestCase):
    def grid(self, ys, xs, y1=None):
        return [(y, xs[0], xs[-1]) for y in ys], [(x, ys[0], (y1 or {}).get(x, ys[-1])) for x in xs]

    def test_two_tables_sharing_a_rule_are_two(self):
        import fsa_layout as L
        a, b = self.grid([0, 20, 40], [0, 50, 100]), self.grid([40, 60, 80], [0, 30, 60, 140])
        self.assertEqual([(g.row_count, g.col_count) for g in L.rule_grids(a[0] + b[0], a[1] + b[1])], [(2, 2), (2, 3)])

    def test_a_last_column_that_runs_out_is_one_table(self):
        import fsa_layout as L
        across, down = self.grid([0, 20, 40, 60], [0, 50, 100, 150], {150: 20})
        self.assertEqual([(g.row_count, g.col_count) for g in L.rule_grids(across, down)], [(3, 3)])

    def test_a_blank_answer_table_keeps_its_corner(self):
        import fsa_layout as L
        across, down = self.grid([0, 20, 40], [0, 50, 100])
        words = [L.Word("Total", 55, 5, 80, 15, 14, 10), L.Word("Assets", 5, 25, 35, 35, 34, 10)]
        table, = L.rule_grids(across, down)
        self.assertEqual(L.ruled_table(table, words, by_line=True), [["", "Total"], ["Assets", ""]])

    @unittest.skipUnless(importlib.util.find_spec("pymupdf"), "PyMuPDF not installed")
    def test_a_box_kept_whole(self):
        import pymupdf
        import fsa_layout as L
        page = pymupdf.open().new_page()
        for x, y, t in ((72, 100, "Bid"), (200, 100, "Ask"), (72, 116, "5"), (200, 116, "6"), (72, 200, "The price"), (72, 214, "is given.")):
            page.insert_text((x, y), t, fontsize=11)
        table = (60, 85, 300, 122, [60, 150, 300])
        blocks = L.page_blocks(page, 0, foot=60, tex=True, cuts=[table, (60, 185, 300, 220, "prose")])
        self.assertEqual([(b.kind, b.md) for b in blocks], [("table", "| Bid | Ask |\n|---|---|\n| 5 | 6 |"), ("text", "The price is given.")])
        self.assertEqual([b.kind for b in L.page_blocks(page, 0, foot=60, tex=True, cuts=[table[:4]])][0], "image")

    def test_first_rows_that_name_columns(self):
        import fsa_layout as L
        self.assertTrue(L._names_columns([["Year", "Losses"], ["2021", "5"], ["2022", "6"]]))
        self.assertFalse(L._names_columns([["Price", "$100"], ["Strike", "$90"], ["Rate", "4%"]]))

    @unittest.skipUnless(importlib.util.find_spec("PIL"), "Pillow not installed")
    def test_a_cut_line_loses_its_neighbours_slivers(self):
        from PIL import Image, ImageDraw
        import fsa_write as W
        im = Image.new("RGB", (40, 60), "white")
        d = ImageDraw.Draw(im)
        for y0, y1 in ((0, 3), (20, 35), (57, 59)):
            d.rectangle((0, y0, 39, y1), fill="black")
        self.assertEqual(W.clear_of_neighbours(im).height, 53)


if __name__ == "__main__":
    unittest.main()
