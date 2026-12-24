#!/usr/bin/env python3
"""Tests for `question_sources.py`: the manifest is what the appendices print.

Run with the rest of the vault's tests:

    python3 -m unittest discover -s scripts
"""

from __future__ import annotations

import os
import sys
import unittest
from collections import Counter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import question_sources as qs


class TestParsing(unittest.TestCase):
    def test_a_table_row_and_its_addresses(self):
        text = (
            "| Exam | URL |\n|---|---|\n"
            "| 5 | https://example.org/a.xlsx (731,012 bytes) |\n"
            "| 7, 8, 9 | https://example.org/7.pdf, …/8.pdf |\n"
        )
        rows = qs.tables(text)[0]
        self.assertEqual(qs.urls_in(rows[0]["url"]), ["https://example.org/a.xlsx"])
        # An elided address is not completed from the pattern of the one before it.
        self.assertEqual(qs.urls_in(rows[1]["url"]), ["https://example.org/7.pdf"])

    def test_a_cell_that_is_one_address_keeps_its_parentheses(self):
        url = "https://www.airc.org.tw/re/pdf/6GA3_11301(%E6%9B%B4).pdf"
        self.assertEqual(qs.urls_in(url), [url])

    def test_the_iai_listing_is_one_subject_at_a_time(self):
        template = "https://actuariesindia.org/q?subject=<188 SP7 | 189 SP8 | 180 SA3>"
        self.assertEqual(qs.india_page(template, "SP8"), "https://actuariesindia.org/q?subject=189")

    def test_a_hash_survives_a_rebuild_only_at_the_same_address(self):
        old = [{"url": "u1", "sha256": "abc", "bytes": 3, "hashed": "2026-11-28"},
               {"url": "u2", "sha256": "def", "bytes": 3, "hashed": "2026-11-28"}]
        new = [dict(url="u1", sha256=None, bytes=None, hashed=None),
               dict(url="u3", sha256=None, bytes=None, hashed=None)]
        merged = qs.merge(new, old)
        self.assertEqual(merged[0]["sha256"], "abc")
        self.assertIsNone(merged[1]["sha256"])


class TestTheDoc(unittest.TestCase):
    """The real appendices, read the way `build` reads them."""

    @classmethod
    def setUpClass(cls):
        cls.entries, cls.skipped = qs.build_entries(qs.DOC.read_text(encoding="utf-8"))
        cls.by_id = {e["id"]: e for e in cls.entries}

    def test_ids_and_addresses_are_unique(self):
        self.assertEqual(len({e["id"] for e in self.entries}), len(self.entries))
        self.assertEqual(len({e["url"] for e in self.entries}), len(self.entries))

    def test_every_entry_names_its_page_and_date(self):
        for e in self.entries:
            self.assertTrue(e["url"].startswith("https://"), e["id"])
            self.assertTrue(e["page"].startswith("https://"), e["id"])
            book = e["id"].endswith(("-workbook", "-case-study")) and e["appendix"] == "B §3.1"
            self.assertEqual(e["read"], "2026-12-22" if book else "2026-11-28", e["id"])

    def test_exam_6u_is_fourteen_papers_the_addendum_and_the_outline(self):
        sittings = sorted(e["sitting"] for e in self.entries if e["exam"] == "6U" and e["id"].endswith("-paper"))
        self.assertEqual(len(sittings), 14)
        self.assertIn("Fall 2012", sittings)
        self.assertNotIn("Fall 2011", sittings)  # sat, but no CAS page links it
        self.assertIn("cas-6u-spring-2014-addendum", self.by_id)
        self.assertIn("cas-6u-fall-2026-content-outline", self.by_id)
        # Fall 2012 is linked only from the Examiners' Reports page.
        self.assertEqual(self.by_id["cas-6u-fall-2012-paper"]["page"], qs.EXAMINERS_REPORTS)

    def test_the_counts_the_appendices_give(self):
        by_body = Counter(e["body"] for e in self.entries)
        self.assertEqual(by_body["AICT"], 48)  # "48 PDFs"
        self.assertEqual(by_body["CIA"], 36)   # the CIA table's 36 exam files
        released = [e for e in self.entries if e["appendix"] == "B §3.1"]
        # 22 + 23 + 18 courses, an exam and a solution each.
        papers = [e for e in released if e["id"].endswith(("-exam", "-solution"))]
        self.assertEqual(len(papers), 2 * (22 + 23 + 18))
        self.assertEqual(len(released) - len(papers), 129)  # their workbooks and case studies
        curated = {e["exam"] for e in self.entries if e["id"].endswith("-curated-questions")}
        self.assertEqual(len(curated), 23)

    def test_what_is_left_out_is_said(self):
        self.assertTrue(any("Fall 2011" in s for s in self.skipped))
        self.assertTrue(any("address not printed in full" in s for s in self.skipped))

    def test_the_committed_manifest_matches_the_appendices(self):
        committed = qs.load()["documents"]
        self.assertEqual([e["url"] for e in committed], [e["url"] for e in self.entries])
        for e in committed:
            self.assertRegex(e["sha256"] or "", r"^[0-9a-f]{64}$", e["id"])


if __name__ == "__main__":
    unittest.main()
