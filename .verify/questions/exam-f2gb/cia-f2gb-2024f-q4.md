---
target: questions/exam-f2gb/cia-f2gb-2024f-q4.md
created: 2026-12-26
---

## [F-001] The credibility formula is missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/c2be
- date: 2026-12-26
- severity: major
- status: open
- locus: Stem, last line
- claim: The stem ends at the full credibility standard of 1,500 terminations, with no formula after it.
- evidence: The paper prints a credibility formula, Z = the square root of N/K, straight after that line (p.10). It is a picture in the PDF, so the text layer does not hold it.
- source_rank: 1
- proposed_action: Add the formula where the paper prints it.
- applied: false
- fingerprint: 17c7dca861bf

## [F-002] Two tables are joined into one
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/c2be
- date: 2026-12-26
- severity: nit
- status: open
- locus: Stem, tables
- claim: The number of disabled insureds and the number of terminations are in one table, with the second heading as a row.
- evidence: The paper prints two separate tables (p.10). Every figure agrees.
- source_rank: 1
- proposed_action: Split the table in two.
- applied: false
- fingerprint: a92a329542c0

## [C-001] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/c2be
- date: 2026-12-26
- note: "GTLD" and "(2 point)" are printed that way in the paper.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/5bfc
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: The formula is now shown after the full credibility line, as a picture from the paper.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/5bfc
- date: 2026-12-26
- resolves: F-002
- status: resolved
- note: The two tables are separate, as printed.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/5bfc
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: whole corrected question read again beside the rendered paper: wording, numbers, tables, formulas, lists, part letters and points. The CIA published no solution, so none was checked
- sources_checked: CIA FCIA Exam 2-GB, November 2024 paper, Question 4, p.10-11, sha256:95e69ba58ee1ab138759855ba448696c8bfe4f502b40bc95c0d34c4f75f167bd — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617018&fid=617019; CIA FCIA Exam 2-GB, November 2024 Excel answer sheets, Question 4, sha256:74a47ca1fc1e304ed8ed8c58817ec6d09d360967c360a77caca4d9e1189513ef — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=627981&fid=628061
