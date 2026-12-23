---
target: questions/exam-gh-101/gh101-ghdpc-2020f-q5.md
created: 2026-12-23
---

## [F-001] Two tables were pictures
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: minor
- status: open
- locus: Opening and part a, answer
- claim: The expected claims table and the worked table were images.
- evidence: Questions PDF, p. 12, and solutions PDF, p. 13, print them as text.
- source_rank: 1
- proposed_action: Both are text.
- applied: true
- fingerprint: 87092995a85b

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Both are text.

## [F-002] A table title was part of a column heading
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, question
- claim: The first column was headed "Tight Network Services Class".
- evidence: Questions PDF, p. 12.
- source_rank: 1
- proposed_action: The title is above the table.
- applied: true
- fingerprint: 7d691f055e70

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The title is above the table.

## [F-003] The answer leaves out the 2020 trend
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, answer, column (3)
- claim: The 2020 net benefit cost is given as 96.01 PMPM from 2019 average costs with no trend applied.
- evidence: The question gives a 2020 claims trend of 5% and labels the average costs 2019 (questions PDF, pp. 12-13). Part a applies that trend and part b does not. With it, 96.01 x 1.05 = 100.81 PMPM. Printed this way by the SOA (solutions PDF, p. 14), whose commentary does not mention it.
- source_rank: 1
- proposed_action: Add a note giving 100.81 PMPM with the trend.
- applied: false
- fingerprint: db3bff173ded

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; reworked the claims table, the three deductible values and the net benefit cost; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 101 curated past questions, GHDP-C, Fall 2020, Q5, pp. 12-13, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf; SOA Exam GH 101 curated past solutions, GHDP-C, Fall 2020, Q5, pp. 13-14, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf; SOA Exam GH 101 curated workbook, tabs LO2 Q2 and LO2 A2, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx
- note: Recomputed: 35, 71 and 53 agree. 96.01 agrees with the method shown; with the stated 5% trend it is 100.81. 1 point in the SOA's own text is noted as open.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:03Z/b6d6
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: An editor's note under the working gives the correction. The SOA's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:03Z/b6d6
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: only the editor's notes changed since the last check; each note's placement and wording read against the working it corrects; reworked the 2020 net benefit cost in part b, with and without the trend
- sources_checked: SOA Exam GH 101 curated past questions, GHDP-C, Fall 2020, Q5, pp. 12-13, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf; SOA Exam GH 101 curated past solutions, GHDP-C, Fall 2020, Q5, pp. 13-14, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf; SOA Exam GH 101 curated workbook, tabs LO2 Q2 and LO2 A2, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx
- note: The editor's note is right and sits under the working it corrects.
