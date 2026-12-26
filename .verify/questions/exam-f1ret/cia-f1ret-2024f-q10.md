---
target: questions/exam-f1ret/cia-f1ret-2024f-q10.md
created: 2026-12-26
---

## [C-001] Excel file not published
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- locus: question
- note: The question refers to an Excel file. The documents we list as posted by the CIA for this sitting do not include one, so there was no file to compare. The page has everything the paper prints.

## [F-001] A value in the first table has no label
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- severity: major
- status: open
- locus: First table, last row
- claim: The last row of the first table has an empty label beside the value 11.25.
- evidence: The exam paper, p.22, prints the label as a picture: the annuity symbol a with two dots, superscript (12) and subscript 65, which is the monthly annuity due at age 65. Without it the reader cannot tell what 11.25 is, and parts (a) and (b) need it.
- source_rank: 1
- proposed_action: Put the printed symbol in the label cell.
- applied: false
- fingerprint: a8c7ceebaf6d

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- status_set: in_review
- checks_run: every word, number and table cell compared with the exam paper, by script and against the page images; pictures, formulas, part letters and points read by eye; topic, objective and concepts checked against the exam page
- sources_checked: CIA FCIA Exam 1-RET, September 2024, exam paper, Question 10, p.22, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616982&fid=616983, sha256 73019b8f6585fd683b7d4376813da9a523f93315032f237f0e99ac69f03c466f
- note: The CIA published no solutions to this paper, so there is no answer to check. The rest of the question matches the paper; the open issue is to be fixed.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: The label is now the printed symbol, a with two dots, superscript (12) and subscript 65, beside 11.25, as on p.22 of the exam paper.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: the whole corrected question compared with the exam paper again, by script and by eye, and each corrected place read against its page
- sources_checked: CIA FCIA Exam 1-RET, September 2024, exam paper, Question 10, p.22, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616982&fid=616983, sha256 73019b8f6585fd683b7d4376813da9a523f93315032f237f0e99ac69f03c466f
- note: The CIA published no solutions to this paper, so there is no answer to check.
