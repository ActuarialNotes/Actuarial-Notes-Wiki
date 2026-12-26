---
target: questions/exam-6i/cas6i-sample-10.md
created: 2026-12-23
---

## [F-001] The formula is missing from the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: minor
- status: open
- locus: question
- claim: The question says "using the following formula", and no formula follows.
- evidence: No formula is printed in the CAS workbook either, sheet for question 10. The answer adds the capital charges by the square root rule, which gives 815,854.
- source_rank: 1
- proposed_action: Add a note stating the formula the answer uses.
- applied: false
- fingerprint: 95d64172b188

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Every figure in parts a to c was reworked: 310,800, 614,775, 815,854 and 1,223,780.
- sources_checked: CAS, Exam 6I Sample Exam workbook, question 10, https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx (sha256:ca8eb1161e57e57b3d0500c8f9d85448ee6fa182d662e44a2df376335bdde30b); IAA, A Global Framework for Insurer Solvency Assessment, p.41-42, 50-51, https://www.casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf (sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d)
- note: Nothing in the question was left unchecked. The difficulty rating was not reviewed. The concept Risk-Based Capital was added because the question tests it.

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
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Every figure in parts a to c was reworked: 310,800, 614,775, 815,854 and 1,223,780. The editor's notes were then compared with the same sources, and the figures in them reworked.
- sources_checked: CAS, Exam 6I Sample Exam workbook, question 10, https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx (sha256:ca8eb1161e57e57b3d0500c8f9d85448ee6fa182d662e44a2df376335bdde30b); IAA, A Global Framework for Insurer Solvency Assessment, p.41-42, 50-51, https://www.casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf (sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d)
- note: Nothing in the question was left unchecked. The difficulty rating was not reviewed. The concept Risk-Based Capital was added because the question tests it.
