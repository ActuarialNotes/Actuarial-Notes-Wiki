---
target: questions/exam-f2ret/cia-f2ret-2024f-q1.md
created: 2026-12-26
---

## [F-001] The column headings of the part (d) table are shown as a row of data
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- severity: nit
- status: open
- locus: Part d, table heading row
- claim: The part (d) table has an empty heading row, and "PV of relevant actuarial terms | (in $000)" is its first row of data.
- evidence: The exam paper, p.3, prints those words as the headings of the two columns, and the CIA answer sheet 1(d) does the same (row 8).
- source_rank: 1
- proposed_action: Make that row the heading row.
- applied: false
- fingerprint: 17bc7699e89c

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- status_set: in_review
- checks_run: every word, number and table cell compared with the exam paper, by script and against the page images; pictures, formulas, part letters and points read by eye; topic, objective and concepts checked against the exam page; table figures compared with the CIA answer sheet cell by cell
- sources_checked: CIA FCIA Exam 2-RET, December 2024, exam paper, Question 1, p.2-4, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617024&fid=617025, sha256 f6999998927a80aa51636d721abc8e89e2010e740834403545d28226b2a080a2; CIA FCIA Exam 2-RET, December 2024, Excel files, answer sheet 1, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=627994&fid=628051, sha256 c4f8f2db3ff5cc40711ece5030986636297b00ab107f8ca05264d8dcfdf054c6
- note: The CIA published no solutions to this paper, so there is no answer to check. The rest of the question matches the paper; the open issue is to be fixed.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: The printed column headings are now the heading row, as on p.3 of the exam paper.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: the whole corrected question compared with the exam paper again, by script and by eye, and each corrected place read against its page
- sources_checked: CIA FCIA Exam 2-RET, December 2024, exam paper, Question 1, p.2-4, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617024&fid=617025, sha256 f6999998927a80aa51636d721abc8e89e2010e740834403545d28226b2a080a2; CIA FCIA Exam 2-RET, December 2024, Excel files, answer sheet 1, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=627994&fid=628051, sha256 c4f8f2db3ff5cc40711ece5030986636297b00ab107f8ca05264d8dcfdf054c6
- note: The CIA published no solutions to this paper, so there is no answer to check.
