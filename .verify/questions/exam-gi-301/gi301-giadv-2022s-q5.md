---
target: questions/exam-gi-301/gi301-giadv-2022s-q5.md
created: 2026-12-23
---

## [F-001] The parts were lettered d, e and f
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- severity: minor
- status: open
- locus: part headings
- claim: The three parts were lettered d, e and f, while the last one refers to "each method in part (b)".
- evidence: The SOA question PDF, p. 171, prints (d), (e) and (f). Its solutions PDF, pp. 226-227, letters the same three parts (a), (b) and (c), which is what the cross-reference needs.
- source_rank: 1
- applied: true
- fingerprint: 1b09b9105123

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Lettered them a, b and c, as in the solutions.

## [F-002] The model solution was mentioned but not linked
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- severity: minor
- status: open
- locus: answer commentary
- claim: The commentary says a full credit solution is in the Excel solutions spreadsheet, with no way to reach it.
- evidence: The SOA publishes the spreadsheet beside the solutions PDF. Its tab S22ADVQ5 holds this question's worked figures.
- source_rank: 1
- applied: true
- fingerprint: a674a34744fd

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- resolves: F-002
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
- sources_checked: SOA Exam GI 301 curated past questions, GIADV, Spring 2022, Q5, p. 171, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf; SOA Exam GI 301 curated past solutions, GIADV, Spring 2022, Q5, pp. 226-228, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf; SOA Exam GI 301 curated Excel questions, tab S22ADVQ5, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx; SOA Exam GI 301 curated Excel solutions, tab S22ADVQ5, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx
- note: The question, tables, points and answer match the SOA's. Any figure the SOA prints was worked again.
