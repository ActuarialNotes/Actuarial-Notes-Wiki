---
target: questions/exam-6i/cas6i-sample-20.md
created: 2026-12-23
---

## [F-001] Claims are shared out by a blended loss ratio
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: minor
- status: open
- locus: answer, insurance service expenses
- claim: The answer applies one loss ratio to both portfolios, 268,000 / 350,000 x 290,000 = 222,057.
- evidence: Using each portfolio's own loss ratio gives claims of 222,000. B is then -271,361, C -31,361, F -16,361, G 33,639, H -8,410 and I 25,229. The CAS example workbook uses the blended ratio too (Financial Statements, cell B8).
- source_rank: 1
- proposed_action: Add a note giving the figures by portfolio.
- applied: false
- fingerprint: 93b6a9d67984

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. The whole statement was reworked by portfolio and compared with the method in the CAS example workbook.
- sources_checked: CAS, Exam 6I Sample Exam workbook, question 20, https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx (sha256:ca8eb1161e57e57b3d0500c8f9d85448ee6fa182d662e44a2df376335bdde30b); CAS, IFRS 17 Illustrative Example workbook, sheet Financial Statements, cell B8, https://www.casact.org/sites/default/files/2023-08/CAS_IFRS17_Illustrative_Example.xlsx (sha256:04e71abfef75bc4e843d9e55c88bc84ed8c5c61b2dbca25d3886527777e7557c)
- note: Nothing in the question was left unchecked. The difficulty rating was not reviewed. The concept Financial Statements was added because the question tests it.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:57Z/17ed
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: An editor's note under the answer now gives the correction. The CAS's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:57Z/17ed
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. The whole statement was reworked by portfolio and compared with the method in the CAS example workbook. The editor's notes were then compared with the same sources, and the figures in them reworked.
- sources_checked: CAS, Exam 6I Sample Exam workbook, question 20, https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx (sha256:ca8eb1161e57e57b3d0500c8f9d85448ee6fa182d662e44a2df376335bdde30b); CAS, IFRS 17 Illustrative Example workbook, sheet Financial Statements, cell B8, https://www.casact.org/sites/default/files/2023-08/CAS_IFRS17_Illustrative_Example.xlsx (sha256:04e71abfef75bc4e843d9e55c88bc84ed8c5c61b2dbca25d3886527777e7557c)
- note: Nothing in the question was left unchecked. The difficulty rating was not reviewed. The concept Financial Statements was added because the question tests it.
