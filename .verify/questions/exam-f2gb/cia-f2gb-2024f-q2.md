---
target: questions/exam-f2gb/cia-f2gb-2024f-q2.md
created: 2026-12-26
---

## [F-001] Part a has a table the paper does not print
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/c2be
- date: 2026-12-26
- severity: minor
- status: open
- locus: Part a
- claim: Part a has a table of figures with no row labels.
- evidence: Part A of the paper has no table (p.5). The figures come from the Excel answer sheet 2a, cells G4:I14, whose labels are in column C. They repeat figures already in the stem.
- source_rank: 1
- proposed_action: Remove the table from Part a.
- applied: false
- fingerprint: 54cf12641ec3

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/5bfc
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: The table is gone from Part a, and a second copy is gone from Part c (ii). Both repeated the figures in the stem table.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/5bfc
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: whole corrected question read again beside the rendered paper: wording, numbers, tables, formulas, lists, part letters and points. The CIA published no solution, so none was checked
- sources_checked: CIA FCIA Exam 2-GB, November 2024 paper, Question 2, p.4-6, sha256:95e69ba58ee1ab138759855ba448696c8bfe4f502b40bc95c0d34c4f75f167bd — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617018&fid=617019; CIA FCIA Exam 2-GB, November 2024 Excel answer sheets, Question 2, sha256:74a47ca1fc1e304ed8ed8c58817ec6d09d360967c360a77caca4d9e1189513ef — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=627981&fid=628061
