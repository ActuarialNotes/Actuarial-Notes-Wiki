---
target: questions/exam-inv-201/inv201-qfiqf-2021f-q3.md
created: 2026-12-23
---

## [F-001] Examiners' overall comment was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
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
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Text belonging to one part sat in another
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- severity: minor
- status: open
- locus: question parts
- claim: The description of the chooser option, for part (c), was in part (b).
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: cdbe24aabf27

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] Text run together or broken
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (b)
- claim: The parity formula was printed as loose characters.
- evidence: The SOA's curated PDFs print it in full.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 44f3a5f7af4b

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the SOA's document.

## [F-004] The chooser price is not a discounted price
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (c)
- claim: The question asks for π_t^d(V) = P_t(K,T) + C_t(Ke^{−r(T−T_c)}, T_c).
- evidence: The question defines π_t^d as the price divided by B_t. The right-hand side is the time-t price itself, π_t(V).
- source_rank: 1
- proposed_action: Read π_t^d(V) as π_t(V).
- applied: false
- fingerprint: f2af4aa4c2ea

## [F-005] Exponent and cross-reference slips
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- severity: nit
- status: open
- locus: parts (b) and (c), answers
- claim: The discount factor is printed e^{−t(T−t)}, and part (c) cites parity "from part (c)".
- evidence: The discount factor is e^{−r(T−t)}, as the next lines use, and parity is proved in part (b).
- source_rank: 1
- proposed_action: Read t as r and (c) as (b).
- applied: false
- fingerprint: b1d866891563

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; each step of the proofs reworked; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Fall 2021, Question 3, PDF pp. 24-26, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2021, Question 3, PDF pp. 46-48, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's notes only: definition compared with the statement and the proof
- sources_checked: SOA INV 201 curated past questions, Fall 2021, Question 3, PDF pp. 24-26, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2021, Question 3, PDF pp. 46-48, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
