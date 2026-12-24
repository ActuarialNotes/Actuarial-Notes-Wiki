---
target: questions/exam-gh-201c/gh201c-ghfvc-2022f-q7.md
created: 2026-12-23
---

## [F-001] An instruction sat in the wrong part
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts b and c, questions
- claim: "State any assumptions and show your work." opened part c.
- evidence: The SOA's question prints it at the end of part b, which has the calculation.
- source_rank: 1
- proposed_action: Moved it to part b.
- applied: true
- fingerprint: af3d33009885

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Moved it to part b.

## [F-002] Labels had no names
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part a, answer
- claim: (ii) to (iv) stood alone.
- evidence: The names are those in the question.
- source_rank: 1
- proposed_action: Added the names from the question.
- applied: true
- fingerprint: 9e5ff6d84b32

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Added the names from the question.

## [F-003] The answer tables had no year headings
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, answer
- claim: Two statements shared one table with no years, empty columns and leftover check cells marked compare.
- evidence: The SOA's workbook sets out years 1 to 20 and a present value column. The check cells aren't part of the statement.
- source_rank: 1
- proposed_action: Split the table in two and added the years.
- applied: true
- fingerprint: cf3fe8ae62d5

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Split the table in two and added the years.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the amortization of acquisition costs, the release of CSM and risk adjustment, expenses and profit for all 20 years recomputed from the workbook. The year-by-year cash flows stay in the linked workbook; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Fall 2022, Q7, pp. 58-60, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Fall 2022, Q7, pp. 105-108, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH FVC Fall 22 #7, GH FVC Fall 22 #7 Assump, GH FVC Fall 22 #7 Cash Flows, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's.
