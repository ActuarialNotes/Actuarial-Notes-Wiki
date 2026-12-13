#!/usr/bin/env python3
"""Tests for the PDF → question-bank pipeline (`docs/pdf-question-pipeline.md`).

Run with the rest of the vault's tests:

    python3 -m unittest discover -s scripts

The PDF-reading tests build their own fixture PDFs with PyMuPDF and skip when
it is not installed, so CI without the dependency still runs everything else.
"""

from __future__ import annotations

import importlib.util
import json
import os
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import mdmath
import pdf_extract as px
import question_classify as qc
import question_write as qw
import report_gaps as rg


# ─── mdmath ───────────────────────────────────────────────────────────────────


class TestSpanSplitting(unittest.TestCase):
    def test_round_trips(self):
        for text in [
            "plain prose",
            "cost is $400 and change",
            "inline $x^2$ math",
            "block\n$$\n\\begin{align*}a &= b\\end{align*}\n$$\nafter",
            "escaped \\$40 then $y$",
            "```\n$$ not math $$\n```\ntail",
        ]:
            self.assertEqual(
                "".join(chunk for _kind, chunk in mdmath.split_math_spans(text)),
                text,
            )

    def test_lone_dollar_is_not_a_delimiter(self):
        spans = mdmath.split_math_spans("premium of $400.\n\nNext paragraph.")
        self.assertTrue(all(kind == "prose" for kind, _ in spans))

    def test_code_block_is_opaque(self):
        spans = mdmath.split_math_spans("```py\nx = 1\n```\n$z$")
        kinds = [kind for kind, _ in spans]
        self.assertIn("code", kinds)
        self.assertIn("math", kinds)


class TestCharNormalisation(unittest.TestCase):
    def test_math_gets_latex_prose_gets_ascii(self):
        out = mdmath.normalize_chars("about \u00bd of $2 \u00d7 \u00bd$ cases")
        self.assertIn("about 1/2 of", out)
        self.assertIn(r"\times", out)
        self.assertIn(r"\frac{1}{2}", out)

    def test_smart_quotes_and_ligatures_everywhere(self):
        out = mdmath.normalize_chars("the group\u2019s \ufb01rst")
        self.assertEqual(out, "the group's first")

    def test_unicode_minus_becomes_hyphen(self):
        self.assertEqual(mdmath.normalize_chars("$x \u2212 1$"), "$x - 1$")

    def test_greek_only_inside_math(self):
        out = mdmath.normalize_chars("$\u03bb$ and \u03bb")
        self.assertEqual(out, "$\\lambda$ and \u03bb")

    def test_idempotent(self):
        once = mdmath.normalize_chars("$\u00d7 \u2264$ \u201cq\u201d")
        self.assertEqual(mdmath.normalize_chars(once), once)


class TestLiteralEscapes(unittest.TestCase):
    def test_prose_escape_becomes_newline(self):
        self.assertEqual(mdmath.fix_literal_escapes("a\\nb"), "a\nb")

    def test_math_command_is_left_alone(self):
        text = "$\\nu + 1$"
        self.assertEqual(mdmath.fix_literal_escapes(text), text)
        self.assertFalse(mdmath.has_literal_escapes(text))

    def test_detected(self):
        self.assertTrue(mdmath.has_literal_escapes("line\\nline"))


class TestAlignChains(unittest.TestCase):
    CHAINED = (
        "$$\n\\begin{align*}\n"
        "Z(200) &= \\frac{200}{200 + 105.5} = 0.655 \\\\\n"
        "Z(1000) &= \\frac{1000}{1000 + 105.5} = 0.905\n"
        "\\end{align*}\n$$\n"
    )

    def test_detects_both_rows(self):
        self.assertEqual(len(mdmath.align_chain_lines(self.CHAINED)), 2)

    def test_split_puts_result_on_its_own_row(self):
        fixed = mdmath.split_align_chains(self.CHAINED)
        self.assertEqual(mdmath.align_chain_lines(fixed), [])
        self.assertIn("&= 0.655", fixed)
        self.assertIn("&= 0.905", fixed)
        self.assertEqual(fixed.count("\\\\"), 3)

    def test_short_numeric_pair_is_allowed(self):
        text = "$$\n\\begin{align*}\np &= 0.0453 = 4.53\\%\n\\end{align*}\n$$"
        self.assertEqual(mdmath.align_chain_lines(text), [])

    def test_equals_inside_braces_is_not_a_chain(self):
        text = (
            "$$\n\\begin{align*}\n"
            "E[X] &= \\int_0^1 f(x \\mid \\theta = 2)\\,dx\n"
            "\\end{align*}\n$$"
        )
        self.assertEqual(mdmath.align_chain_lines(text), [])

    def test_normalize_is_idempotent(self):
        once = mdmath.normalize_markdown(self.CHAINED)
        self.assertEqual(mdmath.normalize_markdown(once), once)

    def test_lint_reports_issues(self):
        issues = mdmath.lint_markdown(self.CHAINED + "trailing \u00d7 glyph\\ntail")
        self.assertTrue(any("literal" in i for i in issues))
        self.assertTrue(any("align*" in i for i in issues))


# ─── Segmentation ─────────────────────────────────────────────────────────────

SOA_TEXT = """1. A survey of a group's viewing habits revealed the following:
(i) 28% watched gymnastics
(ii) 29% watched baseball
Calculate the percentage that watched none of the three sports.
(A) 24
(B) 36
(C) 41
(D) 52
(E) 60

2. An urn contains 10 balls: 4 red and 6 blue.
Calculate the number of blue balls in the second urn.
(A) 4
(B) 20
(C) 24
(D) 44
(E) 64

3. A device runs until either of two components fails.
(A) 0.22
(B) 0.28
(C) 0.33
(D) 0.44
(E) 0.55
"""


class TestSegmentation(unittest.TestCase):
    def test_autodetects_numbered_questions(self):
        bounds = px.segment(SOA_TEXT)
        self.assertEqual([b.num for b in bounds], [1, 2, 3])

    def test_out_of_sequence_numbers_are_dropped(self):
        text = "1. first\n2. second\n1. a stray restart\n3. third\n"
        self.assertEqual([b.num for b in px.segment(text)], [1, 2, 3])

    def test_prefers_the_sequence_over_a_nested_list(self):
        text = (
            "Question 1\nGiven:\n1. alpha\n2. beta\n"
            "Question 2\nGiven:\n1. gamma\n2. delta\n"
            "Question 3\nDone.\n"
        )
        self.assertEqual([b.num for b in px.segment(text)], [1, 2, 3])

    def test_spans_cover_their_question(self):
        bounds = px.segment(SOA_TEXT)
        self.assertIn("urn contains 10 balls", SOA_TEXT[bounds[1].start : bounds[1].end])
        self.assertNotIn("urn contains", SOA_TEXT[bounds[0].start : bounds[0].end])

    def test_no_pattern_returns_nothing(self):
        self.assertEqual(px.segment("just prose, no numbering at all"), [])


class TestOptions(unittest.TestCase):
    def test_stacked_options(self):
        bounds = px.segment(SOA_TEXT)
        prompt, options = px.split_options(SOA_TEXT[bounds[1].start : bounds[1].end])
        self.assertEqual(sorted(options), list("ABCDE"))
        self.assertEqual(options["A"], "4")
        self.assertEqual(options["E"], "64")
        self.assertNotIn("(A)", prompt)
        self.assertIn("Calculate the number of blue balls", prompt)

    def test_inline_options(self):
        prompt, options = px.split_options(
            "Calculate the premium.\n(A) 24 (B) 36 (C) 41 (D) 52 (E) 60\n"
        )
        self.assertEqual(options["C"], "41")
        self.assertEqual(prompt, "Calculate the premium.")

    def test_no_options(self):
        prompt, options = px.split_options("Describe two advantages.")
        self.assertEqual(options, {})
        self.assertEqual(prompt, "Describe two advantages.")


class TestAnswerKey(unittest.TestCase):
    def test_solution_header_form(self):
        text = "1. Solution: C\nwork\n\n2. Solution: E\nwork\n"
        self.assertEqual(px.answer_key(text), {1: "C", 2: "E"})

    def test_answer_table_form(self):
        text = "Answer Key\n1 B\n2 D\n3 A\n"
        self.assertEqual(px.answer_key(text), {1: "B", 2: "D", 3: "A"})

    def test_question_answer_prose_form(self):
        text = "Question #7 Answer: D\nblah"
        self.assertEqual(px.answer_key(text)[7], "D")

    def test_srm_key_form(self):
        # `N.` over `Key:  E`; once on one line, once without the colon
        text = "1. \nKey:  E \nwork\n\n13. \nKey E \nwork\n24. Key: C \nwork\n"
        self.assertEqual(px.answer_key(text), {1: "E", 13: "E", 24: "C"})

    def test_keyed_segmentation_recovers_a_keyless_solution(self):
        # SRM prints Q7's solution under a bare `7.`, so the key anchor skips it
        text = ("6. \nKey: B \nsix\n10\n0\n1\n\n7. \nThe intent is a classifier.\n\n"
                "8. \nKey: D \neight\n")
        bounds = px._fill_keyless(px.segment(text, px.KEY_ANCHOR_RE), text)
        self.assertEqual([b.num for b in bounds], [6, 7, 8])
        self.assertIn("classifier", text[bounds[1].start:bounds[1].end])
        self.assertNotIn("classifier", text[bounds[0].start:bounds[0].end])

    def test_key_header_is_stripped(self):
        body, letter = px.strip_solution_header("Key:  E \nFirst, calculate the distance.")
        self.assertEqual(letter, "E")
        self.assertNotIn("Key", body)

    def test_strip_solution_header(self):
        body, letter = px.strip_solution_header("Solution: B\nLet X be the loss.")
        self.assertEqual(letter, "B")
        self.assertNotIn("Solution", body)


CAS_REPORT = """QUESTION 3
TOTAL POINT VALUE: 2.5
LEARNING OBJECTIVE(S): A3, A4
SAMPLE ANSWERS
Part a: 0.5 point
Sample 1
0.5 x (2 + 3) = 2.5
Sample 2
Alternative tabular approach.
Part b: 2 points
Sample 1
Earned exposure is 1.75.
EXAMINER'S REPORT
Candidates were generally successful on this question.
Part a
Candidates were expected to apply the 0.5 factor.
Part b
A common error was ignoring the mid-year effective dates.

QUESTION 4
TOTAL POINT VALUE: 1
SAMPLE ANSWERS
Part a: 1 point
Sample 1
Trend is 4%.
EXAMINER'S REPORT
Well answered.
Part a
Most candidates identified the trend.
"""


class TestCasParsing(unittest.TestCase):
    def setUp(self):
        self.bounds = px.segment(CAS_REPORT, px.CAS_QUESTION_RE)
        self.q3 = px.parse_cas_question(
            CAS_REPORT[self.bounds[0].start : self.bounds[0].end]
        )

    def test_finds_both_questions(self):
        self.assertEqual([b.num for b in self.bounds], [3, 4])

    def test_total_points_and_codes(self):
        self.assertEqual(self.q3["points"], 2.5)
        self.assertEqual(self.q3["learning_objective_codes"], "A3, A4")

    def test_parts_carry_points_and_samples(self):
        labels = [p["label"] for p in self.q3["parts"]]
        self.assertEqual(labels, ["a", "b"])
        self.assertEqual(self.q3["parts"][0]["points"], 0.5)
        self.assertEqual(len(self.q3["parts"][0]["samples"]), 2)
        self.assertIn("Earned exposure", self.q3["parts"][1]["samples"][0])

    def test_per_part_report_is_separated_from_the_overall(self):
        self.assertIn("generally successful", self.q3["examiner_report"])
        self.assertIn("0.5 factor", self.q3["parts"][0]["report"])
        self.assertIn("mid-year", self.q3["parts"][1]["report"])
        self.assertNotIn("common error", self.q3["parts"][0]["report"])


class TestCasPartPrompts(unittest.TestCase):
    BOOKLET = (
        "1. (2.5 points)\n"
        "Given the following:\n\n"
        "| Policy | Vehicles |\n|---|---|\n| A | 2 |\n\n"
        "a. (0.25 points) Calculate the calendar year 2018 written exposures.\n"
        "b. (0.5 points) Calculate the calendar year 2018 earned exposures.\n"
    )

    def test_stem_keeps_the_exhibit(self):
        stem, prompts = px.split_part_prompts(self.BOOKLET)
        self.assertIn("| A | 2 |", stem)
        self.assertNotIn("written exposures", stem)
        self.assertEqual(sorted(prompts), ["a", "b"])
        self.assertEqual(prompts["a"]["points"], 0.25)
        self.assertIn("earned exposures", prompts["b"]["prompt"])

    def test_no_lettered_parts_leaves_the_body_alone(self):
        body = "Describe two advantages of a large deductible."
        self.assertEqual(px.split_part_prompts(body), (body, {}))

    def test_prompts_land_on_the_report_parts(self):
        parts = [
            {"label": "a", "points": 0.25, "samples": ["0.5 x 5"], "report": "r"},
            {"label": "b", "points": None, "samples": [], "report": ""},
        ]
        stem = px.attach_part_prompts(self.BOOKLET, parts)
        self.assertIn("Given the following:", stem)
        self.assertIn("written exposures", parts[0]["prompt"])
        self.assertEqual(parts[1]["points"], 0.5)

    def test_a_part_only_the_booklet_prices_is_added(self):
        parts = [{"label": "a", "points": 0.25, "samples": [], "report": ""}]
        px.attach_part_prompts(self.BOOKLET, parts)
        self.assertEqual([p["label"] for p in parts], ["a", "b"])


class TestStructureGuards(unittest.TestCase):
    """A table candidate must never swallow the document's own headings."""

    def test_report_page_read_as_a_table_is_rejected(self):
        self.assertTrue(px.swallows_structure([
            ["", "QUESTION 1", ""],
            ["", "TOTAL POINT VALUE: 1.25", "LEARNING OBJECTIVE: A1"],
            ["Part a: 0.5 point", "", ""],
        ]))

    def test_a_real_exhibit_is_not_rejected(self):
        self.assertFalse(px.swallows_structure([
            ["Policy", "Vehicles"], ["A", "2"], ["B", "3"],
        ]))

    def test_a_sample_answer_heading_does_not_reject_its_table(self):
        # A worked solution's table sits right beside its `Sample Answer 2`
        # heading; rejecting on that loses the table the solution *is*.
        self.assertFalse(px.swallows_structure([
            ["Sample Answer 2", "", ""],
            ["Accident Year", "12", "24"],
            ["2013", "300", "300"],
        ]))

    def test_the_question_scaffolding_still_rejects(self):
        self.assertTrue(px.swallows_structure([
            ["QUESTION 16", ""], ["SAMPLE ANSWERS", ""], ["a", "b"]]))

    def test_block_outside_the_cells_is_kept(self):
        table = "| AY | Loss |\n|---|---|\n| 2013 | 100 |"
        self.assertFalse(px._inside_table("QUESTION 5", table))
        self.assertTrue(px._inside_table("2013 100", table))

    def test_exhibit_detection(self):
        self.assertTrue(px._has_exhibit("| a | b |\n|---|---|\n| 1 | 2 |"))
        self.assertTrue(px._has_exhibit("AY    Loss    Trend"))
        self.assertFalse(px._has_exhibit("Calculate the written exposures."))


