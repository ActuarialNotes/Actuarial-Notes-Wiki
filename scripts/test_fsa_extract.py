"""The FSA curated-set reader: headings, parts, workbook tabs and tags (no PDF needed)."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fsa_extract as X  # noqa: E402
import fsa_layout as L  # noqa: E402
import fsa_write as W  # noqa: E402


def text(md, marker="", page=0, y=0.0, **kw):
    return L.Block("text", md, page, 72, y, 500, y + 12, marker=marker, **kw)


class Headings(unittest.TestCase):
    def one(self, line, **kw):
        heads = X.find_headings([text(line, bold=True, **kw)], [])
        self.assertEqual(len(heads), 1, line)
        h = heads[0]
        return X.OLD_EXAMS[h.exam], h.year, h.season, h.num, h.codes

    def test_a_heading_run_on_from_the_line_above(self):
        got = X.unglued_headings([text("The candidate will know how to calculate ultimate values. GIRR Fall 2020 Question 2 (LOs 3e, 3f)"),
                                  text("See the discussion of GIRR Fall 2020 Question 2 (LOs 3e, 3f)")])
        self.assertEqual([(b.md, b.bold) for b in got][1], ("GIRR Fall 2020 Question 2 (LOs 3e, 3f)", True))
        self.assertEqual(len(got), 3)

    def test_a_case_study_line_above_one_of_its_own_parts(self):
        blocks = [text("GIRR Fall 2020 Question 10 (LOs 1d)", bold=True), text("Compare the plans.", "(a)"), text("ANSWER:"), text("A list."),
                  text("Question 10b pertains to the Case Study."), text("Propose a process.", "(b)")]
        (h, body), = X.regions(blocks, X.find_headings(blocks, []))[("GIRR", 2020, "Fall", 10, "")]
        self.assertEqual(body[-1].md, "Propose a process.")
        blocks[4] = text("Question 11 pertains to the Case Study.")
        (h, body), = X.regions(blocks, X.find_headings(blocks, []))[("GIRR", 2020, "Fall", 10, "")]
        self.assertEqual(body[-1].md, "A list.")

    def test_every_courses_way_of_naming_a_question(self):
        self.assertEqual(self.one("GIRR Fall 2020 Question 15 (LOs 1d)"), ("GIRR", 2020, "Fall", 15, ["1d"]))
        self.assertEqual(self.one("QFI PM Fall 2020, Question 2")[:4], ("QFIPM", 2020, "Fall", 2))
        self.assertEqual(self.one("GH FVA Fall 2020 #1.")[:4], ("GHFVA", 2020, "Fall", 1))
        self.assertEqual(self.one("4 Spring 2021 SPC #4a-b")[:4], ("GHSPC", 2021, "Spring", 4))
        self.assertEqual(self.one("2. Fall 2024 ERM Exam (LOs 2.1a, 3.2c)"), ("ERM", 2024, "Fall", 2, ["2.1a", "3.2c"]))
        self.assertEqual(self.one("5. Fall 2023 ILA-LFMU (LO 1a)"), ("ILALFMU", 2023, "Fall", 5, ["1a"]))
        self.assertEqual(self.one("2. Fall 2022 Exam ERM (LOs 2.1a, 3.2c)"), ("ERM", 2022, "Fall", 2, ["2.1a", "3.2c"]))

    def test_a_set_filed_by_sitting(self):
        toc = [[2, "Fall 2020 LPM Exam", 1]]
        for line in ("", "Learning Objectives:"):
            heads = X.find_headings([text(line, marker="9.", size=18)], toc)
            self.assertEqual([(h.exam, h.num) for h in heads], [("LPM", 9)])

    def test_continued_is_not_a_question(self):
        self.assertEqual(X.find_headings([text("Continued", marker="9.", size=18, bold=True)], [[2, "Fall 2020 LPM Exam", 1]]), [])


class Parts(unittest.TestCase):
    def test_points_and_labels(self):
        stem, parts, total = X.split_question([
            text("(5 points) An insurer writes auto."), text("(2 points) Describe X.", "(a)"), text("(3 points) Calculate Y.", "(b)")])
        self.assertEqual([(p.label, p.points) for p in parts], [("a", 2), ("b", 3)])
        self.assertEqual(total, 5)

    def test_parts_a_set_says_are_off_the_course(self):
        self.assertEqual(X.parts_not_on([text("Parts (d), (g) and (h) are not on GI 301.")]), {"d", "g", "h"})
        self.assertEqual(X.parts_not_on([text("Parts (b) through (e) covers valuing an interest rate swap in Hull 7.6 and 7.7, "
                                              "which is not on the 2025-2026 syllabus.")]), {"b", "c", "d", "e"})
        self.assertEqual(X.parts_not_on([text("Part (a) asks for a list.")]), set())

    def test_sub_parts_after_an_answer_space_stay_in_their_part(self):
        _, parts, _ = X.split_question([
            text("Describe the aims of each:", "(a)"), text("Policyholders", "(i)"), text("ANSWER:"), text("(ii)Shareholders"), text("ANSWER:"),
            text("Critique the following.", "(b)")])
        self.assertEqual([[b.marker for b in p.blocks] for p in parts], [["", "(i)", "(ii)"], [""]])
        self.assertEqual(parts[1].lead, [])

    def answer(self, asked, *blocks):
        _, answers = X.split_solution([text("Solution:", bold=True), *blocks], ["a"], {"a": X.asked_text(asked)}, "")
        return [(b.marker, b.md) for b in answers["a"].blocks]

    def test_a_solution_that_prints_its_question_again(self):
        asked = [text("Critique each of the three indicators proposed by the CRO for a cyber security incident")]
        self.assertEqual(self.answer(
            asked, text("Critique each of the three indicators proposed by the CRO for a cyber", "(a)"), text("security incident"),
            text("The first is easy to track.")), [("", "The first is easy to track.")])

    def test_words_chosen_out_of_the_question_are_an_answer(self):
        asked = [text("Fill in the blanks."), text("The adjustment is applied ___ discounts. [after, before]", "(i)"),
                 text("The cap ___ the response. [decreases it a little, increases it a lot]", "(ii)")]
        self.assertEqual(self.answer(
            asked, text("Fill in the blanks.", "(a)"), *asked[1:], text("before", "(i)"), text("increases it a lot", "(ii)")),
            [("(i)", "before"), ("(ii)", "increases it a lot")])

    def test_a_set_that_prints_the_answer_under_each_part(self):
        body = [text("Exam Question:", bold=True), text("A life insurer…"), text("Solution:", bold=True), text("Explain A.", "(a)"),
                text("Commentary on Question:", bold=True), text("Most did well.", italic=True), text("The answer."), text("Explain B.", "(b)"),
                text("Commentary on Question:", bold=True), text("Another answer.")]
        self.assertEqual([b.md for b in X.asked_of(body)], ["A life insurer…", "Explain A.", "Explain B."])

    def test_a_set_that_prints_the_whole_question_first(self):
        body = [text("Exam Question:", bold=True), text("Explain A.", "(a)"), text("Explain B.", "(b)"), text("Solution:", bold=True),
                text("Explain A.", "(a)"), text("The answer.")]
        self.assertEqual([b.md for b in X.asked_of(body)], ["Explain A.", "Explain B."])


class Tabs(unittest.TestCase):
    REC = {"originally": "RETDA", "year": 2021, "session": "Spring", "num": 9, "places": []}

    def test_names(self):
        f = W.tab_facts("A LPM Fall 2024 5(c)")
        self.assertEqual((f["num"], f["year"], f["session"], f["parts"], f["solution"]), (5, 2024, "Fall", "c", True))
        self.assertTrue(W.tab_facts("GH VRC Fall 24 #7c SOLUTION")["solution"])
        self.assertFalse(W.tab_facts("GH VRC Fall 24 #7c DATA")["solution"])
        self.assertEqual(W.tab_facts("LO2 A19")["place"], [2, 19])

    def test_an_exact_exam_wins_over_its_regional_one(self):
        near, exact = W.tab_facts("DAC-Spring21-Q9"), W.tab_facts("DA-Spring21-Q9")
        self.assertEqual(W.tabs_for(self.REC, [near]), [near])
        self.assertEqual(W.tabs_for(self.REC, [near, exact]), [exact])
        self.assertEqual(W.tabs_for(self.REC, [W.tab_facts("FRC-Spring21-Q9")]), [])


class Tags(unittest.TestCase):
    def test_every_course_page_numbers_its_outcomes(self):
        for course in X.COURSES:
            lines = W.objective_lines(W.exam_page(course))
            self.assertTrue(any(len(k) == 1 for k in lines), course)
            self.assertTrue(any(v.get("links") for v in lines.values()), course)


if __name__ == "__main__":
    unittest.main()
