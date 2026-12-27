---
target: questions/exam-acia-capstone/cia-acia-capstone-2024f-q3.md
created: 2026-12-26
---

## [F-001] A bullet is broken in the middle of a word
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/c2be
- date: 2026-12-26
- severity: minor
- status: open
- locus: Part b, first product
- claim: The first product ends at "sold to a 40-" and "year-old person living in a region" starts a new paragraph.
- evidence: The paper prints one bullet: "sold to a 40-year-old person living in a region where the index is Q=120" (p.10).
- source_rank: 1
- proposed_action: Join the two lines into one bullet.
- applied: false
- fingerprint: aade69039eea

## [C-001] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/c2be
- date: 2026-12-26
- note: The question refers to an Excel or data file for the candidate to work in. The CIA did not publish it with this paper, so the parts that need it cannot be worked in full.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/5bfc
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: The first product is one bullet again, as the paper prints it.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/5bfc
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: whole corrected question read again beside the rendered paper: wording, numbers, tables, formulas, lists, part letters and points. The CIA published no solution, so none was checked
- sources_checked: CIA ACIA Capstone Exam, September 2024 paper, Question 3, p.9-10, sha256:3f18b295e34b1604533198a9a5321f30f2cc09a7a63616e0ded87acd9ade16ca — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616952&fid=616953
