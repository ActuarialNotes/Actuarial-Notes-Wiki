---
target: questions/exam-gi-301/gi301-giadv-2020f-q8.md
created: 2026-12-23
---

## [F-001] The unfilled table was repeated in the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- severity: nit
- status: open
- locus: part a, answer
- claim: The answer opened with the blank table from the question.
- evidence: The SOA solutions PDF, p. 165, restates the question, with its blank table, before the solution begins on p. 166.
- source_rank: 1
- applied: true
- fingerprint: e6d52c52f770

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Removed the repeated table; the completed one stays.

## [F-002] The recursion is written without the probabilities
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- severity: minor
- status: open
- locus: part a, answer
- claim: The formula reads (λ/x) × [(x − 1) × p1 + 2 × (x − 2) × p2 + 3 × (x − 3) × p3].
- evidence: In the formula (x − 1), (x − 2) and (x − 3) stand for the probabilities of aggregate losses of x − 1, x − 2 and x − 3; read as numbers they give the wrong values. For x = 1 the table's 0.1673 is 1.5 × 0.5 × 0.2231. The formula is transcribed as published (solutions PDF, p. 166).
- source_rank: 1
- proposed_action: Add a note that each bracket is a probability.
- applied: false
- fingerprint: 7c38ee96574a

## [F-003] The model solution was mentioned but not linked
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- severity: minor
- status: open
- locus: answer commentary
- claim: The commentary says a full credit solution is in the Excel solutions spreadsheet, with no way to reach it.
- evidence: The SOA publishes the spreadsheet beside the solutions PDF. Its tab F20ADVQ8 holds this question's worked figures.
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
- sources_checked: SOA Exam GI 301 curated past questions, GIADV, Fall 2020, Q8, pp. 126-127, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf; SOA Exam GI 301 curated past solutions, GIADV, Fall 2020, Q8, pp. 165-167, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf; SOA Exam GI 301 curated Excel questions, tab F20ADVQ8, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx; SOA Exam GI 301 curated Excel solutions, tab F20ADVQ8, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx
- note: The question, tables, points and answer match the SOA's. Any figure the SOA prints was worked again. 1 point in the SOA's own text is noted as open.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:19Z/09a1
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: An editor's note beside the answer now gives the correction. Its figures were worked again. The SOA's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:19Z/09a1
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's note: figures recomputed, compared with the SOA's solutions, and its place on the page; the rest as in the earlier check
- sources_checked: SOA Exam GI 301 curated past questions, GIADV, Fall 2020, Q8, pp. 126-127, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf; SOA Exam GI 301 curated past solutions, GIADV, Fall 2020, Q8, pp. 165-167, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf; SOA Exam GI 301 curated Excel questions, tab F20ADVQ8, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx; SOA Exam GI 301 curated Excel solutions, tab F20ADVQ8, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx
- note: The editor's note is right and sits with the answer it corrects.
