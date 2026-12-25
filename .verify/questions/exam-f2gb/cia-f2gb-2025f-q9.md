---
target: questions/exam-f2gb/cia-f2gb-2025f-q9.md
created: 2026-12-24
---

## [F-001] The rates in part a(ii) are for the second year alone
- entry_type: finding
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part a, answer (ii)
- claim: 24.6% for health and 12.2% for dental, shown under the heading 24 month guarantee.
- evidence: They bring the second year to the 93% target. A level rate for the two years needs the average of the two trends: 0.9977 x (1.08 + 1.161)/2/0.93 - 1 = 20.2% and 0.9379 x (1.06 + 1.113)/2/0.93 - 1 = 9.6%. The answer states no conclusion.
- proposed_action: Consider this note on part a: "The 24.6% and 12.2% in (ii) are what the second year alone needs. One rate held for both years would need about 20.2% for health and 9.6% for dental. Either way, the final increases of 7% and 3% are too low."
- applied: false
- fingerprint: 81d01ad9b16f

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Each part worked before the published answer was read. Question, tables, points and answers compared with the paper, the solutions and the workbook. 99.8%, 15.9%, 93.8%, 6.9%, 24.6%, 12.2%, 108.3%, 101.3%, 24.6% and 13.9% recomputed. The figures are right for what they measure.
- sources_checked: CIA, Exam F2GB, Fall 2025, question paper, sha256:ec83b0e8af4be5130b65f32526e168ce09e8fa485502b099cd252df2c41d7689 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2-2025-2-GB-EQ-EN-FR.pdf; CIA, Exam F2GB, Fall 2025, sample solutions, sha256:9cefce48a621308130653afcf06309b66d878e55b50a80e57b9fd798d937183e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/Fall%202025%20F2GB%20Exam%20Sample%20Solutions_clean.pdf; CIA, Exam F2GB, Fall 2025, sample solutions workbook, sha256:cb9d557e1a606eaaa250643b40d4af979b55bc25b0c541a80b3c59dd636aaaef — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2GB%20Sample%20solutions.xlsx

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The error note on part a says what F-001 asked for. Level two-year rates reworked before the note was read: 20.2% health, 9.6% dental.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Part a worked first from the paper. Loss ratios 5,412.75/5,425 = 99.77% and 1,758.5/1,875 = 93.79%. One rate for two years at the 93% target: 99.77% x 1.08 x (1 + 1.075)/2 / 0.93 - 1 = 20.2%, and 93.79% x 1.06 x (1 + 1.05)/2 / 0.93 - 1 = 9.6%. Second year alone: 24.6% and 12.2%, as the workbook computes. Tab Q9aii states no conclusion on the 7% and 3%. Every sentence of the note is right. Part b compared with the sample solutions.
- sources_checked: CIA, Exam F2GB, Fall 2025, question paper, sha256:ec83b0e8af4be5130b65f32526e168ce09e8fa485502b099cd252df2c41d7689 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2-2025-2-GB-EQ-EN-FR.pdf; CIA, Exam F2GB, Fall 2025, sample solutions, sha256:9cefce48a621308130653afcf06309b66d878e55b50a80e57b9fd798d937183e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/Fall%202025%20F2GB%20Exam%20Sample%20Solutions_clean.pdf; CIA, Exam F2GB, Fall 2025, sample solutions workbook, sha256:cb9d557e1a606eaaa250643b40d4af979b55bc25b0c541a80b3c59dd636aaaef — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2GB%20Sample%20solutions.xlsx

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T23:14Z/74ed
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck of the figures corrected in the answer's tables. Each changed row was matched to its row in the CIA's sample solutions workbook, and every changed cell was formatted again from its stored value and number format by separate code. The rest of the file was compared with the version last checked.
- sources_checked: CIA, Exam F2GB, Fall 2025, question paper, sha256:ec83b0e8af4be5130b65f32526e168ce09e8fa485502b099cd252df2c41d7689 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2-2025-2-GB-EQ-EN-FR.pdf; CIA, Exam F2GB, Fall 2025, sample solutions, sha256:9cefce48a621308130653afcf06309b66d878e55b50a80e57b9fd798d937183e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/Fall%202025%20F2GB%20Exam%20Sample%20Solutions_clean.pdf; CIA, Exam F2GB, Fall 2025, sample solutions workbook, sha256:cb9d557e1a606eaaa250643b40d4af979b55bc25b0c541a80b3c59dd636aaaef — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2GB%20Sample%20solutions.xlsx
- note: Every changed figure agrees with the workbook, and nothing else in the text changed.
