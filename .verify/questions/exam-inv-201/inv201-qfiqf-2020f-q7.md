---
target: questions/exam-inv-201/inv201-qfiqf-2020f-q7.md
created: 2026-12-23
---

## [F-001] Examiners' comment on part (b) was in the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:39Z/70b3
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (b)
- claim: The answer began with the question again and the comment.
- evidence: SOA curated solutions, PDF pp. 14-15.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 26cbde2881e8

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:39Z/70b3
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Part (e) uses prices that disagree with part (d)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:39Z/70b3
- date: 2026-12-23
- severity: major
- status: open
- locus: part (e), answer
- claim: The answer quotes a call bought at $5.80, a call sold at $6.50 and $0.70 received.
- evidence: Part (d) of the same answer prices them at 7.49 and 7.93, which recomputing with the 3% rate confirms (7.485 and 7.926), so $0.44 is received. The conclusion, an arbitrage, stands.
- source_rank: 1
- proposed_action: Add a note: the figures should be $7.49, $7.93 and $0.44.
- applied: false
- fingerprint: d2b65314af0b

## [F-003] "5 delta" should be 5% out of the money
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:39Z/70b3
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (c), answer
- claim: The answer says the annuity is short a call "at 5 delta".
- evidence: The cap is 5%, so the strike is 105% of the index, as the next sentence says. A 5-delta call is a different option.
- source_rank: 1
- proposed_action: Read it as a strike of 105%.
- applied: false
- fingerprint: 73c904308d11

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:39Z/70b3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; both option prices recomputed; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Fall 2020, Question 7, PDF pp. 9-11, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2020, Question 7, PDF pp. 13-16, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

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
- checks_run: editor's notes only: the 0.44 difference recomputed; the prices of 7.49 and 7.93 compared with the earlier pass, not recomputed
- sources_checked: SOA INV 201 curated past questions, Fall 2020, Question 7, PDF pp. 9-11, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2020, Question 7, PDF pp. 13-16, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
