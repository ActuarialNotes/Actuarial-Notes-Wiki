---
target: questions/exam-gh-201u/gh201u-ghfva-2021f-q5.md
created: 2026-12-23
---

## [F-001] The question's data were said to be unavailable
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- severity: major
- status: open
- locus: stem
- claim: The file said the SOA had taken the case study off its site.
- evidence: The SOA's workbook has the claims triangle and enrollment for this question, tab LO1 Q7 Data.
- source_rank: 1
- proposed_action: Link the workbook and name the tab.
- applied: true
- fingerprint: d669c1589c6c

## [F-002] The first rows of two tables were in their headings
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- severity: minor
- status: open
- locus: parts (a) and (b), answers
- claim: August and September of Year 3 were merged into the column headings.
- evidence: The solutions PDF, pp. 21-22, prints them as the first two rows.
- source_rank: 1
- proposed_action: Move them back into rows.
- applied: true
- fingerprint: 82251686936f

## [F-003] A month is misprinted
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (a), answer
- claim: The last reserve line is labelled Aug-Year 4.
- evidence: It uses September's projected and paid claims, so it is the September reserve of $2,536,843.
- source_rank: 1
- proposed_action: None needed.
- applied: false
- fingerprint: bc227f056530

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The stem links the workbook and its tab.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Every ultimate, the total reserve of $4,541,734, the run-out reserve of $3,293,949 and the difference recomputed in code.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 18-19, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 21-22, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tab LO1 Q7 Data, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.
