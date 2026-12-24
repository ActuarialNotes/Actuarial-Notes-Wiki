#!/usr/bin/env python3
"""Tests for cia_solve.py: our own solutions to the parts the CIA left unanswered."""

from __future__ import annotations

import json
import math
import shutil
import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import cia_extract  # noqa: E402
import cia_solve as S  # noqa: E402

BANK = HERE.parent / "questions" / "exam-f1pc"
SIDECAR = HERE / "cia_solutions" / "cia-f1pc-june-2025-paper.json"


def question(n: int) -> str:
    return S.question_text((BANK / f"cia-f1pc-2025s-q{n}.md").read_text(encoding="utf-8"))


class TablesTest(unittest.TestCase):
    def test_a_table_is_read_by_its_headings(self) -> None:
        text = "Intro\n\n| Name | Coefficient |\n|---|---|\n| D | 0.75 |\n| Intercept | -4.01 |\n"
        t = S.table_with(text, "coefficient")
        self.assertEqual(t[1:], [["D", "0.75"], ["Intercept", "-4.01"]])

    def test_a_title_row_above_the_columns(self) -> None:
        text = "| Industry data |  |\n|---|---|\n| Claim counts | Total losses |\n| 3 | \\$1,200 |\n"
        t = S.table_with(text, "Claim counts", "Total losses")
        self.assertEqual(S.number(t[2][1]), 1200.0)

    def test_figures_as_printed(self) -> None:
        self.assertEqual(S.number("$1,000,000"), 1_000_000)
        self.assertEqual(S.number("7,723.52"), 7723.52)
        self.assertIsNone(S.number("to"))
        self.assertEqual(S.percent("15%"), 0.15)
        with self.assertRaises(ValueError):
            S.percent("15")

    def test_explanations_are_not_the_question(self) -> None:
        md = "---\nid: x\n---\n\nStem.\n\n## Part a (1 point)\n\nAsk.\n\n### Explanation\n\nAnswer 42.\n\n## Part b (1 point)\n\nMore.\n"
        text = S.question_text(md)
        self.assertNotIn("42", text)
        self.assertIn("More.", text)


class StrayFiguresTest(unittest.TestCase):
    def test_a_typed_figure_the_question_does_not_print_is_refused(self) -> None:
        q = "The retention is \\$2,500 and expenses are 10%."
        self.assertEqual(S.stray_figures("Above {retention:,.0f}, the premium is 348,424.20.", q), ["348,424.20"])
        self.assertEqual(S.stray_figures("The retention of \\$2,500, over 5 years and {n} more.", q), [])

    def test_a_link_address_is_not_a_figure(self) -> None:
        self.assertEqual(S.stray_figures("[the tool](https://x.test/run#input=123456)", "nothing"), [])

    def test_render_refuses_and_warns(self) -> None:
        warnings: list[str] = []
        self.assertIsNone(S.render({"md": "It costs 9,999.99."}, "No figures.", "q1a", warnings))
        self.assertIn("q1a", warnings[0])


