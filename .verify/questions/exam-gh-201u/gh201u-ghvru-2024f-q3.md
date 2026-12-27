---
target: questions/exam-gh-201u/gh201u-ghvru-2024f-q3.md
created: 2026-12-23
---

## [F-001] The calculated answers were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:12Z/a2d8
- date: 2026-12-23
- severity: major
- status: open
- locus: parts (b) and (d), answers
- claim: Each answer was one row of input data: the loss ratio for (b) and the enrollment share for (d).
- evidence: The workbook, tab LO2 A19, gives net profit margins of 3.51% and 3.85%, returns on assets of 9.12% and 9.11% and on equity of 17.15% and 16.07%, and the impact of each initiative.
- source_rank: 1
- proposed_action: Copy the working and results from the workbook.
- applied: true
- fingerprint: cdaab2bc0591

## [F-002] A table heading was split over three rows
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:12Z/a2d8
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (a), question and answer
- claim: The heading of the second column ran into the first two rows.
- evidence: The SOA's question PDF prints Type(s) of financial statement(s) typically reviewed as one heading.
- source_rank: 1
- proposed_action: Join it.
- applied: true
- fingerprint: 53d75a7a274c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:12Z/a2d8
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Both parts show the SOA's working and results.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:12Z/a2d8
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:12Z/a2d8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. All six metrics and the four impacts recomputed in code from the workbook's data.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 83-84, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 119-121, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO2 Q19, Q19 Data and A19, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.
