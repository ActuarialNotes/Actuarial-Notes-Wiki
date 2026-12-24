---
target: questions/exam-inv-201/inv201-qfiqf-2024s-q1.md
created: 2026-12-23
---

## [F-001] Examiners' overall comment was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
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
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Text belonging to one part sat in another
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- severity: minor
- status: open
- locus: question parts
- claim: The derivative that part (e) prices was described at the end of part (d).
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 1f5f4ea42a47

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] End points allow arbitrage
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (a), answer
- claim: The range is given as −0.4 ≤ r ≤ 0.2.
- evidence: At r = 0.2 the security never beats the risk-free return and sometimes falls short, so shorting it is an arbitrage; r = −0.4 is the reverse. The range is −0.4 < r < 0.2.
- source_rank: 1
- proposed_action: Read both signs as strict.
- applied: false
- fingerprint: 8ca699e6281a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the rate range, state prices, call price and replicating portfolio recomputed; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2024, Question 1, PDF p. 37, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2024, Question 1, PDF pp. 80-83, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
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
- checks_run: editor's notes only: both end points reasoned through
- sources_checked: SOA INV 201 curated past questions, Spring 2024, Question 1, PDF p. 37, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2024, Question 1, PDF pp. 80-83, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
