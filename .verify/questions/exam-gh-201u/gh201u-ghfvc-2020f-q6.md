---
target: questions/exam-gh-201u/gh201u-ghfvc-2020f-q6.md
created: 2026-12-23
---

## [F-001] The paid claims table was one column out
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/c995
- date: 2026-12-23
- severity: major
- status: open
- locus: part (c), question
- claim: Oct-18 and prior shared a cell with its first amount, the November 2018 row began under October, and Paid Month was part of the May heading.
- evidence: The SOA's workbook, tab LO2 Q2, gives each incurred month's payments by paid month, from Oct-18 to Dec-19.
- source_rank: 1
- proposed_action: Rebuild the table from the workbook, keeping the totals the PDF prints.
- applied: true
- fingerprint: 42202acfcf9e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/c995
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Each payment sits under its own month again.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/c995
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. The $160.1, $11.3 and $173.1 million recomputed in code from the monthly payments.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 49-50, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 67-69, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO2 Q2 and A2, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.
