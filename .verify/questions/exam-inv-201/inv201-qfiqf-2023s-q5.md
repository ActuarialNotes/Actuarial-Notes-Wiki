---
target: questions/exam-inv-201/inv201-qfiqf-2023s-q5.md
created: 2026-12-23
---

## [F-001] Examiners' overall comment was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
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
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] The forward rate given does not fit the curve given
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- severity: major
- status: open
- locus: part (d)
- claim: The question gives f(0,1.25) = 0.036068, and the answer is −1.9%.
- evidence: The fitted curve of the stem gives f(0,1.25) = 0.0857, by the formula found in part (b). The answer itself uses the fitted f(0,1) = 0.0581. With 0.0857 the expected rate is 3.06%, not −1.9%.
- source_rank: 1
- proposed_action: Add a note: −1.9% follows from the figure given, which conflicts with the curve; the consistent answer is 3.06%.
- applied: false
- fingerprint: 7deb2c70f01c

## [F-003] The forward rate is already a decimal
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (c), answer
- claim: The text says f(0,T) is in percentage points and must be converted.
- evidence: The coefficients are decimals (0.0109 is 1.09%), and the working uses them unchanged.
- source_rank: 1
- proposed_action: Ignore the sentence on converting.
- applied: false
- fingerprint: e7827866b99d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the forward curve, θ_t and the conditional expectation recomputed; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2023, Question 5, PDF pp. 33-34, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2023, Question 5, PDF pp. 69-71, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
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
- checks_run: editor's notes only: compared with the figures recomputed in the earlier pass
- sources_checked: SOA INV 201 curated past questions, Spring 2023, Question 5, PDF pp. 33-34, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2023, Question 5, PDF pp. 69-71, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
