---
target: questions/exam-ret-301/ret301-retfrc-2022s-q8.md
created: 2026-12-23
---

## [F-001] Table cells were run together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:19Z/42c9
- date: 2026-12-23
- severity: minor
- status: open
- locus: Stem; parts a and b
- claim: The members' details, rates and benefits were merged into shared cells.
- evidence: The SOA's solutions PDF prints them in separate rows and columns.
- source_rank: 1
- proposed_action: Copy the table again with its own rows and columns.
- applied: true
- fingerprint: 41b5e2b924c6

## [F-002] Pre-retirement indexing uses the wrong rates
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:19Z/42c9
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, both members
- claim: Pensions are indexed before retirement at 1.2% a year for 10 years and 1.8% after.
- evidence: Those are the net discount rates from part a. The plan indexes at CPI less 1%, and part a gives CPI of 0.6% and then 1.9%, so indexing is 0% for 10 years and 0.9% after. With the factors given, the commuted values are about $203,230 for Member A (voluntary), $238,250 for Member A (involuntary) and $176,460 for Member B. The SOA prints $237,743, $237,743 and $235,801. The adjustment reversals in part c still come to zero.
- source_rank: 1
- proposed_action: Add a marked note with the right figure; leave the SOA's words.
- applied: false
- fingerprint: 8278b8305aaf

## [F-003] Involuntary result does not follow from its own table
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:19Z/42c9
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, Member A, involuntary
- claim: Member A's involuntary commuted value is $237,743.34.
- evidence: Half the best age (60: $268,324.70) plus half the earliest unreduced age (62: $266,198.53) is $267,261.62. The figure printed is the voluntary result.
- source_rank: 1
- proposed_action: Add a marked note with the right figure; leave the SOA's words.
- applied: false
- fingerprint: 89e60dfc9b5c

## [F-004] Two figures are misprinted
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:19Z/42c9
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part a, implied inflation; part c, Member A 2022
- claim: The seven-year real rate is -0.24%, and the 2022 pension adjustment is $20,180.
- evidence: Part a finds -0.09%, which is what gives 0.57%. In part c, 9 x $3,420 - $600 = $30,180, and the total of $112,650 uses it.
- source_rank: 1
- proposed_action: Add a marked note with the right figure; leave the SOA's words.
- applied: false
- fingerprint: 1919b8ea98b3

## [F-005] The real rate rule has changed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:19Z/42c9
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part a, seven-year real rate
- claim: The seven-year real rate is i7 x rL / iL.
- evidence: For commuted values from December 1, 2022, the CIA Standards of Practice, 3540.06, use r7 = (1 + rL)(1 + i7) / (1 + iL) - 1. The SOA accepted the standard in force at the sitting.
- source_rank: 1
- proposed_action: Add a note giving the current rule.
- applied: false
- fingerprint: 1078f3c90387

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:19Z/42c9
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Copied again from the SOA's file and read back against it.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:19Z/42c9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 301 syllabus. Calculations worked again in code where the answer has any.
- sources_checked: Exam RET 301 curated past exam questions, pp. 29-31, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf; Exam RET 301 curated past exam solutions, pp. 55-59, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf; Exam RET 301 curated past exam workbook, tab FRC-Spring22-Q8, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx; CIA Standards of Practice (effective April 1, 2026), s. 3540.06, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005
- note: Matches the SOA's files after the correction above. Points about the SOA's own answer are listed above.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:33Z/38a5
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The editor's note under part b gives the indexing and the values on it, 203,230, 238,250 and 176,460, which a rework confirms.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:33Z/38a5
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: The editor's note under part b gives 267,262, the average of the two shaded figures.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:33Z/38a5
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Editor's notes under parts a and c now give both figures: -0.09% and 30,180.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:33Z/38a5
- date: 2026-12-23
- resolves: F-005
- status: resolved
- note: The date in this finding and in the first editor's note was wrong. The rule took effect on February 1, 2022, before these members left on January 1, 2023, so it applied to them (CIA document 221103, p. 2). The note under part a now says so and gives the rates.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:33Z/38a5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs in the earlier pass; changed text read again. Calculations: a script recomputed 103 figures from the question's own data and compared each with the SOA's. Member B's values and Member A's table agree to within the rounding of the annuity factors, which the SOA gives to one decimal.
- sources_checked: Exam RET 301 curated past exam questions, pp. 29-31, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf; Exam RET 301 curated past exam solutions, pp. 55-59, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf; Exam RET 301 curated past exam workbook, tab FRC-Spring22-Q8, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx; CIA Standards of Practice (effective April 1, 2026), s. 3540.06, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005; CIA Final Standards, Changes to Section 3500 (document 221103, September 2021), p. 2, para. 3540.06, effective February 1, 2022, sha256:7be81071d7ce1f26bfec33e0e1fa34342d7610bcd02358ab4a94041fa7c07fb3 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35909&fid=16237
- note: Correction to the previous pass: it said the calculations had all been worked again in code, but the code then covered only some of the figures. The script run for this pass covers the calculations, except where the checks say otherwise.
