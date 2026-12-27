---
target: questions/exam-gh-101/gh101-ghdpa-2020f-q1.md
created: 2026-12-23
---

## [F-001] The answer table was scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, answer
- claim: "Insurer", "A" and "B" were rows of their own between the figures, and the weighted averages were half in a table.
- evidence: Solutions PDF, p. 80: the table was cut out of the PDF with its cells out of order.
- source_rank: 1
- proposed_action: Each figure is beside its insurer and its label.
- applied: true
- fingerprint: 42d6be83ed2c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Each figure is beside its insurer and its label.

## [F-002] A table heading joined two insurers and their columns
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, question
- claim: Only the first column of each insurer named it.
- evidence: Questions PDF, p. 59.
- source_rank: 1
- proposed_action: Every column names its insurer.
- applied: true
- fingerprint: 71120f56669c

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Every column names its insurer.

## [F-003] A paragraph of the SOA's comments was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part a, examiner's report
- claim: The comment on the scope of the chapter was left out.
- evidence: Solutions PDF, p. 79, "Additional Comments on Question".
- source_rank: 1
- proposed_action: The paragraph is back.
- applied: true
- fingerprint: ec948a2656e7

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: The paragraph is back.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; reworked all six normalized claims, the three averages and both relativities; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 101 curated past questions, GHDP-A, Fall 2020, Q1, p. 59, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf; SOA Exam GH 101 curated past solutions, GHDP-A, Fall 2020, Q1, pp. 79-81, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf; SOA Exam GH 101 curated workbook, tabs LO3 Q1 and LO3 A1, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx
- note: Recomputed and agreed: 1.007 and 0.986.
