---
target: questions/exam-f1ret/cia-f1ret-2024f-q11.md
created: 2026-12-26
---

## [C-001] As the CIA printed it
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- locus: question
- note: The paper prints "textboox" for "textbox". The page keeps it.

## [C-002] Excel file not published
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- locus: question
- note: The question refers to an Excel file. The documents we list as posted by the CIA for this sitting do not include one, so there was no file to compare. The page has everything the paper prints.

## [F-001] The column headings of Table 5 are shown as a row of data
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- severity: nit
- status: open
- locus: Table 5, heading row
- claim: Table 5 has an empty heading row, and "Age (x) | Monthly annuity due (x; 5%)" is its first row of data.
- evidence: The exam paper, p.24, prints those words as the headings of the two columns.
- source_rank: 1
- proposed_action: Make that row the heading row.
- applied: false
- fingerprint: 3e1af8317dbd

## [F-002] The title of Table 8 is inside the table
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- severity: nit
- status: open
- locus: Table 8, heading row
- claim: "Table 8: Pre-retirement death benefit" is a cell of the heading row.
- evidence: The exam paper, p.24, prints it as the title of the table, as it does for Tables 1 to 7, which the page shows as titles.
- source_rank: 1
- proposed_action: Move the title above the table.
- applied: false
- fingerprint: 12ed31bfc66c

## [C-003] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- status_set: in_review
- checks_run: every word, number and table cell compared with the exam paper, by script and against the page images; pictures, formulas, part letters and points read by eye; topic, objective and concepts checked against the exam page
- sources_checked: CIA FCIA Exam 1-RET, September 2024, exam paper, Question 11, p.23-25, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616982&fid=616983, sha256 73019b8f6585fd683b7d4376813da9a523f93315032f237f0e99ac69f03c466f
- note: The CIA published no solutions to this paper, so there is no answer to check. The rest of the question matches the paper; the open issue is to be fixed.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: "Age (x) | Monthly annuity due (x; 5%)" is now the heading row, as on p.24 of the exam paper.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- resolves: F-002
- status: resolved
- note: The title now stands above Table 8, as on p.24 of the exam paper.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: the whole corrected question compared with the exam paper again, by script and by eye, and each corrected place read against its page
- sources_checked: CIA FCIA Exam 1-RET, September 2024, exam paper, Question 11, p.23-25, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616982&fid=616983, sha256 73019b8f6585fd683b7d4376813da9a523f93315032f237f0e99ac69f03c466f
- note: The CIA published no solutions to this paper, so there is no answer to check.
