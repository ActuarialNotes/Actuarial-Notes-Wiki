---
target: questions/exam-gi-301/gi301-giadv-2024s-q5.md
created: 2026-12-23
---

## [F-001] A square is printed where there should be none
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- severity: major
- status: open
- locus: part a, answer (ii)
- claim: Each cell of the covariance matrix is given as the sum of Loss_j(i) × Loss_k(i)² × p(i) × [1 − p(i)].
- evidence: A covariance multiplies the two losses once each: Loss_j(i) × Loss_k(i) × p(i) × [1 − p(i)]. With the square, the diagonal would not equal the variance given in (i). The words are transcribed as published (solutions PDF, p. 234).
- source_rank: 1
- proposed_action: Add a note that Loss_k(i) should not be squared.
- applied: false
- fingerprint: 103bd2671b84

## [F-002] Marginal variance is described loosely
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- severity: minor
- status: open
- locus: part a, answer (i)
- claim: The answer subtracts "the sum of the variance for the other two accounts".
- evidence: What is subtracted is the variance of the other two accounts combined, which includes their covariance. The SOA's workbook (tab S24ADVQ05) does this: for X it subtracts the variance of Y + Z. The words are transcribed as published (solutions PDF, p. 234).
- source_rank: 1
- proposed_action: Add a note that the two accounts are combined first.
- applied: false
- fingerprint: e260d30e098e

## [F-003] The model solution was mentioned but not linked
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:14Z/a59a
- date: 2026-12-23
- severity: minor
- status: open
- locus: answer commentary
- claim: The commentary says a full credit solution is in the Excel solutions spreadsheet, with no way to reach it.
- evidence: The SOA publishes the spreadsheet beside the solutions PDF. Its tab S24ADVQ05 holds this question's worked figures.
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
- sources_checked: SOA Exam GI 301 curated past questions, GIADV, Spring 2024, Q5, p. 175, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf; SOA Exam GI 301 curated past solutions, GIADV, Spring 2024, Q5, pp. 234-235, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf; SOA Exam GI 301 curated Excel questions, tab S24ADVQ05, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx; SOA Exam GI 301 curated Excel solutions, tab S24ADVQ05, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx
- note: The question, tables, points and answer match the SOA's. Any figure the SOA prints was worked again. 2 points in the SOA's own text are noted as open.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:19Z/09a1
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: An editor's note beside the answer now gives the correction. Its figures were worked again. The SOA's words are unchanged.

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
- sources_checked: SOA Exam GI 301 curated past questions, GIADV, Spring 2024, Q5, p. 175, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf; SOA Exam GI 301 curated past solutions, GIADV, Spring 2024, Q5, pp. 234-235, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf; SOA Exam GI 301 curated Excel questions, tab S24ADVQ05, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx; SOA Exam GI 301 curated Excel solutions, tab S24ADVQ05, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx
- note: The editor's note is right and sits with the answer it corrects.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/c8b2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: each rejoined sentence compared with the SOA's PDF
- sources_checked: SOA Exam GI 301 curated past questions, GIADV, Spring 2024, Q5, p. 175, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf; SOA Exam GI 301 curated past solutions, GIADV, Spring 2024, Q5, pp. 234-235, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf; SOA Exam GI 301 curated Excel questions, tab S24ADVQ05, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx; SOA Exam GI 301 curated Excel solutions, tab S24ADVQ05, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx
- note: Only blank lines changed since the last check. Each rejoined sentence is one sentence in the SOA's PDF.
