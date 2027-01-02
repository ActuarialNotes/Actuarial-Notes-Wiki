"""Tests for scripts/publication_readiness.py — the gates an exam passes to leave Beta.

Run: python3 -m unittest discover -s scripts
"""

import json
import os
import sys
import unittest
from collections import Counter
from unittest import mock

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import publication_readiness as pr  # noqa: E402
import vault_links as vl  # noqa: E402


def link(text: str) -> vl.Link:
    return next(vl.iter_links(text))


class UnpointedLinkTest(unittest.TestCase):
    def test_finds_a_link_only_the_alias_table_resolves(self):
        import tempfile
        from pathlib import Path
        tables = vl.load_aliases()
        tables["aliases"]["value at risk"] = "Risk Measure"
        with tempfile.TemporaryDirectory() as d:
            page = Path(d) / "Exam X (SOA).md"
            page.write_text("# Exam X\n\n> [!example]- Topic {100%}\n> 1. Use [[Value at Risk|VaR]] and [[Risk Measure|TVaR]]\n", encoding="utf-8")
            self.assertEqual(pr.unpointed_links(page, vl.Vault(), "x", tables), {"Value at Risk": "Risk Measure"})


class RenamedTest(unittest.TestCase):
    def test_bare_link_is_not_renamed(self):
        self.assertFalse(pr.renamed(link("[[Premium Audit]]"), "Premium Audit"))

    def test_text_naming_the_page_with_a_facet_is_not_renamed(self):
        self.assertFalse(pr.renamed(link("[[Premium Audit|Premium Auditing Process]]"), "Premium Audit"))
        self.assertFalse(pr.renamed(link("[[Data Visualization|Plots]]"), "Plot"))
        self.assertFalse(pr.renamed(link("[[Intentional Tort|Intentional Torts Part 1]]"), "Intentional Tort"))

    def test_text_shortening_the_page_name_is_not_renamed(self):
        self.assertFalse(pr.renamed(link("[[Probability Distributions|distributions]]"), "Probability Distributions"))

    def test_text_naming_something_else_is_renamed(self):
        self.assertTrue(pr.renamed(link("[[Commercial General Liability|CGL Coverage B]]"), "Commercial General Liability"))
        self.assertTrue(pr.renamed(link("[[Tidy Data|Dataframes]]"), "Tidy Data"))

    def test_an_acronym_of_the_page_name_is_not_renamed(self):
        self.assertFalse(pr.renamed(link("[[Defined Benefit Plan|DB plan]]"), "Defined Benefit Plan"))
        self.assertFalse(pr.renamed(link("[[Defined Benefit Plan|DB]]"), "Defined Benefit Plan"))
        self.assertTrue(pr.renamed(link("[[Defined Benefit Plan|DB funding]]"), "Defined Benefit Plan"))

    def test_lives_names_a_life(self):
        self.assertFalse(pr.renamed(link("[[Joint Life|joint lives]]"), "Joint Life"))

    def test_a_head_noun_shared_with_a_coordinate_counts(self):
        # "long-term life and health insurance": both halves are insurance.
        life = link("[[Life Insurance|long-term life]]")
        self.assertFalse(pr.renamed(life, "Life Insurance", " and health insurance, and annuity contracts."))
        # Only the missing words, and only as the coordinate's own head.
        self.assertTrue(pr.renamed(life, "Life Insurance", " and health benefits"))
        self.assertTrue(pr.renamed(life, "Life Insurance", ", insurance"))
        # A coordinated clause that happens to end in the page's words is not a shared head.
        self.assertTrue(pr.renamed(link("[[Fixed Income Portfolio|enhance yield]]"), "Fixed Income Portfolio",
                                   " and manage liquidity in fixed income portfolios"))
        self.assertTrue(pr.renamed(life, "Life Insurance"))

    def test_parenthetical_in_the_page_name_is_ignored(self):
        self.assertFalse(pr.renamed(link("[[Central Limit Theorem (CLT)|central limit theorem]]"), "Central Limit Theorem (CLT)"))


