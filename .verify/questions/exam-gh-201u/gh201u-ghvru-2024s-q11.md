---
target: questions/exam-gh-201u/gh201u-ghvru-2024s-q11.md
created: 2026-12-23
---

## [F-001] Three calculated answers were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:26Z/a3b4
- date: 2026-12-23
- severity: major
- status: open
- locus: parts (b), (c) and (d), answers
- claim: Each part had only a link to the workbook.
- evidence: The workbook, tab LO4 A12, gives the subsidy and net premium of every plan.
- source_rank: 1
- proposed_action: Copy the working and results from the workbook.
- applied: true
- fingerprint: c09f643ec318

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:26Z/a3b4
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The three parts show the SOA's tables.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:26Z/a3b4
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Every benchmark, subsidy and net premium in (b), (c) and (d) recomputed.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 135-137, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 195-196, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO4 Q12 and A12, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.