class TestBookletAlignment(unittest.TestCase):
    """Aligning a scanned booklet to the report on printed point values."""

    BOOKLET = (
        "(1.25 points)\nGiven the following policies:\n"
        "a.\n(0.5 point)\nCalculate the written car-years.\n"
        "b.\n(0.75 point)\nCalculate the earned car-years.\n"
        "(2 points)\nGiven the following premium:\n"
        "a.\n(1 point)\nCalculate the on-level factor.\n"
        "b.\n(1 point)\nIdentify a weakness.\n"
    )

    def test_aligns_both_questions(self):
        spans = px.align_booklet(self.BOOKLET, [(1, 1.25, [0.5, 0.75]), (2, 2.0, [1.0, 1.0])])
        self.assertEqual(sorted(spans), [1, 2])
        first = self.BOOKLET[spans[1][0] : spans[1][1]]
        self.assertIn("written car-years", first)
        self.assertNotIn("on-level factor", first)

    def test_question_with_no_parts_takes_only_its_total(self):
        booklet = "(2.25 points)\nDescribe the trend.\n(1 point)\nCalculate x.\n"
        spans = px.align_booklet(booklet, [(5, 2.25, []), (6, 1.0, [])])
        self.assertIn("Describe the trend", booklet[spans[5][0] : spans[5][1]])
        self.assertNotIn("Calculate x", booklet[spans[5][0] : spans[5][1]])

    def test_total_need_not_be_printed_when_parts_sum_to_it(self):
        booklet = "a.\n(2.5 points)\nFirst.\nb.\n(0.5 point)\nSecond.\n"
        spans = px.align_booklet(booklet, [(4, 3.0, [2.5, 0.5])])
        self.assertIn("First.", booklet[spans[4][0] : spans[4][1]])

    def test_a_question_the_report_skips_is_stepped_over(self):
        # Fall 2016 has no QUESTION 8, but the booklet still prints its points.
        booklet = "(1 point)\nSeven.\n(3.5 points)\nEight.\n(1 point)\nNine.\n"
        spans = px.align_booklet(booklet, [(7, 1.0, []), (9, 1.0, [])])
        self.assertEqual(sorted(spans), [7, 9])
        self.assertIn("Nine.", booklet[spans[9][0] : spans[9][1]])
        self.assertNotIn("Eight.", booklet[spans[9][0] : spans[9][1]])

    def test_an_unmatchable_question_is_left_out_not_guessed(self):
        booklet = "(1 point)\nOne.\n(0.75 point)\nTwo-ish.\n(1 point)\nThree.\n"
        spans = px.align_booklet(booklet, [(1, 1.0, []), (2, 1.75, []), (3, 1.0, [])])
        self.assertEqual(sorted(spans), [1, 3])

    def test_a_span_never_absorbs_the_question_after_it(self):
        booklet = "(1 point)\nOne.\n(0.75 point)\nUnmatched.\n(1 point)\nThree.\n"
        spans = px.align_booklet(booklet, [(1, 1.0, []), (2, 1.75, []), (3, 1.0, [])])
        self.assertNotIn("Unmatched", booklet[spans[1][0] : spans[1][1]])

    def test_nothing_to_align_returns_none(self):
        self.assertIsNone(px.align_booklet("no point values here", [(1, 1.0, [])]))
        self.assertIsNone(px.align_booklet("(1 point)\nx", []))

    def test_a_missing_total_is_not_aligned(self):
        self.assertIsNone(px.align_booklet("(1 point)\nx\n", [(1, None, [])]))


class TestLocatingUnplacedQuestions(unittest.TestCase):
    @staticmethod
    def _rec(num, pages):
        return {"num": num, "pages": {"question": list(pages)}, "warnings": []}

    def test_a_gap_takes_the_pages_between_its_neighbours(self):
        records = [self._rec(14, [17, 18, 19]), self._rec(15, []), self._rec(16, [19, 20])]
        px._locate_unplaced(records)
        self.assertEqual(records[1]["pages"]["question"], [19])
        self.assertIn("not located", records[1]["warnings"][0])

    def test_consecutive_gaps_share_the_span(self):
        records = [self._rec(16, [20, 21]), self._rec(17, []), self._rec(18, []),
                   self._rec(19, [22, 23])]
        px._locate_unplaced(records)
        self.assertEqual(records[1]["pages"]["question"], [21, 22])
        self.assertEqual(records[2]["pages"]["question"], [21, 22])

    def test_a_gap_at_the_end_uses_the_last_known_page(self):
        records = [self._rec(26, [29, 30]), self._rec(27, [])]
        px._locate_unplaced(records)
        self.assertEqual(records[1]["pages"]["question"], [30])

    def test_nothing_placed_leaves_it_alone(self):
        records = [self._rec(1, []), self._rec(2, [])]
        px._locate_unplaced(records)
        self.assertEqual(records[0]["pages"]["question"], [])
        self.assertEqual(records[0]["warnings"], [])


class TestPublisherTextDefects(unittest.TestCase):
    """Shapes a real CAS report turned out to have."""

    def test_dropped_leading_glyph_in_a_field_label(self):
        # Fall 2016 extracts `OTAL POINT VALUE: 3.25` — the T is absent from
        # the PDF's own text layer.
        parsed = px.parse_cas_question(
            "\nOTAL POINT VALUE: 3.25\nLEARNING OBJECTIVE: A8\n"
            "SAMPLE ANSWERS\nPart a: 3.25 points\nSample Answer 1\nLAS = 1.591\n"
        )
        self.assertEqual(parsed["points"], 3.25)
        self.assertEqual(parsed["parts"][0]["points"], 3.25)

    def test_single_part_answer_is_kept_as_the_solution(self):
        parsed = px.parse_cas_question(
            "TOTAL POINT VALUE: 2.25\nSAMPLE ANSWER\n"
            "Calculate the severity trend and select a rate.\n"
            "EXAMINER'S REPORT\nWell answered.\n"
        )
        self.assertEqual(parsed["parts"], [])
        self.assertIn("severity trend", parsed["solution"])

    def test_curly_apostrophe_splits_the_report_off(self):
        parsed = px.parse_cas_question(
            "TOTAL POINT VALUE: 1\nSAMPLE ANSWERS\nPart a: 1 point\n"
            "Sample Answer 1\nThe answer is 4.5\n"
            "EXAMINER\u2019S REPORT\nPart a\nCandidates were expected to round.\n"
        )
        part = parsed["parts"][0]
        self.assertIn("4.5", part["samples"][0])
        self.assertNotIn("expected to round", part["samples"][0])
        self.assertIn("expected to round", part["report"])

    def test_an_unnumbered_sample_label_is_not_part_of_the_answer(self):
        # Exam 6C reports head a part's answer `Sample` or `Sample answers`.
        parsed = px.parse_cas_question(
            "TOTAL POINT VALUE: 1\nSAMPLE ANSWERS\nPart a: 0.5 point\n"
            "Sample\n- Many insurers went bankrupt\n"
            "Part b: 0.5 point\nSample answers:\n- periodic filing\n"
            "Sample answers\n- restricted investments\n"
        )
        a, b = parsed["parts"]
        self.assertEqual(a["samples"], ["- Many insurers went bankrupt"])
        self.assertEqual(b["samples"], ["- periodic filing", "- restricted investments"])

    def test_a_part_priced_in_point_s_keeps_no_s(self):
        parsed = px.parse_cas_question(
            "TOTAL POINT VALUE: 3\nSAMPLE ANSWERS\nPart a: 1.5 point(s)\n"
            "- Restrict licensing\nPart b: 1.5 point(s)\n- Bankruptcies\n"
        )
        a, b = parsed["parts"]
        self.assertEqual((a["points"], a["samples"]), (1.5, ["- Restrict licensing"]))
        self.assertEqual(b["samples"], ["- Bankruptcies"])

    def test_a_sample_label_with_more_on_its_line_loses_the_label_only(self):
        parsed = px.parse_cas_question(
            "TOTAL POINT VALUE: 1\nSAMPLE ANSWERS\nPart a: 0.5 point\n"
            "Samples (any 2 of the following 3)\n- Sexual abuse\n"
            "Part b: 0.5 point\nSample Duty of care is owed by both.\n"
        )
        a, b = parsed["parts"]
        self.assertEqual(a["samples"], ["(any 2 of the following 3)\n- Sexual abuse"])
        self.assertEqual(b["samples"], ["Duty of care is owed by both."])
        self.assertEqual(px.SAMPLE_LEAD_RE.sub("", "Sample size was small."), "Sample size was small.")

    def test_a_blank_report_heading_still_files_each_part_s_commentary(self):
        # Exam 6U Fall 2018 Q1: the report's header row is blank, and every
        # part's commentary was read as part b's last sample.
        parsed = px.parse_cas_question(
            "TOTAL POINT VALUE: 2\nSAMPLE ANSWERS\nPart a: 1 point\n- One\n"
            "Part b: 1 point\n- Two\n\n"
            "Candidates were expected to understand the whole question.\n"
            "Part a\nCandidates were expected to compare them.\n"
            "Part b\nCandidates were expected to relate it.\n"
        )
        a, b = parsed["parts"]
        self.assertEqual((a["samples"], b["samples"]), (["- One"], ["- Two"]))
        self.assertEqual(a["report"], "Candidates were expected to compare them.")
        self.assertEqual(b["report"], "Candidates were expected to relate it.")
        self.assertEqual(parsed["examiner_report"], "Candidates were expected to understand the whole question.")

    def test_a_heading_that_starts_with_sample_keeps_the_word(self):
        # Exam 6U Fall 2018 Q2: `Sample Responses for part i` lost "Sample".
        parsed = px.parse_cas_question(
            "TOTAL POINT VALUE: 1\nSAMPLE ANSWERS\nPart a: 1 point\n"
            "Sample Responses for part i\n- Licensing\n"
        )
        self.assertEqual(parsed["parts"][0]["samples"], ["Sample Responses for part i\n- Licensing"])
        for heading in ("Sample Responses for part (ii)", "Sample answers include:"):
            self.assertEqual(px.SAMPLE_LEAD_RE.sub("", heading, count=1), heading)


class TestQuestionHeadingLabel(unittest.TestCase):
    def test_a_labelled_sitting_heading_is_a_question(self):
        # Exam 6U Spring 2018 heads every question this way.
        m = px.CAS_QUESTION_RE.search("QUESTION: SPRING 2018 EXAM 6U, QUESTION 1 \nTOTAL POINT VALUE: 3.25")
        self.assertIsNotNone(m)
        self.assertEqual(m.group(1), "1")
        self.assertEqual(m.start(), 0)
        m = px.CAS_QUESTION_RE.search("QUESTION SPRING 2018 EXAM 6US, QUESTION 22 \nTOTAL POINT VALUE: 1.75")
        self.assertEqual((m.group(1), m.start()), ("22", 0))


class TestStyledResponses(unittest.TestCase):
    """Bold unique responses and italic variations, read off the page's fonts
    (Exam 6U Fall 2018 Q1: the text layer kept the words and lost the list)."""

    L = staticmethod(lambda text, x, bold=False, italic=False: px.StyledLine(text, x, bold, italic))

    def test_bold_bullets_take_their_italic_variations_beneath_them(self):
        L = self.L
        md = px.styled_markdown([
            L("Bolded sample answers indicate unique subject responses, any two of which", 78),
            L("Italicized sample answers are common variations on the unique response.", 78),
            L("ANY TWO THE FOLLOWING:", 78, bold=True),
            L("\u2022", 96), L("Actuarial judgment is subjective while price", 114, bold=True),
            L("optimization is data driven", 114, bold=True),
            L("\uf0a7", 114), L("Price Optimization is objective, based on model results, where", 132, italic=True),
            L("actuarial judgment is subjective", 132, italic=True),
            L("\u2022", 96), L("Actuarial judgment uses internal data while price optimization may use non-", 114, bold=True),
            L("ins data", 114, bold=True),
        ])
        self.assertEqual(md, "\n".join([
            "Bolded sample answers indicate unique subject responses, any two of which",
            "Italicized sample answers are common variations on the unique response.",
            "",
            "**ANY TWO THE FOLLOWING:**",
            "",
            "- **Actuarial judgment is subjective while price optimization is data driven**",
            "  - *Price Optimization is objective, based on model results, where actuarial judgment is subjective*",
            "- **Actuarial judgment uses internal data while price optimization may use non-ins data**",
        ]))

    def test_a_bullet_never_nests_more_than_one_level_deeper(self):
        L = self.L
        md = px.styled_markdown([
            L("\u2022", 96), L("Preserve state regulation", 114, bold=True),
            L("o", 132), L("Maintain state regulation", 150, italic=True),
        ])
        self.assertEqual(md, "- **Preserve state regulation**\n  - *Maintain state regulation*")

    def test_a_wrapped_bold_heading_is_one_heading(self):
        L = self.L
        md = px.styled_markdown([
            L("Needs to state whether the reserves are discounted and the basis of the", 78, bold=True),
            L("interest rate", 78, bold=True),
            L("\uf0a7", 96), L("Discounted or not", 114, italic=True),
        ])
        self.assertEqual(md, "**Needs to state whether the reserves are discounted and the basis of the interest rate**"
                             "\n\n- *Discounted or not*")

    def test_words_ignore_bullets_and_a_hyphen_lost_at_a_line_end(self):
        self.assertEqual(px._words("- **non-ins data**\n  - *o x*"), px._words("nonins data o x"))
        self.assertNotEqual(px._words("ins data"), px._words("nonins data"))


def _page(number: int, text: str) -> "px.Page":
    """A Page carrying one text block, the way `read_pages` builds one."""
    return px.Page(number=number, text=text, blocks=[(0.0, 0.0, text)])


class TestExam6USpring2017(unittest.TestCase):
    """What Exam 6U Spring 2017, the one 6U booklet with a text layer, needed."""

    def test_a_second_level_o_bullet_becomes_a_nested_item(self):
        text = (
            "- the amount of premium deficiency reserves\n"
            "o OR the size of deficiency\n"
            "o OR the liability carried\n"
            "- the date of evaluation\n"
        )
        self.assertEqual(
            px.reflow_block(text).splitlines(),
            [
                "- the amount of premium deficiency reserves",
                "  - OR the size of deficiency",
                "  - OR the liability carried",
                "- the date of evaluation",
            ],
        )

    def test_a_word_starting_with_o_is_not_a_bullet(self):
        self.assertEqual(px.reflow_block("one of the following\nother items"),
                         "one of the following other items")

    def test_the_booklet_ends_at_end_of_examination(self):
        booklet = (
            "1. (1 point)\nDescribe one action.\n"
            "2. (1.5 points)\nDescribe two goals.\n"
            "END OF EXAMINATION\n"
            "POINT VALUE OF QUESTIONS\n1\n1.00\n2\n1.50\nTOTAL\n2.50\n"
        )
        report = (
            "QUESTION 1\nTOTAL POINT VALUE: 1\nSAMPLE ANSWERS\nAn action.\n"
            "QUESTION 2\nTOTAL POINT VALUE: 1.5\nSAMPLE ANSWERS\nTwo goals.\n"
        )
        records = px.cas_records("6u", 2017, "Spring", [_page(1, booklet)], [_page(2, report)])
        self.assertEqual([r["id"] for r in records], ["cas6u-2017s-q1", "cas6u-2017s-q2"])
        self.assertEqual(records[0]["bank"], "exam-6u")
        self.assertNotIn("POINT VALUE", records[1]["body"])
        self.assertNotIn("END OF EXAMINATION", records[1]["body"])

    @unittest.skipUnless(importlib.util.find_spec("pymupdf"), "PyMuPDF not installed")
    def test_a_ruled_table_keeps_its_word_gaps_and_its_commas(self):
        import pymupdf
        doc = pymupdf.open()
        page = doc.new_page()
        # A ruled two-column table whose figures are set as runs placed by
        # position: `extract()` reads them `2 450\n,` and `6900\n,`, the shape
        # Exam 6U Spring 2017's exhibits came out in.
        for rect in ((72, 100, 272, 130), (272, 100, 372, 130), (72, 130, 272, 160), (272, 130, 372, 160)):
            page.draw_rect(rect, color=(0, 0, 0), width=0.8)
        page.insert_text((76, 120), "Net loss reserve", fontsize=10)
        page.insert_text((300, 120), "2", fontsize=10)
        page.insert_text((306, 120), ",450", fontsize=10)
        page.insert_text((76, 150), "Net premium", fontsize=10)
        page.insert_text((300, 150), "6,900", fontsize=10)
        tables = px._find_tables(page)
        self.assertEqual(len(tables), 1)
        md = tables[0][4]
        self.assertIn("| Net loss reserve | 2,450 |", md)
        self.assertIn("| Net premium | 6,900 |", md)


