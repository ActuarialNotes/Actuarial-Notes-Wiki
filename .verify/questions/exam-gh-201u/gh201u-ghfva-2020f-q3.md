---
target: questions/exam-gh-201u/gh201u-ghfva-2020f-q3.md
created: 2026-12-23
---

## [F-001] The question's data tables were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- severity: major
- status: open
- locus: stem and part (c)
- claim: The parts refer to each company's claim patterns, and the file neither showed them nor said where they are.
- evidence: The SOA's question PDF, p. 5, says 'See accompanying Excel file for data tables used in this question'. They are in the workbook, tab LO1 Q2.
- source_rank: 1
- proposed_action: Link the workbook and name the tab.
- applied: true
- fingerprint: c38207e78db8

## [F-002] The year-end reserve table was one run-on cell
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- severity: major
- status: open
- locus: part (c), answer
- claim: Twelve months of the table were in a single cell.
- evidence: The SOA's solutions PDF, p. 8, prints one row a month under Month, Lag, CF, Cumulative Claims, Ultimate Claims and Reserve.
- source_rank: 1
- proposed_action: Set the table out by row.
- applied: true
- fingerprint: ccdc1708b1c6

## [F-003] A comma is misprinted as a decimal point
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (c), answer
- claim: December's ultimate claims are written as $6.323.
- evidence: The solutions PDF prints $6.323 twice; its own table has $6,323, and $1,800 / 28.5% gives that.
- source_rank: 1
- proposed_action: None needed; the table has the right figure.
- applied: false
- fingerprint: f935151664c8

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The stem now links the workbook and its tab.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The table has a row for each month again.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. The eleven completion factors, the twelve reserves and their total of 8,529 recomputed in code from the workbook's data.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 5-6, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 5-8, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tab LO1 Q2, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.
