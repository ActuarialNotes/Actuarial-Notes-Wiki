---
target: questions/exam-gh-201u/gh201u-ghfvc-2021s-q5.md
created: 2026-12-23
---

## [F-001] The tables in three answers were broken
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:26Z/a3b4
- date: 2026-12-23
- severity: major
- status: open
- locus: parts (c), (d) and (e), answers
- claim: Headings were scattered through the text, and the enrollment and cost columns had no labels.
- evidence: The SOA's solutions PDF, pp. 187 to 189, prints one table for each case with five headed columns.
- source_rank: 1
- proposed_action: Rebuild the tables from the PDF.
- applied: true
- fingerprint: 990702417044

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:26Z/a3b4
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Each table has its headings, and no figure changed.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:26Z/a3b4
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. The $208.63 and $236.51 costs, the $1,419,060 total and the four composite rates recomputed in code.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 130-131, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 186-189, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO4 Q9 and A9, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.
