---
target: questions/exam-gh-201u/gh201u-ghvru-2023f-q2.md
created: 2026-12-23
---

## [F-001] A sentence ran into the last bullet
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (c), question
- claim: The sentence about the Excel data was part of the last assumption.
- evidence: The SOA's question PDF prints it as a paragraph of its own.
- source_rank: 1
- proposed_action: Move it to its own line.
- applied: true
- fingerprint: a8c620421926

## [F-002] A sign is reversed in a definition
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (c), answer, inpatient incentive
- claim: The answer defines Balance = Claims – Target.
- evidence: The SOA's own table on p. 43 has target less claims: $500,000 – $450,000 = $50,000 for Group C.
- source_rank: 1
- proposed_action: None needed; the table is right.
- applied: false
- fingerprint: 094a42591425

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Every cell of the incentive, withhold and experience refund tables recomputed in code from the workbook's data; tables read on the page image.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 32-34, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 43-47, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO1 Q13 and A13, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.
