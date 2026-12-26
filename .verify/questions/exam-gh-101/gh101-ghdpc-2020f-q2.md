---
target: questions/exam-gh-101/gh101-ghdpc-2020f-q2.md
created: 2026-12-23
---

## [F-001] Row labels were out of place
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, question, Exhibit 2
- claim: "Average Wholesale Price", "Discounts" and "Dispensing Fees" stood between or beside the wrong rows.
- evidence: Questions PDF, p. 11.
- source_rank: 1
- proposed_action: Every row names its item.
- applied: true
- fingerprint: 25f492dd6664

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Every row names its item.

## [F-002] Two points ran together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, answer
- claim: "Integrated Plans" began in the middle of a line.
- evidence: Solutions PDF, p. 11.
- source_rank: 1
- proposed_action: It starts its own line.
- applied: true
- fingerprint: 2d4418d7f79a

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: It starts its own line.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; reworked both plan liabilities and the rebate; read the copays off Exhibit 1; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 101 curated past questions, GHDP-C, Fall 2020, Q2, pp. 10-11, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf; SOA Exam GH 101 curated past solutions, GHDP-C, Fall 2020, Q2, pp. 11-12, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf; SOA Exam GH 101 curated workbook, tabs LO2 Q1 and LO2 A1, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx
- note: Recomputed and agreed: 1.75 and 23.
