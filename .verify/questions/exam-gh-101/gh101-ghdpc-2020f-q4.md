---
target: questions/exam-gh-101/gh101-ghdpc-2020f-q4.md
created: 2026-12-23
---

## [F-001] The comparison table was in pieces
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, answer
- claim: The first row was a picture, the headings were a line of text, and the other rows were split across cells.
- evidence: Solutions PDF, pp. 3-4: the table was cut out of the PDF with its cells out of order.
- source_rank: 1
- proposed_action: The table is whole and is text.
- applied: true
- fingerprint: ac17bb07babb

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The table is whole and is text.

## [F-002] The last rows of the table had come apart
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part c, answer
- claim: "claims" and "Cost Increase 5.0% 4.5%" were loose lines.
- evidence: Solutions PDF, p. 4.
- source_rank: 1
- proposed_action: They are rows of the table.
- applied: true
- fingerprint: 9897812fec03

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: They are rows of the table.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; reworked the four averages and both trends; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 101 curated past questions, GHDP-C, Fall 2020, Q4, p. 4, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf; SOA Exam GH 101 curated past solutions, GHDP-C, Fall 2020, Q4, pp. 3-4, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf; SOA Exam GH 101 curated workbook, tabs LO1 Q1 and LO1 A1, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx
- note: Recomputed and agreed: 148.50, 155.93, 143.50, 149.93 and 0.5%.
