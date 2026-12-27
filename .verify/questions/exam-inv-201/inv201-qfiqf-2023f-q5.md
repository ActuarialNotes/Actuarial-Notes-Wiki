---
target: questions/exam-inv-201/inv201-qfiqf-2023f-q5.md
created: 2026-12-23
---

## [F-001] Examiners' overall comment was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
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
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Text belonging to one part sat in another
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- severity: minor
- status: open
- locus: question parts
- claim: The random number for part (b) was in part (a).
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 4d9daadd4fb8

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] First sentence of the answer was in the examiners' comment
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (c)
- claim: "The Euler-Maruyama method is based on the first order discretization…" ran on from the comment.
- evidence: SOA curated solutions, PDF p. 79, prints it in the answer type.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 4a9b83085bd3

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the SOA's document.

## [F-004] Wrong β in the Euler-Maruyama rate
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- severity: major
- status: open
- locus: part (b)(i), answer
- claim: β is worked as 1 − 0.05 × 1/252 = 0.9980, giving a rate of 0.002631.
- evidence: β = 1 − γΔ = 1 − 0.3/252 = 0.99881, so the simulated rate is 0.002640. The transition density rate of 0.002644 is right.
- source_rank: 1
- proposed_action: Add a note: β = 0.99881 and the rate is 0.002640.
- applied: false
- fingerprint: 0d09681a24a2

## [F-005] Two figures misprinted
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- severity: nit
- status: open
- locus: parts (a) and (b), answers
- claim: z is printed as 2.66113 and the one-day standard deviation as 0.03777.
- evidence: z = 2.65993, which still gives 0.0039. The standard deviation is 0.003777, and the rate of 0.002644 uses that.
- source_rank: 1
- proposed_action: Read them as 2.65993 and 0.003777.
- applied: false
- fingerprint: 01a727fd50b5

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the probability and both simulated rates recomputed; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Fall 2023, Question 5, PDF p. 36, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2023, Question 5, PDF pp. 77-80, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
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
- checks_run: editor's notes only: compared with the figures recomputed in the earlier pass
- sources_checked: SOA INV 201 curated past questions, Fall 2023, Question 5, PDF p. 36, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2023, Question 5, PDF pp. 77-80, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