class TestExam6UOldLayouts(unittest.TestCase):
    """Exam 6U's two oldest reports: Fall 2013 numbers `1. Sample Answers` /
    `1. Examiner's Report`, Fall 2012 `1) Sample Answer` with `Part a.` heads."""

    FALL_2013 = (
        "Fall 2013 Exam 6US \u2013 Sample Answers and Examiner\u2019s Report\n"
        "General comments:\n--Some text.\n\n"
        "1. Sample Answers\n\na. Any two of the following:\n\nRaw data was exposure.\n\n"
        "b. Any two of the following:\n\nInsurers had a competitive market.\n\n"
        "1. Examiner\u2019s Report\n\nAll parts are fairly straightforward.\n\n"
        "a. Most common errors were related to expertise.\n\n"
        "b. Most common errors were related to perspective.\n\n"
        "2. Sample Answers\n\nThe whole answer.\n\n2. Examiner\u2019s Report\n\nCandidates did well.\n"
    )
    FALL_2012 = (
        "1) Sample Answer\nPart a.\n\nPrior approval limits increases.\n\nCompulsory coverage.\n\n"
        "Part b.\n\nimpose fines\n\n"
        "Examiner\u2019s Report\nPart a.  Candidates in general responded well.\n"
        "Part b. Candidates also responded well.\n\n"
        "2)  Sample Answer\nPart a.\n\nAn answer.\n\nExaminer\u2019s Report\nPart a. Fine.\n"
    )

    def test_fall_2013(self):
        bounds = px.segment(self.FALL_2013, px.LEGACY_QUESTION_RE)
        self.assertEqual([b.num for b in bounds], [1, 2])
        q1 = px.parse_legacy_question(self.FALL_2013[bounds[0].start : bounds[0].end])
        self.assertEqual([p["label"] for p in q1["parts"]], ["a", "b"])
        self.assertIn("Raw data was exposure.", q1["parts"][0]["samples"][0])
        self.assertTrue(q1["parts"][0]["report"].startswith("Most common errors"))
        self.assertIn("perspective", q1["parts"][1]["report"])
        self.assertIn("fairly straightforward", q1["examiner_report"])
        q2 = px.parse_legacy_question(self.FALL_2013[bounds[1].start : bounds[1].end])
        self.assertEqual(q2["solution"], "The whole answer.")
        self.assertEqual(q2["examiner_report"], "Candidates did well.")

    def test_fall_2012(self):
        bounds = px.segment(self.FALL_2012, px.LEGACY_QUESTION_RE)
        self.assertEqual([b.num for b in bounds], [1, 2])
        q1 = px.parse_legacy_question(self.FALL_2012[bounds[0].start : bounds[0].end])
        self.assertEqual([p["label"] for p in q1["parts"]], ["a", "b"])
        self.assertIn("Compulsory coverage.", q1["parts"][0]["samples"][0])
        self.assertEqual(q1["parts"][1]["samples"], ["impose fines"])
        self.assertTrue(q1["parts"][0]["report"].startswith("Candidates in general"))
        self.assertTrue(q1["parts"][1]["report"].startswith("Candidates also"))


class TestExam7Layouts(unittest.TestCase):
    """The two report layouts the Exam 7 papers added.

    Spring 2018 names the sitting in front of every question heading, and the
    May 2012 and Spring 2013 reports predate `QUESTION N` / `TOTAL POINT VALUE`
    altogether. Each segmented to nothing — or to two stray hits inside a
    prompt — while reporting a run that had merely found few questions.
    """

    LEGACY = (
        "Question 1 Sample Answer\nSolution 1\n"
        "a) Chain ladder = 700,000 x 2.5 = 1,750,000\n"
        "b) x = 550,000\n"
        "Sample 2\na) 700k x 2.5 = 1.75M\nb) x = 1250k - 700k = 550k\n"
        "Examiner Comment\nThe a. part of this question was fairly straightforward.\n"
        "The b. part involved solving a system of equations.\n"
        "Question 2 Sample Answer\nSolution 1\n"
        "Stable earnings reduce the cost of financial distress.\n"
        "Solution 2\nLower taxes on smoothed income.\n"
        "Examiner Comment\nMost candidates listed two reasons.\n"
    )

    def test_a_heading_that_names_the_sitting_still_segments(self):
        report = (
            "SPRING 2018 EXAM 7, QUESTION 1\nTOTAL POINT VALUE: 2\n"
            "SAMPLE ANSWERS\nPart a: 2 points\nSample 1\nIBNR = 400\n"
            "SPRING 2018 EXAM 7, QUESTION 2\nTOTAL POINT VALUE: 1\n"
            "SAMPLE ANSWERS\nPart a: 1 point\nSample 1\nCV = 0.16\n"
        )
        bounds = px.segment(report, px.CAS_QUESTION_RE)
        self.assertEqual([b.num for b in bounds], [1, 2])

    def test_a_title_case_sitting_prefix_still_segments(self):
        # Exam 9 Spring 2017 heads Q20 alone `Spring 2017 EXAM 9, …`.
        report = (
            "SPRING 2017 EXAM 9, QUESTION 19\nTOTAL POINT VALUE: 2.5\n"
            "SAMPLE ANSWERS\nPart a: 2.5 points\nSample 1\nRAROC = 12%\n"
            "Spring 2017 EXAM 9, QUESTION 20\nTOTAL POINT VALUE: 2.5\n"
            "SAMPLE ANSWERS\nPart a: 2.5 points\nSample 1\nEVA = 40\n"
            "SPRING 2017 EXAM 9, QUESTION 21\nTOTAL POINT VALUE: 1.25\n"
        )
        bounds = px.segment(report, px.CAS_QUESTION_RE)
        self.assertEqual([b.num for b in bounds], [19, 20, 21])

    def test_a_title_case_heading_with_its_point_value_segments(self):
        report = (
            "QUESTION 20\nTOTAL POINT VALUE: 2.5\nSAMPLE ANSWERS\nPart a: 2.5 points\n"
            "Sample 1\nx = 1\nQuestion 21\nTotal Point Value: 3.75\nPart a: 3.75 points\n"
            "Sample 1\ny = 2\nQUESTION 22\nTOTAL POINT VALUE: 1\n"
        )
        bounds = px.segment(report, px.CAS_QUESTION_RE)
        self.assertEqual([b.num for b in bounds], [20, 21, 22])
        # Without a point value behind it, `Question 1:` is the legacy layout's.
        self.assertEqual(px.segment(self.LEGACY_BLOCKS, px.CAS_QUESTION_RE), [])

    LEGACY_BLOCKS = (
        "Question 1:\nPart a\nModel Solution 1\nG(x) is increasing and concave.\n"
        "Model Solution 2\nG(0) = 0 and G(1) = 1.\n"
        "Examiner\u2019s Comments:\nMost candidates named two properties.\n"
        "Part b\nModel Solution 1\nb) ELF = 0.25\n"
        "Examiner\u2019s Comments:\nPart (b) was harder.\n"
        "Question 2:\nModel Solution1\na. Protect the insurance system\nb. Fairness\n"
        "Model Solution 2\na. Solvency\nb. Equity\n"
        "Examiner\u2019s Comments\nPart a\nWell answered.\nPart b\nPoorly answered.\n"
    )

    def test_legacy_part_blocks_keep_their_own_samples_and_comments(self):
        bounds = px.segment(self.LEGACY_BLOCKS, px.LEGACY_QUESTION_RE)
        self.assertEqual([b.num for b in bounds], [1, 2])
        parsed = px.parse_legacy_question(
            self.LEGACY_BLOCKS[bounds[0].start : bounds[0].end]
        )
        parts = {p["label"]: p for p in parsed["parts"]}
        self.assertEqual(sorted(parts), ["a", "b"])
        self.assertEqual(len(parts["a"]["samples"]), 2)
        self.assertEqual(parts["b"]["samples"], ["ELF = 0.25"])  # its own `b)` dropped
        self.assertIn("two properties", parts["a"]["report"])
        self.assertEqual(parts["b"]["report"], "Part (b) was harder.")

    def test_model_solutions_with_lettered_parts_and_part_headed_comments(self):
        bounds = px.segment(self.LEGACY_BLOCKS, px.LEGACY_QUESTION_RE)
        parsed = px.parse_legacy_question(
            self.LEGACY_BLOCKS[bounds[1].start : bounds[1].end]
        )
        parts = {p["label"]: p for p in parsed["parts"]}
        self.assertEqual(sorted(parts), ["a", "b"])
        self.assertEqual(len(parts["a"]["samples"]), 2)  # `Model Solution1` splits too
        self.assertIn("Solvency", parts["a"]["samples"][1])
        self.assertEqual(parts["a"]["report"], "Well answered.")
        self.assertEqual(parts["b"]["report"], "Poorly answered.")

    def test_a_table_that_splits_a_legacy_heading_is_not_an_exhibit(self):
        self.assertTrue(px.swallows_structure([["Question", "5:", ""], ["Model Solu", "tion 1", ""]]))
        self.assertTrue(px.swallows_structure([["Model", "Solution 2"], ["1", "300"]]))
        self.assertFalse(px.swallows_structure([["Risk", "Losses"], ["1", "300"], ["2", "400"]]))

    def test_a_model_solution_heading_is_never_folded_into_prose(self):
        # A sample that ends mid-sentence took the next `Model Solution 2`
        # into its own last line, so the two samples read as one — and an
        # unnumbered `Model Solution` took the first line of the answer.
        flat = px.reflow_block(
            "the new hazard groups are homogeneous\nModel Solution 2\n"
            "A risk classification should\nModel Solution\nprotect the system"
        )
        self.assertEqual(
            flat.splitlines(),
            ["the new hazard groups are homogeneous", "Model Solution 2",
             "A risk classification should", "Model Solution", "protect the system"],
        )

    def test_legacy_samples_are_gathered_per_part(self):
        bounds = px.segment(self.LEGACY, px.LEGACY_QUESTION_RE)
        self.assertEqual([b.num for b in bounds], [1, 2])
        parsed = px.parse_legacy_question(self.LEGACY[bounds[0].start : bounds[0].end])
        parts = {p["label"]: p for p in parsed["parts"]}
        self.assertEqual(sorted(parts), ["a", "b"])
        self.assertEqual(len(parts["a"]["samples"]), 2)
        self.assertIn("1,750,000", parts["a"]["samples"][0])
        self.assertIn("1.75M", parts["a"]["samples"][1])
        self.assertIsNone(parsed["points"])

    def test_legacy_commentary_that_names_its_part_is_split(self):
        bounds = px.segment(self.LEGACY, px.LEGACY_QUESTION_RE)
        parsed = px.parse_legacy_question(self.LEGACY[bounds[0].start : bounds[0].end])
        parts = {p["label"]: p for p in parsed["parts"]}
        # The label is the subject of its sentence, so it stays.
        self.assertTrue(parts["a"]["report"].startswith("The a. part"))
        self.assertIn("system of equations", parts["b"]["report"])
        self.assertNotIn("system of equations", parts["a"]["report"])

    def test_legacy_question_without_parts_is_single_part(self):
        bounds = px.segment(self.LEGACY, px.LEGACY_QUESTION_RE)
        parsed = px.parse_legacy_question(self.LEGACY[bounds[1].start : bounds[1].end])
        self.assertEqual(parsed["parts"], [])
        self.assertIn("financial distress", parsed["solution"])
        self.assertIn("smoothed income", parsed["alternatives"][0])
        self.assertIn("two reasons", parsed["examiner_report"])

    def test_a_lettered_list_inside_a_part_is_not_a_new_part(self):
        parsed = px.parse_legacy_question(
            "Solution 1\na) Two reasons:\nb) first\nc) second\n"
            "Solution 2\na) One reason\nb) Another answer\n"
            "a) nested\n"
        )
        labels = [p["label"] for p in parsed["parts"]]
        self.assertEqual(labels, ["a", "b", "c"])

    def test_legacy_points_come_from_the_booklet(self):
        booklet = (
            "1.\n(2.75 points)\nGiven the following:\n"
            "a.\n(1.25 points)\nCalculate the chain ladder estimate.\n"
            "b.\n(1.5 points)\nDetermine the incremental paid loss.\n"
            "2.\n(1 point)\nDescribe two reasons to smooth earnings.\n"
        )
        report = self.LEGACY
        records = px.cas_records("7", 2012, None, [_page(1, booklet)], [_page(2, report)])
        self.assertEqual([r["points"] for r in records], [2.75, 1.0])
        self.assertEqual([p["points"] for p in records[0]["parts"]], [1.25, 1.5])
        self.assertIn("chain ladder estimate", records[0]["parts"][0]["prompt"])
        self.assertEqual(records[0]["id"], "cas7-2012-q1")
        once = px.cas_records("7", 2012, "Spring", [_page(1, booklet)], [_page(2, report)],
                              single_sitting=True)
        self.assertEqual((once[0]["id"], once[0]["session"]), ("cas7-2012-q1", "Spring"))

    # Exam 6C Fall 2013: an answer key, a candidate's answer and a report per
    # question, parts lettered however the grader typed them.
    FALL_2013 = (
        "Question 1\nAnswer key:\na) Insurance is not commerce.\n"
        "b) Any two of the following:\na. Establishes the FIO;\nb. Establishes the FSOC;\n"
        "c. The FSOC may require heightened standards;\n"
        "Actual candidate answer for full marks:\n(a) Paul v. Virginia: state regulation.\n"
        "(b) The FIO collects information.\n"
        "Examiner's report:\n(a) Candidates described the case.\n(b) Candidates did poorly.\n"
        "Question 2\nAnswer key:\nA) Recovery = 279,500\nB) Recovery = 700\n"
        "Actual candidate answer for full marks:\na) \\$279,500\nb) \\$700\n"
        "Examiner's report:\nWell answered.\n"
    )

    def test_an_answer_key_and_a_candidate_answer_are_two_samples(self):
        bounds = px.segment(self.FALL_2013, px.LEGACY_QUESTION_RE)
        self.assertEqual([b.num for b in bounds], [1, 2])
        parsed = px.parse_legacy_question(self.FALL_2013[bounds[0].start : bounds[0].end])
        parts = {p["label"]: p for p in parsed["parts"]}
        self.assertIn("not commerce", parts["a"]["samples"][0])
        self.assertIn("Paul v. Virginia", parts["a"]["samples"][1])
        self.assertIn("described the case", parts["a"]["report"])
        self.assertIn("did poorly", parts["b"]["report"])
        self.assertFalse(any("Candidates" in s for p in parts.values() for s in p["samples"]))

    def test_upper_case_part_letters_are_parts(self):
        bounds = px.segment(self.FALL_2013, px.LEGACY_QUESTION_RE)
        parsed = px.parse_legacy_question(self.FALL_2013[bounds[1].start : bounds[1].end])
        parts = {p["label"]: p for p in parsed["parts"]}
        self.assertEqual(sorted(parts), ["a", "b"])
        self.assertIn("279,500", parts["a"]["samples"][0])
        self.assertIn("700", parts["b"]["samples"][1])

    def test_a_part_the_booklet_never_printed_folds_into_the_one_above(self):
        booklet = (
            "1.\n(1.5 points)\na.\n(0.5 point)\nDescribe the ruling.\n"
            "b.\n(1 point)\nIdentify two implications.\n"
            "2.\n(1 point)\na.\n(0.5 point)\nCalculate.\nb.\n(0.5 point)\nCalculate.\n"
        )
        records = px.cas_records("6c", 2013, "Fall", [_page(1, booklet)], [_page(2, self.FALL_2013)])
        parts = records[0]["parts"]
        self.assertEqual([p["label"] for p in parts], ["a", "b"])
        self.assertIn("c. The FSOC may require", parts[1]["samples"][0])
        self.assertIn("The FIO collects", parts[1]["samples"][1])
        self.assertEqual(records[0]["id"], "cas6c-2013f-q1")

    def test_a_list_lead_in_on_every_page_is_not_furniture(self):
        # Exam 6C Fall 2016 heads a list of mistakes this way on most pages.
        pages = [
            px.Page(number=i, text=f"EXAM 6C FALL 2016 REPORT\nCommon mistakes included:\n- slip {i}")
            for i in range(1, 6)
        ]
        drop = px.furniture_lines(pages)
        self.assertIn("EXAM 6C FALL 2016 REPORT", drop)
        self.assertNotIn("Common mistakes included:", drop)

    def test_a_short_header_on_every_page_is_furniture(self):
        pages = [
            px.Page(number=i, text=f"Exam 6C \u2013 Fall 2013\nQuestion {i}\n(C) 4{i}\nwork {i}")
            for i in range(1, 11)
        ]
        drop = px.furniture_lines(pages)
        self.assertIn("Exam 6C \u2013 Fall 2013", drop)
        self.assertFalse(any(line.startswith("(C)") for line in drop))

    def test_the_legacy_cover_page_splits_the_combined_pdf(self):
        pages = [
            _page(1, "1.\n(2 points)\nGiven the following"),
            _page(2, "Exam 7\nMay 2012\nExaminers’ Report\nwith Sample Solutions"),
            _page(3, "Question 1 Sample Answer\nSolution 1\na) 1,750,000"),
        ]
        self.assertEqual(px._split_combined(pages), 1)

    def test_a_part_named_inside_a_later_parts_report_is_not_a_heading(self):
        parsed = px.parse_cas_question(
            "TOTAL POINT VALUE: 2\nSAMPLE ANSWERS\nPart a: 1 point\nSample 1\nf = 2.06\n"
            "Part b: 1 point\nSample 1\nResidual = -110\n"
            "EXAMINER'S REPORT\nPart a\nApply the constant-variance factor.\n"
            "Part b\nCommon errors include using the factor calculation in\n"
            "Part a.\n- Mislabelling the x-axis\n"
        )
        parts = {p["label"]: p for p in parsed["parts"]}
        self.assertIn("constant-variance", parts["a"]["report"])
        self.assertIn("Mislabelling", parts["b"]["report"])

    def test_a_plural_possessive_report_heading_splits_the_report_off(self):
        parsed = px.parse_cas_question(
            "TOTAL POINT VALUE: 0.5\nSAMPLE ANSWERS\nPart a: 0.5 point\n"
            "Sample Answer 1\nThe CV will be reduced.\n"
            "EXAMINERS\u2019 REPORT\nPart a\nCandidates were expected to explain.\n"
        )
        part = parsed["parts"][0]
        self.assertIn("CV will be reduced", part["samples"][0])
        self.assertNotIn("expected to explain", part["samples"][0])
        self.assertIn("expected to explain", part["report"])

    def test_a_sentence_broken_across_blocks_is_rejoined(self):
        self.assertTrue(px.continues(
            "A very common error was to use the normalized residual from", "part a) instead."))
        self.assertTrue(px.continues(
            "Candidates who did not receive full credit often confused the",
            "process and parameter variance."))

    def test_steps_items_and_sentences_are_not_rejoined(self):
        self.assertFalse(px.continues("= 50k", "x = 1250k"))                 # a worked step
        self.assertFalse(px.continues("Common errors were in the setup of", "f) Describe"))
        self.assertFalse(px.continues("The residuals look random.", "this is fine"))
        self.assertFalse(px.continues("The expected loss ratio is", "| AY | Loss |"))
        self.assertFalse(px.continues("Expenses are expected to fall with", "o Expenses rise"))

    def test_a_sentence_carried_over_the_page_break_is_rejoined(self):
        text, index = px._joined([
            _page(1, "Candidates were expected to explain why the residuals"),
            _page(2, "should be scattered randomly around zero."),
        ])
        self.assertIn("residuals should be scattered", text)
        self.assertEqual(len(index), len(text))
        self.assertEqual(index[text.index("scattered")], 2)

    def test_a_dollar_sign_from_the_text_layer_is_escaped(self):
        # `$25,000 … $10,000` would otherwise pair into one span of math.
        text, _ = px._joined([_page(1, "A limit of $25,000 and a basic limit of $10,000.")])
        self.assertIn(r"of \$25,000 and a basic limit of \$10,000.", text)
        again, _ = px._joined([_page(1, text)])
        self.assertNotIn(r"\\$", again)

    def test_maths_font_letters_and_symbol_bullets_are_normalised(self):
        md = px.normalize_text_layer(
            "\U0001D441\U0001D443\U0001D449 = 12, \U0001D719 = 0.4\n"
            "Credit was given as follows:\n\uf0b7 for identifying the problem\n"
            "\uf0a7 g = ROE x b \uf0a7 g = FCFE growth\n"
        )
        self.assertIn("NPV = 12, \u03c6 = 0.4", md)
        self.assertIn("\n- for identifying the problem", md)
        self.assertIn("\n- g = ROE x b\n- g = FCFE growth", md)
        self.assertEqual(px.normalize_text_layer("higher \uf0e0 CL reacts"), "higher \u2192 CL reacts")

    def test_a_number_alone_on_its_line_starts_a_booklet_question(self):
        booklet = (
            "1.\n(2.75 points)\nGiven the following:\n"
            "The 80.\n2.\n(1 point)\nDescribe it.\n10. (2 points)\nCalculate it.\n"
        )
        self.assertEqual([b.num for b in px.segment(booklet)], [1, 2, 10])


