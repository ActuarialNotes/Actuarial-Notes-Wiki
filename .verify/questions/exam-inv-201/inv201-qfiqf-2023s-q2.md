---
target: questions/exam-inv-201/inv201-qfiqf-2023s-q2.md
created: 2026-12-23
---

## [F-001] Examiners' overall comment was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:44Z/481d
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
- run_id: 2026-12-23T22:44Z/481d
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Examiners' comment on part (c) stopped mid sentence
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:44Z/481d
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (c), examiner report
- claim: The end of the comment on part (c) was missing or was left in the answer's picture.
- evidence: The SOA's curated solutions print it in full.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 7b2f94a71a7f

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:44Z/481d
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] Text belonging to one part sat in another
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:44Z/481d
- date: 2026-12-23
- severity: minor
- status: open
- locus: question parts
- claim: The definition of the second asset and measure, for part (b), was in part (a).
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: fba93468e92c

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:44Z/481d
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the SOA's document.

## [F-004] Formula needs α greater than ϑ
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:44Z/481d
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (d), answer
- claim: d1 and d2 divide by (α − ϑ)√T.
- evidence: The volatility of M/A is |α − ϑ|. The question only says ϑ ≠ α, so when α < ϑ the printed formula has the wrong sign.
- source_rank: 1
- proposed_action: Read (α − ϑ) as |α − ϑ|.
- applied: false
- fingerprint: d6d7c24f53da

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:44Z/481d
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the density, both sets of dynamics and the exchange option price rederived; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2023, Question 2, PDF pp. 31-32, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2023, Question 2, PDF pp. 61-66, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:49Z/bd43
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the density, both sets of dynamics and the exchange option price rederived earlier the same day; this pass only straightened quotation marks; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2023, Question 2, PDF pp. 31-32, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2023, Question 2, PDF pp. 61-66, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.

## [C-003] What C-002 covers
- entry_type: comment
- author: agent:validate-v1
- date: 2026-12-23
- note: C-002 only followed a change of curly quotation marks to straight ones. The comparison with the SOA's PDFs and the recomputation were done in the earlier pass the same day, not repeated in C-002.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's notes only: the volatility of the ratio reworked by hand against the SOA's formula
- sources_checked: SOA INV 201 curated past questions, Spring 2023, Question 2, PDF pp. 31-32, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2023, Question 2, PDF pp. 61-66, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
