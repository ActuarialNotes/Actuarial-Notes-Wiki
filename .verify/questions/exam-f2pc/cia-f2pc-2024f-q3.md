---
target: questions/exam-f2pc/cia-f2pc-2024f-q3.md
created: 2026-12-26
---

## [F-001] Question 2's rate changes are missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:07Z/532d
- date: 2026-12-26
- severity: minor
- status: open
- locus: stem
- claim: The set-up repeats Question 1's and Question 2's opening text but not the rate-change table given in Question 2 Part B, and does not say where the data tables are.
- evidence: The CIA paper (p. 2) says information given in questions 2 through 4 should be considered in later questions about ABC. Question 2 Part B (p. 3) gives the rate changes for Nova Scotia: TPL-BI 15% on 1-Jan-20, -12% on 1-Jul-22 and -5% on 1-Jul-23; COLL -5%, 2% and 3% on the same dates. Question 3 (p. 5) tells the candidate to consider all the data available, including the additional data provided for question 2. No Question 3 workbook is published; the data tables are on Questions 1 and 2.
- source_rank: 1
- proposed_action: Add Question 2 Part B's sentence and rate-change table (paper, p. 3) to the set-up.
- applied: false
- fingerprint: 8446816fcdbf

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:07Z/532d
- date: 2026-12-26
- status_set: in_review
- checks_run: Pages read as images beside the file; every word, figure, table cell, part letter and point value compared by script with the paper's text; tags, objective and points checked. The paper has no solutions, so no answer was checked.
- sources_checked: Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 27, 2024, Past Exam for Practice, Question 3, p. 5, with the set-ups of Questions 1 and 2, pp. 2-3, sha256:c5983736676eccc4b12b97bef8e0ba41f5df6da38da3269117eef0d24193118c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617044&fid=617045
- note: The question's words and figures match the CIA's paper; the open issue is about where a passage or table sits, or one that is absent.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:20Z/589d
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: Question 2 Part B's sentence and all six rate changes are now in the set-up and match p. 3 of the paper. The data tables are on Questions 1 and 2, because the CIA published no workbook for Question 3.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:20Z/589d
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: Page compared again with the paper after the corrections, word by word by script; rate-change table read against p. 3. No answer was published to check.
- sources_checked: Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 27, 2024, Past Exam for Practice, Question 3, p. 5, with the set-ups of Questions 1 and 2, pp. 2-3, sha256:c5983736676eccc4b12b97bef8e0ba41f5df6da38da3269117eef0d24193118c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617044&fid=617045
- note: The question matches the CIA's paper. The CIA published no solution.
