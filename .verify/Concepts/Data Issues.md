---
target: Concepts/Data Issues.md
created: 2026-10-10
---

## [C-001] Validation pass
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-10T21:00Z/dv01
- date: 2026-10-10
- status_set: verified
- confidence: medium
- checks_run: CY paid from successive diagonals = Werner p.42 CY definition; Friedland's verification checklist and definitional issues (claimant vs occurrence, reopened claims, ALAE, net/gross of recoveries) = Friedland p.37; modelling data set issues (outliers, zero-coded missing, replace value not row, duplicates) = r4ds §10.3.2, §10.4, §3.2.4; Shapland issues (negative incrementals, missing, outliers, heteroscedasticity, heteroecthesious data, exposure) = Shapland §4.1-4.8; Exam 5 task A4 and Shapland on Exam 7 = outlines. Examples recomputed first: latest diagonal 8,700 + 8,900 + 8,100 + 5,000 = 30,700; prior 8,300 + 7,500 + 4,800 = 20,600; CY 10,100 vs 10,700 booked -> 600 short; increments 400, 1,400, 3,300, 5,000 (first three = 5,100 = 10,700 - 5,600); 600 x 2.10 = 1,260; factors sum 9.525 -> 1.905; keyed 2.945 x 4,000 = 11,780, less 5,220 = 6,560 -> 1.640; corrected sum 8.220 -> 1.644; 4,300 x 0.261 = 1,122 — all match. Links resolve.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch.3, printed p.37 (PDF p.43): paid claims cumulative/incremental, with or without expenses, net or gross of recoveries; claim counting per claimant/occurrence, reopened claims; verification of the data (four components, no formal audit); default values, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking, 5th ed. (CAS, May 2016), Ch.3 Data Aggregation, printed pp.42-43 (PDF pp.54-55): calendar year paid = all payments in the year, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Shapland, Using the ODP Bootstrap Model: A Practitioner's Guide (CAS Monograph 4, 2016), §4.1 negative incremental values (modified log link; column sums negative -> shift; model salvage/subrogation separately), §4.4 missing values, §4.5 outliers, §4.6 heteroscedasticity (stratified sampling, hetero-adjustment), §4.7 heteroecthesious data, §4.8 exposure adjustment, PDF pp.28-37, sha256:51b072243c0fe839cd776d9dc77532c544e2d52e025a29610e1aaea2cff07abf — https://www.casact.org/sites/default/files/2021-03/7_Shapland.pdf; Wickham, Çetinkaya-Rundel & Grolemund, R for Data Science (2e), Ch.10 'Exploratory data analysis', §10.3.2 outliers (entry error, extreme, discovery; repeat with and without; disclose); zero-coded missing; §10.4 replace unusual values with NA rather than drop the row, sha256:ab13c323616810e786eb9f6298ed5d4b9bc50d1cebfb753d2725f91684553432 — https://r4ds.hadley.nz/EDA.html; Wickham, Çetinkaya-Rundel & Grolemund, R for Data Science (2e), Ch.3 'Data transformation', §3.2.4 distinct()/count() to find duplicates, sha256:7ecfc380d9ba22575657e2e0ea5b16d9a2c7a235f5cfd2a3ad860bf6bbf745de — https://r4ds.hadley.nz/data-transform.html; CAS Exam 5 Content Outline, Fall 2026, Domain A task 4 and the reading list (ASOPs 12, 13 and 43 only), PDF pp.2-6, sha256:fd8373ae9bbe7e56b93f99cee304c76c1d29a9d0dc7f07e6ed500bd647f41795 — https://www.casact.org/sites/default/files/2026-03/Exam_5_CO_2026_Fall.pdf; CAS Exam 7 Content Outline, Fall 2026, Shapland listed among the readings, PDF pp.4-5, sha256:be1833c4f35a9344e33b1c48336dca9724d6556890997b3d8715f9de709ca5ed — https://www.casact.org/sites/default/files/2026-03/Exam_7_CO_2026_Fall.pdf; The Institutes, CAS DISC DA – Introduction to Data and Analytics Course Syllabus (© 2023), Course Syllabus, PDF pp.2-3 (topics 1-10 and their lettered sections), sha256:d4d823238bd55da3339a9a1ad682029c9a7aa9d4bcb0c18b319d499a00f6ba16 — https://www.casact.org/sites/default/files/2022-12/DISC_DA.pdf
- note: Medium: the 'typical errors' list (mis-coded periods, unallocated payments, inconsistent catastrophe flags) is reasonable but not itemized in a source read; the rest checks against Friedland, Werner and Shapland (rank 2) and r4ds. The tip's description of DISC-DA question shapes is study guidance (the only public statement of question form is CAS's 'application-based multiple-choice'); its topic placement was checked against the DISC DA syllabus.

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/d91e
- date: 2026-12-24
- status_set: in_review
- checks_run: The section on life insurance data was checked: the five steps are in the educational note, the proxies in B-15, the 2.7 factor in the LICAT, and $4.24, $11.4, $3.51 and $9.5 million and the 21% recomputed. The page's older text was not checked in this pass, so the page stays in review.
- sources_checked: CIA, Use of Models educational note (January 2017), section 4.1, sha256:45c5af8ea1cbe24ccff430365d8aa14be1b6d5be22be10744566267af0b5abb9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35195&fid=14694; OSFI, Guideline B-15: Climate Risk Management, principle on data, alternative sources and proxies, sha256:a2ba55a784ec343f15c53d0b65ed4f1ba8c82f8638f6d1f0633c317092b0e53b — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/climate-risk-management; OSFI, Life Insurance Capital Adequacy Test (2025), chapter 6, sections 6.2.2.1, 6.2.4 and 6.2.5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk

