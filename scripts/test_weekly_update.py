"""Tests for weekly_update.py: what counts as corrected, added and checked, and a post's shape."""

import sys
import unittest
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import weekly_update as wu
from verify_lib import parse_log


def log(target, *entries):
    body = "\n\n".join(
        f"## [{i}] {title}\n" + "\n".join(f"- {k}: {v}" for k, v in fields.items()) for i, title, fields in entries
    )
    return parse_log(f"---\ntarget: {target}\ncreated: 2026-01-01\n---\n\n{body}\n")


def fixed(day, severity="major", status="resolved"):
    return (
        ("F-001", "Wrong", {"entry_type": "finding", "severity": severity, "date": "2026-12-01"}),
        ("R-001", "Fixed", {"entry_type": "resolution", "resolves": "F-001", "status": status, "date": day}),
    )


def verified(day):
    return ("C-009", "Checked", {"entry_type": "comment", "status_set": "verified", "date": day})


SYLLABUSES = {"Exam P-1 (SOA)": {"Mode"}, "Exam 5 (CAS)": {"Mode", "Pure Premium"}}
WEEK = ("2026-12-21", "2026-12-27")


def count(logs, before, after, renamed=frozenset()):
    return wu.count_week(logs, set(before), set(after), SYLLABUSES, *WEEK, frozenset(renamed))


class CountTest(unittest.TestCase):
    def test_a_correction_is_a_finding_resolved_that_week_on_a_page_readers_had(self):
        mode = "Concepts/Mode.md"
        self.assertEqual(count([log(mode, *fixed("2026-12-22"))], [mode], [mode])["corrected"],
                         [{"path": mode, "severity": "major", "exams": ["Exam 5 (CAS)", "Exam P-1 (SOA)"]}])
        for entries, before in (
            (fixed("2026-12-20"), [mode]),  # the week before
            (fixed("2026-12-28"), [mode]),  # the week after
            (fixed("2026-12-22", "nit"), [mode]),
            (fixed("2026-12-22", status="wontfix"), [mode]),
            (fixed("2026-12-22"), []),  # written and fixed in one week
        ):
            self.assertEqual(count([log(mode, *entries)], before, [mode])["corrected"], [])

    def test_a_page_since_removed_is_not_listed(self):
        self.assertEqual(count([log("Concepts/Mode.md", *fixed("2026-12-22"))], ["Concepts/Mode.md"], [])["corrected"], [])

    def test_added_and_checked_by_exam(self):
        q, c, r = "questions/exam-5/cas5-an-001.md", "Concepts/Pure Premium.md", "Resources/Papers/X.md"
        moved = "Concepts/Mode.md"
        data = count([log(q, verified("2026-12-23")), log(c, verified("2026-12-01"))], [], [q, c, r, moved, "docs/x.md"], [moved])
        self.assertEqual(data["added"], {"questions": 1, "concepts": 1, "readings": 1})
        self.assertEqual((data["checked"], data["checkedNew"]), ({"questions": 1}, 1))
        self.assertEqual(data["exams"], {"Exam 5 (CAS)": {"added": {"questions": 1, "concepts": 1}, "checked": {"questions": 1}}})

    def test_serious_corrections_come_first(self):
        pages = ["Concepts/Mode.md", "Concepts/Pure Premium.md"]
        data = count([log(pages[0], *fixed("2026-12-22", "minor")), log(pages[1], *fixed("2026-12-22"))], pages, pages)
        self.assertEqual([c["path"] for c in data["corrected"]], pages[::-1])


class NamesTest(unittest.TestCase):
    def test_bank_folders_and_links(self):
        self.assertEqual(wu.bank_folder("Exam GI-101 (SOA)"), "exam-gi-101")
        self.assertEqual(wu.bank_folder("Exam P-1 (SOA)"), "exam-p")
        self.assertEqual(wu.bank_folder("DISC-DA (CAS)"), "exam-disc-da")
        self.assertEqual(wu.page_links("[[Mode|the mode]] [[Mode#Discrete|x]] [[A\\|B]]"), {"Mode", "A"})
        self.assertEqual(wu.monday(date(2026, 12, 27)), date(2026, 12, 21))

    def test_every_bank_belongs_to_a_syllabus_page(self):
        folders = {wu.bank_folder(p) for p in wu.syllabus_links()}
        banks = {p.name for p in (wu.REPO_ROOT / "questions").iterdir() if p.is_dir()}
        self.assertEqual(banks - folders, set())


POST = """---
title: "T"
summary: "S"
---

## Introduction

{intro}

## Corrected

### Concepts/Mode.md
- Before: a
- Now: b
"""
DATA = {"through": "2026-12-27", "corrected": [{"path": "Concepts/Mode.md"}]}


class PostTest(unittest.TestCase):
    def test_public_once_the_introduction_is_written(self):
        self.assertFalse(wu.is_live(POST.format(intro="<!-- Yours. -->")))
        self.assertTrue(wu.is_live(POST.format(intro="Hello.")))
        self.assertFalse(wu.is_live(wu.SKELETON))

    def test_problems(self):
        live = POST.format(intro="Hello.")
        self.assertEqual(wu.post_problems("2026-12-21", live, DATA), [])
        self.assertEqual(wu.post_problems("2026-12-21", wu.SKELETON, DATA), [])
        for name, text, data in (
            ("2026-12-22", live, DATA),
            ("2026-12-21", live, None),
            ("2026-12-21", live, {**DATA, "corrected": []}),
            ("2026-12-21", live, {**DATA, "through": "2026-12-25"}),
            ("2026-12-21", live.replace("- Now: b", ""), DATA),
            ("2026-12-21", live.replace('title: "T"', 'title: ""'), DATA),
            ("2026-12-21", live + "\n## Other\n", DATA),
        ):
            self.assertTrue(wu.post_problems(name, text, data), name)


if __name__ == "__main__":
    unittest.main()
