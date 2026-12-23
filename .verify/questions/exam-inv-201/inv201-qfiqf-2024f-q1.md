---
target: questions/exam-inv-201/inv201-qfiqf-2024f-q1.md
created: 2026-12-23
---

## [F-001] Examiners' overall comment was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:48Z/cb60
- date: 2026-12-23
- severity: minor
- status: open
- locus: examiner report
- claim: The examiners' comment on the question as a whole wasn't on the page.
- evidence: The SOA's curated solutions print it above the answer to part (a).
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 25f5fa6b6e14

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:48Z/cb60
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] A step is not justified
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:48Z/cb60
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (c)(ii), answer
- claim: The conditional expectation of (X_t − X_s)(Y_t − Y_s) is replaced by the unconditional one.
- evidence: These increments depend on the path up to time s. Itō's isometry applied given I_s gives 0 directly, so the result holds.
- source_rank: 1
- proposed_action: Read the step with the conditional expectation kept.
- applied: false
- fingerprint: 1cdcd97a0a4d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:48Z/cb60
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the variance, the covariance and the three martingale properties reworked; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Fall 2024, Question 1, PDF pp. 40-41, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2024, Question 1, PDF pp. 88-91, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.
