---
target: questions/exam-inv-201/inv201-qfiqf-2022s-q14.md
created: 2026-12-23
---

## [F-001] Fund prices split across the wrong rows
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- severity: major
- status: open
- locus: part (a), answer table
- claim: Four prices were broken in two, with their last digit in the row below.
- evidence: SOA curated solutions, PDF p. 133: bond index 106.1837 and 109.4174, fund 100.1554 and 105.7843.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 55a649c5b754

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; every allocation and fund price recomputed; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2022, Question 14, PDF pp. 62-64, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2022, Question 14, PDF pp. 133-135, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.
