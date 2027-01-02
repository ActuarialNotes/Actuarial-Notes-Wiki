"""The database of actuarial bodies (`actuarial_bodies.json`) is whole, and its doc matches it."""

import copy
import unittest

import actuarial_bodies as ab


class TheFile(unittest.TestCase):
    def setUp(self):
        self.data = ab.load()

    def test_has_no_problems(self):
        self.assertEqual(ab.problems(self.data), [])

    def test_every_iaa_member_is_in_it(self):
        # The counts the IAA's own directories showed on 2027-01-02.
        count = lambda kind: sum(b["iaa"] == kind for b in self.data["bodies"])
        self.assertEqual(count("full"), 74)
        self.assertEqual(count("associate"), 23)

    def test_the_doc_is_built_from_it(self):
        doc = ab.DOC.read_text(encoding="utf-8")
        self.assertEqual(ab.with_generated(doc, ab.render(self.data)), doc)

    def test_the_covered_bodies_read_the_catalogue(self):
        covered = {b["short"]: ab.exams_of(b) for b in self.data["bodies"] if b.get("exams_from")}
        self.assertEqual(set(covered), {"SOA", "CAS", "CIA"})
        self.assertTrue(all(covered.values()))


class TheChecks(unittest.TestCase):
    def setUp(self):
        self.data = copy.deepcopy(ab.load())
        self.body = next(b for b in self.data["bodies"] if b["exams"])

    def found(self):
        return " ".join(ab.problems(self.data))

    def test_a_repeated_exam(self):
        self.body["exams"].append(dict(self.body["exams"][0]))
        self.assertIn("listed twice", self.found())

    def test_a_body_that_has_no_entry(self):
        self.body["relies_on"] = ["nobody"]
        self.assertIn("which has no entry", self.found())

    def test_high_confidence_needs_a_source(self):
        self.body.update(sources=[], confidence="high")
        self.assertIn("high confidence without a source", self.found())

    def test_a_value_outside_its_list(self):
        self.body["questions_open"] = "maybe"
        self.assertIn("questions_open is 'maybe'", self.found())


if __name__ == "__main__":
    unittest.main()