class TestSoaFm2026Layout(unittest.TestCase):
    """The August 2026 SOA FM booklets: numbers, options and keys on their own lines."""

    def _booklet(self):
        return [
            _page(1, "148\n351.\nBank A lends money.\nCalculate the amount.\n"
                     "(A)\n5159\n(B)\n5541\n(C)\n5655\n(D)\n5971\n(E)\n6210\n"
                     "352.\nA zero-coupon bond sells for 640.\nCalculate the face.\n"
                     "(A)\n780\n(B)\n805\n(C)\n830\n(D)\n855\n(E)\n880"),
            _page(2, "149\n353.\nA bond is priced at 950.\nCalculate the duration.\n"
                     "(A)\n4.59\n(B)\n4.62\n(C)\n5.00\n(D)\n5.41\n(E)\n5.45"),
            _page(3, "150\n354.\n\nAt a force of interest, an investment grows.\nCalculate Y.\n"
                     "(A)\n1124\n(B)\n1129\n(C)\n1134\n(D)\n1138\n(E)\n1143"),
        ]

    def test_question_numbers_and_option_values_are_not_page_numbers(self):
        pages = self._booklet()
        drop = px.furniture_lines(pages)
        self.assertNotIn("351.", drop)
        self.assertNotIn("5159", drop)
        text, _ = px._joined(pages)
        self.assertEqual([b.num for b in px.segment(text)], [351, 352, 353, 354])
        self.assertNotIn("148", text)
        self.assertNotIn("150", text)
        bound = px.segment(text)[2]
        _prompt, options = px.split_options(text[bound.start : bound.end])
        self.assertEqual(options["E"], "5.45")

    def test_a_blank_line_inside_a_block_is_a_paragraph_break(self):
        self.assertEqual(
            px.reflow_block("Bank A lends money to\nBank B. \n \nCalculate the amount. \n"),
            "Bank A lends money to Bank B.\n\nCalculate the amount.",
        )

    def test_the_page_number_offset_is_found(self):
        self.assertEqual(px.page_number_offset(self._booklet()), 147)
        self.assertIsNone(px.page_number_offset([_page(1, "no numbers"), _page(2, "here")]))

    def test_solutions_open_on_the_number_over_or_beside_the_key(self):
        solutions = (
            "351.\nSolution: C\nWork 1.\n12.\n3\n"
            "352.  Solution:  C\nWork 2.\n353.  Solution.  E\nWork 3.\n354.  Solution B\nWork 4.\n"
        )
        self.assertEqual(px.answer_key(solutions), {351: "C", 352: "C", 353: "E", 354: "B"})
        self.assertEqual([b.num for b in px.segment(solutions)], [351, 352, 353, 354])


class TestSoaFamLayouts(unittest.TestCase):
    """The SOA's FAM-S and FAM-L sample sets (June and August 2026)."""

    def test_fam_s_solutions_heading_with_a_colon(self):
        solutions = "Question #27\nKey: B\nWork.\nQuestion: #28\nKey: B\nMore.\nQuestion: #29\nKey: C\n"
        self.assertEqual([b.num for b in px.segment(solutions)], [27, 28, 29])

    def test_fam_l_labels_come_from_the_solutions_headings(self):
        solutions = (
            "June 12, 2025: Question 7.41 added\n"
            "Question 1.1\nAnswer C\nWork.\n3.0\n"
            "Question 1.2\nAnswer: E\nMore.\nQuestion# 2.1\nAnswer B\n"
        )
        labels = px.decimal_labels(solutions)
        self.assertEqual(labels, [(1, 1), (1, 2), (2, 1)])
        bounds = px.decimal_bounds(solutions, labels, heading=True)
        self.assertEqual([b.num for b in bounds], [101, 102, 201])
        booklet = (
            "1.1\nDetermine which is NOT true.\n1.2.\nAn equation:\n2.1\n"
            "Calculate.\n2.1.      Another reading.\n"
        )
        cut = px.decimal_bounds(booklet, labels, heading=False)
        self.assertEqual([b.num for b in cut], [101, 102, 201])
        self.assertIn("An equation", booklet[cut[1].start : cut[1].end])
        self.assertIn("Calculate.", booklet[cut[2].start : cut[2].end])

    def test_a_source_note_after_option_e_is_the_prompt(self):
        note = px.SOURCE_NOTE_RE.search("489 [Question 8 on the Fall 2014 exam]")
        self.assertEqual(note.group(0).strip(), "[Question 8 on the Fall 2014 exam]")
        self.assertIsNone(px.SOURCE_NOTE_RE.search("[0, 1]"))


class TestSpring2016Faults(unittest.TestCase):
    """Four faults the CAS Exam 5 Spring 2016 paper exposed.

    Each one silently cost content the documents actually contained: prompts,
    or a question's sample answers. None of them raised, and the run before
    the fix reported 25 clean questions with no prompt text in any of them —
    so each is pinned here by its own failure shape rather than by the fix.
    """

    def test_a_text_layer_set_in_non_breaking_spaces_still_parses(self):
        # Every space in the Spring 2016 text layer is U+00A0, which `[ \t]`
        # does not match: no structural regex fired and the whole paper read
        # as one report half.
        nbsp = (
            "EXAM\u00a05\u00a0SPRING\u00a02016\u00a0SAMPLE\u00a0ANSWERS\u00a0AND\u00a0"
            "EXAMINER\u2019S\u00a0REPORT\nQUESTION\u00a01\u00a0\n"
            "TOTAL\u00a0POINT\u00a0VALUE:\u00a02.5\u00a0\n"
        )
        flat = mdmath.normalize_spaces(nbsp)
        self.assertEqual(len(flat), len(nbsp))  # length-preserving
        self.assertTrue(px.CAS_QUESTION_RE.search(flat))
        self.assertTrue(px.CAS_POINTS_RE.search(flat))
        self.assertRegex(flat, r"(?i)sample answers and examiner")

    def test_a_carriage_return_word_gap_is_one_space(self):
        # The Exam 8 reports of 2012-2014 write every space as TAB, CR, SPACE,
        # NBSP. Nothing matched `TOTAL POINT VALUE` and the paper segmented to
        # no questions at all.
        gap = "\t\r \u00a0"
        text = gap.join(["EXAM", "8", "FALL", "2014", "SAMPLE", "ANSWERS", "AND",
                         "EXAMINER\u2019S", "REPORT"]) + gap + "\nQUESTION" + gap + "1" + gap
        text += "\nTOTAL" + gap + "POINT" + gap + "VALUE:" + gap + "1.25\r\n"
        flat = mdmath.normalize_spaces(text)
        self.assertIn("EXAM 8 FALL 2014 SAMPLE ANSWERS AND", flat)
        self.assertTrue(px.CAS_QUESTION_RE.search(flat))
        self.assertEqual(px.CAS_POINTS_RE.search(flat).group(1), "1.25")
        self.assertTrue(flat.endswith("1.25\r\n"))  # a real line ending survives

    def test_normalize_spaces_leaves_everything_else_alone(self):
        text = "a \u2019quoted\u2019 On\u2010Level \u00d7 value\u00a0here"
        self.assertEqual(
            mdmath.normalize_spaces(text), "a \u2019quoted\u2019 On\u2010Level \u00d7 value here"
        )

    def test_ocr_is_read_at_its_own_resolution_not_the_render_budget(self):
        # At the 110 dpi render budget Tesseract reads "Eamed", "Abenefit",
        # "ofone" and drops an exhibit column. OCR costs CPU, not tokens.
        self.assertGreater(px.OCR_DPI, px.DEFAULT_DPI)

    def test_numbering_and_alignment_are_merged_not_chosen_between(self):
        # Good OCR recovered the booklet's `2.` but not its `1.`, and the
        # numbered path used to replace alignment wholesale — losing every
        # prompt whose number the scan had eaten.
        booklet = (
            "(1.5 points)\nGiven the exposures:\nCalculate the written car-years.\n"
            "2. (2 points)\nGiven the premium:\nCalculate the on-level factor.\n"
        )
        report = (
            "QUESTION 1\nTOTAL POINT VALUE: 1.5\nSAMPLE ANSWERS\n2 x 0.75\n"
            "QUESTION 2\nTOTAL POINT VALUE: 2\nSAMPLE ANSWERS\n1.05 / 1.02\n"
        )
        records = px.cas_records(
            "5", 2016, "Spring", [_page(1, booklet)], [_page(2, report)]
        )
        self.assertEqual([r["num"] for r in records], [1, 2])
        self.assertIn("written car-years", records[0]["body"])
        self.assertIn("on-level factor", records[1]["body"])
        self.assertEqual(records[0]["prompt_source"], "aligned")
        self.assertEqual(records[1]["prompt_source"], "numbered")

    def test_an_aligned_span_never_overlaps_one_numbering_already_owns(self):
        booklet = "2. (2 points)\nGiven the premium:\nCalculate the factor.\n"
        report = (
            "QUESTION 1\nTOTAL POINT VALUE: 2\nSAMPLE ANSWERS\nx\n"
            "QUESTION 2\nTOTAL POINT VALUE: 2\nSAMPLE ANSWERS\ny\n"
        )
        records = px.cas_records(
            "5", 2016, "Spring", [_page(1, booklet)], [_page(2, report)]
        )
        bodies = [r["body"] for r in records]
        self.assertEqual(sum(1 for b in bodies if "Calculate the factor" in b), 1)

    def test_a_heading_with_a_typographic_apostrophe_is_structural(self):
        # Unrecognised, `EXAMINER’S REPORT` folds into the bullet above it,
        # the sample/commentary split never happens, and every part takes the
        # commentary as its answer.
        self.assertTrue(px.is_structural("EXAMINER\u2019S REPORT"))
        self.assertTrue(px.is_structural("SAMPLE ANSWERS"))
        lines = ["- Policy year losses develop to ult", "EXAMINER\u2019S REPORT"]
        self.assertEqual(px.reflow_block("\n".join(lines)).splitlines(), lines)

    def test_boxed_sample_markers_are_not_read_as_a_table(self):
        # A report that boxes its samples puts `Part b:` and `Sample 1` inside
        # the box; read as a table they stop being line-initial and every part
        # after the first loses its sample answer.
        self.assertTrue(px.swallows_structure([
            ["Part b: 0.5 point", ""],
            ["Sample 1 Select the all-year average of 2.01", ""],
        ]))
        self.assertFalse(px.swallows_structure([
            ["Accident Year", "12", "24"], ["2013", "1.44", "1.12"],
        ]))


    def test_the_next_questions_label_is_not_left_on_the_prompt(self):
        booklet = "(2 points)\nCalculate the large deductible premium.\n\n10.\n"
        report = "QUESTION 9\nTOTAL POINT VALUE: 2\nSAMPLE ANSWERS\n619,207\n"
        records = px.cas_records(
            "5", 2016, "Spring", [_page(1, booklet)], [_page(2, report)]
        )
        self.assertTrue(records[0]["body"].endswith("premium."))


