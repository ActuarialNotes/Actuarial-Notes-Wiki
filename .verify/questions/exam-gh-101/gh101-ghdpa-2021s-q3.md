---
target: questions/exam-gh-101/gh101-ghdpa-2021s-q3.md
created: 2026-12-23
---

## [F-001] Separate points ran together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, answer
- claim: Three points were one line with no full stops between them.
- evidence: Solutions PDF, p. 82.
- source_rank: 1
- proposed_action: Each has its own line.
- applied: true
- fingerprint: 4a58e76f790e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Each has its own line.

## [F-002] Four years of working were one table
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d, answer
- claim: The yearly tables were joined, with their headings as rows, and the totals of years 2 to 5 sat inside year 5. A stray "Part c" and the working for that part were in front.
- evidence: SOA curated workbook, tab LO3 A2, cells I42 to T69.
- source_rank: 1
- proposed_action: Each year has its table and its totals, and the total for the four years is last.
- applied: true
- fingerprint: 7fbf2d4e944f

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Each year has its table and its totals, and the total for the four years is last.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; reworked the plan mix, costs, premiums and selection factor of every year; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 101 curated past questions, GHDP-A, Spring 2021, Q3, pp. 60-61, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf; SOA Exam GH 101 curated past solutions, GHDP-A, Spring 2021, Q3, pp. 82-84, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf; SOA Exam GH 101 curated workbook, tabs LO3 Q2 and LO3 A2, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx
- note: Recomputed and agreed: 635,402, 600,456 and 5.8%.
