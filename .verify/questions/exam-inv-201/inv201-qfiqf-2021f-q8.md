---
target: questions/exam-inv-201/inv201-qfiqf-2021f-q8.md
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
- claim: The T-bill sentence of part (d) and the parameters of part (e) were each in the part before.
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: f609dab767de

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] Bond prices and yields use a wrong long-run rate
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- severity: major
- status: open
- locus: parts (e) and (f), answers
- claim: R is given as b − σλ/a − σ²/a², and the 30-year prices as 0.254079, 0.208879 and 0.171034.
- evidence: The Vasicek long-run yield is R = b − σλ/a − σ²/(2a²). It gives prices of 0.2425, 0.1993 and 0.1632 and 30-year yields of 4.72%, 5.38% and 6.04%. The yield curves drawn in part (f) follow the correct formula, not the table.
- source_rank: 1
- proposed_action: Add a note with R = b − σλ/a − σ²/(2a²) and the corrected prices and yields.
- applied: false
- fingerprint: 078b5c2c3547

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the bond equation rederived and all bond prices and yields recomputed; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Fall 2021, Question 8, PDF pp. 26-28, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2021, Question 8, PDF pp. 48-53, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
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
- checks_run: editor's notes only: R, the three prices and the yields at 1, 5, 10 and 30 years recomputed; the note in part (f) rewritten, since the whole table is off and only the chart is right
- sources_checked: SOA INV 201 curated past questions, Fall 2021, Question 8, PDF pp. 26-28, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2021, Question 8, PDF pp. 48-53, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
