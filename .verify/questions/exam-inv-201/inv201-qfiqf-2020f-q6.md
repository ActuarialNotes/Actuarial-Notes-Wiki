---
target: questions/exam-inv-201/inv201-qfiqf-2020f-q6.md
created: 2026-12-23
---

## [F-001] Text run together or broken
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:39Z/70b3
- date: 2026-12-23
- severity: minor
- status: open
- locus: stem; parts (b), (c) and (d), answers
- claim: Lines had lost their spaces ("1.Noneedtoberebalanced.") and the payoff list ran into the next sentence.
- evidence: The SOA's curated PDFs print it in full.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: dba89b6a6c29

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:39Z/70b3
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Text belonging to one part sat in another
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:39Z/70b3
- date: 2026-12-23
- severity: minor
- status: open
- locus: question parts
- claim: The set-up for part (d) was printed at the end of part (c).
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 0ad6bb7f626d

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:39Z/70b3
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] Slips in the delta hedge
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:39Z/70b3
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (b), answer
- claim: The first line has ∂P(K)/∂S without its factor of 2, and the cash balance subtracts B.
- evidence: A holds two puts, so the term is 2∂P(K)/∂S, as the next line has it. The hedged position is A less delta shares, so the cash is delta × S − A; B was defined as A − S.
- source_rank: 1
- proposed_action: Read the term as 2∂P(K)/∂S and the cash balance as delta × S − A.
- applied: false
- fingerprint: f724ceeb189b

## [F-004] S² missing in part of the derivation
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:39Z/70b3
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (d), answer
- claim: Several lines print ½σ²∂²V/∂S² dt.
- evidence: Itō's lemma gives ½σ²S²∂²V/∂S² dt. The last line, which is the result asked for, has the S².
- source_rank: 1
- proposed_action: Read S² into those lines.
- applied: false
- fingerprint: 86f7093c00b9

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:39Z/70b3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the payoff, both hedges, the pricing equation and the profit equations rederived; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Fall 2020, Question 6, PDF pp. 45-47, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2020, Question 6, PDF pp. 96-101, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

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
- checks_run: editor's notes only: both derivations reworked by hand against the SOA's formula
- sources_checked: SOA INV 201 curated past questions, Fall 2020, Question 6, PDF pp. 45-47, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2020, Question 6, PDF pp. 96-101, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