## [F-001] 'The actuary's usual checks' has no source
- entry_type: finding
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- severity: minor
- status: open
- locus: Pension section, the numbered list
- claim: The actuary's usual checks are: … a comparison of contributions and pensions paid with the fund's financial statements …
- evidence: Rank 1: OSFI's guide for actuarial reports, section 2.5, asks for a reconciliation of membership by category from the previous report and for the tests done on the data's accuracy. That supports item 1 and the idea of tests; it doesn't list items 2 to 4.
- source_rank: 1
- proposed_action: Cite OSFI section 2.5 for item 1 and introduce the rest as examples: "Tests an actuary can run include".
- applied: false
- fingerprint: 25642426e81f

## [C-003] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- status_set: in_review
- checks_run: New pension section read against Appendix A and OSFI's guide; example recomputed. Older text not fully sourced, so the page stays in review
- sources_checked: CIA, Use of Models educational note (January 2017), section 4.1, sha256:45c5af8ea1cbe24ccff430365d8aa14be1b6d5be22be10744566267af0b5abb9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35195&fid=14694; OSFI, Guideline B-15: Climate Risk Management, principle on data, alternative sources and proxies, sha256:a2ba55a784ec343f15c53d0b65ed4f1ba8c82f8638f6d1f0633c317092b0e53b — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/climate-risk-management; OSFI, Life Insurance Capital Adequacy Test (2025), chapter 6, sections 6.2.2.1, 6.2.4 and 6.2.5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk; CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix A, operational risk, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101; OSFI, Preparation of Actuarial Reports for Defined Benefit Pension Plans, section 2.5 Membership Data, pp. 10-12, sha256:666119c19415cf15724f6cbd8a8ad85ffac2f582a5025f786ba5e8751e6192cc — https://www.osfi-bsif.gc.ca/en/print/pdf/node/1432

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:author-f3ret
- run_id: 2026-12-24T13:34Z/5476
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: OSFI section 2.5 is cited for the reconciliation of members and for the tests on the data. The other three checks are now introduced as examples.

