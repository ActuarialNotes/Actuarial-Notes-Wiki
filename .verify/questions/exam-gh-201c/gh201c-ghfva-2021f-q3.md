---
target: questions/exam-gh-201c/gh201c-ghfva-2021f-q3.md
created: 2026-12-23
---

## [F-001] The authorization list is not published
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:29Z/3d1a
- date: 2026-12-23
- severity: minor
- status: open
- locus: Other information
- claim: The page sends the reader to a list of authorizations that is not in the workbook it links.
- evidence: The SOA's curated workbook, tab GH FVA Fall 21 #3, has the other tables but no authorization list.
- source_rank: 1
- proposed_action: Added a line saying where its monthly totals are.
- applied: true
- fingerprint: bd8d049e9517

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:29Z/3d1a
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Added a line saying where its monthly totals are.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:29Z/3d1a
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; every month's incurred claims and unpaid amount recomputed (total 1,207 thousand); the image compared with the solutions PDF; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVA, Fall 2021, Q3, pp. 18-19, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVA, Fall 2021, Q3, pp. 22-24, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVA Fall 21 #3, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's.
