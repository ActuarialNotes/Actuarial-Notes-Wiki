---
target: questions/exam-6i/cas6i-sample-23.md
created: 2026-12-23
---

## [F-001] A reference stood under the wrong part
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: nit
- status: open
- locus: answers
- claim: A page reference was printed at the end of the part before the one it belongs to.
- evidence: In the CAS workbook it stands beside the later part.
- source_rank: 1
- proposed_action: Follow the workbook.
- applied: true
- fingerprint: 895958931d7e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the CAS workbook.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. All three parts were compared with the guideline in force, dated November 18, 2020. Its definition is on page 1, where the CAS cites page 2.
- sources_checked: CAS, Exam 6I Sample Exam workbook, question 23, https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx (sha256:ca8eb1161e57e57b3d0500c8f9d85448ee6fa182d662e44a2df376335bdde30b); IAA Professional Guideline 2, p.1-2, paragraphs 1.1, 2.1.2-2.1.5, https://actuaries.org/app/uploads/2025/08/PG2_Governance_of_Intl_Actuarial_Work_18Nov2020.pdf (sha256:b7244d2f50d8968a444b940009fc8f08b00ab6b13562597af82903d25d98dd06)
- note: Nothing in the question was left unchecked. The difficulty rating was not reviewed.
