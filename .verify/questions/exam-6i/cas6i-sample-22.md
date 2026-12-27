---
target: questions/exam-6i/cas6i-sample-22.md
created: 2026-12-23
---

## [F-001] The answer uses the wrong paid amount in its comment
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: minor
- status: open
- locus: part c, answer
- claim: The answer says $10M was paid in the first year.
- evidence: The question says $5M was paid by December 31. The figures in the answer are not affected.
- source_rank: 1
- proposed_action: Keep the note under the answer.
- applied: false
- fingerprint: 664a214b1777

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: A note under the answer gives the correction.

## [F-002] The functions of reinsurance ran together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: minor
- status: open
- locus: part d, answer
- claim: Six functions were printed without breaks between them.
- evidence: The words are the CAS's. Line breaks now separate the six functions, which are listed on p.2 of Blanchard and Klann.
- source_rank: 1
- proposed_action: Follow the workbook.
- applied: true
- fingerprint: fe57b141f953

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the CAS workbook.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Every figure in parts a to c was reworked: total income 26.25 and 31.55, leverage 67% and 60.8%. The six functions in part d were compared with the reading.
- sources_checked: CAS, Exam 6I Sample Exam workbook, question 22, https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx (sha256:ca8eb1161e57e57b3d0500c8f9d85448ee6fa182d662e44a2df376335bdde30b); Blanchard and Klann, Basic Reinsurance Accounting, p.2 and the worked examples, https://www.casact.org/sites/default/files/2021-05/6I_Blanchard_and_Klann.pdf (sha256:bc9100944b2b3d88029260f049b846bb3d8c733385cfd85e085bf4ddac932474)
- note: Nothing in the question was left unchecked. The difficulty rating was not reviewed.
