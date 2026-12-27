---
target: questions/exam-inv-201/inv201-qfiqf-2024f-q12.md
created: 2026-12-23
---

## [F-001] Examiners' overall comment was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:48Z/cb60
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
- run_id: 2026-12-23T22:48Z/cb60
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Text belonging to one part sat in another
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:48Z/cb60
- date: 2026-12-23
- severity: minor
- status: open
- locus: question parts
- claim: The cliquet terms and the expectation given for part (d) were in part (c).
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: a80f0a312f2c

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:48Z/cb60
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] Stray line in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:48Z/cb60
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (e)
- claim: A picture reading "Spring 2025 Exam" was at the end.
- evidence: It is the heading of the next section of the SOA document.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 587600b7eb92

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:48Z/cb60
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the SOA's document.

## [F-004] Cap rate is not rounded
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:48Z/cb60
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (c), answer
- claim: The answer stops at c = 13.8%.
- evidence: The question asks for the nearest whole percent, so the cap is 14%, which part (d) uses.
- source_rank: 1
- proposed_action: Read the final answer as 14%.
- applied: false
- fingerprint: 6993376e326a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:48Z/cb60
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the guarantee rate, both probabilities, the cap rate, the given expectation and the cliquet price recomputed. The reading the SOA cites was not opened; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Fall 2024, Question 12, PDF pp. 78-79, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2024, Question 12, PDF pp. 165-168, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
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
- checks_run: editor's notes only: compared with the cap recomputed in the earlier pass
- sources_checked: SOA INV 201 curated past questions, Fall 2024, Question 12, PDF pp. 78-79, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2024, Question 12, PDF pp. 165-168, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
