---
target: questions/exam-inv-201/inv201-qfiqf-2023s-q10.md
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

## [F-002] Text belonging to one part sat in another
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- severity: minor
- status: open
- locus: question parts
- claim: Lead-ins of parts (b) to (e), including the scenario tree and two result tables, were each in the part before.
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: ba65c2de7f1a

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] Product table had rows run together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- severity: major
- status: open
- locus: stem, product table
- claim: "Guaranteed Term" was matched with "100% deposit 2 Years", and the current price of 100 was filed under the guarantee.
- evidence: SOA curated questions, PDF pp. 66-67: Guaranteed 100% deposit; Term 2 Years; Reference Equity, Current Price 100.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 36d189f4da90

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the SOA's document.

## [F-004] Top of the scenario tree cut off
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (b), picture
- claim: The picture cut the tree's frame and title.
- evidence: SOA curated questions, PDF p. 68.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: b7779d5c5bb9

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Corrected from the SOA's document.

## [F-005] Vega of the asset transfer program is wrong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- severity: major
- status: open
- locus: part (d)(i), answer
- claim: Vega = (10.35 − 4.38)/(40% − 10%) is printed as 20.23.
- evidence: 5.97 / 0.30 = 19.90. The ranking of the three strategies does not change.
- source_rank: 1
- proposed_action: Add a note: the vega is 19.90.
- applied: false
- fingerprint: 6595888110dc

## [F-006] Cash printed two ways
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (b), answer
- claim: Cash is 14.84 in one line and 14.87 in the next two.
- evidence: 0.1813 × 81.87 = 14.84. The cost of 29.86 is unaffected.
- source_rank: 1
- proposed_action: Read 14.87 as 14.84.
- applied: false
- fingerprint: 534543e5d9ad

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the risk-neutral probabilities, the three guarantee costs and the three vegas recomputed; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2023, Question 10, PDF pp. 66-69, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2023, Question 10, PDF pp. 138-146, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-005
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's notes only: the 19.90 recomputed
- sources_checked: SOA INV 201 curated past questions, Spring 2023, Question 10, PDF pp. 66-69, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2023, Question 10, PDF pp. 138-146, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
