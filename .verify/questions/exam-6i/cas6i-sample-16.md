---
target: questions/exam-6i/cas6i-sample-16.md
created: 2026-12-23
---

## [F-001] Two results in part e are swapped
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: major
- status: open
- locus: part e, answer
- claim: The labels on two of the three results are swapped.
- evidence: Reworking part e gives i. 4,603, ii. 0 and iii. -353.
- source_rank: 1
- proposed_action: Keep the note under the answer.
- applied: false
- fingerprint: fa732aa87182

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: A note under the answer gives the correction.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Every figure in parts c to e was reworked. Parts a and b were compared with the readings.
- sources_checked: CAS, Exam 6I Sample Exam workbook, question 16, https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx (sha256:ca8eb1161e57e57b3d0500c8f9d85448ee6fa182d662e44a2df376335bdde30b); EY, Applying IFRS 17, p.189-196, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b); CAS, IFRS Study Note, p.8-18, https://www.casact.org/sites/default/files/2021-09/6I_IFRS_Study_Note.pdf (sha256:d8104bec2eb382f390ee944aed28ac02da57dc24469628c4826379d0095e127d)
- note: Nothing in the question was left unchecked. The difficulty rating was not reviewed.
