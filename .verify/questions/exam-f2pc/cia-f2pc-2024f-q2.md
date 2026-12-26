---
target: questions/exam-f2pc/cia-f2pc-2024f-q2.md
created: 2026-12-26
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:07Z/532d
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: Pages read as images beside the file; every word, figure, table cell, part letter and point value compared by script with the paper's text; tags, objective and points checked. The paper has no solutions, so no answer was checked. Every cell of the workbook tables compared by script, titles and headers included. 64 tables, 8,140 cells.
- sources_checked: Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 27, 2024, Past Exam for Practice, Question 2, pp. 3-4, with the Question 1 set-up, p. 2, sha256:c5983736676eccc4b12b97bef8e0ba41f5df6da38da3269117eef0d24193118c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617044&fid=617045; Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 2024, Excel files, Question 2c workbook, all 22 data tabs, sha256:2ba170818f8c6680c4f5666504766e43c5e2691fb5754aff76db8a8091ddb6b2 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628793&fid=628799
- note: The question matches the CIA's paper. The CIA published no solution.

## [C-002] Oddities in the CIA's workbook
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:07Z/532d
- date: 2026-12-26
- locus: data tables
- note: In the tab "Prem and Exp - COLL" the Nova Scotia column headed Earned Vehicles repeats the Written Premium figures (3,038,305 for 201901, beside 10,616 written vehicles). This is how the CIA's workbook has it, and the page keeps it. Future cells that hold a zero in the workbook are shown there as a dash and on the page as 0. They are periods not yet observed.

## [C-003] Two tables with one title
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:07Z/532d
- date: 2026-12-26
- locus: Cumulative reported losses excluding ALAE - TPL-BI - Nova Scotia
- note: The workbook gives both Nova Scotia tables this title. The second, which stands to the right in the tab, is the one adjusted for the missing claim. The workbook also labels some adjusted tables UPDATED where the paper says ADJUSTED.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:20Z/589d
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: Page compared again with the paper after the corrections, word by word by script; every workbook cell compared by its displayed value (64 tables, 8,140 cells). 1,053 zeros the sheet shows as a dash are a dash here; the 0 and -0 left are small amounts the sheet rounds. No answer was published to check.
- sources_checked: Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 27, 2024, Past Exam for Practice, Question 2, pp. 3-4, with the Question 1 set-up, p. 2, sha256:c5983736676eccc4b12b97bef8e0ba41f5df6da38da3269117eef0d24193118c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617044&fid=617045; Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 2024, Excel files, Question 2c workbook, all 22 data tabs, sha256:2ba170818f8c6680c4f5666504766e43c5e2691fb5754aff76db8a8091ddb6b2 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628793&fid=628799
- note: The question matches the CIA's paper. The CIA published no solution.
