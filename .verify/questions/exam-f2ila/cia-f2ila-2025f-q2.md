---
target: questions/exam-f2ila/cia-f2ila-2025f-q2.md
created: 2026-12-24
---

## [F-001] The credibility factors are wrong
- entry_type: finding
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- severity: major
- status: open
- locus: Part b, the sample answer
- claim: credibility factors of 100%
- evidence: Full credibility needs 7,373 claims, and no cell has more than 465, so none of the credibility factors is 100%. The factor is the square root of claims ÷ 7,373. For products A, B, C and D it is 8.2%, 8.8%, 9.5% and 10.5% (preferred / non-smoker), 11.4%, 10.0%, 11.0% and 11.6% (preferred / smoker), 11.4%, 10.1%, 11.3% and 11.6% (standard / non-smoker), and 25.1%, 22.0%, 23.4% and 21.8% (standard / smoker). The weighted mortality ratios in (i) are therefore the company's own ratios. The right ones are 42.8%, 60.3%, 61.9% and 65.2% (preferred / non-smoker), 63.2%, 76.6%, 78.2% and 75.8% (preferred / smoker), 50.8%, 68.0%, 69.3% and 72.7% (standard / non-smoker), and 76.7%, 87.1%, 87.5% and 81.3% (standard / smoker). The numbers of claims in (ii) change too. They are 132, 122, 166 and 187 (preferred / non-smoker), 356, 282, 381 and 397 (preferred / smoker), 195, 171, 236 and 263 (standard / non-smoker), and 1,024, 1,029, 1,108 and 852 (standard / smoker).
- proposed_action: Say so in a note under the answer. The answer stays as the CIA printed it.
- applied: true
- fingerprint: ec0787f9e111

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- resolves: F-001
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
- sources_checked: CIA Exam F2ILA Fall 2025 paper, Q2, sha256:1758ac29d5d8c16af0d0485c0d6190ee688b18d738e23b0ed0bab7669cf46907 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2-2025-2-ILA-EQ-EN-FR.pdf; CIA Exam F2ILA Fall 2025 sample solutions, Q2, sha256:880fdf7f68e116e903e03025c6ffc58b937155f5310fc7c8c083eab9604e44dc — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/Fall%202025%20F2ILA%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2ILA Fall 2025 sample solutions workbook, Q2 tabs, sha256:fe8d47be4a752ab97abfeb4f7e7c441effd0dfe956fa7013845b43c08ed8787c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2ILA%20Sample%20solutions.xlsx

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- status_set: in_review
- checks_run: questions, points, tables and answers compared with the paper, the sample solutions and their workbook; every calculation redone in code; English translations read against the French; objective and concept tags read against the CIA's syllabus; the notes on errors were written by this checker and recomputed; the note itself still needs a check by someone who did not write it
- sources_checked: CIA Exam F2ILA Fall 2025 paper, Q2, sha256:1758ac29d5d8c16af0d0485c0d6190ee688b18d738e23b0ed0bab7669cf46907 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2-2025-2-ILA-EQ-EN-FR.pdf; CIA Exam F2ILA Fall 2025 sample solutions, Q2, sha256:880fdf7f68e116e903e03025c6ffc58b937155f5310fc7c8c083eab9604e44dc — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/Fall%202025%20F2ILA%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2ILA Fall 2025 sample solutions workbook, Q2 tabs, sha256:fe8d47be4a752ab97abfeb4f7e7c441effd0dfe956fa7013845b43c08ed8787c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2ILA%20Sample%20solutions.xlsx

## [F-002] One ratio in the note was rounded wrongly
- entry_type: finding
- author: agent:validate-chk2-f2ila
- run_id: 2026-12-24T03:44Z/3fc0
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part b, the note under the answer
- claim: 72.7% for standard / non-smoker, product D
- evidence: The factor is √(99/7,373) = 11.59%, so the ratio is 0.1159 × 61.01% + 0.8841 × 74.17% = 72.645%, which rounds to 72.6%. The other 47 figures in the note agree with a separate calculation.
- source_rank: 2
- proposed_action: Correct the note under the answer. The answer stays as the CIA printed it.
- applied: true
- fingerprint: 814efd9cf6b8

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f2ila
- run_id: 2026-12-24T03:44Z/3fc0
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: The note now says 72.6%.

## [C-003] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk2-f2ila
- run_id: 2026-12-24T03:44Z/3fc0
- date: 2026-12-24
- status_set: in_review
- checks_run: part b: 16 credibility factors, 16 ratios and 16 numbers of claims recomputed; one ratio in the note corrected by this checker, so the new note needs a check by someone else
- sources_checked: CIA Exam F2ILA Fall 2025 paper, Q2, sha256:1758ac29d5d8c16af0d0485c0d6190ee688b18d738e23b0ed0bab7669cf46907 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2-2025-2-ILA-EQ-EN-FR.pdf; CIA Exam F2ILA Fall 2025 sample solutions, Q2, sha256:880fdf7f68e116e903e03025c6ffc58b937155f5310fc7c8c083eab9604e44dc — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/Fall%202025%20F2ILA%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2ILA Fall 2025 sample solutions workbook, Q2 tabs, sha256:fe8d47be4a752ab97abfeb4f7e7c441effd0dfe956fa7013845b43c08ed8787c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2ILA%20Sample%20solutions.xlsx
- note: An independent second check by someone who did not write the notes: the noted parts were worked from the published paper and workbook before the notes were read, then every sentence and figure of each note was compared with that work.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:47Z/4d81
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Part (b): the 7,373 claims, 16 credibility factors, 16 weighted ratios and 16 numbers of claims worked from the paper's tables. All 48 figures in the note agree. Checked by an agent who wrote none of this question or its notes, and who worked the part before reading the note.
- sources_checked: CIA Exam F2ILA Fall 2025 paper, Q2, sha256:1758ac29d5d8c16af0d0485c0d6190ee688b18d738e23b0ed0bab7669cf46907 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2-2025-2-ILA-EQ-EN-FR.pdf; CIA Exam F2ILA Fall 2025 sample solutions, Q2, sha256:880fdf7f68e116e903e03025c6ffc58b937155f5310fc7c8c083eab9604e44dc — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/Fall%202025%20F2ILA%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2ILA Fall 2025 sample solutions workbook, Q2 tabs, sha256:fe8d47be4a752ab97abfeb4f7e7c441effd0dfe956fa7013845b43c08ed8787c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2ILA%20Sample%20solutions.xlsx
