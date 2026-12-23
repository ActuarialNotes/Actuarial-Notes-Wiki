---
target: questions/exam-gh-201u/gh201u-ghfvc-2021s-q7.md
created: 2026-12-23
---

## [F-001] The first quarter leaves out the acquisition expense
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/c995
- date: 2026-12-23
- severity: major
- status: open
- locus: part (a), answer
- claim: The answer gives first-quarter pretax income of $2,950 and shows deferred acquisition costs as 0, with no line for the $100,000 spent on January 1.
- evidence: Statutory accounting doesn't allow the cost to be deferred, so it is an expense when it is incurred. The SOA says so in Fall 2020 FV-C question 6(b), p. 67 of the same PDF. First-quarter pretax income is $2,950 – $100,000 = –$97,050. The second and third quarters are right.
- source_rank: 1
- proposed_action: Add a note that the $100,000 is a first-quarter expense, which makes first-quarter pretax income –$97,050.
- applied: false
- fingerprint: 5df22b311e80

## [F-002] A sentence was set as a table row
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/c995
- date: 2026-12-23
- severity: nit
- status: open
- locus: stem
- claim: The acquisition expense was the last row of the premium table.
- evidence: The SOA's question PDF prints it as a line under the table.
- source_rank: 1
- proposed_action: Move it out of the table.
- applied: true
- fingerprint: 8912023582ab

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/c995
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/c995
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. The stem's three tables compared with the workbook and the three quarters' income recomputed in code.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 53-55, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 75-76, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO2 Q4 and A4, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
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
- sources_checked: Exam GH 201-U curated past exam questions, pp. 53-55, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 75-76, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO2 Q4 and A4, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: The editor's notes are right.