class TestSurplusBookletParts(unittest.TestCase):
    """A booklet part the report never prices, from a span that over-ran."""

    BOOKLET = (
        "1. (2.5 points)\nGiven the following:\n"
        "a. (2 points)\nCalculate the indicated change.\n"
        "b. (0.5 points)\nDiscuss two benefits.\n"
        "c. (0.5 points)\nThis one belongs to question 2.\n"
    )

    def test_a_part_that_breaks_the_report_total_is_dropped(self):
        parts = [
            {"label": "a", "points": 2.0, "samples": ["x"], "report": ""},
            {"label": "b", "points": 0.5, "samples": ["y"], "report": ""},
        ]
        warnings: list[str] = []
        px.attach_part_prompts(self.BOOKLET, parts, 2.5, warnings)
        self.assertEqual([p["label"] for p in parts], ["a", "b"])
        self.assertEqual(sum(p["points"] for p in parts), 2.5)
        self.assertIn("booklet part c", warnings[0])

    def test_a_part_the_total_has_room_for_is_still_added(self):
        parts = [
            {"label": "a", "points": 2.0, "samples": ["x"], "report": ""},
            {"label": "b", "points": 0.5, "samples": ["y"], "report": ""},
        ]
        warnings: list[str] = []
        px.attach_part_prompts(self.BOOKLET, parts, 3.0, warnings)
        self.assertEqual([p["label"] for p in parts], ["a", "b", "c"])
        self.assertEqual(warnings, [])

    def test_with_no_total_known_nothing_is_dropped(self):
        parts = [{"label": "a", "points": 2.0, "samples": ["x"], "report": ""}]
        px.attach_part_prompts(self.BOOKLET, parts, None, [])
        self.assertEqual([p["label"] for p in parts], ["a", "b", "c"])

    def test_a_question_the_report_prices_whole_takes_no_parts_that_do_not_price_it(self):
        # Exam 6C Fall 2018 Q10 (1.5 points, no parts) ran on into Q11's parts.
        booklet = (
            "(1.5 points)\nContrast three elements of the pools.\n"
            "a. (2 points)\nDescribe the flood program.\nb. (1 point)\nDescribe four variables.\n"
        )
        parts: list[dict] = []
        warnings: list[str] = []
        stem = px.attach_part_prompts(booklet, parts, 1.5, warnings)
        self.assertEqual(parts, [])
        self.assertIn("Contrast three elements", stem)
        self.assertIn("booklet parts a, b dropped", warnings[0])

    def test_a_report_total_the_booklet_and_the_parts_contradict_is_a_misprint(self):
        # Exam 6C Fall 2014 Q15: report total 1.75, booklet (2.75 points), and
        # parts of 0.75, 1.5 and 0.5 in both.
        booklet = (
            "15. (2.75 points)\nGiven OSFI's guideline B-9:\n"
            "a. (0.75 point)\nDescribe.\nb. (1.5 points)\nCalculate.\nc. (0.5 point)\nExplain.\n"
        )
        report = (
            "QUESTION 15\nTOTAL POINT VALUE: 1.75\nSAMPLE ANSWERS\n"
            "Part a: 0.75 point\nSample 1\nx\nPart b: 1.5 points\nSample 1\ny\n"
            "Part c: 0.5 point\nSample 1\nz\n"
        )
        record = px.cas_records("6c", 2014, "Fall", [_page(1, booklet)], [_page(2, report)])[0]
        self.assertEqual(record["points"], 2.75)
        self.assertTrue(any("taken as a misprint" in w for w in record["warnings"]))

    def test_a_single_part_question_loses_its_redundant_total(self):
        stem = px.attach_part_prompts("(2.5 points)\n\nCalculate the premium.\n", [])
        self.assertEqual(stem.strip(), "Calculate the premium.")


class TestUnreadableSamples(unittest.TestCase):
    """Naming the sample answers that will not ship as explanations."""

    def test_a_flattened_triangle(self):
        self.assertIsNotNone(px.unreadable_sample(
            "AY 12 - 24\n24 - 36\n1.118\n2.053\n1.256\n3.143\n"
        ))

    def test_a_row_holding_a_whole_column(self):
        self.assertIsNotNone(px.unreadable_sample(
            "| Class | Loss Ratio |\n|---|---|\n| A B C | 76.7% 71.9% 79.0% |\n"
        ))

    def test_space_aligned_columns_that_never_became_a_table(self):
        self.assertIsNotNone(px.unreadable_sample(
            "2013      .917         .92            1\n"
            "2014      .889         .887\n"
            "2015      .867         .12\n"
        ))

    def test_calculation_steps_run_onto_one_line(self):
        self.assertIsNotNone(px.unreadable_sample(
            "2013 EP x On-Level Factor = 1500 x 1.0484 = 1572.54 = On-Level EP "
            "2013 Loss x On-Level Factor x Loss Trend = 800 x 1.0164 = 888.9\n"
        ))

    def test_characters_from_an_unmappable_font(self):
        self.assertIsNotNone(px.unreadable_sample(
            "Average fixed expenses = 137.7\n600 \u072b137.7\n"
            "1 \u0d241593 \u072b1023.59\n"
        ))

    def test_a_readable_sample_is_left_alone(self):
        for good in [
            "Credibility = sqrt(109/683) = 39.95%\n"
            "Complement = 8.5% (countrywide indication)\n"
            "Weighted = 41.99% x 39.95% + 60.05% x 8.5% = 21.88%\n",
            "Insured A = 1000+2000+3000+4000 = 10,000\n",
            "| Territory | Indicated |\n|---|---|\n| A | 1.275 |\n| B | 0.919 |\n",
            "",
        ]:
            self.assertIsNone(px.unreadable_sample(good), good[:40])

    def test_flags_name_the_part_they_belong_to(self):
        record = {
            "solution": "",
            "parts": [
                {"label": "a", "samples": ["1.118\n2.053\n1.256\n3.143\n"]},
                {"label": "b", "samples": ["Select the industry average and justify it."]},
            ],
        }
        flags = px.rewrite_flags(record)
        self.assertEqual(len(flags), 1)
        self.assertTrue(flags[0].startswith("part a:"))


class TestBookletCoverageReport(unittest.TestCase):
    """The report has to say when the booklet was not read at all."""

    @staticmethod
    def _records(sources):
        return [
            {
                "num": i + 1, "id": f"cas5-2016s-q{i + 1}", "needs_vision": not src,
                "ocr": False, "warnings": [], "rewrite_flags": [], "prompt_source": src,
                "solution": "x", "parts": [], "pages": {"question": [], "solution": []},
                "body": "", "options": {}, "answer": None,
            }
            for i, src in enumerate(sources)
        ]

    def _report(self, sources, split):
        with tempfile.TemporaryDirectory() as tmp:
            return px.write_report(
                Path(tmp) / "report.md", self._records(sources), 110, 0, split
            )

    def test_a_booklet_that_yielded_nothing_is_called_out(self):
        text = self._report(["", "", ""], px.SplitInfo(97, 30))
        self.assertIn("cut at page **31** of 97", text)
        self.assertIn("prompts placed: **0 of 3**", text)
        self.assertIn("No prompt came out of the booklet at all", text)

    def test_a_split_that_found_no_booklet_is_called_out(self):
        text = self._report(["", ""], px.SplitInfo(97, 0))
        self.assertIn("every page in the report half", text)

    def test_a_healthy_run_gets_the_routes_and_no_banner(self):
        text = self._report(["numbered", "aligned", "aligned"], px.SplitInfo(97, 30))
        self.assertIn("prompts placed: **3 of 3**", text)
        self.assertIn("1 by the booklet's own numbering", text)
        self.assertIn("2 by point-value alignment", text)
        self.assertNotIn("No prompt came out", text)

    def test_two_documents_report_their_halves_without_a_cut(self):
        text = self._report(["numbered"], px.SplitInfo(40, 12, combined=False))
        self.assertIn("booklet: **12** page(s)", text)
        self.assertNotIn("cut at page", text)


# ─── Tables, furniture, reflow ────────────────────────────────────────────────


class TestTables(unittest.TestCase):
    def test_rows_to_markdown(self):
        md = px.rows_to_markdown([["Policy", "Vehicles"], ["A", "2"], ["B", "3"]])
        self.assertEqual(md.splitlines()[0], "| Policy | Vehicles |")
        self.assertEqual(md.splitlines()[1], "|---|---|")
        self.assertIn("| B | 3 |", md)

    def test_empty_columns_are_dropped(self):
        md = px.rows_to_markdown([
            ["", "AY", "", "Frequency", ""],
            ["", "2013", "", "0.100", ""],
            ["", "2014", "", "0.100", ""],
        ])
        self.assertEqual(md.splitlines()[0], "| AY | Frequency |")
        self.assertEqual(md.splitlines()[1], "|---|---|")

    def test_ragged_rows_are_padded(self):
        md = px.rows_to_markdown([["a", "b", "c"], ["1"]])
        self.assertIn("| 1 |  |  |", md)

    def test_exhibit_with_letter_labels_is_plausible(self):
        self.assertTrue(px.plausible_table([
            ["Policy", "Vehicles", "Effective Date"],
            ["A", "2", "January 1, 2018"],
            ["B", "3", "March 1, 2018"],
        ]))

    def test_option_list_is_not_a_table(self):
        self.assertFalse(px.plausible_table([
            ["1. Calculate x", ""], ["(A)", "1"], ["(B)", "2"], ["(C)", "3"],
        ]))

    def test_prose_is_not_a_table(self):
        self.assertFalse(px.plausible_table([
            ["A survey of a group's viewing habits over the last year revealed"],
            ["the following information about the three sports they watched"],
            ["and the overlap between them, which the candidate must combine"],
        ]))

    def test_single_row_is_not_a_table(self):
        self.assertEqual(px.rows_to_markdown([["only"]]), "")


class TestFurnitureAndReflow(unittest.TestCase):
    def test_repeated_footer_is_found(self):
        pages = [
            px.Page(number=i, text=f"Exam P Sample Questions\nbody {i}\nPage {i} of 3")
            for i in (1, 2, 3)
        ]
        drop = px.furniture_lines(pages)
        self.assertIn("Exam P Sample Questions", drop)
        self.assertIn("Page 2 of 3", drop)
        self.assertNotIn("body 2", drop)

    def test_a_repeated_structural_marker_is_not_furniture(self):
        # `Sample Answer 1` heads an answer on most pages of a CAS report.
        pages = [
            px.Page(number=i, text=f"EXAM 5 FALL 2016 REPORT\nSample Answer 1\nwork {i}")
            for i in range(1, 6)
        ]
        drop = px.furniture_lines(pages)
        self.assertIn("EXAM 5 FALL 2016 REPORT", drop)
        self.assertNotIn("Sample Answer 1", drop)

    def test_report_section_headings_on_every_page_are_not_furniture(self):
        # Exam 6C Spring 2014 sets one question to a page, so its section
        # headings repeat as often as the running header above them.
        pages = [
            px.Page(
                number=i,
                text="SAMPLE ANSWERS AND EXAMINER’S REPORT\n"
                f"QUESTION {i}\nSAMPLE ANSWERS\nwork {i}\nEXAMINER’S REPORT\nnote {i}",
            )
            for i in range(1, 6)
        ]
        drop = px.furniture_lines(pages)
        self.assertIn("SAMPLE ANSWERS AND EXAMINER’S REPORT", drop)
        self.assertNotIn("SAMPLE ANSWERS", drop)
        self.assertNotIn("EXAMINER’S REPORT", drop)

    def test_reflow_joins_wrapped_lines(self):
        out = px.reflow_block("Calculate the percentage of the\ngroup that watched none.")
        self.assertEqual(out, "Calculate the percentage of the group that watched none.")

    def test_calculation_steps_stay_on_their_own_lines(self):
        out = px.reflow_block(
            "AY 2013: (7,500 - 1,000) * 0.25 / 0.7 = 2,321\n"
            "AY 2014: (8,600 - 600) * 0.22 / 0.92 = 1,913\n"
            "Total Expected Emergence = 4,234"
        )
        self.assertEqual(len(out.splitlines()), 3)

    def test_reflow_keeps_list_items_apart(self):
        out = px.reflow_block("Given:\n(i) 28% watched\ngymnastics\n(ii) 29% watched")
        self.assertEqual(
            out.splitlines(),
            ["Given:", "(i) 28% watched gymnastics", "(ii) 29% watched"],
        )

    def test_a_bullet_on_its_own_line_joins_its_text(self):
        out = px.reflow_block(
            "Common mistakes included:\n\u2022\nNot taking half of the exposures\n"
            "\u2022\nNot including all the policies\n\u2022\nCalculating earned instead"
        )
        self.assertEqual(
            out.splitlines(),
            [
                "Common mistakes included:",
                "- Not taking half of the exposures",
                "- Not including all the policies",
                "- Calculating earned instead",
            ],
        )

    def test_a_bullet_line_keeps_its_trailing_space(self):
        # PDF text lines carry trailing spaces; the real report extracts "\u2022 ".
        self.assertEqual(
            px.merge_lone_bullets(["\u2022 ", "Not taking half", "\u2022 ", "Not including"]),
            ["- Not taking half", "- Not including"],
        )

    def test_merge_lone_bullets_leaves_normal_lines_alone(self):
        self.assertEqual(
            px.merge_lone_bullets(["- already a bullet", "plain text"]),
            ["- already a bullet", "plain text"],
        )

    def test_reflow_dehyphenates(self):
        self.assertEqual(px.reflow_block("expo-\nsure"), "exposure")

    def test_reflow_keeps_a_compound_hyphen(self):
        # `age-\nto-age` is one compound broken at a real hyphen, not a wrap.
        self.assertEqual(px.reflow_block("age-\nto-age factors"), "age-to-age factors")

    def test_columnar_lines_become_a_table(self):
        md = px.columnar_table([
            "Policy   Number of Vehicles   Effective Date",
            "A        2                    January 1, 2018",
            "B        3                    March 1, 2018",
        ])
        self.assertIsNotNone(md)
        self.assertIn("| Policy | Number of Vehicles | Effective Date |", md)
        self.assertIn("| B | 3 | March 1, 2018 |", md)

    def test_columnar_rejects_prose(self):
        self.assertIsNone(px.columnar_table([
            "A survey of a group revealed the following.",
            "Calculate the percentage that watched none.",
            "All policies are semi-annual.",
        ]))

    def test_split_columnar_keeps_prose_runs_together(self):
        segments = px.split_columnar([
            "Given the following information about the",
            "policies in force during the year:",
            "Policy   Vehicles   Term",
            "A        2          6 months",
            "B        3          6 months",
            "Calculate the written exposures for the",
            "calendar year.",
        ])
        kinds = [kind for kind, _ in segments]
        self.assertEqual(kinds, ["prose", "table", "prose"])
        self.assertIn("| A | 2 | 6 months |", segments[1][1])
        self.assertEqual(
            px.reflow_block(segments[0][1]),
            "Given the following information about the policies in force during the year:",
        )

    def test_page_markdown_drops_furniture_and_keeps_tables(self):
        page = px.Page(
            number=1,
            text="",
            blocks=[(0.0, 0.0, "Page 1 of 3\nGiven the following:"), (10.0, 0.0, "\x00TABLE\x00| a | b |\n|---|---|\n| 1 | 2 |")],
        )
        md = px.page_markdown(page, {"Page 1 of 3"})
        self.assertNotIn("Page 1", md)
        self.assertIn("Given the following:", md)
        self.assertIn("| 1 | 2 |", md)


class TestTokenEstimate(unittest.TestCase):
    def test_residual_is_far_below_baseline(self):
        rec = {
            "body": "x" * 800,
            "options": {"A": "1", "B": "2"},
            "solution": "y" * 600,
            "parts": [],
            "examiner_report": "",
            "pages": {"question": [1]},
            "needs_vision": False,
        }
        est = px.token_estimate([rec] * 10)
        self.assertLess(est["residual_in"] + est["residual_out"],
                        est["baseline_in"] + est["baseline_out"])


# ─── Classification ───────────────────────────────────────────────────────────


