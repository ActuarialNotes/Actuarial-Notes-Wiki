---
target: questions/exam-f2pc/cia-f2pc-2024f-q5.md
created: 2026-12-26
---

## [C-001] Oddities in the CIA's workbook
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:07Z/532d
- date: 2026-12-26
- locus: data tables
- note: In the tab "Prem and Exp - COLL" the Nova Scotia column headed Earned Vehicles repeats the Written Premium figures (3,038,305 for 201901, beside 10,616 written vehicles). This is how the CIA's workbook has it, and the page keeps it. Future cells that hold a zero in the workbook are shown there as a dash and on the page as 0. They are periods not yet observed.

## [F-001] Question 2's rate changes are missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:07Z/532d
- date: 2026-12-26
- severity: major
- status: open
- locus: stem
- claim: The set-up repeats Question 1's and Question 2's opening text but not the rate-change table given in Question 2 Part B.
- evidence: The CIA paper (p. 2) says information given in questions 2 through 4 should be considered in later questions about ABC. Question 2 Part B (p. 3) gives the rate changes for Nova Scotia: TPL-BI 15% on 1-Jan-20, -12% on 1-Jul-22 and -5% on 1-Jul-23; COLL -5%, 2% and 3% on the same dates. Question 5 (p. 7) says to use all the information you have, and part (a)(ii) asks for an expected method, which needs TPL-BI premium at current rates. The table is not in the Question 5 workbook either, so a reader of this page cannot adjust the premium.
- source_rank: 1
- proposed_action: Add Question 2 Part B's sentence and rate-change table (paper, p. 3) to the set-up.
- applied: false
- fingerprint: 6b2e53ea76f1

## [F-002] Large losses are in thousands with no unit or heading
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:07Z/532d
- date: 2026-12-26
- severity: minor
- status: open
- locus: stem, table headed Claim ID
- claim: The table of claims 102 to 104 gives 200, 350, -550, 500 and so on, with no title and no unit, beside triangles in dollars.
- evidence: The figures match the Question 5 workbook, tab "Large Losses - TPL - BI", which states no unit. Question 4 of the paper (p. 6) and the Question 4a workbook give the same claims in dollars: 200,000, 350,000, -550,000, 500,000. Question 5 (p. 7) refers the candidate to question 4's large loss details.
- source_rank: 1
- proposed_action: Add Question 4's sentence and exhibit (paper, p. 6) to the set-up, so the dollar amounts are on the page.
- applied: false
- fingerprint: d752190e16a9

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:07Z/532d
- date: 2026-12-26
- status_set: in_review
- checks_run: Pages read as images beside the file; every word, figure, table cell, part letter and point value compared by script with the paper's text; tags, objective and points checked. The paper has no solutions, so no answer was checked. Every cell of the workbook tables compared by script, titles and headers included. 45 tables, 5,556 cells.
- sources_checked: Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 27, 2024, Past Exam for Practice, Question 5, p. 7, with the set-ups of Questions 1 to 4, pp. 2-6, sha256:c5983736676eccc4b12b97bef8e0ba41f5df6da38da3269117eef0d24193118c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617044&fid=617045; Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 2024, Excel files, Question 5 workbook, all 23 data tabs, sha256:2ba170818f8c6680c4f5666504766e43c5e2691fb5754aff76db8a8091ddb6b2 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628793&fid=628799
- note: The question's words and figures match the CIA's paper; the open issue is about where a passage or table sits, or one that is absent.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:20Z/589d
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: Question 2 Part B's sentence and all six rate changes are now in the set-up and match p. 3 of the paper.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:20Z/589d
- date: 2026-12-26
- resolves: F-002
- status: resolved
- note: Question 4's sentence and exhibit, in dollars, are now in the set-up and match p. 6 of the paper. The later table keeps the figures of the Question 5 workbook, which are the same claims in thousands.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:20Z/589d
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: Page compared again with the paper after the corrections, word by word by script; every workbook cell compared by its displayed value (45 tables, 5,556 cells). 648 zeros the sheet shows as a dash are a dash here; the 0 and -0 left are small amounts the sheet rounds. No answer was published to check.
- sources_checked: Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 27, 2024, Past Exam for Practice, Question 5, p. 7, with the set-ups of Questions 1 to 4, pp. 2-6, sha256:c5983736676eccc4b12b97bef8e0ba41f5df6da38da3269117eef0d24193118c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617044&fid=617045; Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 2024, Excel files, Question 5 workbook, all 23 data tabs, sha256:2ba170818f8c6680c4f5666504766e43c5e2691fb5754aff76db8a8091ddb6b2 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628793&fid=628799
- note: The question matches the CIA's paper. The CIA published no solution.