class AssessTest(unittest.TestCase):
    """Smoke test against the real vault: every gate is reported for every CAS exam."""

    @classmethod
    def setUpClass(cls):
        cls.vault, cls.tables, cls.catalog = vl.Vault(), vl.load_aliases(), vl.load_catalog()

    def test_every_cas_exam_reports_every_gate(self):
        for exam in self.catalog:
            if exam["body"] != "CAS":
                continue
            with self.subTest(exam=exam["page"]):
                r = pr.assess(exam, self.vault, self.tables)
                self.assertEqual(set(r["failing"]), set(pr.GATES))
                self.assertEqual(r["ready"], not any(r["failing"].values()))
                self.assertGreater(r["concepts"], 0)

    def test_an_exam_with_no_bank_cannot_cover_its_concepts(self):
        exam = dict(vl.exam_for_id("6u-1", self.catalog), bank=None)
        r = pr.assess(exam, self.vault, self.tables)
        page = pr.REPO_ROOT / exam["page"]
        every = pr.syllabus_concepts(page, self.vault, exam["wiki_id"], self.tables)
        self.assertEqual(r["no_question"], every)
        self.assertTrue(r["failing"]["questions"])

    def test_g6_reads_an_objective_s_lead_sentence_as_the_app_does(self):
        # Exam 5's objective B links Insurer and Risk above its numbered lines. The app's syllabus
        # counts them and its plan books them, so G6 holds them to a question too, while G2-G4
        # read numbered lines (docs/study-plan-exam5-journey.md §4.2).
        exam = vl.exam_for_id("5-1", self.catalog)
        page = pr.REPO_ROOT / exam["page"]
        numbered = {n for _, _, names, _ in pr.objective_lines(page, self.vault, exam["wiki_id"], self.tables) for n in names}
        every = set(pr.syllabus_concepts(page, self.vault, exam["wiki_id"], self.tables))
        self.assertTrue({"Insurer", "Risk"} <= every - numbered)
        # With no bank, so the test holds however many questions Exam 5 has on them.
        r = pr.assess(dict(exam, bank=None), self.vault, self.tables)
        self.assertLessEqual({"Insurer", "Risk"}, set(r["no_question"]))

    def test_ready_exams_are_not_assessed_as_failing_the_written_gate(self):
        # Exam P and FM are `ready`: every link on their pages lands and no concept is a stub.
        for key in ("p-1", "fm-2"):
            with self.subTest(exam=key):
                r = pr.assess(vl.exam_for_id(key, self.catalog), self.vault, self.tables)
                self.assertFalse(r["failing"]["written"], r["stubs"])





def result(status: str, *failing: str) -> dict:
    return {"exam": f"Exam X ({status})", "wiki_id": "x-1", "status": status,
            "failing": {g: g in failing for g in pr.GATES}}


class HoldTest(unittest.TestCase):
    def test_a_ready_exam_failing_a_structural_gate_is_an_error(self):
        for gate in pr.STRUCTURAL:
            with self.subTest(gate=gate):
                errors, warnings = pr.hold([result("ready", gate)])
                self.assertEqual(len(errors), 1)
                self.assertEqual(warnings, [])

    def test_a_ready_exam_owed_a_fact_check_is_a_warning(self):
        errors, warnings = pr.hold([result("ready", "page", "checked", "sources", "bank")])
        self.assertEqual(errors, [])
        self.assertEqual(len(warnings), 4)

    def test_a_beta_exam_below_the_beta_bar_only_warns(self):
        errors, warnings = pr.hold([result("beta", "specific", "questions", "checked")])
        self.assertEqual(errors, [])
        self.assertEqual(len(warnings), 2)

    def test_a_development_exam_is_not_held(self):
        self.assertEqual(pr.hold([result("development", *pr.GATES)]), ([], []))

    def answerable(self, status: str, *states: str, changed: tuple = ()) -> dict:
        r = result(status, "answerable")
        r["answerability"] = {"not_checked": [], "changed": list(changed), "errors": [], "open": [
            {"item": f"q-{n}:r1", "state": s, "lost": [{"page": "Loss Cost", "quote": f"passage {n}"}]}
            for n, s in enumerate(states)]}
        return r

    def test_a_passage_taken_off_a_ready_exams_page_is_an_error(self):
        errors, warnings = pr.hold([self.answerable("ready", "gone", "gone")])
        self.assertEqual((len(errors), warnings), (1, []))
        for part in ("2 passage(s)", "Loss Cost", "q-0:r1", "passage 1", "relocate --exam x-1 --apply"):
            self.assertIn(part, errors[0])

    def test_a_long_list_of_lost_passages_is_cut_short(self):
        errors, _ = pr.hold([self.answerable("ready", *["gone"] * (pr.QUOTES_SHOWN + 3))])
        self.assertIn("and 3 more", errors[0])

    def test_the_rest_of_g8_still_warns(self):
        # A reworded question waits for the model check, which CI can't run.
        errors, warnings = pr.hold([self.answerable("ready", "elsewhere", changed=("q-9",))])
        self.assertEqual((errors, len(warnings)), ([], 1))
        errors, warnings = pr.hold([self.answerable("ready", "gone", changed=("q-9",))])
        self.assertEqual((len(errors), len(warnings)), (1, 1))

    def test_a_beta_exams_lost_passages_are_not_held(self):
        self.assertEqual(pr.hold([self.answerable("beta", "gone")]), ([], []))

    def test_a_ready_exam_passing_every_gate_is_silent(self):
        self.assertEqual(pr.hold([result("ready")]), ([], []))


