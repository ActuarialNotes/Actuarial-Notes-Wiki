---
target: questions/exam-f1ret/cia-f1ret-2024f-q5.md
created: 2026-12-26
---

## [C-001] Excel file not published
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- locus: question
- note: The question refers to an Excel file. The documents we list as posted by the CIA for this sitting do not include one, so there was no file to compare. The page has everything the paper prints.

## [F-001] Table 5 is in part (a), but part (b) asks the reader to complete it
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- severity: minor
- status: open
- locus: Part a, Table 5
- claim: Table 5, "Annual unadjusted LRB for age (x)", stands at the end of part (a).
- evidence: The exam paper, pp.11-12, prints Table 5 after the tasks of part (a) and before part (b), and part (b) is the part that asks for its entries. Part (a) asks only for Table 3 and the benefit from age 65.
- source_rank: 1
- proposed_action: Move Table 5 and its title to the start of part (b).
- applied: false
- fingerprint: 15da11aa498c

## [F-002] A row of Table 2 is shown as its heading
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- severity: nit
- status: open
- locus: Table 2, heading row
- claim: "Shareholder | No" is the heading row of Table 2.
- evidence: The exam paper, p.10, prints it as the first row of data; the table has no column headings.
- source_rank: 1
- proposed_action: Give the table an empty heading row and make this the first data row.
- applied: false
- fingerprint: 057dee639d87

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- status_set: in_review
- checks_run: every word, number and table cell compared with the exam paper, by script and against the page images; pictures, formulas, part letters and points read by eye; topic, objective and concepts checked against the exam page
- sources_checked: CIA FCIA Exam 1-RET, September 2024, exam paper, Question 5, p.10-13, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616982&fid=616983, sha256 73019b8f6585fd683b7d4376813da9a523f93315032f237f0e99ac69f03c466f
- note: The CIA published no solutions to this paper, so there is no answer to check. The rest of the question matches the paper; the open issue is to be fixed.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: Table 5 now opens part (b), after the tasks of part (a), as on pp.11-12 of the exam paper.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- resolves: F-002
- status: resolved
- note: "Shareholder | No" is now the first row of data, as on p.10 of the exam paper.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: the whole corrected question compared with the exam paper again, by script and by eye, and each corrected place read against its page
- sources_checked: CIA FCIA Exam 1-RET, September 2024, exam paper, Question 5, p.10-13, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616982&fid=616983, sha256 73019b8f6585fd683b7d4376813da9a523f93315032f237f0e99ac69f03c466f
- note: The CIA published no solutions to this paper, so there is no answer to check.
