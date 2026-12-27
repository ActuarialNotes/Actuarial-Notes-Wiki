---
target: questions/exam-inv-201/inv201-qfiqf-2022s-q12.md
created: 2026-12-23
---

## [F-001] Examiners' overall comment was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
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
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Question repeated as its own answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- severity: minor
- status: open
- locus: parts (a) to (c), answers
- claim: The answers began by repeating the question; part (a)'s held nothing else.
- evidence: The SOA's page prints only the question for part (a) (curated solutions, PDF p. 131), so the page now says there is no model solution.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 5d3b665414f3

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] No derivation for part (a)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (a), answer
- claim: The SOA's set prints no working, though the examiners' comment says the derivation was needed.
- evidence: ∂C/∂S = N(d1) + [S N′(d1) − Ke^{−rT}N′(d2)] / (Sσ√T) = N(d1), because the bracket is 0 by the identity given. Differentiating again gives N′(d1)/(Sσ√T).
- source_rank: 1
- proposed_action: Add this derivation as a marked note.
- applied: false
- fingerprint: d4faa309ae4f

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the gamma formula and parity result rederived; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2022, Question 12, PDF pp. 61-62, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2022, Question 12, PDF pp. 131-133, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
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
- checks_run: editor's notes only: the delta and gamma derivation reworked and the gamma checked numerically at one point
- sources_checked: SOA INV 201 curated past questions, Spring 2022, Question 12, PDF pp. 61-62, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2022, Question 12, PDF pp. 131-133, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
