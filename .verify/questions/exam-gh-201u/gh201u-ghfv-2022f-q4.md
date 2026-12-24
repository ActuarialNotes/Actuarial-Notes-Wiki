---
target: questions/exam-gh-201u/gh201u-ghfv-2022f-q4.md
created: 2026-12-23
---

## [F-001] The implied loss ratio table was scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (d), answer
- claim: Dates and PMPMs shared a cell and the Loss Ratio heading was split.
- evidence: The solutions PDF, p. 32, prints a date, a PMPM and a loss ratio in each row.
- source_rank: 1
- proposed_action: Set the table out again.
- applied: true
- fingerprint: b70cf1470087

## [F-002] The answer misstates which months it left out
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (c), answer
- claim: It says data before August 2020 is not used.
- evidence: The averages in the same table use June and July 2020, and the workbook's tab LO1 A10 does too.
- source_rank: 1
- proposed_action: None needed.
- applied: false
- fingerprint: c28855357da6

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Lag factors, the reserve of 349, the PMPMs and the loss ratios recomputed in code from the workbook.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 24-27, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 30-33, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO1 Q10 and LO1 A10, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.
