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

    def test_every_courses_way_of_naming_a_question(self):
        self.assertEqual(self.one("GIRR Fall 2020 Question 15 (LOs 1d)"), ("GIRR", 2020, "Fall", 15, ["1d"]))
        self.assertEqual(self.one("QFI PM Fall 2020, Question 2")[:4], ("QFIPM", 2020, "Fall", 2))
        self.assertEqual(self.one("GH FVA Fall 2020 #1.")[:4], ("GHFVA", 2020, "Fall", 1))
        self.assertEqual(self.one("2. Fall 2024 ERM Exam (LOs 2.1a, 3.2c)"), ("ERM", 2024, "Fall", 2, ["2.1a", "3.2c"]))
        self.assertEqual(self.one("1. Fall 2022 Exam ERM")[:4], ("ERM", 2022, "Fall", 1))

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


    def test_a_total_struck_through_beside_what_is_left_of_it(self):
        stem, parts, total = X.split_question([text("(8 4 points) You are an analyst."), text("(2 1 points) Describe X.", "(a)")])
        self.assertEqual((total, stem[0].md, parts[0].points), (4, "You are an analyst.", 1))

    def test_the_first_sub_part_of_h_is_not_a_part_i(self):
        def labels(*marks):
            return [p.label for p in X.split_question([text("You are given the following.")] + [text("Say what this is.", m) for m in marks])[1]]
        first = [f"({c})" for c in "abcdefgh"]
        self.assertEqual(labels(*first, "(i)", "(ii)"), list("abcdefgh"))
        self.assertEqual(labels(*first, "(i)", "(ii)", "(i)", "(i)", "(ii)"), list("abcdefghi"))

    def test_a_solution_lettered_otherwise_than_its_question(self):
        def heads(labels, *marks):
            return X.part_heads([text("Solution:", bold=True)] + [text("", m) for m in marks], labels)
        self.assertEqual(heads(["f", "g", "h", "i"], "(a)", "(b)", "(c)", "(d)"), {1: "f", 2: "g", 3: "h", 4: "i"})
        self.assertEqual(heads(["a", "b", "c", "d"], "(c)", "(b)", "(c)", "(d)"), {1: "a", 2: "b", 3: "c", 4: "d"})
        self.assertEqual(heads(["a", "b"], "(a)", "(b)"), {})          # nothing to put right
        self.assertEqual(heads(["b", "c"], "(a)", "(b)", "(c)"), {})   # not as many: the words say which

    def test_a_first_answer_printed_with_no_letter(self):
        overall, answers = X.split_solution(
            [text("Solution:", bold=True), text("Capital comprises two tiers."), text("", "(b)"), text("Mortality risk is required.")],
            ["a", "b"], {"a": "|", "b": "|"}, "")
        self.assertEqual([b.md for b in overall.blocks], ["Capital comprises two tiers."])
        self.assertEqual([b.md for b in answers["b"].blocks], ["Mortality risk is required."])

    def test_a_part_goes_only_when_nothing_is_left_of_it(self):
        def dropped(*subs):
            blocks = [text("An insurer writes auto."), text("", "(a)")] + [text(md, m) for m, md in subs]
            return X.split_question(blocks)[1][0].dropped
        self.assertFalse(dropped(("(i)", "(NOT RELEVANT) Evaluate the program."), ("(ii)", "Recommend a change.")))
        self.assertTrue(dropped(("(i)", "(NOT RELEVANT) Evaluate the program."), ("(ii)", "(NOT RELEVANT) Recommend a change.")))

    def test_page_furniture_is_not_the_question(self):
        self.assertTrue(X.RUNNING.match("INV 101"))
        self.assertTrue(X.RUNNING.match("END OF EXAMINATION"))
        self.assertFalse(X.RUNNING.match("INV 101 covers asset allocation"))

    def test_a_second_printing_with_a_part_of_its_own(self):
        whole = [text("You work for a car dealer."), text("(1 point) Determine the minimum bid price your company should accept.", "(c)")]
        self.assertTrue(X.asks_more([text("(0.5 point) Identify the risks the company is facing after losing the lawsuit.")], whole))
        self.assertFalse(X.asks_more([text("(1 point) Determine the minimum bid price your company should accept.", "(c)")], whole))
        self.assertFalse(X.asks_more([text("LEARNING OBJECTIVE 3 (1 point) Determine the minimum bid price.", "(c)")], whole))


class LeftOut(unittest.TestCase):
    def test_a_part_is_called_off_the_exam_only_when_the_soa_says_so(self):
        import fsa_compare as C
        self.assertIsNone(C.LEFT_OUT.search("*Part (a) is no longer on this exam and left out.*").group(2))
        self.assertEqual(C.LEFT_OUT.search("*Part (a) is left out: we didn't find it in this exam's learning outcomes.*").group(2), "we")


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
