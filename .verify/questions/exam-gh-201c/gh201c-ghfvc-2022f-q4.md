---
target: questions/exam-gh-201c/gh201c-ghfvc-2022f-q4.md
created: 2026-12-23
---

## [F-001] Two tables were scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part d, answer
- claim: Dates ran into the PMPM figures, the headings were split and the average loss ratio had moved a column.
- evidence: The SOA's PDF has one column each for the month, the PMPM and the loss ratio.
- source_rank: 1
- proposed_action: Rebuilt both tables.
- applied: true
- fingerprint: 2f80341e573a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Rebuilt both tables.

## [F-002] A sentence about a spreadsheet was left in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part e, question
- claim: The question says the spreadsheet has more data for it.
- evidence: The data are in the workbook linked at the top of the page.
- source_rank: 1
- proposed_action: Took the sentence out.
- applied: true
- fingerprint: 3910deaea0b9

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Took the sentence out.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; factors, completion, the reserve of 349 and every PMPM and loss ratio in part d recomputed from the workbook's claims, membership and premium. The claims triangle stays in the linked workbook; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Fall 2022, Q4, pp. 30-31, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Fall 2022, Q4, pp. 41-45, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH FVC Fall 22 #4, GH FVC Fall 22 #4 Data, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's.

## [F-003] The SOA has struck out part of this question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part e
- claim: The page shows part e with no sign that the SOA has dropped it.
- evidence: The SOA's curated set prints it crossed out. The set keeps only what fits the current course, so this part is no longer examinable.
- source_rank: 1
- proposed_action: Add a marked line saying the SOA has struck this part out.
- applied: false
- fingerprint: 4cecf6618760

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Removed part e, which the SOA has crossed out, and corrected the points.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: the parts kept compared with the SOA's curated question pages, the points added up, and the concept tags checked against the parts that remain
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Fall 2022, Q4, pp. 30-31, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Fall 2022, Q4, pp. 41-45, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH FVC Fall 22 #4, GH FVC Fall 22 #4 Data, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The page now holds only the parts the SOA still sets.
