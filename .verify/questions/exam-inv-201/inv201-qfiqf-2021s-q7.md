---
target: questions/exam-inv-201/inv201-qfiqf-2021s-q7.md
created: 2026-12-23
---

## [F-001] Half the rate table was cut off
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: major
- status: open
- locus: part (d), table
- claim: The table stopped at row 10 of 20.
- evidence: SOA curated questions, PDF p. 20, prints rows 11 to 20 below.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 4ae31d3011c7

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Examiners' overall comment was missing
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

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] Examiners' comment on part (c) was in the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (c)
- claim: The comment was a picture inside the answer.
- evidence: SOA curated solutions, PDF p. 34.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: ea908ce34b7c

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the SOA's document.

## [F-004] Text run together or broken
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: minor
- status: open
- locus: stem
- claim: The rate equation was printed as loose characters.
- evidence: The SOA's curated PDFs print it in full.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: b54b261d88a2

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Corrected from the SOA's document.

## [F-005] Digits slip in the drift estimate
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (d), answer
- claim: The line for ν divides 0.03737 by 0.25 and prints 0.14927.
- evidence: α is 0.037312 two lines above; 0.037312 / 0.25 = 0.14925.
- source_rank: 1
- proposed_action: Read 0.03737 as 0.03731 and ν as 0.1492.
- applied: false
- fingerprint: af091edcd193

## [F-006] Variance of the rate used for the variance of the error
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (d), answer
- claim: σ is found from the variance of the rates themselves, giving 0.032628.
- evidence: In r_{t+δ} = (1 − aδ)r_t + νδ + σε√δ the variance σ²δ belongs to the regression error, not to the rate. The error's variance gives σ = 0.0325, close here only because β is small (0.09).
- source_rank: 1
- proposed_action: Add a note: use the residuals; σ = 0.0325.
- applied: false
- fingerprint: bd437d9ccbb5

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the solution and its limits rederived, and the regression recomputed from the 21 rates; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2021, Question 7, PDF pp. 18-20, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2021, Question 7, PDF pp. 33-36, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-006
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's notes only: the point about the error variance reworked by hand against the SOA's formula; the 0.0325 compared with the earlier pass, not recomputed
- sources_checked: SOA INV 201 curated past questions, Spring 2021, Question 7, PDF pp. 18-20, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2021, Question 7, PDF pp. 33-36, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
