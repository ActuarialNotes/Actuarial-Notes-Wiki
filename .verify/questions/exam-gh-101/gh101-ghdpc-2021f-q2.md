---
target: questions/exam-gh-101/gh101-ghdpc-2021f-q2.md
created: 2026-12-23
---

## [F-001] Table headings were scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, question
- claim: The heading was four rows, with "Cost Per Service" under "Utilization per".
- evidence: Questions PDF, p. 18.
- source_rank: 1
- proposed_action: Each column has one heading.
- applied: true
- fingerprint: 14e01f5c67b1

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Each column has one heading.

## [F-002] The four results were buried in their formulas
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, answer
- claim: Each row put the name, the figure and two halves of a formula in one cell.
- evidence: Solutions PDF, p. 22.
- source_rank: 1
- proposed_action: Name, figure and formula have their own columns.
- applied: true
- fingerprint: 4117c5682ff7

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Name, figure and formula have their own columns.

## [F-003] One of the two formulas for the core cost trend is wrong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, answer, Core Cost Trend
- claim: The first formula divides by sum(D) and sum(B), the cost columns.
- evidence: It should divide by the utilization columns, sum(C) and sum(A). As printed it gives 5.54%; corrected, it gives the stated 7.45%, as the second formula does (solutions PDF, p. 22).
- source_rank: 1
- proposed_action: Read sum(C) and sum(A).
- applied: false
- fingerprint: 2d10a3ad7d6e

## [F-004] A decimal is misplaced
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, answer, Allowed Trend
- claim: The formula starts "(1+0.745)".
- evidence: It should be (1+0.0745), which gives the stated 10.9% (solutions PDF, p. 23).
- source_rank: 1
- proposed_action: Read 0.0745.
- applied: false
- fingerprint: fa2ac0204622

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; reworked all weights, the four trend components, the workday effect and both projections; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 101 curated past questions, GHDP-C, Fall 2021, Q2, pp. 18-20, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf; SOA Exam GH 101 curated past solutions, GHDP-C, Fall 2021, Q2, pp. 21-25, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf; SOA Exam GH 101 curated workbook, tabs LO2 Q5 and LO2 A5, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx
- note: Recomputed and agreed: 4.50%, 2.87%, -0.05%, 7.45%, 10.9%, 11.44% and 11.7%. 2 points in the SOA's own text are noted as open.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:03Z/b6d6
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: An editor's note under the working gives the correction. The SOA's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:03Z/b6d6
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: only the editor's notes changed since the last check; each note's placement and wording read against the working it corrects; reworked both formulas for the core cost trend in part b
- sources_checked: SOA Exam GH 101 curated past questions, GHDP-C, Fall 2021, Q2, pp. 18-20, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf; SOA Exam GH 101 curated past solutions, GHDP-C, Fall 2021, Q2, pp. 21-25, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf; SOA Exam GH 101 curated workbook, tabs LO2 Q5 and LO2 A5, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx
- note: The editor's note is right and sits under the working it corrects.
