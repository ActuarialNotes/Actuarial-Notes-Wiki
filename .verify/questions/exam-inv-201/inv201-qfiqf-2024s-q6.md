---
target: questions/exam-inv-201/inv201-qfiqf-2024s-q6.md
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
- claim: The lead-ins on the real-world and risk-neutral models, for parts (b) and (d), were in parts (a) and (c).
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: f8a005227094

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] R code and output are not printed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- severity: major
- status: open
- locus: stem
- claim: The stem says the R code and output are attached at the end of the question.
- evidence: SOA curated questions, PDF pp. 39-40, end at part (e) with nothing attached, so parts (b), (d) and (e) cannot be worked from the question alone. The estimates needed appear only in the answers.
- source_rank: 1
- proposed_action: Add a note giving the estimates: α* = 0.0001815, β* = 0.9964045, σ* = 0.001300116; standard errors 0.031458 and 0.001385; t-values 15.49 and 50.90.
- applied: false
- fingerprint: de7baaf1a570

## [F-004] Likelihood is maximized, not minimized
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (a), answer
- claim: "Minimizing likelihood function is equivalent to regressing".
- evidence: Estimates maximize the likelihood, which for normal errors is the same as minimizing the squared errors of the regression.
- source_rank: 1
- proposed_action: Read as "Maximizing".
- applied: false
- fingerprint: ec8a76df1cdf

## [F-005] Bill term does not match
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (a), answer
- claim: The answer speaks of 3-month rates.
- evidence: The question gives one-month yields.
- source_rank: 1
- proposed_action: Read as one-month.
- applied: false
- fingerprint: 1516741cbe31

## [F-006] Fit is overstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (e), answer
- claim: "both p-values are close to zero so model is perfect".
- evidence: Small p-values show that the parameters differ from zero. They do not show that the model fits well.
- source_rank: 1
- proposed_action: Add a note.
- applied: false
- fingerprint: c6522652d0bd

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the parameters of both models recomputed from the estimates printed in the answer. The R output itself is not in the SOA's document, so those estimates could not be checked; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2024, Question 6, PDF pp. 39-40, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2024, Question 6, PDF pp. 86-88, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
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
- checks_run: editor's notes only: the estimates compared with the answers and the part (d) products recomputed; they are enough to work parts (b), (d) and (e). The SOA's R output itself is still unavailable
- sources_checked: SOA INV 201 curated past questions, Spring 2024, Question 6, PDF pp. 39-40, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2024, Question 6, PDF pp. 86-88, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
