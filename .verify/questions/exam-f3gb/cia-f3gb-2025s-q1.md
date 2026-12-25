---
target: questions/exam-f3gb/cia-f3gb-2025s-q1.md
created: 2026-12-24
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- status_set: in_review
- checks_run: Question, tables and published answer compared with the CIA paper, sample solutions and workbook by code; cash flows, LRC and LIC recomputed; translation read; findings recorded with the note text to add
- sources_checked: CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427

## [F-001] Published LIC counts two payments already made
- entry_type: finding
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- severity: major
- status: open
- locus: Part b (ii), Explanation
- claim: LIC of $83,250.25
- evidence: The published total adds all 24 payments of claim 1. Those of February 14 and March 14, 2025 were made before the March 31, 2025 valuation date, so they are not future cash flows. Leaving them out with the answer's own discount factors gives $79,415. NOTE TEXT for the Errors callout in part b: '- The liability for incurred claims includes two payments of claim 1, on February 14 and March 14, 2025, that were already made by March 31, 2025. Without them it is about $79,400.' Optional second bullet: '- The variable expense of 5% is a mistranslation in the English paper. The French paper says 5% of the monthly insurance benefits.'
- source_rank: 1
- applied: false
- fingerprint: 96edea0dd25f

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The note on part b says it. Checked by an agent that wrote neither the finding nor the note.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Worked from the paper and workbook before the note was read. 83,250.25 less claim 1's payments of February 14 and March 14, 2025, with the workbook's own discount factors, is 79,415.31. The variable expense reads 'Medical Information Bureau' in the English paper (p. 3) and 'prestations minimales d'assurance' in the French (p. 23), as the note says; the finding's 'monthly' was wrong.
- sources_checked: CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T23:14Z/74ed
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck of the figures corrected in the answer's tables. Each changed row was matched to its row in the CIA's sample solutions workbook, and every changed cell was formatted again from its stored value and number format by separate code. The rest of the file was compared with the version last checked.
- sources_checked: CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427; CIA, sample solutions workbook, sha256:249be23c71c3e65bea97a6944793b93594b0312d54022ca28ee4040b66c81e8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427#member=F3GB%20Sample%20solutions.xlsx
- note: Every changed figure agrees with the workbook, and nothing else in the text changed.
