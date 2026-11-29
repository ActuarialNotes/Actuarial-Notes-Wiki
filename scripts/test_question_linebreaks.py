"""Tests for question_linebreaks.py: each check on the fault that motivated it."""
import collections
import unittest

import question_linebreaks as ql

VOCAB = collections.Counter({"direct": 50, "to": 900, "consumer": 40, "slow": 30, "paying": 25})
DOC = "---\nid: q\n---\n\n"


class TestLineChecks(unittest.TestCase):
    def test_a_hyphen_lost_at_a_line_end(self):
        notes = ql.line_checks(DOC + "- Sold on a direct-toconsumer basis\n", VOCAB)
        self.assertEqual(len(notes), 1)
        self.assertIn("'toconsumer' (to-consumer?)", notes[0])

    def test_two_lines_of_working_on_one(self):
        line = "Underwriting income = EP – loss incurred – Other expenses incurred U/W income = 141,667 – 25,000"
        self.assertTrue(any(n.startswith("run-on") for n in ql.line_checks(DOC + line + "\n", VOCAB)))

    def test_a_formula_box_and_a_table_are_left_alone(self):
        text = DOC + "$$a = b \\quad Then = c$$\n| Toconsumer | 1 |\n"
        self.assertEqual(ql.line_checks(text, VOCAB), [])


class TestRecordChecks(unittest.TestCase):
    RECORD = {
        "examiner_report": "Candidates were expected to compute the ratio.",
        "parts": [{"label": "a", "samples": ["RBC Ratio = TAC / ACL\nACL = RBC * 0.5\n- Provide coverage; accomplished by offering\ncoverage."],
                   "report": "Common errors include using the wrong level."}],
    }

    def _file(self, explanation, report="Candidates were expected to compute the ratio."):
        return (DOC + "## Part a (1 point)\n\nCalculate it.\n\n### Explanation\n" + explanation
                + "\n\n### Examiner Report\n" + report + "\n")

    def test_words_a_rebuild_added(self):
        notes = ql.record_checks(self._file("RBC Ratio = TAC / ACL, where ACL = RBC * 0.5"), self.RECORD)
        self.assertEqual([n for n in notes if n.startswith("added")], ["added words (part a Explanation): where"])

    def test_the_question_wide_report_under_part_a_is_the_report_s_own(self):
        notes = ql.record_checks(self._file("RBC Ratio = TAC / ACL\nACL = RBC * 0.5"), self.RECORD)
        self.assertEqual([n for n in notes if n.startswith("added")], [])

    def test_a_blank_line_where_the_report_runs_on(self):
        notes = ql.record_checks(self._file("- Provide coverage; accomplished by offering\n\ncoverage."), self.RECORD)
        self.assertTrue(any(n.startswith("split") for n in notes), notes)

    def test_two_short_report_lines_on_one_line(self):
        notes = ql.record_checks(self._file("RBC Ratio = TAC / ACL ACL = RBC * 0.5"), self.RECORD)
        self.assertTrue(any(n.startswith("merged lines") for n in notes), notes)


if __name__ == "__main__":
    unittest.main()
