#!/usr/bin/env python3
"""Tests for tag_gaps.py: name resolution, the bands, and the Exam P permutation questions that
started it (docs/tagging-gaps-plan.md, Phase 0)."""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import answerability_lib as AL  # noqa: E402
import tag_gaps as T  # noqa: E402


class Names(unittest.TestCase):
    def test_variants_try_the_singular(self):
        self.assertEqual(T._variants("Permutations"), ["Permutations", "Permutation"])
        self.assertIn("Probability", T._variants("Probabilities"))
        self.assertEqual(T._variants("Bonus Malus"), ["Bonus Malus"])


class Bands(unittest.TestCase):
    def cand(self, *ev, uncovered=()):
        c = T.Candidate("q", "questions/x/q.md", "Page")
        c.evidence = [T.Evidence(req, ch, "s", "c") for req, ch in ev]
        c.uncovered = set(uncovered)
        return c

    def test_bands(self):
        self.assertEqual(T.classify(self.cand(("r1", "named"), ("r1", "quoted"))), "propose")
        self.assertEqual(T.classify(self.cand(("r1", "named"))), "propose")
        self.assertEqual(T.classify(self.cand(("r1", "head"), ("r2", "quoted"))), "propose")
        self.assertEqual(T.classify(self.cand(("r1", "quoted"), ("r2", "quoted"), uncovered=("r1", "r2"))), "propose")
        self.assertEqual(T.classify(self.cand(("r1", "quoted"), ("r2", "quoted"))), "weak")
        self.assertEqual(T.classify(self.cand(("r1", "head"))), "weak")

    def test_a_broad_page_is_never_proposed_and_a_general_one_is_held_for_a_person(self):
        self.assertEqual(T.classify(self.cand(("r1", "named"), ("r1", "quoted")), "broad"), "broad")
        self.assertEqual(T.classify(self.cand(("r1", "named")), "general"), "general")
        self.assertEqual(T.classify(self.cand(("r1", "quoted")), "general"), "weak")


class Review(unittest.TestCase):
    def test_score_reads_verdicts_against_the_hidden_bands(self):
        rows = [
            {"verdict": "yes", "_hidden": {"source": "clear", "named": 1, "head": 0, "quoted": 1, "uncovered": 0}},
            {"verdict": "no", "_hidden": {"source": "clear", "named": 1, "head": 0, "quoted": 1, "uncovered": 0}},
            {"verdict": "partial", "_hidden": {"source": "weak", "named": 0, "head": 0, "quoted": 1, "uncovered": 1}},
            {"verdict": None, "_hidden": {"source": "unsupported"}},
        ]
        s = T.score({"rows": rows})
        self.assertEqual(s["by_source"]["clear"]["precision"], 0.5)
        self.assertEqual(s["by_source"]["weak"]["partial"], 1)
        self.assertNotIn("unsupported", s["by_source"])
        self.assertIn("named1+quoted1", s["by_pattern"])
        self.assertIn("quoted1 uncovered", s["by_pattern"])

    def test_a_sample_is_shuffled_and_drawn_from_every_band(self):
        r = {"exam": "X", "bank": "b", "unsupported": [{"question": "u", "path": "p", "page": "U", "broad": False}],
             "candidates": [{"question": f"q{i}", "path": "p", "page": "P", "band": b, "named": 1, "head": 0,
                             "quoted": 0, "uncovered": 0} for i, b in enumerate(("propose", "general", "weak") * 3)]}
        out = T.sample(r, 2)
        self.assertEqual(sorted(row["_hidden"]["source"] for row in out["rows"]).count("propose"), 2)
        self.assertEqual(len(out["rows"]), 7)
        self.assertEqual([row["row"] for row in out["rows"]], list(range(1, 8)))


@unittest.skipUnless(AL.record_path("exam-p").exists(), "no Exam P answerability record")
class ExamP(unittest.TestCase):
    """The case that found the problem: Exam P's permutation questions, tagged only Combinatorics."""

    @classmethod
    def setUpClass(cls):
        cls.exam = T.find_exam("P")
        cls.report = T.analyse(cls.exam)
        cls.res = T.Resolver(AL.Pages(cls.exam))

    def band(self, question, page):
        for c in self.report["candidates"]:
            if c["question"] == question and c["page"] == page:
                return c["band"]
        return None

    def test_names_resolve(self):
        self.assertEqual(self.res.resolve("Permutations"), ([("Permutation", "named")], True))
        pages, whole = self.res.resolve("Counting Principles and Permutations")
        self.assertIn(("Permutation", "named"), pages)
        pages, whole = self.res.resolve("Circular Permutations")
        self.assertEqual((pages, whole), ([("Permutation", "head")], False))

    def test_permutation_questions_are_found(self):
        for q in ("p-424", "p-389", "p-193", "p-549"):
            self.assertEqual(self.band(q, "Permutation"), "propose", q)

    def test_p185s_permutation_tag_is_unsupported(self):
        self.assertIn(("p-185", "Permutation"), {(u["question"], u["page"]) for u in self.report["unsupported"]})

    def test_a_concept_with_no_page_goes_on_the_gap_list_with_its_nearest_page(self):
        gaps = {T.VL.normalize_term(g["concept"]): g for g in self.report["gaps"]}
        circular = next(g for k, g in gaps.items() if k.startswith("circular permutation"))
        self.assertIn("p-549", circular["questions"])
        self.assertIn("Permutation", circular["nearest"])

    def test_broad_pages_are_held_back(self):
        broad = T.broad_pages()
        for c in self.report["candidates"]:
            self.assertEqual(c["band"] == "broad", c["page"] in broad)

    def test_existing_tags_are_never_proposed(self):
        pages = AL.Pages(self.exam)
        tags: dict[str, set[str]] = {}
        for c in self.report["candidates"]:
            if c["path"] not in tags:
                text = (AL.REPO_ROOT / c["path"]).read_text(encoding="utf-8")
                tags[c["path"]] = set(AL.reach(pages, AL.question_tags(text), set()).tagged)
            self.assertNotIn(c["page"], tags[c["path"]], c["question"])

if __name__ == "__main__":
    unittest.main()
