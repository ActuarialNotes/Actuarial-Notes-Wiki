---
target: questions/exam-inv-201/inv201-qfiqf-2021s-q13.md
created: 2026-12-23
---

## [F-001] Examiners' comment on part (d) was in the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (d)
- claim: The comment was part of the answer picture.
- evidence: SOA curated solutions, PDF p. 113.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 2f8540fc5f1a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Text belonging to one part sat in another
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: minor
- status: open
- locus: question parts
- claim: The transaction cost for part (d) was in part (c).
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: a886e7415f94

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
- locus: part (a)
- claim: A formula was printed as loose characters.
- evidence: The SOA's curated PDFs print it in full.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: eda794818923

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the SOA's document.

## [F-004] The sketch shows the whole credit, not the replicating portfolio
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: major
- status: open
- locus: part (b), answer
- claim: The graph runs from 0.01 to 0.05.
- evidence: Part (a) defines the portfolio as the interest credited above the 1% guarantee, 0.9 × (long call − short call). It pays 0 up to a growth rate of 1.11% and 0.04 from 5.56% on. The graph plots the interest credited, which is 0.01 higher throughout.
- source_rank: 1
- proposed_action: Add a note: the portfolio itself pays 0 to 0.04, turning at (0.0111, 0) and (0.0556, 0.04).
- applied: false
- fingerprint: 5bb75c73d1ac

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; both strikes, both option values, the cost (18.8) and the adjusted volatilities recomputed; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2021, Question 13, PDF pp. 51-53, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2021, Question 13, PDF pp. 108-114, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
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
- checks_run: editor's notes only: the two turning points recomputed
- sources_checked: SOA INV 201 curated past questions, Spring 2021, Question 13, PDF pp. 51-53, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2021, Question 13, PDF pp. 108-114, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
