---
target: questions/exam-inv-201/inv201-qfiqf-2023f-q9.md
created: 2026-12-23
---

## [F-001] Examiners' overall comment was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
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
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Text belonging to one part sat in another
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- severity: minor
- status: open
- locus: question parts
- claim: Lead-ins of parts (b) and (c) were each in the part before.
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: a6128e3b757b

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] Table and points
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- severity: minor
- status: open
- locus: parts (a) and (b)
- claim: The table to fill in had become loose lines, and part (b) was worth 2 points.
- evidence: SOA curated questions, PDF p. 74: a four-row table; part (b) is (i) 2 points and (ii) 1 point.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 87912d0d365b

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the SOA's document.

## [F-004] Hedge is sized for 10,000 options, not 5,810
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- severity: major
- status: open
- locus: parts (b) and (c), answers
- claim: Total vega is 204,884.5 and the hedge is 5,298.7 European calls and 2,356.1 shares, all from 1,000,000/100 options.
- evidence: Part (a) finds that 5,810.4 Asian options are bought, a participation rate of 0.581. With those the total vega is 119,046 and the hedge is 3,078.8 calls and 1,369.0 shares.
- source_rank: 1
- proposed_action: Add a note with the figures for 5,810.4 options.
- applied: false
- fingerprint: 9826f4633017

## [F-005] The two hedge trades have opposite signs
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- severity: major
- status: open
- locus: part (c), answer
- claim: The answer buys European calls and sells shares.
- evidence: Against Asian options the company holds, both are sold. Against ones it has written, both are bought. Buying calls while selling shares leaves the delta unhedged.
- source_rank: 1
- proposed_action: Add a note giving both cases.
- applied: false
- fingerprint: 9a886a754a4d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:46Z/13e9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the risk budget, option price, participation rate, vega, delta and hedge recomputed; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Fall 2023, Question 9, PDF pp. 73-75, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2023, Question 9, PDF pp. 152-157, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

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
- checks_run: editor's notes only: the vega, 3,078.8 calls and 1,369.0 shares recomputed, and the direction of both trades reasoned through for options held and options written
- sources_checked: SOA INV 201 curated past questions, Fall 2023, Question 9, PDF pp. 73-75, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2023, Question 9, PDF pp. 152-157, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
