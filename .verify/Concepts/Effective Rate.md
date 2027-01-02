---
target: Concepts/Effective Rate.md
created: 2026-09-28
---

## [F-001] Comparison example: 6.9% monthly gives 7.1224%, not 7.1286%, and the conclusion is reversed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: major
- status: open
- locus: Comparing Two Rates example, answer lines 30-31
- claim: Monthly: i = (1+0.069/12)^12 - 1 = (1.00575)^12 - 1 = 7.1286%. Monthly compounding is slightly better.
- evidence: Recomputed: 1.00575^12 = 1.0712245, so 6.9% convertible monthly is 7.12245% effective; 7% convertible semi-annually is 1.035^2 - 1 = 7.1225% (the page's semi-annual line is right). The semi-annual rate is higher by 0.00005 percentage points - the two are essentially equivalent (the i^(12) equivalent to 7% semi-annual is 12[(1.071225)^(1/12) - 1] = 6.90005%), and if either is 'better' it is the semi-annual one. The page's 7.1286% is wrong in the third decimal and its conclusion 'Monthly compounding is slightly better' is the opposite of what the numbers show. Method (i = (1 + i^(m)/m)^m - 1) is right per FIN §9 p.67 and BA2 p.6.
- source_rank: 5
- proposed_action: Maintainer: correct the monthly figure to 7.1224% and the conclusion (the rates are practically equivalent; semi-annual is marginally higher), or choose rates that differ visibly.
- applied: false
- fingerprint: a60b6bd8a751

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: low
- checks_run: Definition (rate credited once per period, equivalent to a nominal rate compounded more often) vs FIN §9 p.66-67 and NOTE p.1 (effective rate i); i = (1 + i^(m)/m)^m - 1 vs FIN §9 p.67 and BA2 p.6; d = iv = i/(1+i) vs NOTE p.1 and FIN (8.2)-(8.3) p.57. Worked example (vault's own) recomputed: semi-annual 7.1225% correct; monthly 7.12245% vs page 7.1286% and the conclusion reversed (F-001, major). Figure (annual/quarterly/continuous paths to the same 1+i) consistent. Links resolve; LaTeX fine. Low: a worked-example result and its conclusion are materially wrong and open.
- sources_checked: SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 1 Time Value of Money, learning outcomes a)-c), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §9, PDF p.66-67, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §8, PDF p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus (SOA study note FM-23-05), PDF p.6, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: Comparison example corrected: 6.9% convertible monthly is (1.00575)^12 - 1 = 0.0712245 = 7.12245% (was 7.1286%); 7% semi-annually is 1.035^2 - 1 = 7.12250% (unchanged). The conclusion 'monthly compounding is slightly better' is replaced by what the numbers show: the two are practically equivalent, the semi-annual rate higher by 0.00005 percentage points, with the check that the i^(12) equivalent to 7% semi-annual is 12[(1.071225)^(1/12) - 1] = 6.90005% (all python). Setup kept. Definition reworded to FIN §9 p.66's 'interest paid once per measurement period'.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: Definition (interest paid once per measurement period; equivalent effective rate of a nominal rate) vs FIN §9 p.66-67 and NOTE p.1 (effective rate i); i = (1 + i^(m)/m)^m - 1 vs FIN §9 p.67; d = iv = i/(1+i) vs NOTE p.1 and FIN (8.2)-(8.3) p.57. Example recomputed in python: 1.035^2 - 1 = 0.0712250; 1.00575^12 - 1 = 0.0712245; difference 5.05e-7 (0.00005 pp); 12[(1.071225)^(1/12) - 1] = 0.0690005. Conclusion now matches the numbers. align* fences on own lines; links resolve. Medium: worked example is the vault's own.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.66-67, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [F-002] Equivalence over any horizon not stated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/be12
- date: 2026-12-11
- severity: minor
- status: open
- locus: Equivalent effective rates for different periods
- claim: Requirement fm-001:r3 says equivalent rates give equal accumulation over any time horizon; the page said only 'over the same time'.
- evidence: Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.67: equivalent rates give the same accumulated value in one year, and (1+i^(m)/m)^(mt) = (1+i)^t for t years.
- proposed_action: Add one sentence.
- applied: true
- fingerprint: e3f5501d267a

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/be12
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Every definition, formula and condition re-checked against the cited pages; every number in every example (and the intermediate figures) recomputed in Python; every answerability requirement placed on or resolved to the page read against it (gaps added from the source or recorded for re-homing); FM notation table; validate_links clean.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.66-67, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.22, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.66, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/be12
- date: 2026-12-11
- resolves: F-002
- status: resolved
- note: Fixed on the page in this run, as the finding's proposed action says; re-read against the cited source.

## [C-004] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:33Z/b791
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Diff re-pass: v is now v_m for a part of a year, so it no longer clashes with v = 1/(1 + i). A factor v_m for 1/m of a year discounts one year as v_m^m = 1/(1 + i). Recomputed for random i and m from 1 to 12, to 10⁻¹⁵; 0.995^−12 = 1.061996. With v for the year the old box gives 2.01 at 6% and m = 12, not 1.06. The earlier Finan citations are kept from earlier passes; its archive copy could not be reopened today. Whole page read.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.66-67, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.22, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.66, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; SOA, Notation and terminology used for Exam FM, v = 1/(1 + i) (p.1), read 2027-01-02, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Wikipedia, Actuarial notation, (1 + i) = (1 + i^(m)/m)^m = (1 − d^(m)/m)^−m, read 2027-01-02, sha256:200b6d2015455b3abfe793578de554cc779beae5ccf775f9dbdd1006b081232d — https://en.wikipedia.org/wiki/Actuarial_notation
