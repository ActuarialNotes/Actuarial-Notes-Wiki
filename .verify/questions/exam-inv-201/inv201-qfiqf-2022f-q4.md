---
target: questions/exam-inv-201/inv201-qfiqf-2022f-q4.md
created: 2026-12-23
---

## [F-001] Examiners' comment on part (b) was in the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:44Z/481d
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (b)
- claim: The comment was part of the answer picture.
- evidence: SOA curated solutions, PDF p. 59.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 4be372e7e6c6

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:44Z/481d
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Cov printed as "ov"
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:44Z/481d
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (b), alternative answer
- claim: The covariance line starts "ov[".
- evidence: The first letter is missing on the SOA's page too (curated solutions, PDF p. 60).
- source_rank: 1
- proposed_action: Read it as Cov.
- applied: false
- fingerprint: cf45ef0b2a83

## [F-003] The terms of the sum are not independent
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:44Z/481d
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (a), alternative answer
- claim: ΣW_k(u_k − u_{k−1}) is called a linear combination of independent normal variables.
- evidence: The values W_k of one path are correlated. The sum is still normal because they are jointly normal.
- source_rank: 1
- proposed_action: Add a note: jointly normal, not independent.
- applied: false
- fingerprint: 34f69185489b

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:44Z/481d
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the variances, covariance and the drift of G_t rederived; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Fall 2022, Question 4, PDF pp. 30-31, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2022, Question 4, PDF pp. 58-61, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's notes only: reasoning checked
- sources_checked: SOA INV 201 curated past questions, Fall 2022, Question 4, PDF pp. 30-31, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2022, Question 4, PDF pp. 58-61, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
