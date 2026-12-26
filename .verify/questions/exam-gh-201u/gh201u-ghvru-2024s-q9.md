---
target: questions/exam-gh-201u/gh201u-ghvru-2024s-q9.md
created: 2026-12-23
---

## [F-001] Member C's COBRA coverage starts a month late
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- severity: major
- status: open
- locus: part (d), answer, member C
- claim: The answer covers member C for 11 months of 20X2 and 7 of 20X3, counting from the election date of February 1.
- evidence: 29 U.S.C. 1162(2) starts the coverage on the date of the qualifying event, January 1, 20X2, and ends it 18 months after that date (https://www.govinfo.gov/content/pkg/USCODE-2023-title29/pdf/USCODE-2023-title29-chap18-subchapI-subtitleB-part6-sec1162.pdf, sha256 d7e91d9664b0fa2846e89adc4cec663f3813b439c2d5f2f8026e5d758f7cd8a7). That is 12 months in 20X2 at $220.32, or $2,643.84, and 6 months in 20X3 at $237.95, or $1,427.67.
- source_rank: 1
- proposed_action: Add a note with 12 and 6 months, costing $2,643.84 and $1,427.67.
- applied: false
- fingerprint: 1441a0635f69

## [F-002] Member E's reason was below the table
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (d), answer
- claim: The status cell for member E was blank and its text was a line of its own.
- evidence: The workbook, tab LO3 A11, has it in the status cell.
- source_rank: 1
- proposed_action: Move it into the cell.
- applied: true
- fingerprint: 4de295f9ac31

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Every monthly rate and annual cost recomputed in code; the coverage period compared with 29 U.S.C. 1162.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 103-104, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 148-150, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO3 Q11 and A11, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/b754
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: An editor's note under the answer gives the right figure or rule. The SOA's text is unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/b754
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The editor's notes read against the evidence of the findings and the SOA's answer, their figures recomputed. The rest of the page is unchanged since the last check.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 103-104, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 148-150, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO3 Q11 and A11, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: The editor's notes are right.
