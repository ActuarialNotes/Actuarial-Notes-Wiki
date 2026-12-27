---
target: questions/exam-f1gb/cia-f1gb-2024f-q11.md
created: 2026-12-26
---

## [F-001] Quoted statements sit outside their bullets
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/c2be
- date: 2026-12-26
- severity: nit
- status: open
- locus: List of statements
- claim: Each quoted statement is a paragraph after its bullet.
- evidence: The paper prints each statement inside its bullet (p.19).
- source_rank: 1
- proposed_action: Indent each statement under its bullet.
- applied: false
- fingerprint: 906508995c3e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/5bfc
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: Each statement is now inside its bullet.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/5bfc
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: whole corrected question read again beside the rendered paper: wording, numbers, tables, formulas, lists, part letters and points. The CIA published no solution, so none was checked
- sources_checked: CIA FCIA Exam 1-GB, September 2024 paper, Question 11, p.19, sha256:76fd23323cbe300f40d15f613ba8fb0a9e3150d87ea51c28e8f54d3738a2f7c1 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616966&fid=616967