## [C-004] Validation pass — in_review
- entry_type: comment
- author: agent:author-f3ret
- run_id: 2026-12-24T13:34Z/5476
- date: 2026-12-24
- status_set: in_review
- checks_run: Read by the page's author, so it needs another reader. The four components, the bootstrap section, the adjustments and the errors in joins and missing values were traced to the sources listed. 'Often store them differently' had no source and now says 'may'.
- sources_checked: CIA, Use of Models educational note (January 2017), section 4.1, sha256:45c5af8ea1cbe24ccff430365d8aa14be1b6d5be22be10744566267af0b5abb9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35195&fid=14694; OSFI, Guideline B-15: Climate Risk Management, principle on data, alternative sources and proxies, sha256:a2ba55a784ec343f15c53d0b65ed4f1ba8c82f8638f6d1f0633c317092b0e53b — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/climate-risk-management; OSFI, Life Insurance Capital Adequacy Test (2025), chapter 6, sections 6.2.2.1, 6.2.4 and 6.2.5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk; CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix A, operational risk, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101; OSFI, Preparation of Actuarial Reports for Defined Benefit Pension Plans, section 2.5 Membership Data, pp. 10-12, sha256:666119c19415cf15724f6cbd8a8ad85ffac2f582a5025f786ba5e8751e6192cc — https://www.osfi-bsif.gc.ca/en/print/pdf/node/1432; Friedland, Estimating Unpaid Claims Using Basic Techniques, ch. 3, printed p. 37, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Shapland, Using the ODP Bootstrap Model, sections 4.1, 4.4, 4.5 and 4.8, sha256:51b072243c0fe839cd776d9dc77532c544e2d52e025a29610e1aaea2cff07abf — https://www.casact.org/sites/default/files/2021-03/7_Shapland.pdf; ASOP No. 23, Data Quality, sections 3.4 and 4.1, sha256:784c57a1379b189b234452dc7fe18d391ae86e7f5fb8815d14d35400eb3e7bdf — http://www.actuarialstandardsboard.org/wp-content/uploads/2017/01/asop023_185.pdf; R for Data Science (2e), ch. 10, sections 10.3.2 and 10.4, sha256:1edf5006ba82f2930a7b32b68561e4ae7b4461b8ad6de8164a196b340e90a3bd — https://r4ds.hadley.nz/EDA.html; R for Data Science (2e), Missing values, sha256:0db025e8dc9fa9f2a9e38fc896f3336b1f055b1064e464c1fc957b477a535aa6 — https://r4ds.hadley.nz/missing-values.html; R for Data Science (2e), Joins, sha256:dc4e0029ab4bc98d86d20fa803cd06efbef366d884b5c65175a951dcbea9c0ef — https://r4ds.hadley.nz/joins.html

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- date: 2026-12-24
- status_set: verified
- confidence: medium
- checks_run: Whole page read. The four components against Friedland p. 37; the bootstrap section against Shapland 4.1, 4.4, 4.5 and 4.8; adjustments against ASOP 23, 3.4; unusual, missing and duplicated values against R for Data Science; the pension section against OSFI 2.5, which asks for the reconciliation and the tests and doesn't list the tests. All examples recomputed. The life insurance section was sourced earlier today and only 'may store' has changed. OSFI builds its PDF on request, so its hash differs with each download.
- sources_checked: CIA, Use of Models educational note (January 2017), section 4.1, sha256:45c5af8ea1cbe24ccff430365d8aa14be1b6d5be22be10744566267af0b5abb9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35195&fid=14694; OSFI, Guideline B-15: Climate Risk Management, principle on data, alternative sources and proxies, sha256:a2ba55a784ec343f15c53d0b65ed4f1ba8c82f8638f6d1f0633c317092b0e53b — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/climate-risk-management; OSFI, Life Insurance Capital Adequacy Test (2025), chapter 6, sections 6.2.2.1, 6.2.4 and 6.2.5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk; CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix A, operational risk, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101; OSFI, Preparation of Actuarial Reports for Defined Benefit Pension Plans, section 2.5 Membership Data, pp. 10-12, sha256:666119c19415cf15724f6cbd8a8ad85ffac2f582a5025f786ba5e8751e6192cc — https://www.osfi-bsif.gc.ca/en/print/pdf/node/1432; Friedland, Estimating Unpaid Claims Using Basic Techniques, ch. 3, printed p. 37, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Shapland, Using the ODP Bootstrap Model, sections 4.1, 4.4, 4.5 and 4.8, sha256:51b072243c0fe839cd776d9dc77532c544e2d52e025a29610e1aaea2cff07abf — https://www.casact.org/sites/default/files/2021-03/7_Shapland.pdf; ASOP No. 23, Data Quality, sections 3.4 and 4.1, sha256:784c57a1379b189b234452dc7fe18d391ae86e7f5fb8815d14d35400eb3e7bdf — http://www.actuarialstandardsboard.org/wp-content/uploads/2017/01/asop023_185.pdf; R for Data Science (2e), ch. 10, sections 10.3.2 and 10.4, sha256:1edf5006ba82f2930a7b32b68561e4ae7b4461b8ad6de8164a196b340e90a3bd — https://r4ds.hadley.nz/EDA.html; R for Data Science (2e), Missing values, sha256:0db025e8dc9fa9f2a9e38fc896f3336b1f055b1064e464c1fc957b477a535aa6 — https://r4ds.hadley.nz/missing-values.html; R for Data Science (2e), Joins, sha256:dc4e0029ab4bc98d86d20fa803cd06efbef366d884b5c65175a951dcbea9c0ef — https://r4ds.hadley.nz/joins.html
