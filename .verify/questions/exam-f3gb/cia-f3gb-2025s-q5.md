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

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The double count of survival and the discounting are corrected in the note. F-002 asks which ten years earn the benefit.

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- status_set: in_review
- checks_run: Worked from the paper and workbook before the note was read. 40,109.81, 32,091.72 and 3,565.75 recomputed and right as arithmetic. Bullets 1 and 3 stand. Bullet 2 counts the first ten years of service, which IAS 19 doesn't support when the employee must still be employed at 65.
- sources_checked: CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427; Commission Regulation (EU) 2023/1803, IAS 19, paragraphs 68 to 73, sha256:262cc31ac894ae7813cd1102bce8ec8b852307be358b8c64fb461c33cdfabb07 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803; CIA, Standards of Practice (April 1, 2026), 1610.08, 6210.22, 6410.16, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005; IFRS Interpretations Committee, agenda decision, Attributing Benefit to Periods of Service (April 2021), sha256:caf571ae5936121935a2a5db898aafc9ac728cc8096116081aedf25198029df3 — https://www.ifrs.org/content/dam/ifrs/supporting-implementation/agenda-decisions/2021/attributing-benefit-to-periods-of-service-apr-21.pdf

## [F-002] IAS 19 attributes the benefit to the ten years before 65
- entry_type: finding
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- severity: major
- status: open
- locus: Part b, error note, second bullet
- claim: Nine of the ten years are complete at December 31, 2024, and on that basis the obligation is $32,091.72.
- evidence: The employee must be employed at 65, so service from 53 to 55 changes neither the amount nor the timing of the benefit. IAS 19 paragraph 73, Example 2 (twenty years of service and still employed at 55) attributes the benefit to the twenty years before 55, not to the first twenty. The Interpretations Committee's agenda decision of April 2021 does the same for a plan that requires employment at the retirement age. Here that is January 2018 to December 2027. Seven of those years are complete at December 31, 2024: 0.7 x 35,657.47 = $24,960.23. One year is still worth $3,565.75. The paper names no standard for part b, and the published (ii) also uses ten years without saying which.
- source_rank: 1
- proposed_action: Replace the second bullet with: '- Part (i) counts the whole benefit, although the employee has not yet given all the service that earns it. Part (ii) spreads the benefit over ten years. The employee must still be employed at 65, so under IAS 19 (paragraphs 70 to 73) these are the ten years before age 65, and seven of them are complete at December 31, 2024. The obligation is \$24,960.23. Counting from the hire date instead would give nine years and \$32,091.72.' Add to part c: '- On the same basis, nine of the ten years are complete at December 31, 2026, so the gain is 90% of \$38,567.12, or \$34,710.41.' Someone other than its author should check it.
- applied: false
- fingerprint: 86a6a21698e6

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: The note on part b now attributes the benefit to the ten years before 65, and part c carries the 90%. Worked from the stem before the notes were read. IAS 19 paragraph 73, Example 2, and the April 2021 agenda decision both start the count where service first leads to the benefit, here January 2018.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Parts b and c worked from the stem in code before the notes were read: 40,109.81 at 65; 0.7 x 40,109.81 / 1.04^3 = 24,960.23; nine tenths 32,091.72; one tenth 3,565.75; 0.9 x 40,109.81 / 1.04 = 34,710.41. IAS 19 paragraphs 70 to 73 and the agenda decision read in full. Bullet 2 of part b and the part c bullet are another checker's words. Bullets 1 and 3 of part b are this checker's own earlier words and were checked by agent:validate-chk2-f3gb.
- sources_checked: CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427; Commission Regulation (EU) 2023/1803, IAS 19, paragraphs 68 to 73, sha256:262cc31ac894ae7813cd1102bce8ec8b852307be358b8c64fb461c33cdfabb07 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803; CIA, Standards of Practice (April 1, 2026), 1610.08, 6210.22, 6410.16, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005; IFRS Interpretations Committee, agenda decision, Attributing Benefit to Periods of Service (April 2021), sha256:caf571ae5936121935a2a5db898aafc9ac728cc8096116081aedf25198029df3 — https://www.ifrs.org/content/dam/ifrs/supporting-implementation/agenda-decisions/2021/attributing-benefit-to-periods-of-service-apr-21.pdf