class TestClassifier(unittest.TestCase):
    def test_ontology_hit_is_confident(self):
        judgment = qc.classify(
            {
                "bank": "exam-p",
                "body": "Calculate the conditional probability that the loss exceeds 2.",
                "solution": "Use Bayes' theorem with the law of total probability.",
                "options": {},
                "parts": [],
            },
            qc.concept_index(Path(".")),
        )
        self.assertTrue(judgment["topic"])
        self.assertEqual(judgment["learning_objective"], "General Probability")

    def test_unmatched_question_is_flagged_for_review(self):
        judgment = qc.classify(
            {"bank": "exam-p", "body": "qqqq zzzz", "solution": "", "options": {}, "parts": []},
            {},
        )
        self.assertTrue(judgment["needs_review"])

    def test_difficulty_scales_with_solution_length(self):
        index = qc.concept_index(Path("."))
        easy = qc.classify(
            {"bank": "exam-p", "body": "Calculate E[X].", "solution": "E[X] = 2.",
             "options": {}, "parts": []}, index)
        hard = qc.classify(
            {"bank": "exam-p", "body": "Calculate E[X].",
             "solution": "step\n" * 40 + "$$x$$\n" * 6, "options": {}, "parts": []}, index)
        self.assertEqual(easy["difficulty"], "easy")
        self.assertEqual(hard["difficulty"], "hard")

    def test_wiki_links_are_plus_encoded_and_deduped(self):
        judgment = qc.classify(
            {"bank": "exam-p", "body": "Bayes theorem and conditional probability",
             "solution": "", "options": {}, "parts": []},
            qc.concept_index(Path(".")),
        )
        self.assertTrue(all(link.startswith("Concepts/") for link in judgment["wiki_link"]))
        self.assertTrue(all(" " not in link for link in judgment["wiki_link"]))
        self.assertEqual(len(judgment["wiki_link"]), len(set(judgment["wiki_link"])))


# ─── File writing ─────────────────────────────────────────────────────────────


class TestWriter(unittest.TestCase):
    RECORD = {
        "num": 4,
        "id": "p-004",
        "bank": "exam-p",
        "type": "multiple-choice",
        "body": "An urn contains 10 balls.\n\nCalculate the number of blue balls.",
        "options": {"A": "4", "B": "20", "C": "24", "D": "44", "E": "64"},
        "answer": "A",
        "points": 1,
        "parts": [],
        "solution": "Let x be the count. Then x = 4.",
        "pages": {"question": [1], "solution": [2]},
        "needs_vision": False,
        "warnings": [],
    }
    JUDGMENT = {
        "id": "p-004",
        "topic": "Combinatorics",
        "learning_objective": "General Probability",
        "difficulty": "easy",
        "wiki_link": ["Concepts/Combinatorics", "Concepts/Conditional+Probability"],
    }

    def test_multiple_choice_file(self):
        md = qw.render(self.RECORD, self.JUDGMENT)
        self.assertTrue(md.startswith("---\n"))
        self.assertIn('id: "p-004"\n', md)
        self.assertIn('exam: "Probability"\n', md)
        self.assertIn('answer: "A"\n', md)
        self.assertIn("- A) 4\n", md)
        self.assertIn("- E) 64\n", md)
        self.assertIn("## Explanation\n", md)
        self.assertLess(md.index("wiki_link:"), md.index("answer:"))
        self.assertNotIn("verification:", md)  # verify_check.py --sync owns it

    def test_options_are_not_duplicated_in_the_explanation(self):
        md = qw.render(self.RECORD, self.JUDGMENT)
        self.assertEqual(md.count("- A) 4"), 1)

    def test_multi_part_file(self):
        record = {
            "num": 3,
            "id": "cas5-2019s-q3",
            "bank": "exam-5",
            "type": "multi-part",
            "body": "Given the following:\n\n| Policy | Vehicles |\n|---|---|\n| A | 2 |",
            "options": {},
            "answer": None,
            "points": 2.5,
            "year": 2019,
            "session": "Spring",
            "parts": [
                {"label": "a", "points": 0.5, "samples": ["0.5 x (2 + 3) = 2.5"],
                 "report": "Apply the 0.5 factor."},
                {"label": "b", "points": 2.0, "samples": ["Earned exposure is 1.75."],
                 "report": "Watch the effective dates."},
            ],
            "solution": "",
            "examiner_report": "Generally well answered.",
            "pages": {"question": [4], "solution": [20]},
            "needs_vision": False,
            "warnings": [],
        }
        md = qw.render(record, {
            "id": "cas5-2019s-q3",
            "topic": "Exposure Base",
            "learning_objective": "Ratemaking",
            "difficulty": "medium",
            "wiki_link": ["Concepts/Exposure+Base"],
        })
        self.assertIn('type: multi-part\n', md)
        self.assertIn("year: 2019\n", md)
        self.assertIn("session: Spring\n", md)
        self.assertIn("## Part a (0.5 points)\n", md)
        self.assertIn("## Part b (2 points)\n", md)
        self.assertIn("### Explanation\n", md)
        self.assertIn("### Examiner Report\n", md)
        self.assertIn("Apply the 0.5 factor.", md)
        self.assertNotIn("answer:", md.split("---")[1])

    def test_point_label_is_singular_only_at_one(self):
        self.assertEqual(px.points_label(1), "1 point")
        self.assertEqual(px.points_label(0.5), "0.5 points")
        self.assertEqual(px.points_label(2.25), "2.25 points")
        self.assertEqual(px.points_label(2.0), "2 points")

    def test_per_part_explanation_override(self):
        record = {
            "num": 16, "id": "cas5-2016f-q16", "bank": "exam-5", "type": "multi-part",
            "body": "Given the following:", "options": {}, "answer": None, "points": 1.5,
            "parts": [
                {"label": "a", "points": 0.75, "samples": ["garbled 100 150"], "report": "r"},
                {"label": "b", "points": 0.75, "samples": ["fine as is"], "report": "r"},
            ],
            "solution": "", "pages": {"question": [1], "solution": [2]},
            "needs_vision": False, "warnings": [],
        }
        md = qw.render(record, {"topic": "T", "learning_objective": "L",
                                "difficulty": "medium", "wiki_link": ["Concepts/T"]},
                       explanation="## Part a\n\nA proper triangle.")
        self.assertIn("A proper triangle.", md)
        self.assertNotIn("garbled", md)
        self.assertIn("fine as is", md)  # the part not named keeps the publisher's

    LEGACY_RECORD = {
        "num": 3, "id": "cas7-2012-q3", "bank": "exam-7", "type": "multi-part",
        "body": "Given the triangle:", "options": {}, "answer": None, "points": None,
        "year": 2012, "session": "Spring",
        "parts": [
            {"label": "a", "points": 1.5, "samples": ["f = 1.613"], "report": ""},
            {"label": "b", "points": 0.75, "samples": ["Random around zero."], "report": ""},
        ],
        "solution": "", "examiner_report": "Most candidates knew the weighted LDF.",
        "pages": {"question": [1], "solution": [2]}, "needs_vision": False, "warnings": [],
    }
    JUDGED = {"topic": "T", "learning_objective": "L", "difficulty": "medium",
              "wiki_link": ["Concepts/T"]}

    def test_a_missing_total_is_the_sum_of_the_parts(self):
        md = qw.render(self.LEGACY_RECORD, self.JUDGED)
        self.assertIn("\npoints: 2.25\n", md)

    def test_a_question_wide_report_goes_under_the_last_part(self):
        md = qw.render(self.LEGACY_RECORD, self.JUDGED)
        part_b = md.split("## Part b")[1]
        self.assertIn("### Examiner Report\nMost candidates knew the weighted LDF.", part_b)
        self.assertNotIn("weighted LDF", md.split("## Part b")[0])

    def test_a_question_wide_report_opens_the_first_part_that_has_its_own(self):
        # C13: the report's opening paragraph, printed above `Part a`, used to
        # be dropped whenever a part carried commentary of its own.
        record = dict(self.LEGACY_RECORD, parts=[
            self.LEGACY_RECORD["parts"][0],
            dict(self.LEGACY_RECORD["parts"][1], report="Part b comment."),
        ])
        md = qw.render(record, self.JUDGED)
        part_b = md.split("## Part b")[1]
        self.assertIn(
            "### Examiner Report\nMost candidates knew the weighted LDF.\n\nPart b comment.", part_b
        )
        self.assertNotIn("weighted LDF", md.split("## Part b")[0])
        self.assertEqual(md.count("weighted LDF"), 1)

    def test_report_override_replaces_the_named_part(self):
        record = qw.apply_report_override(
            dict(self.LEGACY_RECORD, parts=[dict(p, report="garbled \u0d6b") for p in self.LEGACY_RECORD["parts"]]),
            "## Part b\nRe-read from the page.",
        )
        self.assertEqual(record["parts"][1]["report"], "Re-read from the page.")
        self.assertEqual(record["parts"][0]["report"], "garbled \u0d6b")
        whole = qw.apply_report_override(self.LEGACY_RECORD, "The question as a whole.")
        self.assertEqual(whole["examiner_report"], "The question as a whole.")

    def test_the_booklet_split_wins_when_only_it_closes_on_the_total(self):
        parts = [{"label": "a", "points": 4.0}, {"label": "b", "points": 1.5}]
        prompts = {"a": {"points": 4.0, "prompt": "x"}, "b": {"points": 1.0, "prompt": "y"}}
        warnings: list[str] = []
        px._prefer_closing_points(parts, prompts, 5.0, warnings)
        self.assertEqual([p["points"] for p in parts], [4.0, 1.0])
        self.assertEqual(len(warnings), 1)
        # When the report's own split closes, it stands.
        parts = [{"label": "a", "points": 4.0}, {"label": "b", "points": 1.0}]
        px._prefer_closing_points(parts, {"a": {"points": 3.5}, "b": {"points": 1.5}}, 5.0, None)
        self.assertEqual([p["points"] for p in parts], [4.0, 1.0])

    def test_single_part_cas_question_uses_the_implicit_part_sections(self):
        record = dict(self.LEGACY_RECORD, parts=[], solution="Stable earnings.",
                      examiner_report="Most listed two.", points=1.0)
        md = qw.render(record, self.JUDGED)
        self.assertIn("### Explanation\nStable earnings.", md)
        self.assertIn("### Examiner Report\nMost listed two.", md)
        self.assertNotRegex(md, r"(?m)^## Explanation")

    def test_a_moved_question_records_its_paper(self):
        md = qw.render(self.LEGACY_RECORD, dict(self.JUDGED, bank="exam-9"))
        head = md.split("---")[1]
        self.assertIn('exam: "Exam 9"', head)
        self.assertIn('originally_exam: "Exam 7"', head)
        self.assertEqual(qw.filed_bank(self.LEGACY_RECORD, {"bank": "exam-9"}), "exam-9")
        off = qw.render(self.LEGACY_RECORD, dict(self.JUDGED, off_syllabus=True)).split("---")[1]
        self.assertIn("off_syllabus: true", off)
        self.assertNotIn("originally_exam", off)

    def test_split_explanation_override(self):
        out = qw.split_explanation_override("## Part a\nfirst\n## Part b\nsecond")
        self.assertEqual(out, {"a": "first", "b": "second"})
        self.assertEqual(qw.split_explanation_override("no headings"), {"": "no headings"})

    def test_explanation_override_wins(self):
        md = qw.render(self.RECORD, self.JUDGMENT, explanation="Rewritten by hand.")
        self.assertIn("Rewritten by hand.", md)
        self.assertNotIn("Let x be the count", md)

    def test_body_is_normalised(self):
        record = dict(self.RECORD, body="cost \u00d7 rate for the group\u2019s policy")
        md = qw.render(record, self.JUDGMENT)
        self.assertIn("group's", md)

    def test_frontmatter_quoting_escapes_quotes(self):
        judgment = dict(self.JUDGMENT, topic='Bayes "Theorem"')
        md = qw.render(self.RECORD, judgment)
        self.assertIn('topic: "Bayes \\"Theorem\\""', md)


# ─── End-to-end over a synthetic PDF ──────────────────────────────────────────


def _make_pdf(path: Path, pages: list[str]) -> None:
    import pymupdf

    doc = pymupdf.open()
    for body in pages:
        page = doc.new_page()
        page.insert_textbox(pymupdf.Rect(56, 56, 556, 736), body, fontsize=11)
    doc.save(path)
    doc.close()


# ─── CAS MAS papers: a scanned multiple-choice booklet plus a key ─────────────


def _scan_page(number: int, text: str, ocred: bool = True) -> "px.Page":
    """A scanned page read by OCR (or, with `ocred=False`, a text-layer page).

    OCR returns a question's margin label as a block of its own, above the
    prompt's first block, which is what the page is built with here.
    """
    first, _, rest = text.partition("\n")
    blocks = [(0.0, 0.0, first), (1.0, 0.0, rest)] if rest else [(0.0, 0.0, text)]
    return px.Page(number=number, text=text, blocks=blocks, ocred=ocred, n_images=1)


class TestMasPapers(unittest.TestCase):
    """What Spring 2019 MAS-I and Fall 2019 MAS-II taught the extractor."""

    def test_full_stop_options_and_a_letter_alone_on_its_line(self):
        prompt, options = px.split_options(
            "Determine which are true.\n\nA. I only\nB. II only\nC. III only\n"
            "D. I, II and III\nE.\nThe answer is not given by (A), (B), (C), or (D)"
        )
        self.assertEqual(prompt, "Determine which are true.")
        self.assertEqual(options["A"], "I only")
        # Nothing may be stripped off the end: `…, or (D)` keeps its bracket.
        self.assertEqual(options["E"], "The answer is not given by (A), (B), (C), or (D)")

    def test_bank_shaped_options_are_read_back(self):
        # How a `--prompts` transcription carries its corrected options.
        prompt, options = px.split_options("Calculate $k$.\n\n- A) 1\n- B) 2\n- C) 3")
        self.assertEqual(prompt, "Calculate $k$.")
        self.assertEqual(options, {"A": "1", "B": "2", "C": "3"})

    def test_e_g_is_not_option_e(self):
        _prompt, options = px.split_options("A) 1\nB) 2\nE.g. this is prose")
        self.assertNotIn("E", options)

    def test_option_lines_are_not_reflowed_together(self):
        md = px.reflow_block("A. Less than 4\nB. At least 4\nE.\nAt least 16")
        self.assertIn("A. Less than 4\nB. At least 4\nE.", md)

    def test_key_set_one_cell_to_a_line_with_a_double_answer(self):
        key_text = "Final Answer Key\nNumber\nAnswer Key\n1\nB\n2 \nC \n\n28\nB & E\n29\nA\n"
        self.assertEqual(px.answer_key(key_text), {1: "B", 2: "C", 29: "A"})
        self.assertEqual(px.accepted_answers(key_text), {28: ["B", "E"]})

    def test_a_question_is_a_page_unless_the_page_says_it_continues(self):
        pages = [
            _scan_page(5, "ly\nCalculate x.\nA. 1\nB. 2"),
            _scan_page(6, "23\nCalculate y.\nQuestion #2 continued on the next page."),
            _scan_page(7, "a table of output\nA. 3\nB. 4"),
            _scan_page(8, "3\nCalculate z.\nA. 5\nB. 6"),
        ]
        text, index = px._joined(pages, set())
        bounds = px.page_bounds(text, index, pages, expected=3)
        self.assertEqual([b.num for b in bounds], [1, 2, 3])
        second = text[bounds[1].start : bounds[1].end]
        self.assertIn("Calculate y.", second)
        self.assertIn("a table of output", second)
        # The OCR'd margin label (`23` for `2.`) is not part of the prompt.
        self.assertFalse(second.lstrip().startswith("23"))
        self.assertTrue(text[bounds[0].start : bounds[0].end].lstrip().startswith("Calculate x."))

    def test_page_order_is_refused_when_it_disagrees_with_the_key(self):
        pages = [_scan_page(5, "1\nCalculate x.\nA. 1"), _scan_page(6, "2\nCalculate y.\nA. 2")]
        text, index = px._joined(pages, set())
        self.assertEqual(px.page_bounds(text, index, pages, expected=3), [])

    def test_instructions_booklet_and_key_are_split(self):
        pages = [
            _scan_page(1, "1. This 90 point examination consists of 45 multiple choice "
                     "questions each worth 2 points."),
            _scan_page(2, "10. The exam survey is available.\nEND OF INSTRUCTIONS"),
            _scan_page(3, "1.\nCalculate x."),
            _scan_page(4, "Exam MAS-II Fall 2019 FINAL\nAnswer\n" + "".join(
                f"{n}\n{'ABCDE'[n % 5]}\n" for n in range(1, 13)), ocred=False),
        ]
        self.assertEqual(px._split_mc_paper(pages), (2, 3))
        self.assertEqual(px.points_per_question(pages[:2]), 2.0)
        self.assertIsNone(px.points_per_question(pages[2:3]))

    def test_an_ocr_variant_of_the_running_header_is_furniture(self):
        pages = [_scan_page(n, "Exam MAS-I Spring 2019\nprompt text %d" % n) for n in range(1, 9)]
        pages.append(_scan_page(9, "Exam MAS.-I Spring 2019\nprompt text nine"))
        drop = px.furniture_lines(pages)
        self.assertIn("Exam MAS.-I Spring 2019", drop)
        self.assertNotIn("prompt text nine", drop)

    def test_sitting_ids_points_and_the_double_key(self):
        booklet = [
            _scan_page(5, "ly\nCars arrive at rate two.\nA. 1\nB. 2\nC. 3\nD. 4\nE. 5"),
            _scan_page(6, "23\nCalculate the variance.\nA. 1\nB. 2\nC. 3\nD. 4\nE. 5"),
        ]
        key = [_scan_page(7, "Answer Key\n1\nC\n2\nB & E\n", ocred=False)]
        records = px.soa_records(
            "mas-i", booklet, key, set(), year=2019, session="Spring", points=2.0
        )
        self.assertEqual([r["id"] for r in records], ["masi-2019s-q1", "masi-2019s-q2"])
        self.assertEqual(records[0]["file"], "masi-2019s-001")
        self.assertEqual(records[0]["bank"], "exam-mas-i")
        self.assertEqual((records[0]["year"], records[0]["session"]), (2019, "Spring"))
        self.assertEqual(records[0]["points"], 2.0)
        self.assertEqual(records[0]["prompt_source"], "paged")
        self.assertEqual(records[1]["answer"], "B")
        self.assertEqual(records[1]["accepted"], ["B", "E"])
        # A dated paper publishes no solutions: that is expected, not a gap.
        self.assertFalse(any("worked solution" in w for w in records[0]["warnings"]))


