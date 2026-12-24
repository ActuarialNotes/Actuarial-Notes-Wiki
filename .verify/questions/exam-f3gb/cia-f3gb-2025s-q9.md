---
target: questions/exam-f3gb/cia-f3gb-2025s-q9.md
created: 2026-12-24
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- status_set: in_review
- checks_run: Question, tables and published answer compared with the CIA paper, sample solutions and workbook by code; all four components recomputed; findings recorded with the note text to add
- sources_checked: CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427; OSFI, Life Insurance Capital Adequacy Test (2025), chapter 6, sections 6 and 6.4 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025

## [F-001] Published volatility component adds the discount factors instead of multiplying
- entry_type: finding
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- severity: major
- status: open
- locus: Part b (ii) and (iv), Explanation
- claim: Volatility 1,463,931.32; total 2,460,035.30
- evidence: Workbook cell C34 is SUM(D5:D28,P6:P29) less the discounted best estimate; it should be SUMPRODUCT(D5:D28,P6:P29), as in C33 and C35. With SUMPRODUCT volatility is $1,394,041.74 and the total sqrt(vol^2 + cat^2) + level is $2,390,476.12. The aggregation in (iv) is the LICAT formula (section 6.4) and is right; only its input is wrong. NOTE TEXT for the Errors callout in part b: '- In part (ii), the workbook adds the shocked cash flows and the discount factors instead of multiplying them. Multiplied, the volatility risk component is $1,394,041.74.' and '- The formula in part (iv) is right, but it uses the figure from part (ii). With the corrected figure, the total is $2,390,476.12.' and '- The level shock applies only to contracts with a rate guarantee of more than 12 months. The answer applies it to all the cash flows, because the file does not separate the two groups.' and '- The 5% discount rate is not the one in the 2025 guideline, which is 5.3% for Canada.'
- source_rank: 1
- applied: false
- fingerprint: 692b9cf17aa4

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The note on part b says it.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Worked from the paper and workbook before the note was read. Workbook C34 is SUM, C33 and C35 SUMPRODUCT. Recomputed: level 989,481.51, volatility 1,394,041.74, catastrophe 139,404.17, total 2,390,476.12. LICAT 6.1 gives 5.3% for Canada, which lowers the total by 0.09%. LICAT 6.4.1 applies the level shock only above a 12-month guarantee.
- sources_checked: CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427; OSFI, Life Insurance Capital Adequacy Test (2025), chapter 6, sections 6 and 6.4 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025; OSFI, LICAT 2025, chapter 6, sections 6.1 and 6.4 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk
