---
target: questions/exam-inv-201/inv201-qfiqf-2021f-q12.md
created: 2026-12-23
---

## [F-001] Text belonging to one part sat in another
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- severity: minor
- status: open
- locus: question parts
- claim: The lead-ins of parts (c) and (d), including the coworker's three expectations, were each in the part before.
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 79f3228484a4

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Merged cells lost in the table of Greeks
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (b), answer
- claim: Vega and Theta had blank cells.
- evidence: SOA curated solutions, PDF p. 119: "change in option price with relatively small changes in" spans the three rows.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 09da2c4396a9

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] Table for the 50 strike does not match its volatility
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- severity: major
- status: open
- locus: part (e)
- claim: After the fall to 80, the 50 strike has volatility 27.7% with N(d1) = 0.86590 and N(d2) = 0.61503. The answer gains 20.502.
- evidence: At 27.7%, d1 = 1.23 and d2 = 0.61 as printed, so N(d1) = 0.8906 and N(d2) = 0.7293. The put is then worth 3.50, not 6.69, and the gain is 10.91. The printed N values belong to a volatility near 36.4%.
- source_rank: 1
- proposed_action: Add a note: with the printed volatility the gain is 10.91.
- applied: false
- fingerprint: be832e0d2813

## [F-004] Delta of option E tends to 2, not 1
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- severity: major
- status: open
- locus: part (b)(ii), answer
- claim: The last lines say delta is below 1 between 100 and 150 and grades to 1 outside.
- evidence: Option E with m = 2 is 2 calls less 2 puts, so its delta tends to 2 at both ends. The chart above those lines runs from about 1.3 to 2.
- source_rank: 1
- proposed_action: Add a note: the delta tends to 2 on both sides.
- applied: false
- fingerprint: afd2620993da

## [F-005] 100 printed for 80
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (e), answer
- claim: The put struck at 50 is written with 100 × 0.1341.
- evidence: The stock price is 80; 80 × 0.1341 gives the 6.6901 printed.
- source_rank: 1
- proposed_action: Read 100 as 80.
- applied: false
- fingerprint: 309d231262f8

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/e8ee
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; every figure in both tables, the vegas, m and the option values recomputed; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Fall 2021, Question 12, PDF pp. 54-58, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2021, Question 12, PDF pp. 116-125, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: The tags Butterfly Spread and Equity Risk fit: the answer builds a butterfly and hedges equity risk.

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
- checks_run: editor's notes only: the N(d) values, the put of 3.50 and the gain recomputed: 10.93 with the other prices as printed, so "about 10.9" is right; the delta limits checked against the chart
- sources_checked: SOA INV 201 curated past questions, Fall 2021, Question 12, PDF pp. 54-58, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2021, Question 12, PDF pp. 116-125, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
