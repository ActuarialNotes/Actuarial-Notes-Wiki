---
target: questions/exam-gi-301/gi301-giadv-2022s-q6.md
created: 2026-12-23
---

## [F-001] The list of three risk sources was split
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- severity: nit
- status: open
- locus: question
- claim: Item I stood alone and items II and III were in a table with an empty heading. The empty answer lines (i), (ii), (iii) were printed as part of the question.
- evidence: The SOA question PDF, p. 55, prints one list, I to III, and an answer box.
- source_rank: 1
- applied: true
- fingerprint: 8ba6c09336ef

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Put the three items in one list and removed the empty answer lines.

## [F-002] Part c's answer ran on into answers to parts d and e
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- severity: major
- status: open
- locus: part c, answer
- claim: After part c's three definitions the page went on with the answers to parts (d) and (e), which are not asked here.
- evidence: The SOA question PDF, p. 55, has only parts (a) to (c). The solutions PDF, pp. 67-68, still answers two more parts of the original paper, on risk indicators and on the shape of the CoV scale.
- source_rank: 1
- applied: true
- fingerprint: 4afd806473d8

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Removed the answers to the parts that are not asked.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; tables, formulas and pictures compared with the page; printed figures recomputed; concept tags and learning objective
- sources_checked: SOA Exam GI 301 curated past questions, GIADV, Spring 2022, Q6, p. 55, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf; SOA Exam GI 301 curated past solutions, GIADV, Spring 2022, Q6, pp. 67-68, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf
- note: The question, tables, points and answer match the SOA's. Any figure the SOA prints was worked again.
