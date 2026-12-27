---
target: questions/exam-gh-201c/gh201c-ghfvc-2022f-q11.md
created: 2026-12-23
---

## [F-001] The question's data were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, question
- claim: Part c relies on the employee table, which the page did not show.
- evidence: The SOA's workbook gives the employee table in tab GH FVC Fall 22 #11 CASE STUDY; the page only linked to the workbook.
- source_rank: 1
- proposed_action: Copied the employee table from the SOA's workbook.
- applied: true
- fingerprint: 5cf4feaa48e5

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Copied the employee table from the SOA's workbook.

## [F-002] The question's data were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d, question
- claim: Part d relies on the monthly salaries, which the page did not show.
- evidence: The SOA's workbook gives the monthly salaries in tab GH FVC Fall 22 #11 DATA; the page only linked to the workbook.
- source_rank: 1
- proposed_action: Copied the monthly salaries from the SOA's workbook.
- applied: true
- fingerprint: 4db9d49744cf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Copied the monthly salaries from the SOA's workbook.

## [F-003] A sentence about a spreadsheet was left in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: nit
- status: open
- locus: Introduction and part e
- claim: The page says twice that the spreadsheet has more data.
- evidence: The SOA's workbook holds the employee table from the case study and the salaries for part d.
- source_rank: 1
- proposed_action: Took both out, now that the data are on the page.
- applied: true
- fingerprint: 5c846689a0d6

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Took both out, now that the data are on the page.

## [F-004] The total can't be read in the picture
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, answer
- claim: The cell with the difference is shaded over.
- evidence: The three totals in the picture give 5,708,899 + 261,213 - 3,760,144 = $2,209,968.
- source_rank: 1
- proposed_action: Wrote the difference under the picture.
- applied: true
- fingerprint: 1eea8d32c01c

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Wrote the difference under the picture.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the 2018 and 2025 contributions for every age group and John's pension of $941.57 and benefit of $1,230.82 recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Fall 2022, Q11, pp. 154-156, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Fall 2022, Q11, pp. 281-284, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH FVC Fall 22 #11, GH FVC Fall 22 #11 CASE STUDY, GH FVC Fall 22 #11 DATA, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; SOA, Fall 2022 GHFVC case study, Exhibit 3, sha256:1361699da878c95dd5221ea01a377c9bf436bca21bb6163c7fe357049198e4fe — https://www.soa.org/globalassets/assets/files/edu/2022/spring/exams/fall-2022-exam-ghfvc-case-study.pdf
- note: The question and answer match the SOA's.