class TestMasFiling(unittest.TestCase):
    RECORD = {
        "num": 42, "id": "masi-2019s-q42", "file": "masi-2019s-042", "bank": "exam-mas-i",
        "type": "multiple-choice", "body": "Calculate the sample autocorrelation at lag 1.",
        "options": {"A": "1", "B": "2"}, "answer": "B", "points": 2.0,
        "year": 2019, "session": "Spring", "parts": [], "solution": "",
    }

    def test_a_moved_question_names_the_paper_it_was_sat_on(self):
        judgment = {"id": "masi-2019s-q42", "topic": "Time Series",
                    "learning_objective": "Time Series with Constant Variance",
                    "difficulty": "medium", "wiki_link": ["Concepts/Time+Series"],
                    "bank": "exam-mas-ii"}
        md = qw.render(self.RECORD, judgment, "Lag-1 autocorrelation is the ratio.")
        self.assertIn('exam: "Exam MAS-II"\noriginally_exam: "Exam MAS-I"\n', md)
        self.assertIn("year: 2019\nsession: Spring\n", md)
        self.assertIn("points: 2\n", md)

    def test_an_unmoved_question_carries_no_originally_exam(self):
        judgment = {"id": "masi-2019s-q42", "topic": "Time Series",
                    "learning_objective": "Statistics", "difficulty": "easy",
                    "wiki_link": ["Concepts/Time+Series"]}
        md = qw.render(self.RECORD, judgment, "x")
        self.assertIn('exam: "Exam MAS-I"\n', md)
        self.assertNotIn("originally_exam", md)

    def test_transcribed_options_replace_the_ocr_ones_and_the_file_is_padded(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            build = tmp / "build"
            build.mkdir()
            (build / "records.jsonl").write_text(
                json.dumps(dict(self.RECORD, options={"A": "Tonly", "B": "Il only"})) + "\n")
            (build / "judgments.jsonl").write_text(json.dumps(
                {"id": "masi-2019s-q42", "topic": "Time Series", "difficulty": "easy",
                 "learning_objective": "Time Series with Constant Variance",
                 "wiki_link": ["Concepts/Time+Series"], "bank": "exam-mas-ii",
                 "needs_review": False}) + "\n")
            for sub, text in (("prompts", "Calculate $r_1$.\n\n- A) I only\n- B) II only\n"),
                              ("expl", "Because.")):
                (tmp / sub).mkdir()
                (tmp / sub / "masi-2019s-q42.md").write_text(text)
            (tmp / "questions" / "exam-mas-ii").mkdir(parents=True)
            rc = qw.main(["--records", str(build / "records.jsonl"),
                          "--judgments", str(build / "judgments.jsonl"),
                          "--prompts", str(tmp / "prompts"),
                          "--explanations", str(tmp / "expl"), "--root", str(tmp)])
            self.assertEqual(rc, 0)
            written = tmp / "questions" / "exam-mas-ii" / "masi-2019s-042.md"
            md = written.read_text()
            self.assertIn("Calculate $r_1$.\n\n- A) I only\n- B) II only\n", md)
            self.assertNotIn("Tonly", md)

    def test_a_transcription_drops_parts_it_does_not_print_and_the_report_never_answered(self):
        # Exam 6C Fall 2015 Q19: one 2-point question whose booklet span ran
        # into Q20's a. (1.5) and b. (0.5), which priced it exactly.
        record = {
            "num": 19, "id": "cas6c-2015f-q19", "bank": "exam-6c", "type": "multi-part",
            "body": "Q19 text", "options": {}, "answer": None, "points": 2.0,
            "year": 2015, "session": "Fall", "solution": "The published answer.",
            "alternatives": [], "examiner_report": "Well answered.",
            "parts": [
                {"label": "a", "points": 1.5, "samples": [], "report": "", "prompt": "Q20 a"},
                {"label": "b", "points": 0.5, "samples": [], "report": "", "prompt": "Q20 b"},
            ],
        }
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            (tmp / "records.jsonl").write_text(json.dumps(record) + "\n")
            (tmp / "judgments.jsonl").write_text(json.dumps(
                {"id": "cas6c-2015f-q19", "topic": "Flood Insurance", "difficulty": "medium",
                 "learning_objective": "Canadian Government and Industry Insurance Programs",
                 "wiki_link": ["Concepts/Flood+Insurance"], "needs_review": False}) + "\n")
            (tmp / "prompts").mkdir()
            (tmp / "prompts" / "cas6c-2015f-q19.md").write_text("Describe the flood program.\n")
            rc = qw.main(["--records", str(tmp / "records.jsonl"),
                          "--judgments", str(tmp / "judgments.jsonl"),
                          "--prompts", str(tmp / "prompts"), "--root", str(tmp)])
            self.assertEqual(rc, 0)
            md = (tmp / "questions" / "exam-6c" / "cas6c-2015f-q19.md").read_text()
            self.assertNotIn("## Part", md)
            self.assertIn("Describe the flood program.", md)
            self.assertIn("### Explanation\nThe published answer.", md)


class TestMasClassifying(unittest.TestCase):
    def test_an_objective_only_mas_ii_uses_moves_the_question(self):
        self.assertEqual(
            qc.filed_bank("Time Series with Constant Variance", "exam-mas-i"), "exam-mas-ii")
        self.assertEqual(qc.filed_bank("Statistics", "exam-mas-i"), "exam-mas-i")
        # One way only: the syllabus moved topics from MAS-I to MAS-II.
        self.assertEqual(
            qc.filed_bank("Extended Linear Models", "exam-mas-ii"), "exam-mas-ii")

    def test_settle_applies_a_decision_and_rebuilds_the_links(self):
        judgments = [{"id": "q1", "topic": "Probability", "needs_review": True,
                      "review_reasons": ["topic unsettled"], "difficulty": "easy",
                      "wiki_link": ["Concepts/Probability", "Concepts/Poisson+Process"]}]
        problems = qc.settle(judgments, [
            {"id": "q1", "topic": "Poisson Process", "difficulty": "medium"}])
        self.assertEqual(problems, [])
        self.assertFalse(judgments[0]["needs_review"])
        self.assertEqual(judgments[0]["difficulty"], "medium")
        self.assertEqual(judgments[0]["wiki_link"][0], "Concepts/Poisson+Process")
        self.assertNotIn("Concepts/Probability", judgments[0]["wiki_link"])

    def test_settle_never_names_a_page_the_vault_lacks(self):
        judgments = [{"id": "q1", "topic": "Probability", "needs_review": True,
                      "wiki_link": ["Concepts/Probability"]}]
        problems = qc.settle(judgments, [{"id": "q1", "topic": "Not A Real Concept Page"}])
        self.assertEqual(len(problems), 1)
        self.assertTrue(judgments[0]["needs_review"])
        self.assertEqual(judgments[0]["topic"], "Probability")


# `import importlib` alone does not bring in `importlib.util`, so the submodule
# is imported explicitly above: without it this guard raises AttributeError on a
# cold interpreter and takes the whole module down instead of skipping.
@unittest.skipUnless(
    importlib.util.find_spec("pymupdf") is not None, "PyMuPDF not installed"
)
class TestEndToEnd(unittest.TestCase):
    def test_soa_booklets_become_records(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            _make_pdf(
                tmp / "q.pdf",
                [
                    "Exam P Sample Questions\n\n"
                    "1. A survey revealed the following information.\n"
                    "Calculate the percentage that watched none.\n"
                    "(A) 24\n(B) 36\n(C) 41\n(D) 52\n(E) 60\n\nPage 1 of 2",
                    "Exam P Sample Questions\n\n"
                    "2. An urn contains 10 balls: 4 red and 6 blue.\n"
                    "Calculate the number of blue balls.\n"
                    "(A) 4\n(B) 20\n(C) 24\n(D) 44\n(E) 64\n\nPage 2 of 2",
                ],
            )
            _make_pdf(
                tmp / "s.pdf",
                [
                    "1. Solution: C\nUse the inclusion-exclusion rule.\n\n"
                    "2. Solution: A\nLet x be the number of blue balls; x = 4."
                ],
            )

            q = px.read_pages(str(tmp / "q.pdf"))
            s = px.read_pages(str(tmp / "s.pdf"))
            records = px.soa_records("p", q, s)

            self.assertEqual([r["num"] for r in records], [1, 2])
            self.assertEqual(records[0]["id"], "p-001")
            self.assertEqual(records[0]["answer"], "C")
            self.assertEqual(records[1]["answer"], "A")
            self.assertEqual(records[1]["options"]["D"], "44")
            self.assertIn("urn contains 10 balls", records[1]["body"])
            self.assertNotIn("Sample Questions", records[1]["body"])
            self.assertNotIn("Page 2 of 2", records[1]["body"])
            self.assertIn("blue balls; x = 4", records[1]["solution"])
            self.assertFalse(records[1]["needs_vision"])
            self.assertEqual(records[1]["warnings"], [])

    def test_report_and_jsonl_are_written(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            _make_pdf(
                tmp / "q.pdf",
                ["1. Calculate x.\n(A) 1\n(B) 2\n(C) 3\n(D) 4\n(E) 5"],
            )
            _make_pdf(tmp / "s.pdf", ["1. Solution: B\nx = 2."])
            out = tmp / "build"
            rc = px.main(
                [
                    "--exam", "p",
                    "--questions", str(tmp / "q.pdf"),
                    "--solutions", str(tmp / "s.pdf"),
                    "--out", str(out),
                    "--no-render",
                ]
            )
            self.assertEqual(rc, 0)
            self.assertTrue((out / "records.jsonl").exists())
            report = (out / "report.md").read_text(encoding="utf-8")
            self.assertIn("questions segmented", report)
            self.assertIn("Token estimate", report)

    def test_cropped_render_is_smaller_than_the_full_page(self):
        import pymupdf

        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            _make_pdf(tmp / "q.pdf", ["1. A short question near the top."])
            doc = pymupdf.open(tmp / "q.pdf")
            w, h = px.render_page(doc, 0, tmp / "page.png", dpi=110)
            full = doc[0].get_pixmap(dpi=110)
            doc.close()
            self.assertTrue((tmp / "page.png").exists())
            self.assertLess(w * h, full.width * full.height)


class ReportGapsTest(unittest.TestCase):
    """C13: finding and restoring the report paragraph the writer dropped."""

    OVERALL = ("Candidates were expected to test for calendar year impacts and identify "
               "causes of those impacts. Most candidates performed well.")
    FILE = (
        "---\nid: \"x\"\n---\n\nStem.\n\n## Part a (1 point)\n\n### Explanation\nWork.\n\n"
        "### Examiner Report\nThe most common error was E[Z].\n\n## Part b (1 point)\n\n"
        "### Explanation\nMore.\n\n### Examiner Report\nMost listed inflation.\n"
    )

    def test_a_file_without_the_paragraph_is_missing(self):
        self.assertEqual(rg.score(self.OVERALL, self.FILE), "missing")

    def test_restoring_it_opens_the_first_report_and_then_scores_present(self):
        restored = rg.insert_overall(self.FILE, self.OVERALL)
        part_a = restored.split("## Part b")[0]
        self.assertIn("### Examiner Report\nCandidates were expected", part_a)
        self.assertIn("identify causes of those impacts. Most candidates performed well.\n\n"
                      "The most common error was E[Z].", part_a)
        self.assertEqual(restored.count("Candidates were expected"), 1)
        self.assertEqual(rg.score(self.OVERALL, restored), "present")

    def test_a_reworded_paragraph_is_paraphrased_not_missing(self):
        reworded = self.FILE.replace(
            "The most common error",
            "Candidates had to identify the causes of calendar year impacts and test for "
            "those impacts; most performed well. The most common error",
        )
        self.assertEqual(rg.score(self.OVERALL, reworded), "paraphrased")

    def test_no_paragraph_and_no_report_section(self):
        self.assertEqual(rg.score("", self.FILE), "none")
        self.assertIsNone(rg.insert_overall("## Explanation\n\nNo report.", self.OVERALL))


def _curated_item(objective: int, first: str, second: str) -> str:
    return f"""GI 101 – LEARNING OBJECTIVE {objective}
GIRR Spring 2022 Question 2 (LOs 1d, 3c)
Learning Outcomes:
(1d)
Understand the components of ultimate values.
(3c)
Identify the types of development triangles that can be used for investigative testing.
Source References:
Friedland, Chapters 6 and 7
Question:
2.
(2 points)  You are given reported claims for a commercial line.
(a)
(0.5 points)  Determine case reserves for accident year 2021 only.
The response for this part is to be provided in the Excel spreadsheet.
You are subsequently given corrected triangles.
(b)
(1.5 points)  Describe the tests you would recommend for the following situations:
{first}
The claim department changed its definition of a claim.
{second}
The claim department made more partial settlements.
WER:
(i)
(ii)
"""


CURATED_SOLUTIONS = """GI 101 – LEARNING OBJECTIVE 1
GIRR Spring 2022 Question 2 (LOs 1d, 3c)
Learning Outcomes:
(1d)
Understand the components of ultimate values.
Solution:
(a)
Determine case reserves for accident year 2021 only.

Case reserves = 1,451 – 800 = 651
(b)
Describe the tests you would recommend for the following situations:

Commentary on Question:
Most candidates did well.

(i)
Ratios of closed no pay counts to closed counts
"""


class TestCuratedItems(unittest.TestCase):
    """The FSA courses' curated past exam items (GI 101's layout)."""

    def records(self):
        # One page: lines repeated on every page are dropped as running heads.
        questions = [_page(1, _curated_item(1, "(i)", "(ii)") + _curated_item(3, "(iii)", "(iv)")
                           + _curated_item(5, "(i)", "(ii)"))]
        return px.curated_records("gi-101", questions, [_page(1, CURATED_SOLUTIONS)])

    def test_one_file_per_question_filed_under_every_objective(self):
        (record,) = self.records()
        self.assertEqual(record["id"], "gi101-girr-2022s-q2")
        self.assertEqual(record["originally_exam"], "Exam GIRR")
        self.assertEqual(record["curated_objectives"], [1, 3, 5])
        self.assertEqual([o["code"] for o in record["learning_outcomes"]], ["1d", "3c"])
        self.assertEqual(record["points"], 2.0)

    def test_the_printing_most_agree_on_is_used(self):
        (record,) = self.records()
        b = record["parts"][1]["prompt"]
        self.assertIn("(i)", b)
        self.assertNotIn("(iii)", b)
        self.assertTrue(any("printed differently" in w for w in record["warnings"]))

    def test_setup_after_an_answer_line_leads_the_next_part(self):
        a, b = self.records()[0]["parts"]
        self.assertNotIn("subsequently", a["prompt"])
        self.assertTrue(b["prompt"].startswith("You are subsequently given corrected triangles."))
        self.assertNotIn("WER:", b["prompt"])
        self.assertFalse(b["prompt"].rstrip().endswith("(ii)\n\n(i)"))
        self.assertTrue(b["prompt"].rstrip().endswith("partial settlements."))

    def test_the_restated_prompt_is_dropped_and_commentary_kept_apart(self):
        a, b = self.records()[0]["parts"]
        self.assertEqual(a["samples"], ["Case reserves = 1,451 – 800 = 651"])
        self.assertTrue(b["samples"][0].startswith("(i)"))
        self.assertEqual(b["report"], "Most candidates did well.")

    def test_a_word_broken_at_its_hyphen_still_matches(self):
        self.assertEqual(
            px._drop_restated("Use the frequencyseverity method.\n\nThe answer.",
                              "Use the frequency-severity method."),
            "The answer.",
        )


if __name__ == "__main__":
    unittest.main()


class TestEquationDebris(unittest.TestCase):
    """A MathType equation's text layer: its glyphs in drawing order (SOA SRM)."""

    def test_debris_line(self):
        self.assertTrue(px.equation_debris("( 1,0), (1,1)\nx x x x = - = = - =\nA hierarchical"))
        self.assertTrue(px.equation_debris("relationship, 0\n1\ny x β β ε = + + ."))

    def test_debris_one_glyph_to_a_line(self):
        self.assertTrue(px.equation_debris(
            "the residuals is\n25\n2\n= ∑ and the 2\nR statistic is 0.64.\n1\n230\ni i\ne\n=\nCalculate it."))

    def test_prose_and_numbers_are_not_debris(self):
        self.assertFalse(px.equation_debris("Statement I is correct – PCA finds a low dimension representation."))
        self.assertFalse(px.equation_debris("| t | 1 | 2 | 3 |\n|---|---|---|---|\n| y | 31 | 35 | 37 |"))
        self.assertFalse(px.equation_debris("I.\nWhen m = p, random forest and bagging are the same procedure."))


# ─── What the Exam 6U Spring 2017–2019 fact checks found ──────────────────────
#
# Each case is a real before/after from `git log -p questions/exam-6u/`: the
# fact-check commits 40180137 (Spring 2017), 30d57724 (Spring 2018) and
# 5c3e2f65 (Spring 2019).


class TestExam6USpringChecks(unittest.TestCase):
    def test_a_spaced_decimal_total_is_read_whole(self):
        # Spring 2019 prints Q10's total as `4. 5`; it was read as 4.
        parsed = px.parse_cas_question(
            "QUESTION: SPRING 2019 EXAM 6U, QUESTION 10\nTOTAL POINT VALUE: 4. 5 \n"
            "LEARNING OBJECTIVE(S): C3\nSAMPLE ANSWERS\nPart a: 2. 75 points\nSample 1\nx = 1\n"
            "Part b: 0.75 point\nSample 1\ny = 2\nPart c: 1 point\nSample 1\nz = 3\n"
            "EXAMINER'S REPORT\nPart a\nFine.\n")
        self.assertEqual(parsed["points"], 4.5)
        self.assertEqual([p["points"] for p in parsed["parts"]], [2.75, 0.75, 1.0])
        self.assertEqual(px.point_value("2."), 2.0)
        self.assertEqual(px.point_value(".5"), 0.5)

    def test_every_heading_variant_of_spring_2018_is_a_question(self):
        for heading, num in [("QUESTION: SPRING 2018 EXAM 6U, QUESTION 1", 1),
                             ("QUESTION SPRING 2018 EXAM 6U, QUESTION 9", 9),
                             ("QUESTION: SPRING 2018 EXAM 6US, QUESTION 14", 14),
                             ("QUESTION SPRING 2018 EXAM 6US, QUESTION 22", 22)]:
            m = px.CAS_QUESTION_RE.search(heading + " \nTOTAL POINT VALUE: 2")
            self.assertIsNotNone(m, heading)
            self.assertEqual(int(m.group(1)), num)

    def test_a_label_over_its_working_stays_on_its_own_line(self):
        # Spring 2017 Q14: `Reinsurer A` / `Provision = …` reflowed into one line.
        block = ("Reinsurer A\n"
                 "Provision = [Total Recoverable] – [Total Collateral] + [20% of recoverable on paid over 90 days not\n"
                 "in dispute] + [20% of total amounts in dispute]\n"
                 "Ratio less than 20%, so not slow-paying\n"
                 "Provision = 20% of recoverable on paid over 90 days (all amounts) = 20% * (150 + 50) = 40, less\n"
                 "than total recoverable of 2,500 + 500 = 3,000")
        width = px.text_width(block.splitlines() * 2)
        out = px.reflow_block(block, width).splitlines()
        self.assertEqual(out[0], "Reinsurer A")
        self.assertTrue(out[1].startswith("Provision = ") and out[1].endswith("in dispute]"), out[1])
        self.assertIn("Ratio less than 20%, so not slow-paying", out)
        # Without a width (a short block) nothing changes from before.
        self.assertTrue(px.reflow_block(block).startswith("Reinsurer A Provision"))

    def test_a_step_with_no_punctuation_ends_where_the_report_ends_it(self):
        # Spring 2018 Q14: "No more EP" / "Inv. Inc. = …" ran into one line.
        lines = ["The policy is written on January 1, 2016 and the premium of $6,500 is paid that day",
                 "and invested at an annual interest rate of 5% until the losses on it are paid out.",
                 "Interest on the premium for the policy is earned over the year at 5% on the balance",
                 "held, with the unearned premium released evenly across the twelve months of the",
                 "policy term, and the investment income credited to the line at the end of the year.",
                 "No more EP",
                 "Inv. Inc. = (6500 + 325) * 5% = 341.25"]
        out = px.reflow_block("\n".join(lines), px.text_width(lines)).splitlines()
        self.assertEqual(out[-2:], lines[-2:])
        # Full lines still wrap on to the next: the next word would not have fitted.
        self.assertEqual(len(out), 4, out)
        self.assertTrue(out[1].startswith("Interest on") and out[1].endswith("end of the year."), out)

    def test_a_compound_broken_at_its_own_hyphen_keeps_no_space(self):
        # Spring 2018 Q5: "Gramm-" / "Leach-Bliley" became "Gramm- Leach-Bliley".
        out = px.reflow_block("the major results and consequences of the Gramm-\nLeach-Bliley Act, and why")
        self.assertIn("Gramm-Leach-Bliley Act", out)
        self.assertIn("exposure", px.reflow_block("the earned expo-\nsure for the year"))

    def test_a_table_cut_at_a_page_break_is_rejoined(self):
        # Spring 2019 Q21 Part c: the header of the second half was the first
        # half's last row finishing.
        before = ("| Difference in: | 0% retainer of intercompany pooling | 100% Quota Share reinsurance |\n"
                  "|---|---|---|\n"
                  "| SAO | Reads like the lead company's. | A normal opinion. |\n"
                  "| SCOPE | Intercompany pooling | No disclosure of agreement |\n"
                  "\n"
                  "|  | disclosure needed | needed in SCOPE |\n"
                  "|---|---|---|\n"
                  "| Collectability | No disclosure required | Disclose it |")
        self.assertTrue(mdmath.split_tables(before))
        after = mdmath.join_split_tables(before)
        self.assertIn("| SCOPE | Intercompany pooling disclosure needed | "
                      "No disclosure of agreement needed in SCOPE |", after)
        self.assertEqual(sum(1 for l in after.splitlines() if l.startswith("|---")), 1)
        self.assertIn("| Collectability |", after)
        self.assertEqual(mdmath.split_tables(after), [])
        # Two tables that only sit together are left alone.
        two = "| A | B |\n|---|---|\n| 1 | 2 |\n| 3 | 4 |\n\n| C | D |\n|---|---|\n| 5 | 6 |"
        self.assertEqual(mdmath.join_split_tables(two), two)
        self.assertEqual(mdmath.split_tables(two), [])

    def test_a_loose_cell_between_two_tables_is_flagged(self):
        text = ("| Year | Paid |\n|---|---|\n| 2016 | 10 |\n| 2017 | 12 |\n\n2017\n\n"
                "| Year | Paid |\n|---|---|\n| 2018 | 14 |")
        self.assertTrue(any("loose line" in i for i in mdmath.split_tables(text)))
        # A caption that names the row of the table under it is not a fragment.
        caption = ("| Year | Paid |\n|---|---|\n| 2016 | 10 |\n\nAnnual Yield\n\n"
                   "| | CY 2010 |\n|---|---|\n| Annual Yield | 2.75% |")
        self.assertEqual(mdmath.split_tables(caption), [])

    def test_garbled_equations_are_routed_to_the_page_image(self):
        cases = {
            # Spring 2019 Q7, a sample answer.
            "because ∑VVVVVV(XXii) ≥VVVVVV(∑XXii)": "doubled",
            # Spring 2019 Q13, the examiner's report.
            "Errors in the RBC = R0 + (R12 + R22 + R32 + R42 + R52)1/2 formula": "exponents",
            # Spring 2018 Q18.
            "RBC = 1 + √22 + 52 + 1.52 + 102 + 62 = 12.85": "exponents",
            "Credibility = √(109/683) = 39.95%": "square root",
        }
        for text, kind in cases.items():
            found = mdmath.garbled_equations(text)
            self.assertEqual(len(found), 1, text)
            self.assertIn(kind, found[0])
            self.assertTrue(any(kind in i for i in mdmath.lint_markdown(text)))
        for fine in ["$R_0 + (R_1^2 + R_2^2)^{1/2}$", "- C) 1/2", "bookkeeping committee",
                     "the insured was active for 12 + 12 + 12 + 6 + 12 = 54 months",
                     "the effective date as YYYYMMDD", "$\\sqrt{109/683}$",
                     # Exam 7 2013 Q2: the paper's own root, checked and marked.
                     "Process SD = √(P Variance) = 142,582.56 (as printed)"]:
            self.assertEqual(mdmath.garbled_equations(fine), [], fine)
        flags = px.rewrite_flags({"solution": "", "parts": [{"label": "c", "samples": [
            "RBC ratio = 181.19%", "RBC = R0 + (R12 + R22 + R32)1/2 = 9.2"],
            "report": "Common errors: squaring R0."}]})
        self.assertEqual(len(flags), 1)
        self.assertTrue(flags[0].startswith("part c, sample 2:"), flags)
        self.assertIn("rebuild from the page image", flags[0])


class TestWriterKeepsTheReport(unittest.TestCase):
    JUDGMENT = {"topic": "Reinsurance", "learning_objective": "C", "difficulty": "medium",
                "wiki_link": ["Concepts/Reinsurance"]}

    def _record(self, samples, **extra):
        return {"num": 19, "id": "cas6u-2017s-q19", "bank": "exam-6u", "type": "multi-part",
                "body": "Given the following:", "points": 2,
                "parts": [{"label": "a", "points": 2, "prompt": "Calculate it.",
                           "samples": samples, "report": "Candidates were expected to compute it."}],
                **extra}

    def test_every_sample_the_report_prints_is_written(self):
        # Spring 2017 Q19a: the pilot kept two of ten samples.
        samples = [f"Sample {i} RBC ratio = {300 + i}%" for i in range(1, 11)]
        text = qw.render(self._record(samples), self.JUDGMENT)
        for sample in samples:
            self.assertIn(sample, text)
        self.assertEqual(text.count("Alternatively:"), 9)

    def test_a_rebuilt_part_keeps_the_samples_it_does_not_stand_for(self):
        # Spring 2019 Q13c: a rebuild of Sample 1 dropped Sample 2, the only
        # one with a different result (180.5%).
        record = self._record(["R3 stays: 181.1%", "R3 moved into R4: 180.5%", "Third: 181.1%"])
        text = qw.render(record, self.JUDGMENT, "## Part a\n$RBC = R_0 + \\sqrt{R_1^2}$ gives 181.1%")
        self.assertIn("R3 moved into R4: 180.5%", text)
        self.assertIn("Third: 181.1%", text)
        self.assertNotIn("R3 stays", text)
        # An override that rewrote two samples itself carries only the third.
        text = qw.render(record, self.JUDGMENT, "## Part a\nOne.\n\nAlternatively:\n\nTwo.")
        self.assertNotIn("R3 moved into R4", text)
        self.assertIn("Third: 181.1%", text)

    def test_a_single_part_question_keeps_every_alternative(self):
        record = {"num": 3, "id": "cas6u-2017s-q3", "bank": "exam-6u", "type": "multi-part",
                  "body": "Calculate the ratio.", "points": 1, "parts": [],
                  "solution": "Ratio = 1/2 = 50%", "alternatives": ["Ratio = 0.5", "Ratio = 2/4"]}
        text = qw.render(record, self.JUDGMENT)
        self.assertIn("Ratio = 0.5", text)
        self.assertIn("Ratio = 2/4", text)

    def test_each_line_of_working_is_its_own_paragraph(self):
        # Spring 2017 Q14a, as the fact check rebuilt it.
        before = ("Reinsurer A\n"
                  "Provision = [Total Recoverable] – [Total Collateral]\n"
                  "Total Recoverable = 3,500 + 600 = 4,100\n"
                  "Ratio less than 20%, so not slow-paying\n"
                  "Provision = 20% * (150 + 50) = 40")
        self.assertEqual(qw.tidy_working(before), (
            "Reinsurer A\n\n"
            "Provision = [Total Recoverable] – [Total Collateral]\n\n"
            "Total Recoverable = 3,500 + 600 = 4,100\n\n"
            "Ratio less than 20%, so not slow-paying\n\n"
            "Provision = 20% * (150 + 50) = 40"))
        # Prose, a list and a table keep their lines.
        for kept in ["Candidates did well.\nMost earned full credit.",
                     "- Using paid amounts\n- Omitting the 600",
                     "| A | 1 = 1 |\n|---|---|\n| B | 2 |"]:
            self.assertEqual(qw.tidy_working(kept), kept)

    def test_a_wrapped_expression_is_never_a_list_item(self):
        # Spring 2017 Q15a: the report wrapped both lines in front of a `+`.
        before = ("PHS = (Stocks + Cash) – (Losses unpaid + Ceded reinsurance premiums payable (net of ceding commissions)\n"
                  "+ Provision for reinsurance)\n"
                  "PHS = (281,000 + 113,000) – (135,000 + 60,000\n"
                  "+ 830 + 600 + 170) = 503,000 – 271,600 = 231,400")
        self.assertEqual(qw.tidy_working(before), (
            "PHS = (Stocks + Cash) – (Losses unpaid + Ceded reinsurance premiums payable (net of ceding commissions)"
            " + Provision for reinsurance)\n\n"
            "PHS = (281,000 + 113,000) – (135,000 + 60,000 + 830 + 600 + 170) = 503,000 – 271,600 = 231,400"))
        # A step the report wrapped mid-bracket is not cut into two paragraphs.
        wrapped = ("Provision = [Total Recoverable] – max(0, [Total Collateral] – [20% of paid over 90\n"
                   "days not in dispute])")
        self.assertEqual(qw.tidy_working(wrapped), wrapped)
        # A real bullet under a finished line stays a bullet.
        self.assertEqual(qw.tidy_working("Common errors include:\n- Using paid amounts"),
                         "Common errors include:\n- Using paid amounts")
