---
target: questions/exam-gh-201u/gh201u-ghfvc-2021f-q4.md
created: 2026-12-23
---

## [F-001] The paid claims table had lost its headings
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- severity: major
- status: open
- locus: part (b), question
- claim: Six of the seven month headings were in one cell, so the columns couldn't be read.
- evidence: The workbook, tab LO2 Q6, heads the columns Within Service Month and 1 to 6 Months After Service Month.
- source_rank: 1
- proposed_action: Restore a heading for each column.
- applied: true
- fingerprint: d6e0bb955dd9

## [F-002] Show your work was under the wrong part
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- severity: nit
- status: open
- locus: parts (b) and (c), questions
- claim: Part (c) opened with the instruction that ends part (b).
- evidence: The SOA's question PDF prints it under part (b).
- source_rank: 1
- proposed_action: Move it.
- applied: true
- fingerprint: c5184091f1ea

## [F-003] A total is labelled paid claims
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (b), answer, second quarter
- claim: The $4,140 is labelled Q2 paid claims.
- evidence: It is $3,700 of paid claims plus the $440 change in reserve, so it is claims expense, as in the other quarters. The solutions PDF prints paid claims.
- source_rank: 1
- proposed_action: None needed; it is the SOA's misprint.
- applied: false
- fingerprint: 161e53a61935

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Each column has its heading.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. The payment triangle and all eight quarterly claims expenses recomputed in code.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 59-61, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 81-84, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO2 Q6 and A6, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.
