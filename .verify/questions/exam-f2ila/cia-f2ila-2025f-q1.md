---
target: questions/exam-f2ila/cia-f2ila-2025f-q1.md
created: 2026-12-24
---

## [F-001] The last month of the hedge is wrong
- entry_type: finding
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- severity: major
- status: open
- locus: Part a, the sample answer
- claim: the hedge at month 120
- evidence: The last row (month 120) sets the hedge to zero. At maturity the insurer owes the guarantee less the fund, 549.54 − 487.95 = 61.58 for each unit, so the sum of the hedge is 61.58. The hedge before rebalancing is also 61.58, so the hedging error in month 120 is about 0, not −61.58. Months 0 to 119 are right.
- proposed_action: Say so in a note under the answer. The answer stays as the CIA printed it.
- applied: true
- fingerprint: 7bc755dbd0ee

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: A note under part a now says this. The answer is kept as the CIA printed it.

## [F-002] The present value of the hedging errors is wrong
- entry_type: finding
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- severity: major
- status: open
- locus: Part b, the sample answer
- claim: 194.27
- evidence: The total includes the wrong hedging error of −61.58 in month 120. With an error of 0 in that month, the present value of the hedging errors is 235.55 for each unit, or about 235.5 million dollars, instead of 194.27.
- proposed_action: Say so in a note under the answer. The answer stays as the CIA printed it.
- applied: true
- fingerprint: f6dcc71bee2a

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: A note under part b now says this. The answer is kept as the CIA printed it.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: questions, points, tables and answers compared with the paper, the sample solutions and their workbook; every calculation redone in code; English translations read against the French; objective and concept tags read against the CIA's syllabus; the notes on errors were written by this checker and recomputed
- sources_checked: CIA Exam F2ILA Fall 2025 paper, Q1, sha256:1758ac29d5d8c16af0d0485c0d6190ee688b18d738e23b0ed0bab7669cf46907 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2-2025-2-ILA-EQ-EN-FR.pdf; CIA Exam F2ILA Fall 2025 sample solutions, Q1, sha256:880fdf7f68e116e903e03025c6ffc58b937155f5310fc7c8c083eab9604e44dc — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/Fall%202025%20F2ILA%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2ILA Fall 2025 sample solutions workbook, Q1 tabs, sha256:fe8d47be4a752ab97abfeb4f7e7c441effd0dfe956fa7013845b43c08ed8787c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2ILA%20Sample%20solutions.xlsx

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- status_set: in_review
- checks_run: questions, points, tables and answers compared with the paper, the sample solutions and their workbook; every calculation redone in code; English translations read against the French; objective and concept tags read against the CIA's syllabus; the notes on errors were written by this checker and recomputed; the note itself still needs a check by someone who did not write it
- sources_checked: CIA Exam F2ILA Fall 2025 paper, Q1, sha256:1758ac29d5d8c16af0d0485c0d6190ee688b18d738e23b0ed0bab7669cf46907 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2-2025-2-ILA-EQ-EN-FR.pdf; CIA Exam F2ILA Fall 2025 sample solutions, Q1, sha256:880fdf7f68e116e903e03025c6ffc58b937155f5310fc7c8c083eab9604e44dc — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/Fall%202025%20F2ILA%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2ILA Fall 2025 sample solutions workbook, Q1 tabs, sha256:fe8d47be4a752ab97abfeb4f7e7c441effd0dfe956fa7013845b43c08ed8787c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2ILA%20Sample%20solutions.xlsx

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f2ila
- run_id: 2026-12-24T03:44Z/3fc0
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: parts a and b: the 120 months of the hedge and the present value of the hedging errors recomputed; notes agree
- sources_checked: CIA Exam F2ILA Fall 2025 paper, Q1, sha256:1758ac29d5d8c16af0d0485c0d6190ee688b18d738e23b0ed0bab7669cf46907 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2-2025-2-ILA-EQ-EN-FR.pdf; CIA Exam F2ILA Fall 2025 sample solutions, Q1, sha256:880fdf7f68e116e903e03025c6ffc58b937155f5310fc7c8c083eab9604e44dc — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/Fall%202025%20F2ILA%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2ILA Fall 2025 sample solutions workbook, Q1 tabs, sha256:fe8d47be4a752ab97abfeb4f7e7c441effd0dfe956fa7013845b43c08ed8787c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2ILA%20Sample%20solutions.xlsx
- note: An independent second check by someone who did not write the notes: the noted parts were worked from the published paper and workbook before the notes were read, then every sentence and figure of each note was compared with that work.
