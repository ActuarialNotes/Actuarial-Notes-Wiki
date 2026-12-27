---
target: questions/exam-inv-201/inv201-qfiqf-2021s-q1.md
created: 2026-12-23
---

## [F-001] Examiners' overall comment was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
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
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Examiners' comment on part (c) was in the answer's picture
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (c)
- claim: The comment's last sentence was part of the answer picture.
- evidence: SOA curated solutions, PDF p. 24.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 813764973049

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] Text run together or broken
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (b), picture
- claim: The first picture of the answer cut the bottom off a fraction.
- evidence: SOA curated solutions, PDF p. 23.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: e7d4aaa73fb0

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the SOA's document.

## [F-004] S_t missing from the first stock process
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: minor
- status: open
- locus: stem
- claim: For 0 ≤ t ≤ 0.5 the stock process is printed as 0.05S_t dt + 0.2_t dW_t.
- evidence: The examiners' comment says the S is missing and that it should read dS_t = 0.05S_t dt + 0.2S_t dW_t.
- source_rank: 1
- proposed_action: Add a note to the question with the corrected process.
- applied: false
- fingerprint: 16c206e71c29

## [F-005] dW_t printed for dt
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (c), second solution
- claim: One integral is printed as ∫X_t² dW_t = 0.04s.
- evidence: The integral in the exponent is ∫X_t² dt, which is 0.04s.
- source_rank: 1
- proposed_action: Read dW_t as dt.
- applied: false
- fingerprint: f690605a50ce

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the market price of risk, conditional mean and density process rederived; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2021, Question 1, PDF p. 15, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2021, Question 1, PDF pp. 22-26, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:49Z/bd43
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the market price of risk, conditional mean and density process rederived earlier the same day; this pass only straightened quotation marks; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2021, Question 1, PDF p. 15, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2021, Question 1, PDF pp. 22-26, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.

## [C-003] What C-002 covers
- entry_type: comment
- author: agent:validate-v1
- date: 2026-12-23
- note: C-002 only followed a change of curly quotation marks to straight ones. The comparison with the SOA's PDFs and the recomputation were done in the earlier pass the same day, not repeated in C-002.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's notes only: process compared with the examiners' comment
- sources_checked: SOA INV 201 curated past questions, Spring 2021, Question 1, PDF p. 15, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2021, Question 1, PDF pp. 22-26, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
