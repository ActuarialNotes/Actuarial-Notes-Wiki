---
target: questions/exam-gi-301/gi301-giadv-2020f-q4.md
created: 2026-12-23
---

## [F-001] Part c had no points and its question was a picture
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- severity: minor
- status: open
- locus: part c, question
- claim: Part c showed no point value, so the parts added to 7.5 of 9 points, and its wording was only in a picture.
- evidence: The SOA question PDF, p. 7, prints "(1.5 points) Calculate the remaining values of f_k and α_k²."
- source_rank: 1
- applied: true
- fingerprint: 5cbb9574d929

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Typed the question and its 1.5 points as printed.

## [F-002] The total points were too low
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- severity: nit
- status: open
- locus: page header
- claim: The page counted 7.5 points.
- evidence: The SOA question PDF, p. 6, gives 9 points; the 1.5 for part c had been missed.
- source_rank: 1
- applied: true
- fingerprint: 83427aeb4914

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Set to 9.

## [F-003] The model solution was mentioned but not linked
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- severity: minor
- status: open
- locus: answer commentary
- claim: The commentary says a full credit solution is in the Excel solutions spreadsheet, with no way to reach it.
- evidence: The SOA publishes the spreadsheet beside the solutions PDF. Its tab F20ADVQ4 holds this question's worked figures.
- source_rank: 1
- applied: true
- fingerprint: a674a34744fd

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Added a link to the workbook, naming the tab.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; tables, formulas and pictures compared with the page; printed figures recomputed; concept tags and learning objective
- sources_checked: SOA Exam GI 301 curated past questions, GIADV, Fall 2020, Q4, pp. 6-7, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf; SOA Exam GI 301 curated past solutions, GIADV, Fall 2020, Q4, pp. 7-9, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf; SOA Exam GI 301 curated Excel questions, tab F20ADVQ4, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx; SOA Exam GI 301 curated Excel solutions, tab F20ADVQ4, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx
- note: The question, tables, points and answer match the SOA's. Any figure the SOA prints was worked again.
