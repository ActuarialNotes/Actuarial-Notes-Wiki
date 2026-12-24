---
target: questions/exam-gh-201u/gh201u-ghvru-2023s-q1.md
created: 2026-12-23
---

## [F-001] Headings ran into the sentences before them
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (a) and part (b)(i), answers
- claim: Six headings, such as Lag method and Tabular method, were stuck to the end of the previous description.
- evidence: The SOA's solutions PDF, pp. 33 and 34, prints each as its own heading row.
- source_rank: 1
- proposed_action: Give each its own line.
- applied: true
- fingerprint: 75287aee8295

## [F-002] The table's month heading was spread over the rows
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (c), answer, incurred claims table
- claim: The words Incurral and months sat beside March and April.
- evidence: The solutions PDF prints Incurral months once, as the row heading.
- source_rank: 1
- proposed_action: Make it a column heading.
- applied: true
- fingerprint: 28693f1f7bd7

## [F-003] January is labelled with the wrong year
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (e), answer, second and third tables
- claim: The row with 1,147 paid is labelled Jan 20X1.
- evidence: The rows around it are 20X2, and the workbook, tab LO1 A11, has 1,147 paid for January 20X2. The solutions PDF prints 20X1.
- source_rank: 1
- proposed_action: None needed; it is the SOA's misprint.
- applied: false
- fingerprint: 04a0e4317fb9

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the source.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Development and completion factors, the 7,376 of incurred claims, the 74% loss ratio and the 2,031 reserve recomputed in code.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 28-29, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 34-38, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO1 Q11 and A11, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.
