#!/usr/bin/env python3
"""
test_verify_wave0.py — tests for the packet tooling of `docs/verification-plan.md`
(Wave 0): the source cache, the paper packet, the concept router, the batch
recorder and `verify_targets.py --by-source`.

Everything here is pure or runs on a throwaway vault: no network, no PyMuPDF,
no Tesseract — CI runs `unittest discover -s scripts` with the stdlib alone.

    python3 -m unittest scripts/test_verify_wave0.py -v
"""

from __future__ import annotations

import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import verify_lib as V  # noqa: E402
import verify_paper as P  # noqa: E402
import verify_route as R  # noqa: E402
import verify_sources as S  # noqa: E402
import verify_targets as T  # noqa: E402
from test_verify import QUESTION, TempVault  # noqa: E402


# ─── verify_sources ───────────────────────────────────────────────────────────

class SourceCacheTests(unittest.TestCase):
    def test_a_url_has_one_stable_folder(self) -> None:
        url = "https://www.casact.org/sites/default/files/2021-03/7_Siewert.pdf"
        self.assertEqual(S.cache_key(url), S.cache_key(url + "  "))
        self.assertEqual(len(S.cache_key(url)), 16)
        self.assertNotEqual(S.cache_key(url), S.cache_key(url.replace("7_", "8_")))

    def test_the_cache_root_follows_the_environment(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            saved = S.os.environ.get(S.CACHE_ENV)
            S.os.environ[S.CACHE_ENV] = tmp
            try:
                self.assertEqual(S.source_dir("u"), Path(tmp) / S.cache_key("u"))
            finally:
                if saved is None:
                    del S.os.environ[S.CACHE_ENV]
                else:
                    S.os.environ[S.CACHE_ENV] = saved

    def test_the_summary_warns_when_ocr_gave_nothing_back(self) -> None:
        meta = {"url": "u", "kind": "pdf", "pages": 40, "sha256": "ab",
                "image_pages": [1, 2, 3], "ocr_failed": [1, 2, 3]}
        self.assertIn("WARNING: OCR returned nothing on pages 1-3", S._summary(meta))
        meta.update(image_pages=[], ocr_failed=[], ocr_pages=[1, 2, 3])
        self.assertNotIn("WARNING", S._summary(meta))

    def test_a_scanned_copy_cached_without_ocr_is_re_extracted_for_ocr(self) -> None:
        saved = S._ocr_tools
        try:
            S._ocr_tools = lambda: (lambda: True, None)
            scanned = {"kind": "pdf", "ocr": False, "image_pages": [1, 2]}
            self.assertTrue(S.wants_ocr(scanned))
            self.assertFalse(S.wants_ocr({**scanned, "ocr": True}))         # OCR already tried
            self.assertFalse(S.wants_ocr({**scanned, "image_pages": []}))   # nothing scanned
            self.assertFalse(S.wants_ocr({**scanned, "kind": "html"}))
            S._ocr_tools = lambda: (lambda: False, None)                    # no Tesseract here
            self.assertFalse(S.wants_ocr(scanned))
        finally:
            S._ocr_tools = saved

    def test_a_page_spec_is_clipped_to_the_document(self) -> None:
        self.assertEqual(S.page_spec("3-5,9,40", 10), [3, 4, 5, 9])
        self.assertEqual(S.page_spec("", 3), [1, 2, 3])

    def test_search_rejoins_a_hyphenated_word_and_matches_whole_words(self) -> None:
        pages = ["The permis-\nsible loss ratio is", "a ratio of losses", "Loss Ratio Method"]
        hits = S.search_pages(pages, ["permissible loss ratio", "loss ratio", "ratio"])
        self.assertEqual(hits["permissible loss ratio"], [1])
        self.assertEqual(hits["loss ratio"], [1, 3])
        self.assertEqual(hits["ratio"], [1, 2, 3])

    def test_focus_pages_are_where_a_term_is_named_most(self) -> None:
        pages = ["loss cost", "loss cost loss cost loss cost", "nothing", "loss cost loss cost"]
        self.assertEqual(S.focus_pages(pages, ["loss cost"], limit=2), [2, 4])
        self.assertEqual(S.focus_pages(pages, ["absent"]), [])

    def test_a_citation_names_the_work_its_locator_its_digest_and_its_url(self) -> None:
        meta = {"url": "https://x.org/a.pdf", "sha256": "ab12", "title": "Doc title"}
        self.assertEqual(S.citation(meta, "Q12, p.4", "CAS Exam 5 Fall 2019"),
                         "CAS Exam 5 Fall 2019, Q12, p.4, sha256:ab12 — https://x.org/a.pdf")
        self.assertEqual(S.citation(meta), "Doc title, sha256:ab12 — https://x.org/a.pdf")

    def test_page_ranges_print_compactly(self) -> None:
        self.assertEqual(S.ranges([7, 1, 2, 3, 9, 10]), "1-3,7,9-10")
        self.assertEqual(S.ranges([]), "")


# ─── verify_paper ─────────────────────────────────────────────────────────────

MULTI_PART = """Given the following exposure information:

| Quarter | Written |
|---|---|
| 2017 Q1 | 100 |
| 2018 Q1 | 1,250 |

## Part a (0.5 points)

Calculate the 2017 policy year earned exposures.

### Explanation

The answer is 52.5 — worked here.

### Examiner Report

Candidates were expected to …

## Part b (0.25 points)

Calculate the in-force exposures.

### Sample Answers

In force = 400.
"""


class ZipMemberTests(unittest.TestCase):
    URL = "https://example.org/dl.php?p=1&fid=2"

    def test_a_member_address_round_trips(self) -> None:
        address = S.member_url(self.URL, "June 2025 F1PC Exam.pdf")
        self.assertEqual(address, self.URL + "#member=June%202025%20F1PC%20Exam.pdf")
        self.assertEqual(S.split_member(address), (self.URL, "June 2025 F1PC Exam.pdf"))
        self.assertEqual(S.split_member(self.URL), (self.URL, None))
        self.assertEqual(S.split_member(self.URL + "#page=3"), (self.URL + "#page=3", None))

    def test_a_member_is_cached_as_a_document_of_its_own(self) -> None:
        import zipfile
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            folder = S.source_dir(self.URL, root)
            folder.mkdir(parents=True)
            with zipfile.ZipFile(folder / "source.bin", "w") as z:
                z.writestr("notes.html", "<html><body><p>Per-occurrence limit</p></body></html>")
            (folder / "meta.json").write_text(json.dumps({
                "url": self.URL, "final_url": self.URL, "sha256": "abc", "kind": "other",
                "file": "source.bin", "pages": 0}), encoding="utf-8")
            members = S.zip_members(self.URL, root)
            self.assertEqual(members, [S.member_url(self.URL, "notes.html")])
            meta = S.fetch(members[0], root=root)
            self.assertEqual((meta["kind"], meta["member"], meta["container_sha256"]),
                             ("html", "notes.html", "abc"))
            self.assertIn("Per-occurrence", S.read_pages(members[0], root=root)[0][1])


class PaperTests(unittest.TestCase):
    def test_the_paper_table_is_read_from_the_apps_links(self) -> None:
        text = """
          'Exam 5|2019|fall': {
            url: 'https://www.casact.org/f19-5.pdf',
            label: "Examiner's Report",
          },
          'Exam MAS-II|2018|fall': { url: 'https://www.casact.org/masii.pdf', label: 'x' },
          'mas-ii': { url: 'https://syllabus.pdf', label: 'Syllabus' },
        """
        self.assertEqual(P.paper_links(text), {
            ("Exam 5", "2019", "fall"): "https://www.casact.org/f19-5.pdf",
            ("Exam MAS-II", "2018", "fall"): "https://www.casact.org/masii.pdf",
        })

    def test_a_cia_paper_comes_from_the_manifest(self) -> None:
        papers = P.manifest_papers()
        self.assertIn(("Exam F1PC", "2025", "spring"), papers)
        self.assertIn(("Exam F1PC", "2024", "fall"), papers)
        self.assertTrue(all(k[0].startswith("Exam ") for k in papers))

    def test_a_curated_question_is_checked_against_its_courses_set(self) -> None:
        meta = {"id": "cfe101-erm-2024s-q3", "exam": "Exam CFE-101", "paper_exam": "Exam ERM", "year": "2024", "session": "Spring"}
        self.assertEqual(P.paper_key(meta), ("Exam CFE-101 (ERM)", "2024", "spring"))
        self.assertIn("cfe-101-solutions", P.curated_papers()[P.paper_key(meta)])

    def test_every_dated_question_in_the_vault_has_a_paper(self) -> None:
        """A packet is keyed by paper; a dated question with no paper in the app's
        table, or no number in its id, could never be put in one."""
        links = P.paper_links()
        for q in P.all_questions():
            key = P.paper_key(q)
            if key is None:
                continue
            self.assertIn(key, links, q["path"])
            self.assertIsNotNone(q["num"], q["path"])

    def test_a_moved_question_belongs_to_the_paper_it_was_sat_on(self) -> None:
        meta = {"paper_exam": "Exam 7", "year": "2014", "session": "Spring"}
        self.assertEqual(P.paper_key(meta), ("Exam 7", "2014", "spring"))
        self.assertIsNone(P.paper_key({"paper_exam": "Probability", "year": "", "session": ""}))

    def test_the_blind_stem_keeps_every_prompt_and_drops_every_answer(self) -> None:
        blind = P.blind_stem(MULTI_PART)
        self.assertIn("Calculate the 2017 policy year earned exposures.", blind)
        self.assertIn("## Part b (0.25 points)", blind)
        self.assertIn("Calculate the in-force exposures.", blind)
        for leaked in ("52.5", "Candidates were expected", "In force = 400", "Explanation"):
            self.assertNotIn(leaked, blind)

    def test_a_top_level_explanation_is_cut_to_the_end(self) -> None:
        body = "Stem 3,850,000.\n\n- A) 0.568\n- B) 0.62\n\n## Explanation\n\nB, because 0.62.\n"
        blind = P.blind_stem(body)
        self.assertIn("- B) 0.62", blind)
        self.assertNotIn("because", blind)

    def test_numbers_drop_thousands_separators_and_trailing_zeros(self) -> None:
        self.assertEqual(P.numbers("4,200,000 and 5.00 and $1{,}175$ and 0.450"),
                         ["4200000", "5", "1175", "0.45"])

    def test_latex_environment_names_are_not_words(self) -> None:
        stem = r"$$F(x) = \begin{cases} 1 - e^{-x/100}, & x > 0 \\ 0, & \text{otherwise.} \end{cases}$$"
        self.assertNotIn("cases", P.words(stem))
        self.assertIn("otherwise", P.words(stem))

    def test_the_diff_ignores_options_and_the_vaults_part_headings(self) -> None:
        diffable = P.diffable(P.blind_stem(MULTI_PART + "\n- A) 9\n"))
        self.assertNotIn("Part a", diffable)
        self.assertNotIn("A) 9", diffable)
        self.assertIn("2018 Q1", diffable)

    def test_a_stem_is_located_on_its_own_page_and_diffed_there(self) -> None:
        stem = "Given the following exposure information: 2017 Q1 written 100, 2018 Q1 written 1,250."
        pages = {
            4: "Instructions to candidates. Write clearly.",
            5: "1. Given the following exposure information 2017 Q1 written 100 2018 Q1 written 1250",
            6: "2. Another question entirely about trend factors 1.05 and 0.97",
        }
        found = P.locate(stem, pages)
        self.assertEqual(found["pages"], [5])
        self.assertEqual(found["verdict"], "clean")

        pages[5] = pages[5].replace("1250", "1205")
        found = P.locate(stem, pages)
        self.assertEqual(found["pages"], [5])
        self.assertEqual(found["missing_numbers"], ["1250"])
        self.assertEqual(found["verdict"], "check")

    def test_the_question_number_picks_between_near_identical_questions(self) -> None:
        # SOA's FM set prints one question twice (Q437 and Q453); text alone
        # can't tell them apart, the printed number can.
        stem = "Determine which of the following statements about immunization is true for 1,000."
        pages = {
            185: "185\n437.\nDetermine which of the following statements about immunization is true for 1,000.",
            192: "192\n453.\nDetermine which of the following statements about immunization is true for 1,000.",
        }
        self.assertEqual(P.locate(stem, pages, num=453)["pages"], [192])
        self.assertEqual(P.locate(stem, pages, num=437)["pages"], [185])

    def test_a_better_page_without_the_number_loses_only_narrowly(self) -> None:
        stem = "Calculate the present value of payments of 1,000 at 5% for 10 years."
        pages = {
            141: "141\n333.\nCalculate the present value of payments of 1,000 at 5% for 10 years.",
            183: "183\n432.\nCalculate the present value of payments of 1,000 at 5% for ten years.",
            200: "200\n12. a table row\nnothing like the stem",
        }
        self.assertEqual(P.locate(stem, pages, num=432)["pages"], [183])
        # A stray "12." line on an unrelated page is no reason to move.
        self.assertEqual(P.locate(stem, pages, num=12)["pages"], [141])
        self.assertFalse(P.question_marker(432).search("paid 432.50 in total"))

    def test_a_stem_the_booklet_does_not_hold_diverges(self) -> None:
        stem = "Bars show exposures by industry; a dotted line plots the factor 1.45, 1.6 and 0.82."
        found = P.locate(stem, {1: "Calculate the written premium for fiscal year 2018."})
        self.assertEqual(found["verdict"], "diverges")

    def test_mechanical_checks_compare_points_parts_key_and_options(self) -> None:
        meta = {"points": "1.75", "answer": "B"}
        body = "## Part a (0.5 points)\nx\n## Part b (1.25 points)\ny\n- A) 0.568\n- B) 0.62\n"
        record = {"points": 1.75, "answer": "B",
                  "parts": [{"label": "a", "points": 0.5}, {"label": "b", "points": 1.25}],
                  "options": {"A": "0.568", "B": "0.62"}}
        self.assertEqual(P.mechanical_checks(meta, body, record), [])

        record = {"points": 2.0, "answer": "C",
                  "parts": [{"label": "a", "points": 0.75}, {"label": "c", "points": 1.25}],
                  "options": {"A": "0.586", "B": "0.62"}}
        issues = P.mechanical_checks(meta, body, record)
        self.assertIn("points: vault 1.75, report 2.0", issues)
        self.assertIn("parts: vault a,b, report a,c", issues)
        self.assertIn("part a points: vault 0.5, report 0.75", issues)
        self.assertIn("key: vault B, publisher C", issues)
        self.assertIn("option A: vault has 0.568 not in the publisher's '0.586'", issues)
        # A formula option's tokens come out of the text layer reordered: not a lead.
        scrambled = {"points": "1", "answer": "A"}
        body2 = "- A) $\\dfrac{45{,}000}{(1.032)^{12}} = 50{,}000$\n"
        self.assertEqual(P.mechanical_checks(scrambled, body2, {
            "points": 1, "answer": "A", "options": {"A": "12 45,000 50,000 (1.032) ="}}), [])
        self.assertEqual(P.mechanical_checks(meta, body, None),
                         ["the paper's report has no record for this question number"])

    def test_extract_codes_follow_the_converters_exam_names(self) -> None:
        self.assertEqual(P.extract_code("Exam 6C"), "6c")
        self.assertEqual(P.extract_code("Exam MAS-II"), "mas-ii")


# ─── verify_route ─────────────────────────────────────────────────────────────

EXAM_PAGE = """---
title: Exam 7
---

> [!example]- A. Estimation of Claims Liabilities {100%}
> Candidates apply [[Actuarial Principles]].
>
> 1. Perform [[Data Diagnostic Analysis|data diagnostics]].
> 2. Calculate [[Unpaid Claims]].
> 3. Test [[Unpaid Claims]] for [[Reasonableness Testing|reasonableness]].

## Source Material

>[!answer]- Source Material
>
> - [[Loss Development Using Credibility (Brosius - 1993)]]
>      - A1-A2 — CAS Study Note
> - [[Reserving for Reinsurance (Friedland - 2022)]]
>      - A3 — CAS Study Note, 2022
> - [[A Paper With No Codes]]
>      - CAS Forum, 2003
"""


# Exam 6U Spring 2017 Q11 as converted (git 40180137^) and booklet p.15 as its
# text layer reads: the file kept every word it had and lost a whole data line.
Q11_BEFORE = """Given the following information from an insurance company's 2014 and 2015 Insurance Expense Exhibits and Annual Statements:

|  | 2014 |  | 2015 |  |
|---|---|---|---|---|
|  | Homeowners | All Lines | Homeowners | All Lines |
| Policyholders' surplus |  | 18,000 |  | 19,000 |
| Net loss reserve | 2,450 | 9,550 | 2,550 | 10,000 |
| Net earned premium | 6,900 | 15,850 | 7,350 | 16,350 |

## Part a (2.5 points)

Calculate the 2015 total investment gain for the Homeowners line of business.

### Explanation
Surplus ratio = 52.1%
"""
Q11_AFTER = Q11_BEFORE.replace(
    "| Net earned premium | 6,900 | 15,850 | 7,350 | 16,350 |\n",
    "| Net earned premium | 6,900 | 15,850 | 7,350 | 16,350 |\n\n"
    "- The net investment gain ratio for all lines in 2015 is 3.5%.\n")
BOOKLET_P15 = """EXAM 6 \u2013 UNITED STATES, SPRING 2017
CONTINUED ON NEXT PAGE
11
11. (3.5 points)
Given the following information from an insurance company\u2019s 2014 and 2015 Insurance
Expense Exhibits and Annual Statements:
2014
2015
Homeowners
All Lines
Homeowners
All Lines
Policyholders\u2019 surplus
18,000
19,000
Net loss reserve
2,450
9,550
2,550
10,000
Net earned premium
6,900
15,850
7,350
16,350
\u2022
The net investment gain ratio for all lines in 2015 is 3.5%.
a. (2.5 points)
Calculate the 2015 total investment gain for the Homeowners line of business.
"""


class ReverseDiffTests(unittest.TestCase):
    def test_a_part_lead_is_left_to_the_heading(self) -> None:
        pages = {2: "(a) (2 points) Outline four questions regarding the loss-amount data provided"}
        stems = ["## Part a (2 points)\n\nOutline four questions regarding the loss-amount data provided"]
        self.assertEqual(P.missing_booklet_lines(pages, [P.diffable(s) for s in stems]), [])

    def test_figures_the_paper_leaves_to_a_workbook_are_found_there(self) -> None:
        loc = {"pages": [11], "missing_numbers": ["7723.52", "2020"], "all_missing_words": ["reported"],
               "missing_words": ["reported"], "word_recall": 0.9, "stem_words": 10, "verdict": "diverges"}
        out = P.with_extra(loc, {1001: "Reported amount | 7,723.52 | 2020"})
        self.assertEqual((out["verdict"], out["missing_numbers"], out["extra_pages"]), ("clean", [], [1001]))
        self.assertEqual(P.with_extra(loc, {1001: "nothing here"})["verdict"], "check")

    def test_a_workbook_row_the_question_dropped_is_found(self) -> None:
        sheet = ("## F1PC Q8c\n | F1PC Question 8 (7 points)\n"
                 " | c) (2 points) Calculate the indicated premium.\n"
                 " |  | 12 - Ult | 1.200\n"
                 " |  | Expenses (as a % of the premium) |  |  | 15%\n")
        kept = "Calculate the indicated premium.\n\n| 12-Ult | 1.200 |"
        gaps = P.workbook_gaps({1014: sheet}, {8: kept})
        self.assertEqual([g["line"] for g in gaps[8]], ["Expenses (as a % of the premium) |  |  | 15%"])
        fixed = kept + "\n\n| Expenses (as a % of the premium) | 15% |"
        self.assertEqual(P.workbook_gaps({1014: sheet}, {8: fixed}), {})

    def test_a_booklet_line_the_file_dropped_is_found(self) -> None:
        stem = P.diffable(P.blind_stem(Q11_BEFORE))
        # The one-way diff calls it clean: every word the file kept is on the page.
        self.assertEqual(P.locate(stem, {15: BOOKLET_P15}, num=11)["verdict"], "clean")
        missing = P.missing_booklet_lines({15: BOOKLET_P15}, [stem])
        self.assertEqual([m["line"] for m in missing],
                         ["The net investment gain ratio for all lines in 2015 is 3.5%."])
        self.assertEqual(missing[0]["page"], 15)

    def test_the_fixed_file_holds_every_line(self) -> None:
        stem = P.diffable(P.blind_stem(Q11_AFTER))
        self.assertEqual(P.missing_booklet_lines({15: BOOKLET_P15}, [stem]), [])

    def test_a_line_on_a_neighbours_stem_counts_as_present(self) -> None:
        # The page holds the end of Q10 and the start of Q11: Q10's own line is
        # checked against every stem on the paper, not Q11's alone.
        page = BOOKLET_P15 + "Briefly describe two reasons a regulator monitors leverage ratios.\n"
        q10 = "Briefly describe two reasons a regulator monitors leverage ratios."
        stems = [P.diffable(P.blind_stem(Q11_AFTER)), q10]
        self.assertEqual(P.missing_booklet_lines({15: page}, stems), [])

    def test_ocr_noise_and_merged_words_are_tolerated(self) -> None:
        stem = "Briefly explain two reasons why a financially strong insurer participating in a pool would leave it."
        index = P.StemIndex([stem])
        # OCR closes word gaps ("whya", "ina"): the compact text still matches.
        self.assertEqual(index.share(P.line_tokens(
            "Briefly explain two reasons whya financially strong insurer participating ina")), 1.0)
        # One misread word in eight is still the line.
        self.assertGreaterEqual(index.share(P.line_tokens(
            "two reasons why a financially strang insurer participating")), P.LINE_PRESENT_SHARE)
        self.assertLess(index.share(P.line_tokens("The net investment gain ratio is 3.5%")), 0.85)

    def test_page_furniture_is_not_a_line_to_find(self) -> None:
        page = ("EXAM 6 - UNITED STATES, SPRING 2018\nCONTINUED i NEXT PAGE\n17\n"
                "13. (4 points)\nb. (0.75 point)\nii.\n\u2022\nEND OF EXAMINATION\n")
        self.assertEqual(P.missing_booklet_lines({17: page}, ["anything"]), [])

    def test_an_unplaced_line_falls_to_the_question_before_it(self) -> None:
        located = {10: [14], 11: [15, 16], 12: [18]}
        self.assertEqual(P.owner_of(16, located), [11])
        self.assertEqual(P.owner_of(17, located), [11])
        self.assertEqual(P.owner_of(3, located), [])


class LocatorTests(unittest.TestCase):
    # Exam 6U Spring 2018: Q13's exhibit OCR'd badly, so a run over Q14's and
    # Q15's pages scored higher on common words and the locator took pp.17-19.
    PAGES = {
        17: "EXAM 6- UNITED STATES, SPRING 2018\n13. (4 points)\nBelow is an excerpt from an "
            "insurance company's Five-Year Historical Data Exhibit as\nof December 31, 2016.\n"
            "fo\n20 | 2015 | 2014 |\n/Gross Premiums Written",
        18: "EXAM 6- UNITED STATES, SPRING 2018\n14. (2 points)\nGiven the following information: "
            "an annual policy is written for a premium of $6,500 and the company's surplus and "
            "premiums written and the exhibit and the insurance company data",
        19: "EXAM 6- UNITED STATES, SPRING 2018\n15. (2.75 points)\nGiven the following information "
            "from an insurance company's 2015 and 2016 Annual Statements, premiums written, "
            "surplus, the exhibit and the insurance company data",
    }
    STEM = ("Below is an excerpt from an insurance company's Five-Year Historical Data Exhibit as of "
            "December 31, 2016. Gross premiums written 43,000 47,000 38,000. The company's surplus "
            "and premiums written, the exhibit and the insurance company data for 2015 and 2016.")

    def test_a_page_opening_on_the_question_s_heading_wins(self) -> None:
        self.assertEqual(P.page_heading(self.PAGES[18]), 14)
        self.assertEqual(P.locate(self.STEM, self.PAGES, num=13)["pages"], [17])

    def test_a_run_never_crosses_another_question_s_heading(self) -> None:
        found = P.locate(self.STEM, self.PAGES)
        self.assertEqual(len(found["pages"]), 1)

    def test_a_packet_folder_is_named_for_its_paper(self) -> None:
        self.assertEqual(P.packet_slug(exam="Exam 6U", year="2018", session="Spring"), "exam-6u-2018s")
        self.assertEqual(P.packet_slug(soa="fm", ids="351-462"), "soa-fm-351-462")
        base = Path("/tmp/packets")
        # Two agents sharing one --out write two folders, never one.
        self.assertNotEqual(P.packet_dir(str(base), "exam-6u-2018s"),
                            P.packet_dir(str(base), "exam-6u-2019s"))
        self.assertEqual(P.packet_dir(str(base / "exam-6u-2018s"), "exam-6u-2018s"),
                         base / "exam-6u-2018s")


class RouteTests(unittest.TestCase):
    def test_task_codes_expand_ranges_and_lists(self) -> None:
        self.assertEqual(R.task_codes("A1-A3, A6, C1-2"), {"A1", "A2", "A3", "A6", "C1", "C2"})
        self.assertEqual(R.assignment_codes(["A2-A3, A6-A7 — CAS Forum, Fall 2003"]),
                         {"A2", "A3", "A6", "A7"})
        self.assertEqual(R.assignment_codes(["Chapters 1, 3-16 — Werner"]), set())

    def test_an_exam_page_maps_concepts_and_readings_to_task_codes(self) -> None:
        with tempfile.NamedTemporaryFile("w", suffix=".md", delete=False, encoding="utf-8") as fh:
            fh.write(EXAM_PAGE)
        self.addCleanup(Path(fh.name).unlink)
        concepts, readings = R.exam_map(Path(fh.name))
        self.assertEqual(concepts["Data Diagnostic Analysis"], {"A1"})
        self.assertEqual(concepts["Unpaid Claims"], {"A2", "A3"})
        self.assertIsNone(concepts["Actuarial Principles"])  # preamble: no task
        self.assertEqual(readings["Loss Development Using Credibility (Brosius - 1993)"], {"A1", "A2"})
        self.assertEqual(readings["A Paper With No Codes"], set())

        maps = {"Exam 7": (concepts, readings)}
        self.assertEqual(R.candidates_for("Reasonableness Testing", ["Exam 7"], maps),
                         ["Reserving for Reinsurance (Friedland - 2022)"])
        # Linked under no task: every reading of the exam is a candidate.
        self.assertEqual(len(R.candidates_for("Actuarial Principles", ["Exam 7"], maps)), 3)

    def test_search_terms_include_aliases_and_both_halves_of_a_parenthesis(self) -> None:
        text = '---\naliases:\n  - "MCT ratio"\n  - Capital Test\n---\nBody\n'
        self.assertEqual(R.concept_terms("Minimum Capital Test (MCT)", text),
                         ["Minimum Capital Test (MCT)", "MCT ratio", "Capital Test",
                          "Minimum Capital Test", "MCT"])

    def test_set_cover_loads_the_fewest_readings(self) -> None:
        need = {"c1": {"Werner", "Friedland"}, "c2": {"Werner"}, "c3": {"Friedland"},
                "c4": {"Werner", "Clark"}, "c5": set()}
        self.assertEqual(R.set_cover(need), [("Werner", ["c1", "c2", "c4"]), ("Friedland", ["c3"])])


# ─── verify_record batch ──────────────────────────────────────────────────────

class BatchTests(TempVault):
    def setUp(self) -> None:
        super().setUp()
        import verify_record

        self.R = verify_record
        self.rels = ["questions/exam-5/q1.md", "questions/exam-5/q2.md"]
        for rel in self.rels:
            self.write(rel, V.upsert_verification(QUESTION, V.new_block(QUESTION, V.log_rel_for(rel))))

    def batch(self, ops: list[dict], *argv: str) -> None:
        path = self.root / "ops.json"
        path.write_text(json.dumps(ops), encoding="utf-8")
        saved = sys.argv
        sys.argv = ["verify_record.py", "batch", str(path), "--date", "2026-10-09", *argv]
        try:
            self.R.main()
        finally:
            sys.argv = saved

    def status(self, rel: str) -> str:
        return V.parse_verification((self.root / rel).read_text(encoding="utf-8"))["status"]

    def test_a_batch_records_a_whole_packet(self) -> None:
        self.batch([
            {"op": "pass", "path": self.rels[0], "status": "verified", "confidence": "high",
             "source": ["CAS Exam 5 Fall 2019, Q1, sha256:ab — https://x/a.pdf"], "checks": "recompute"},
            {"op": "finding", "path": self.rels[1], "severity": "minor", "locus": "stem",
             "claim": "Says 1,205.", "evidence": "The booklet p.5 prints 1,250.", "applied": True},
        ], "--run-id", "2026-10-09T00:00Z/abcd")
        self.assertEqual(self.status(self.rels[0]), "verified")
        finding = V.read_log(self.rels[1]).findings()[0]
        self.assertEqual(finding.fields["applied"], "true")
        self.assertEqual(finding.fields["run_id"], "2026-10-09T00:00Z/abcd")

    def test_a_batch_applied_twice_leaves_every_log_byte_identical(self) -> None:
        """A replayed batch — the same run's ops applied again — must append
        nothing: not a 'recurrence' of the findings it resolved, not a second
        resolution, not a second pass. Wave 1 hit exactly this."""
        ops = [
            {"op": "finding", "path": self.rels[0], "severity": "minor", "locus": "stem",
             "claim": "Says 1,205.", "evidence": "The booklet prints 1,250.", "applied": True},
            {"op": "resolution", "path": self.rels[0], "resolves": "F-001", "note": "Fixed."},
            {"op": "pass", "path": self.rels[0], "status": "verified", "confidence": "high",
             "source": ["CAS Exam 5 Fall 2019, Q1, sha256:ab — https://x/a.pdf"]},
        ]
        self.batch(ops, "--run-id", "2026-10-09T00:00Z/abcd")
        log_path = self.root / V.log_rel_for(self.rels[0])
        page_path = self.root / self.rels[0]
        first = (log_path.read_text(encoding="utf-8"), page_path.read_text(encoding="utf-8"))
        self.batch(ops, "--run-id", "2026-10-09T00:00Z/abcd")
        self.assertEqual((log_path.read_text(encoding="utf-8"), page_path.read_text(encoding="utf-8")), first)
        self.assertEqual(len(V.read_log(self.rels[0]).findings()), 1)

    def test_a_pass_after_an_edit_and_a_sync_is_recorded_in_the_same_run(self) -> None:
        """Edit a verified page, let the sync mark it stale (refreshing the
        hash), then record the same pass again in the same run: that is a
        re-check of new bytes, not a replay, and must verify the page."""
        op = {"op": "pass", "path": self.rels[0], "status": "verified", "confidence": "high",
              "source": ["CAS Exam 5 Fall 2019, Q1, sha256:ab — https://x/a.pdf"]}
        self.batch([op], "--run-id", "2026-10-09T00:00Z/abcd")
        page = self.root / self.rels[0]
        edited = page.read_text(encoding="utf-8").replace("- B) 0.62", "- B) 0.620", 1)
        self.assertNotEqual(edited, page.read_text(encoding="utf-8"))
        block = V.parse_verification(edited)
        block.update(status="stale", confidence=None, content_hash=V.content_hash(edited))
        page.write_text(V.upsert_verification(edited, block), encoding="utf-8")
        self.assertEqual(self.status(self.rels[0]), "stale")
        self.batch([op], "--run-id", "2026-10-09T00:00Z/abcd")
        self.assertEqual(self.status(self.rels[0]), "verified")

    def test_a_later_run_still_records_a_recurrence(self) -> None:
        ops = [{"op": "finding", "path": self.rels[0], "severity": "minor", "locus": "stem",
                "claim": "Says 1,205.", "evidence": "The booklet prints 1,250."},
               {"op": "resolution", "path": self.rels[0], "resolves": "F-001", "note": "Fixed."}]
        self.batch(ops, "--run-id", "2026-10-09T00:00Z/abcd")
        self.batch(ops[:1], "--run-id", "2026-10-16T00:00Z/ef01")
        findings = V.read_log(self.rels[0]).findings()
        self.assertEqual([f.fields.get("recurrence_of", "") for f in findings], ["", "F-001"])

    def test_a_malformed_op_stops_the_batch_before_anything_is_written(self) -> None:
        with self.assertRaises(SystemExit) as caught:
            self.batch([
                {"op": "pass", "path": self.rels[0], "status": "in_review"},
                {"op": "finding", "path": self.rels[1], "severity": "huge", "locus": "x",
                 "claim": "x", "evidence": "x"},
            ])
        self.assertIn("op 1 is malformed", str(caught.exception.code))
        self.assertIsNone(V.read_log(self.rels[0]))
        self.assertEqual(self.status(self.rels[0]), "unverified")

    def test_the_p1_refusal_still_holds_inside_a_batch(self) -> None:
        with self.assertRaises(SystemExit) as caught:
            self.batch([
                {"op": "pass", "path": self.rels[0], "status": "in_review"},
                {"op": "pass", "path": self.rels[1], "status": "verified", "confidence": "high"},
                {"op": "pass", "path": self.rels[0], "status": "verified", "confidence": "high",
                 "source": ["a source"]},
            ])
        self.assertIn("stopped at op 1", str(caught.exception.code))
        self.assertEqual(self.status(self.rels[0]), "in_review")
        self.assertEqual(self.status(self.rels[1]), "unverified")


# ─── verify_targets --by-source ───────────────────────────────────────────────

class PacketTests(unittest.TestCase):
    links = {("Exam 7", "2014", "spring"): "https://cas/7-14.pdf"}

    def test_a_moved_question_joins_its_papers_packet(self) -> None:
        text = ('---\nid: "cas7-2014-q4"\nexam: "Exam 9"\noriginally_exam: "Exam 7"\n'
                'year: 2014\nsession: Spring\n---\nBody\n')
        self.assertEqual(T.packet_of("questions/exam-9/cas7-2014-004.md", text, self.links, None, {}),
                         ("paper: Exam 7 Spring 2014", "https://cas/7-14.pdf"))

    def test_an_undated_question_joins_its_sample_set(self) -> None:
        text = '---\nid: "fm-351"\nexam: "Financial Mathematics"\n---\nBody\n'
        self.assertEqual(T.packet_of("questions/exam-fm/fm-351.md", text, self.links, None, {}),
                         ("sample set: exam-fm", ""))

    def test_a_routed_concept_and_its_readings_resource_page_share_a_packet(self) -> None:
        routes = {
            "concepts": {"Concepts/Clash Cover.md": {
                "packet": "Clark", "state": "routed", "exams": ["Exam 9 (CAS).md"],
                "candidates": [{"reading": "Clark", "url": "https://cas/clark.pdf"}]}},
            "packets": [{"reading": "Clark", "resource": "Resources/Books/Clark.md",
                         "url": "https://cas/clark.pdf"}],
        }
        expected = ("reading: Clark", "https://cas/clark.pdf")
        self.assertEqual(T.packet_of("Concepts/Clash Cover.md", "", {}, routes, None), expected)
        self.assertEqual(T.packet_of("Resources/Books/Clark.md", "", {}, routes, None), expected)

    def test_generated_syllabus_pages_are_one_packet(self) -> None:
        text = "---\nsyllabus:\n  source_url: x\n---\nBody\n"
        self.assertEqual(T.packet_of("Exam FAM (SOA).md", text, {}, None, {})[0],
                         "syllabus pages: generated from .syllabus/ JSON")
        self.assertEqual(T.packet_of("Exam 7 (CAS).md", "---\na: b\n---\n", {}, None, {})[0],
                         "syllabus page: Exam 7 (CAS)")

    def test_a_packet_ranks_by_its_most_urgent_file_then_its_size(self) -> None:
        packets = [T.Packet("big", "", T.BAND_NEVER, ["a", "b", "c"]),
                   T.Packet("urgent", "", T.BAND_FINDINGS, ["d"]),
                   T.Packet("small", "", T.BAND_NEVER, ["e"])]
        self.assertEqual([p.key for p in sorted(packets, key=T.Packet.sort_key)],
                         ["urgent", "big", "small"])


if __name__ == "__main__":
    unittest.main()