def beta_result(status: str, wiki_id: str, *failing: str) -> dict:
    return {"exam": f"Exam {wiki_id}", "wiki_id": wiki_id, "status": status,
            "failing": {g: g in failing for g in pr.BETA_BAR}}


class HoldBetaTest(unittest.TestCase):
    def test_a_promotion_must_pass_every_part(self):
        for part in pr.BETA_BAR:
            with self.subTest(part=part):
                errors, warnings = pr.hold_beta([beta_result("beta", "new", part)], {"new"}, set())
                self.assertEqual((len(errors), warnings), (1, []))

    def test_an_exam_from_before_the_bar_keeps_its_status(self):
        errors, warnings = pr.hold_beta([beta_result("beta", "old", *pr.BETA_BAR)], set(), {"old"})
        self.assertEqual((errors, len(warnings)), ([], 1))

    def test_an_old_exam_sent_back_to_development_meets_the_bar_to_return(self):
        errors, _ = pr.hold_beta([beta_result("beta", "old", "depth")], {"old"}, {"old"})
        self.assertEqual(len(errors), 1)

    def test_after_promotion_only_a_fact_check_may_lapse(self):
        errors, warnings = pr.hold_beta([beta_result("beta", "new", *pr.BETA_BAR)], set(), set())
        self.assertEqual(len(warnings), len(pr.BETA_FACT_CHECK))
        self.assertEqual(len(errors), len(pr.BETA_BAR) - len(pr.BETA_FACT_CHECK))

    def test_development_and_passing_exams_are_silent(self):
        rows = [beta_result("development", "dev", *pr.BETA_BAR), beta_result("beta", "good")]
        self.assertEqual(pr.hold_beta(rows, {"good"}, set()), ([], []))


class PromotedSinceTest(unittest.TestCase):
    def test_reads_the_base_catalogue(self):
        base = {"exams": [{"wiki_id": "a", "status": "development"}, {"wiki_id": "b", "status": "beta"},
                          {"wiki_id": "c", "status": "development"}]}
        now = [{"wiki_id": "a", "status": "beta"}, {"wiki_id": "b", "status": "ready"},
               {"wiki_id": "c", "status": "development"}, {"wiki_id": "new", "status": "beta"}]
        with mock.patch.object(pr.subprocess, "run", return_value=mock.Mock(stdout=json.dumps(base))):
            self.assertEqual(pr.promoted_since("main", now), {"a", "new"})


class AssessBetaTest(unittest.TestCase):
    """The beta bar against the real vault."""

    @classmethod
    def setUpClass(cls):
        cls.vault, cls.tables, cls.catalog = vl.Vault(), vl.load_aliases(), vl.load_catalog()
        cls.record = pr.load_beta_record()

    def assess(self, key: str, **over) -> dict:
        return pr.assess_beta(dict(vl.exam_for_id(key, self.catalog), **over), self.vault, self.tables, self.record)

    def test_an_exam_with_no_bank_fails_depth_and_bank(self):
        with mock.patch.object(pr, "shared_bank", return_value=(Counter(), [])):
            r = self.assess("gi-101", bank=None)
        self.assertTrue(r["failing"]["depth"] and r["failing"]["bank"])
        self.assertEqual(r["questions_needed"], pr.BETA_QUESTIONS * r["concepts"])

    def test_no_exam_is_exempt_from_questions(self):
        for exam in self.catalog["exams"] if isinstance(self.catalog, dict) else self.catalog:
            if not exam.get("bank"):
                r = pr.assess_beta(exam, self.vault, self.tables, self.record)
                self.assertTrue(r["failing"]["bank"], r["wiki_id"])

    def test_gi_101_has_no_catch_all(self):
        self.assertEqual(self.assess("gi-101")["catch_alls"], {})

    def test_a_recorded_line_is_not_asked_for(self):
        page = pr.REPO_ROOT / vl.exam_for_id("fap", self.catalog)["page"]
        open_lines = pr.unlinked_objectives(page, [])
        self.assertTrue(open_lines)
        self.assertEqual(pr.unlinked_objectives(page, open_lines), [])

    def test_the_record_names_real_exams_and_lines(self):
        for key in ("before_the_bar", "needs_no_concept"):
            for wiki_id in self.record[key]:
                self.assertIsNotNone(vl.exam_for_id(wiki_id, self.catalog), wiki_id)
        for wiki_id, lines in self.record["needs_no_concept"].items():
            page = pr.REPO_ROOT / vl.exam_for_id(wiki_id, self.catalog)["page"]
            self.assertLessEqual(set(lines), set(pr.unlinked_objectives(page, [])), wiki_id)


if __name__ == "__main__":
    unittest.main()
