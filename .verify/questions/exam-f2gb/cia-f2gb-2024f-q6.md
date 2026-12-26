---
target: questions/exam-f2gb/cia-f2gb-2024f-q6.md
created: 2026-12-26
---

## [F-001] Shared values are shown under Group life only
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/c2be
- date: 2026-12-26
- severity: minor
- status: open
- locus: Part b, group specifications table
- claim: Total covered lives, female covered lives, average salary, age demographics and profit charge have a value under Group life and a blank under Group LTD.
- evidence: In the paper these five cells span both columns (p.15), so 6,649 lives, 2,089 female lives, $55,000, the age demographics and 1.5% apply to Group LTD as well.
- source_rank: 1
- proposed_action: Repeat each value in the Group LTD column.
- applied: false
- fingerprint: f67f30d1413d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/5bfc
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: The five shared values are now in both columns.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/5bfc
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: whole corrected question read again beside the rendered paper: wording, numbers, tables, formulas, lists, part letters and points. The CIA published no solution, so none was checked
- sources_checked: CIA FCIA Exam 2-GB, November 2024 paper, Question 6, p.14-16, sha256:95e69ba58ee1ab138759855ba448696c8bfe4f502b40bc95c0d34c4f75f167bd — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617018&fid=617019; CIA FCIA Exam 2-GB, November 2024 Excel answer sheets, Question 6, sha256:74a47ca1fc1e304ed8ed8c58817ec6d09d360967c360a77caca4d9e1189513ef — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=627981&fid=628061
