---
target: questions/exam-inv-201/inv201-qfiqf-2022f-q2.md
created: 2026-12-23
---

## [F-001] Text run together or broken
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (c)
- claim: The calculation was printed as loose characters.
- evidence: The SOA's curated PDFs print it in full.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 8409ec886929

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Real-world probability is wrong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- severity: major
- status: open
- locus: part (c), answer
- claim: The answer uses 0.5 for the up-move in year 5 and gets 8.5125%.
- evidence: The question gives an up-move probability of 0.7 − t/20, which is 0.45 at t = 5. (0.65)(0.6)(0.55)(0.5)(0.45) + (0.35)(0.4)(0.45)(0.5) = 7.976%.
- source_rank: 1
- proposed_action: Add a note: the probability is 7.98%.
- applied: false
- fingerprint: bcaa134213f0

## [F-003] Range should include its end points
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (b), answer
- claim: The range is printed 100α⁴ < S₄ < 285.61.
- evidence: Four down-moves give exactly 100α⁴ and four up-moves exactly 285.61, so both are possible.
- source_rank: 1
- proposed_action: Read < as ≤.
- applied: false
- fingerprint: 894006a6ae93

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the probabilities, q = 0.375 and the price 12.54 recomputed; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Fall 2022, Question 2, PDF pp. 29-30, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2022, Question 2, PDF pp. 56-58, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's notes only: the 7.98% recomputed
- sources_checked: SOA INV 201 curated past questions, Fall 2022, Question 2, PDF pp. 29-30, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2022, Question 2, PDF pp. 56-58, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