class SolutionsTest(unittest.TestCase):
    """The F1PC June 2025 solvers on the bank's own question files."""

    @classmethod
    def setUpClass(cls) -> None:
        if shutil.which("node") is None:
            raise unittest.SkipTest("node is needed to run the calculator engine")

    def test_q7a_premium(self) -> None:
        r = S.f1pc_2025_q7a(question(7))
        self.assertEqual((r["retention"], r["alae"], r["variable"], r["profit"], r["doubled"]),
                         (2500, 0.02, 0.10, 0.05, 2023))
        # Each year before the expansion counts twice.
        self.assertEqual([row.strip(" |").split(" | ")[-1] for row in r["table"].splitlines()[2:]], ["2"] * 3 + ["1"] * 2)
        self.assertAlmostEqual(r["premium"], (r["excess"] + 0.02 * r["ground_up"]) / 0.85, places=2)
        self.assertTrue(r["run"].startswith("https://quiz.actuarialnotes.com/tools/pure-premium-method#input="))

    def test_q7c_rises_by_more_than_the_trend(self) -> None:
        r = S.f1pc_2025_q7c(question(7))
        self.assertGreater(r["change_pct"], r["trend_pct"])
        self.assertGreater(r["excess_change_pct"], r["trend_pct"])

    def test_q8b_moves_the_odds_not_the_probability(self) -> None:
        r = S.f1pc_2025_q8b(question(8))
        # The published Q8a answer: location A, material E.
        self.assertAlmostEqual(r["p_ae"], 0.04742587318, places=10)
        self.assertAlmostEqual(r["target_ae"], 1.25 * r["p_ae"], places=12)
        self.assertLess(r["approx_ae"], r["target_ae"])
        self.assertAlmostEqual(r["approx_ae"], 0.05858769828, places=10)  # the Q8c participant's figure

    def test_q8d_base_severity_is_the_one_q8c_prices_with(self) -> None:
        r = S.f1pc_2025_q8d(question(8))
        # The Q8c participant's limited severity with expenses: 36,510.10.
        self.assertAlmostEqual(r["las_1m"] + r["lae_avg"], 36510.10131, places=4)
        self.assertEqual(r["ilf_1m"], 1.0)
        self.assertLess(1.0, r["ilf_15m"])
        self.assertLess(r["ilf_15m"], r["ilf_2m"])
        self.assertLess(r["ilf_2m"], r["ilf_loss_2m"])

    def test_every_written_solution_renders(self) -> None:
        entries = json.loads(SIDECAR.read_text(encoding="utf-8"))
        for key, entry in entries.items():
            warnings: list[str] = []
            out = S.render(entry, question(int(key[1:-1])), key, warnings)
            self.assertEqual(warnings, [], key)
            self.assertIn("not yet checked by a person", out)
            self.assertNotIn("{", out.split("$$")[0])

    def test_the_bank_carries_them_under_the_cias_line(self) -> None:
        text = (BANK / "cia-f1pc-2025s-q8.md").read_text(encoding="utf-8")
        self.assertIn(f"{cia_extract.NO_SOLUTION}\n\n*Solution by Actuarial Notes", text)


class F1ilaTest(unittest.TestCase):
    """The F1ILA June 2025 solutions on that bank's question files; no calculator engine needed."""

    BANK = HERE.parent / "questions" / "exam-f1ila"

    def text(self, n: int) -> str:
        return S.question_text((self.BANK / f"cia-f1ila-2025s-q{n}.md").read_text(encoding="utf-8"))

    def test_q2c_follows_the_method_of_part_a(self) -> None:
        r = S.f1ila_2025_q2c(self.text(2))
        self.assertEqual((r["premium"], r["q"], r["w"], r["charge"], r["offset"], r["r"], r["floor"], r["n"]),
                         (50e6, 0.04, 0.005, 0.02, 0.005, 0.03, 0.02, 10))
        # With a level guarantee it is part (a), whose participant's yearly cash flows discount to about -1.90 million.
        flows = [-250000, -301110.88, -376798.5601, 229081.0107, -128636.0449, -283323.0068, -319046.039,
                 -285535.677, -258444.6902, -201454.2202, 0]
        self.assertAlmostEqual(r["net_level"], sum(c * math.exp(-0.03 * t) for t, c in enumerate(flows)), places=0)
        self.assertGreater(r["net"], 0)

    def test_q4b_keeps_the_mean_and_halves_the_tail_above_it(self) -> None:
        r = S.f1ila_2025_q4b(self.text(4))
        self.assertEqual((r["attach"], r["share"], r["cap"], r["exhaust"]), (50, 0.5, 75, 200))
        self.assertAlmostEqual(r["net99"] - 50, (r["cte99"] - 50) / 2)

    def test_every_written_solution_renders(self) -> None:
        sidecar = HERE / "cia_solutions" / "cia-f1ila-june-2025-paper.json"
        for key, entry in json.loads(sidecar.read_text(encoding="utf-8")).items():
            warnings: list[str] = []
            out = S.render(entry, self.text(int(key[1:-1])), key, warnings)
            self.assertEqual(warnings, [], key)
            self.assertIn("stops before this point" if entry.get("partial") else "published no answer", out)


if __name__ == "__main__":
    unittest.main()
