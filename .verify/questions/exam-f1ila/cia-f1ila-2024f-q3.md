---
target: questions/exam-f1ila/cia-f1ila-2024f-q3.md
created: 2026-12-26
---

## [C-001] As the CIA printed it
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- locus: question
- note: Part (b) of the paper (p.7) says "the following Excel file".

## [C-002] Excel file not published
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- locus: question
- note: The question refers to an Excel file. The documents we list as posted by the CIA for this sitting do not include one, so there was no file to compare. The page has everything the paper prints.

## [F-001] Two sentences are in part (c) that belong to part (b)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- severity: major
- status: open
- locus: Part c, first paragraph
- claim: Part (c) opens with "Please use the Brightspace textbox provided to submit your response. You may also use the following Excel file if you choose to submit calculations to support your response."
- evidence: The exam paper, p.7, prints both sentences at the end of part (b), straight after "use calculations where necessary." Part (c) starts below them.
- source_rank: 1
- proposed_action: Move the paragraph from the top of part (c) to the end of part (b).
- applied: false
- fingerprint: 761ea64826d8

## [C-003] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- status_set: in_review
- checks_run: every word, number and table cell compared with the exam paper, by script and against the page images; pictures, formulas, part letters and points read by eye; topic, objective and concepts checked against the exam page
- sources_checked: CIA FCIA Exam 1-ILA, September 2024, exam paper, Question 3, p.6-7, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616988&fid=616989, sha256 1cf1387a76d13abb594a4b8cf454df34c1d8998fe1c4083d436f765b85981e5d
- note: The CIA published no solutions to this paper, so there is no answer to check. The rest of the question matches the paper; the open issue is to be fixed.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: Both sentences now end part (b), as on p.7 of the exam paper, and part (c) opens with its own text.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: the whole corrected question compared with the exam paper again, by script and by eye, and each corrected place read against its page
- sources_checked: CIA FCIA Exam 1-ILA, September 2024, exam paper, Question 3, p.6-7, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616988&fid=616989, sha256 1cf1387a76d13abb594a4b8cf454df34c1d8998fe1c4083d436f765b85981e5d
- note: The CIA published no solutions to this paper, so there is no answer to check.
