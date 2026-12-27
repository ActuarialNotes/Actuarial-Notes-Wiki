---
target: questions/exam-cp-311/cp311-cfesdm-2022s-q3.md
created: 2026-12-23
---

## [F-001] Parts h and i, the tables and the chart were not converted correctly
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: major
- status: open
- locus: Parts e to i; points
- claim: Parts h and i were run together, two tables were scrambled, the return chart was missing and the points read 20.
- evidence: The SOA paper prints separate parts h and i and a total of 23 points. The tables and parts were rebuilt from the print and the chart was taken from the solutions file.
- source_rank: 1
- proposed_action: Copied from the SOA document.
- applied: true
- fingerprint: f80d396b4b21

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file from the source named in the evidence.

## [F-002] Two lines of the variance working are wrong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part c, answer
- claim: The working shows "x 9" with U squared, and subtracts 99 squared.
- evidence: U squared already holds the 9, and the mean is 107.25. The last lines use the right figures, and 4,021.25 and 63.41 are correct.
- source_rank: 1
- proposed_action: Add a marked note giving the right figure. The published words stay.
- applied: false
- fingerprint: f6bf35e2861f

## [F-003] The example reads the last random number the wrong way
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part e, answer
- claim: The example says a random number of 0.60 gives U = 1.
- evidence: U is 1 with probability 0.2 and 3 with probability 0.8. The example then uses 3 in its product, and so does the table for similar numbers. The IRR of 6.81% is right.
- source_rank: 1
- proposed_action: Add a marked note giving the right figure. The published words stay.
- applied: false
- fingerprint: 2f01dc71b48f

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, parts, points and answers compared with the print; calculations done again in code; tags and syllabus fit checked
- sources_checked: SOA, CP 311 Curated Past Exam Questions, p. 52, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf; SOA, CP 311 Curated Past Exam Solutions, pp. 87-92 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf; SOA, CP 311 curated past exam workbook, tabs S22 Q3(c) and S22 Q3(e), sha256:971627d931c22476a8f4262e3e7c1327f355c87ce5861b4bf84dcf955a975aa2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx
