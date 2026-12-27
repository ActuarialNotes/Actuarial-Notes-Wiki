---
target: questions/exam-inv-201/inv201-qfiqf-2022s-q11.md
created: 2026-12-23
---

## [F-001] Text belonging to one part sat in another
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- severity: minor
- status: open
- locus: question parts
- claim: Lead-ins for parts (c) and (d) were each in the part before.
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 2049c9a28f58

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Answer charts do not match the answer text
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (c), answer
- claim: The second chart is titled "Strategy 2", and both histograms are centred near 0.
- evidence: Part (c) asks for Strategies 1 and 3, and the text under the charts says transaction costs shift both means below 0.
- source_rank: 1
- proposed_action: Add a note: the second chart is Strategy 3, and both should sit left of 0, Strategy 1 further left.
- applied: false
- fingerprint: 9045f75a947d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/e43a
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; nothing numerical to recompute; the reasoning on each figure checked against the strategies given. Derman and Miller, The Volatility Smile, which the SOA cites, was not opened; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2022, Question 11, PDF pp. 59-61, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2022, Question 11, PDF pp. 129-131, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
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
- checks_run: editor's notes only: compared with the text of the answer
- sources_checked: SOA INV 201 curated past questions, Spring 2022, Question 11, PDF pp. 59-61, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2022, Question 11, PDF pp. 129-131, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
