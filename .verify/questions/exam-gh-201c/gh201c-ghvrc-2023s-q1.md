---
target: questions/exam-gh-201c/gh201c-ghvrc-2023s-q1.md
created: 2026-12-23
---

## [F-001] The answer to part c was under part b
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: critical
- status: open
- locus: Parts b and c, answers
- claim: Part c said the SOA had published no solution, while its answer stood at the end of part b.
- evidence: The SOA's PDF prints the reserve methods and the recommendations for each product as the answer to part (c).
- source_rank: 1
- proposed_action: Moved the answer and its commentary to part c and restored the headings.
- applied: true
- fingerprint: 07c533f0905e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Moved the answer and its commentary to part c and restored the headings.

## [F-002] The claims tables were scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d, answer
- claim: Every month was split from its row, the first month stood in the heading and the development factors were one line of numbers.
- evidence: The SOA's PDF has two triangles with a row for each incurral month. All figures match its workbook.
- source_rank: 1
- proposed_action: Rebuilt both triangles and the incurred claims table.
- applied: true
- fingerprint: fc5543b0474e

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Rebuilt both triangles and the incurred claims table.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; both triangles, the six-month averages, completion factors, incurred claims of 7,376, the 74% loss ratio, the blended claims and the IBNP of 2,032 recomputed from the workbook; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2023, Q1, pp. 32-33, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2023, Q1, pp. 46-53, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Spring 23 #1, GH VRC Spring 23 #1 Data, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's.
