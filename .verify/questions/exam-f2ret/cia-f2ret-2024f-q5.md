---
target: questions/exam-f2ret/cia-f2ret-2024f-q5.md
created: 2026-12-26
---

## [C-001] As the CIA printed it
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- locus: question
- note: The paper asks for the file "in Part 1.d", and shows a difference of -0.15% where its two rounded figures, 2.65% and 2.81%, differ by 0.16%. The CIA answer sheet has the same -0.15%. The page keeps both.

## [F-001] A row of the first table is shown as its heading
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- severity: nit
- status: open
- locus: First table, heading row
- claim: "wm | The wage multiplier | 2.50%" is the heading row of the first table.
- evidence: The exam paper, p.11, prints it as the first of seven rows of data; the table has no column headings.
- source_rank: 1
- proposed_action: Give the table an empty heading row and make this the first data row.
- applied: false
- fingerprint: 27b14c26af18

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- status_set: in_review
- checks_run: every word, number and table cell compared with the exam paper, by script and against the page images; pictures, formulas, part letters and points read by eye; topic, objective and concepts checked against the exam page; table figures compared with the CIA answer sheet cell by cell
- sources_checked: CIA FCIA Exam 2-RET, December 2024, exam paper, Question 5, p.11-13, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617024&fid=617025, sha256 f6999998927a80aa51636d721abc8e89e2010e740834403545d28226b2a080a2; CIA FCIA Exam 2-RET, December 2024, Excel files, answer sheet 5, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=627994&fid=628051, sha256 c4f8f2db3ff5cc40711ece5030986636297b00ab107f8ca05264d8dcfdf054c6
- note: The CIA published no solutions to this paper, so there is no answer to check. The rest of the question matches the paper; the open issue is to be fixed.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: The wage multiplier is now the first of seven rows of data, as on p.11 of the exam paper.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: the whole corrected question compared with the exam paper again, by script and by eye, and each corrected place read against its page
- sources_checked: CIA FCIA Exam 2-RET, December 2024, exam paper, Question 5, p.11-13, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617024&fid=617025, sha256 f6999998927a80aa51636d721abc8e89e2010e740834403545d28226b2a080a2; CIA FCIA Exam 2-RET, December 2024, Excel files, answer sheet 5, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=627994&fid=628051, sha256 c4f8f2db3ff5cc40711ece5030986636297b00ab107f8ca05264d8dcfdf054c6
- note: The CIA published no solutions to this paper, so there is no answer to check.
