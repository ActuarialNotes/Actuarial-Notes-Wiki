---
target: questions/exam-gh-101/gh101-ghdpa-2021f-q7.md
created: 2026-12-23
---

## [F-001] The table of plan data was a picture
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, question
- claim: The seven rows of data were an image.
- evidence: Questions PDF, p. 65, prints them as text.
- source_rank: 1
- proposed_action: The table is text.
- applied: true
- fingerprint: 9f1542249d44

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The table is text.

## [F-002] Both answer tables had collapsed into one cell
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: major
- status: open
- locus: Parts b and c, answers
- claim: Eight row labels were in one cell and 24 figures in the next.
- evidence: Solutions PDF, pp. 88-89: the table was cut out of the PDF with its cells out of order.
- source_rank: 1
- proposed_action: Every figure is in its row and column.
- applied: true
- fingerprint: 4537574e50ec

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Every figure is in its row and column.

## [F-003] Notes shared a cell with the figures
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part f, answer
- claim: "-$1,646 Benchmark-Actual" was one cell.
- evidence: SOA curated workbook, tab LO3 A4, cells I38 to K43.
- source_rank: 1
- proposed_action: The notes have their own column.
- applied: true
- fingerprint: e6b779bc0227

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: The notes have their own column.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; reworked both weighted costs and the shared loss; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 101 curated past questions, GHDP-A, Fall 2021, Q7, pp. 65-66, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf; SOA Exam GH 101 curated past solutions, GHDP-A, Fall 2021, Q7, pp. 88-90, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf; SOA Exam GH 101 curated workbook, tabs LO3 Q4 and LO3 A4, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx
- note: Recomputed and agreed: 10,100, 11,746 and -823.
