---
target: questions/exam-f2pc/cia-f2pc-2024f-q7.md
created: 2026-12-26
---

## [C-001] Misprint kept as printed
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:07Z/532d
- date: 2026-12-26
- locus: stem
- note: The paper prints "JHI's 2023 OSFI PC1 submission" (p. 10) where the insurer is JKI, and the workbook's forms carry the 2024 return's footer. In form 20.11 the workbook's last total (660,061.00) does not equal total liabilities and equity (682,339.33); the page keeps both.

## [F-001] OSFI forms sit under part (c)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:07Z/532d
- date: 2026-12-26
- severity: minor
- status: open
- locus: Part c, forms 20.11 and 20.22
- claim: The two forms are placed after part (c)'s question.
- evidence: The paper (p. 10) introduces forms 20.11 and 20.22 in the question's set-up, before Part A, and part (b) asks for a materiality threshold for JKI, which draws on them. Every figure in both forms matches the Question 7c workbook.
- source_rank: 1
- proposed_action: Move both forms to the set-up, after the sentence "You also have access to JHI's 2023 OSFI PC1 submission".
- applied: false
- fingerprint: d1480d074f18

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:07Z/532d
- date: 2026-12-26
- status_set: in_review
- checks_run: Pages read as images beside the file; every word, figure, table cell, part letter and point value compared by script with the paper's text; tags, objective and points checked. The paper has no solutions, so no answer was checked. Every cell of the workbook tables compared by script, titles and headers included.
- sources_checked: Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 27, 2024, Past Exam for Practice, Question 7, pp. 9-10, sha256:c5983736676eccc4b12b97bef8e0ba41f5df6da38da3269117eef0d24193118c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617044&fid=617045; Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 2024, Excel files, Question 7c workbook, tabs OSFI Form 20.11 and OSFI Form 20.22, sha256:2ba170818f8c6680c4f5666504766e43c5e2691fb5754aff76db8a8091ddb6b2 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628793&fid=628799
- note: The question's words and figures match the CIA's paper; the open issue is about where a passage or table sits, or one that is absent.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:20Z/589d
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: Both forms now follow the sentence that introduces them, before part (a), as on p. 10 of the paper.

## [F-002] Zeros in form 20.11 show as dashes in the CIA's sheet
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:20Z/589d
- date: 2026-12-26
- severity: nit
- status: open
- locus: stem, form 20.11
- claim: Form 20.11 shows 0.00 in 94 cells, including the rows that are only headings, such as EQUITY.
- evidence: In the Question 7c workbook, tab OSFI Form 20.11, those cells hold a zero in a number format that displays a dash. The value is the same, so no figure is wrong. Form 20.22's zeros do display as 0.
- source_rank: 1
- proposed_action: Write the 94 cells as a dash, as the sheet displays them.
- applied: false
- fingerprint: 148bb968c803

## [C-003] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:20Z/589d
- date: 2026-12-26
- status_set: in_review
- checks_run: Page compared again with the paper after the corrections, word by word by script; both OSFI forms compared cell by cell with the workbook. No answer was published to check.
- sources_checked: Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 27, 2024, Past Exam for Practice, Question 7, pp. 9-10, sha256:c5983736676eccc4b12b97bef8e0ba41f5df6da38da3269117eef0d24193118c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617044&fid=617045; Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 2024, Excel files, Question 7c workbook, tabs OSFI Form 20.11 and OSFI Form 20.22, sha256:2ba170818f8c6680c4f5666504766e43c5e2691fb5754aff76db8a8091ddb6b2 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628793&fid=628799
- note: Every word and figure matches. The open issue is how zeros are shown in form 20.11.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:21Z/7d7e
- date: 2026-12-26
- resolves: F-002
- status: resolved
- note: The 94 cells are now dashes, as the Question 7c workbook displays them.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:21Z/7d7e
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: Whole page compared again with pp. 9-10 of the paper, word by word by script; every row of forms 20.11 and 20.22 on the page compared with the workbook by displayed value. The workbook's empty spacer rows and form 20.22's repeated column codes are left out. No answer was published to check.
- sources_checked: Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 27, 2024, Past Exam for Practice, Question 7, pp. 9-10, sha256:c5983736676eccc4b12b97bef8e0ba41f5df6da38da3269117eef0d24193118c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617044&fid=617045; Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 2024, Excel files, Question 7c workbook, tabs OSFI Form 20.11 and OSFI Form 20.22, sha256:2ba170818f8c6680c4f5666504766e43c5e2691fb5754aff76db8a8091ddb6b2 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628793&fid=628799
- note: The question matches the CIA's paper and workbook. The CIA published no solution.
