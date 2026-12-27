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


class TestSpringChecks(unittest.TestCase):
    """The faults the Exam 6U Spring 2017–2019 fact checks fixed by hand."""

    def test_a_bullet_cut_by_a_page_break(self):
        # Spring 2018 Q4, before 30d57724.
        text = DOC + ("- NFIP – private insurers market and service policies, federal government acts as reinsurer\n\n"
                      "(per Government Insurers Study Note)\n")
        self.assertTrue(any(n.startswith("page break") for n in ql.line_checks(text, VOCAB)))
        # Spring 2018 Q22: a sentence carried on lower-case.
        text = DOC + "The company changed how it groups its claim data by line of\n\nnow and before the data was combined.\n"
        self.assertTrue(any(n.startswith("page break") for n in ql.line_checks(text, VOCAB)))

    def test_a_finished_line_or_a_heading_is_not_a_page_break(self):
        for text in ["Candidates did well.\n\nmost earned full credit",
                     "Accepted Answer 6 — Insufficient Data\n\n11 claims are too few",
                     "Total = 3,500 + 600 = 4,100\n\n20% of total amounts in dispute = 120",
                     "Sample answers include the following\n\n1. Rate adequacy"]:
            self.assertEqual([n for n in ql.line_checks(DOC + text, VOCAB) if n.startswith("page break")],
                             [], text)

    def test_a_hyphen_left_with_a_space(self):
        notes = ql.line_checks(DOC + "the consequences of the Gramm- Leach-Bliley Act\n", VOCAB)
        self.assertTrue(any("hyphen gap 'Gramm- Leach'" in n for n in notes), notes)
        self.assertEqual(ql.line_checks(DOC + "both pre- and post-tax income\n", VOCAB), [])

    def test_a_label_run_into_its_working(self):
        # Spring 2017 Q14a, before 40180137.
        notes = ql.line_checks(DOC + "Reinsurer A Provision = [Total Recoverable] – [Total Collateral]\n", VOCAB)
        self.assertTrue(any(n.startswith("run-in label 'Reinsurer A'") for n in notes), notes)

    def test_a_report_line_break_lost_in_the_file(self):
        # Spring 2018 Q2c and Q14, before 30d57724, against the report's page text.
        page = ["Policyholders would be more vulnerable to insolvencies and might move to financially strong",
                "insurers.",
                "Insurers are more focused on solvency as it will attract more business",
                "Regulators might enact more stringent solvency requirements to prevent insolvencies",
                "Interest on the premium is earned over the year at 5% on the balance held for the policy",
                "No more EP",
                "Inv. Inc. = (6500 + 325) * 5% = 341.25"]
        breaks = ql.hard_breaks([page])
        merged = DOC + ("- Insurers are more focused on solvency as it will attract more business Regulators "
                        "might enact more stringent solvency requirements to prevent insolvencies\n\n"
                        "No more EP Inv. Inc. = (6500 + 325) * 5% = 341.25\n")
        notes = ql.run_on_checks(merged, breaks)
        self.assertEqual(len(notes), 2, notes)
        fixed = DOC + ("- Insurers are more focused on solvency as it will attract more business\n"
                       "- Regulators might enact more stringent solvency requirements\n\nNo more EP\n\n"
                       "Inv. Inc. = (6500 + 325) * 5% = 341.25\n")
        self.assertEqual(ql.run_on_checks(fixed, breaks), [])
        # A wrapped line is not a break: "…financially strong" / "insurers." joins.
        self.assertNotIn(("Policyholders would be more vulnerable to insolvencies and might move to "
                          "financially strong", "insurers."), breaks)


class TestSplitNewlines(unittest.TestCase):
    def split(self, body):
        return ql.split_newlines(DOC + body)[0][len(DOC):]

    def test_two_lines_become_two_paragraphs(self):
        self.assertEqual(self.split("Surplus Lines\nDegree of Scrutiny\n\n- Low\n"),
                         "Surplus Lines\n\nDegree of Scrutiny\n\n- Low\n")
        self.assertEqual(self.split("a. One;\nb. Two;\n"), "a. One;\n\nb. Two;\n")

    def test_what_is_left_alone(self):
        for body in ("- item\nmore of it\nAnd more\n", "| A |\n|---|\n| 1 |\n", "iv.\nThere is a suit\n",
                     "a sentence that\nwraps here\n", "> [!note] T\n> x\n", "$$\nA = b\n\nC = d\nE = f\n$$\n"):
            self.assertEqual(self.split(body), body)


if __name__ == "__main__":
    unittest.main()
