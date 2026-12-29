---
target: Concepts/Effective Discount Rate.md
created: 2026-09-28
---

## [F-001] T-bill example: effective annual rate is 4.16%, not 4.12%
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: major
- status: open
- locus: Bank Discount example, answer line 40
- claim: Effective annual rate: i = (10000/9898.89)^{365/91} - 1 ≈ 4.12%.
- evidence: Recomputed: discount 10000 x 0.04 x 91/360 = 101.11 and price 9898.89 are right (actual/360 simple-discount T-bill convention, FIN §42 p.381). But 10000/9898.89 = 1.0102143 and 1.0102143^(365/91) = 1.041604, so i = 4.160%, not 4.12%. No standard reading reproduces 4.12%: exponent 360/91 gives 4.102%, compounding the quarter four times gives 4.149%, the simple 365-day equivalent 101.11/9898.89 x 365/91 gives 4.097%. The formula written on the line is the right one; its evaluation is wrong by 0.04 percentage points, so a student who works it correctly is told they are wrong.
- source_rank: 5
- proposed_action: Change 4.12% to 4.16% (1.0102143^(365/91) - 1 = 0.041604).
- applied: false
- fingerprint: 25f9c007a444

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: low
- checks_run: Definition (interest paid at the beginning; 1-d advanced, 1 repaid) vs FIN §8 p.56-57; d = i/(1+i) = iv = 1 - v vs NOTE p.1, FIN (8.2)-(8.4) p.57; i = d/(1-d) vs FIN (8.1) p.57 and SOA-S Q87 p.25 (image); 1 accumulates to 1/(1-d) vs FIN §8 p.58 a(t) = (1-d)^-t and BA2 p.6 (25(1-.06)^-5 = 34.06). T-bill example (vault's own): simple bank discount on actual/360 matches FIN §42 p.381; discount 101.11 and price 9898.89 recomputed correct; effective rate recomputed 4.160% vs page 4.12% (F-001, major). Note: the example uses a simple bank-discount rate, not the effective discount rate d the page defines. Figure consistent. Links resolve; LaTeX fine. Low: a worked-example result is materially wrong and open.
- sources_checked: SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 1 Time Value of Money, learning outcomes a)-c), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 87, solutions PDF p.25, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §8, PDF p.56-58, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §42, PDF p.381, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus (SOA study note FM-23-05), PDF p.6, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: T-bill example corrected: effective annual rate 4.12% -> 4.160%, (10000/9898.89)^(365/91) - 1 = 1.0102143^(365/91) - 1 = 0.041604 (python). The example now also labels the 4% as a simple bank-discount rate on actual/360 (FIN §42 p.381) and derives the effective annual discount rate d = i/(1+i) = 0.041604/1.041604 = 3.994% (cross-checked as 1 - (9898.89/10000)^(365/91) = 0.039942), so it illustrates the page's d. Added a direct d example (5,000 at d = 6%: receives 4,700, i = 300/4700 = 0.06/0.94 = 6.383%).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: Definition (amount of discount / amount at end of period; interest paid at the beginning, borrower has use of 1-d) vs FIN §8 p.56-57; d = i/(1+i) vs NOTE p.1 and FIN (8.2) p.57; d = iv, d = 1-v, i = d/(1-d) vs FIN (8.3),(8.4),(8.1) p.57; accumulation 1/(1-d), (1-d)^-t under compound discount vs FIN §8 p.58. Loan example recomputed: 0.06 x 5000 = 300, 4700 received, i = 300/4700 = 0.06/0.94 = 0.063830. T-bill example recomputed: 10000 x 0.04 x 91/360 = 101.11, price 9898.89 (simple discount, actual/360 per FIN §42 p.381), 10000/9898.89 = 1.0102143, i = 1.0102143^(365/91) - 1 = 0.041604, d = 0.041604/1.041604 = 0.039942 = 1 - 0.989889^(365/91). align* fences on own lines; links resolve. Medium: worked examples are the vault's own.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.56-58, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.381, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [F-002] Requirements fm-419:r1 and the distinct-measures one are taught elsewhere
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/be12
- date: 2026-12-11
- severity: minor
- status: open
- locus: answerability record
- claim: exam-fm fm-419:r1 (zero-coupon price F v^n, solve for the rate) is taught on Interest Rate; the requirement that force of interest, discount rate and simple interest rate are distinct measures is taught on Force of Interest.
- evidence: Writer's handoff G1 and a read of the page this session: the page does not teach it; it is another page's subject.
- proposed_action: Re-home both quotes to those pages.
- applied: false
- fingerprint: 60a6d60be288

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/be12
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Every definition, formula and condition re-checked against the cited pages; every number in every example (and the intermediate figures) recomputed in Python; every answerability requirement placed on or resolved to the page read against it (gaps added from the source or recorded for re-homing); FM notation table; validate_links clean.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.56-58, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.381, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.56, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.58, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [C-004] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-27T06:17Z/edaf
- date: 2026-12-27
- resolves: F-002
- status: resolved
- note: The answerability record now quotes the passage on the page that teaches it: fm-419:r1 on Yield Rate; that the measures are distinct is taught on Force of Interest. Checked in code: each quote is on its page today and within the question's reach. Nothing on this page was wrong.
