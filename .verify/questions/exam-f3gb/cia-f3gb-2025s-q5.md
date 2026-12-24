---
target: questions/exam-f3gb/cia-f3gb-2025s-q5.md
created: 2026-12-24
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- status_set: in_review
- checks_run: Question, tables and published answer compared with the CIA paper, sample solutions and workbook by code; b and c recomputed from the mortality table; translation read; SOP references in d confirmed; findings recorded with the note text to add
- sources_checked: CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427; Commission Regulation (EU) 2023/1803, IAS 19, paragraphs 68 to 73, sha256:262cc31ac894ae7813cd1102bce8ec8b852307be358b8c64fb461c33cdfabb07 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803; CIA, Standards of Practice (April 1, 2026), 1610.08, 6210.22, 6410.16, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005

## [F-001] Published obligation counts survival twice and is not attributed to service
- entry_type: finding
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- severity: major
- status: open
- locus: Part b (i) and (ii), Explanation
- claim: Obligation 34,204; service cost 3,288.81; value at 65 of 38,474.46
- evidence: The workbook's value column is PRODUCT(C:F), which multiplies the yearly survival rate as well as the cumulative one. Counting survival once, the value at 65 is $40,109.81, which is the figure behind the published answer to part c (40,109.81 / 1.04 = 38,567.12). IAS 19 paras 70 to 73 attribute a benefit that vests after ten years to those ten years, so nine tenths is earned at December 31, 2024: 0.9 x 40,109.81 / 1.04^3 = $32,091.72. Published (ii) uses one tenth a year but discounts to the start of 2024; IAS 19's example under para 68 discounts to the end of the year of service: 40,109.81 / 10 / 1.04^3 = $3,565.75. Part c's full present value is right on this basis, because ten years are complete by December 31, 2026. NOTE TEXT for the Errors callout in part b: '- In part (i), each year's value is multiplied by that year's survival rate as well as the cumulative one, so survival is counted twice. Counted once, the value at age 65 is $40,109.81, as in the answer to part c.' and '- Part (i) counts the whole benefit, but only nine of the ten vesting years are complete at December 31, 2024. Spread over ten years, as in part (ii), the obligation is $32,091.72.' and '- Part (ii) uses the same value at 65 and discounts it to the start of 2024. At December 31, 2024, one year of service is worth $3,565.75.'
- source_rank: 1
- applied: false
- fingerprint: 057cfd0dea9e
