---
target: questions/exam-6i/cas6i-sample-21.md
created: 2026-12-23
---

## [F-001] The reason given does not fit the grouping
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: minor
- status: open
- locus: part c, answer
- claim: The answer puts all personal auto in one portfolio, and then gives different portfolios by province as a reason.
- evidence: Under IFRS 17 a portfolio is contracts with similar risks that are managed together (IFRS Study Note, p.8). The reason would support three provincial portfolios, and the answer says "both" where there are three provinces.
- source_rank: 1
- proposed_action: Add a note that one portfolio rests on the contracts being managed together.
- applied: false
- fingerprint: 410a29e4ff05

## [F-002] A reference stood under the wrong part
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
- confidence: medium
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Parts a and b were compared with the readings. Part c was worked from the same rules.
- sources_checked: CAS, Exam 6I Sample Exam workbook, question 21, https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx (sha256:ca8eb1161e57e57b3d0500c8f9d85448ee6fa182d662e44a2df376335bdde30b); CAS, IFRS Study Note, p.8-10, https://www.casact.org/sites/default/files/2021-09/6I_IFRS_Study_Note.pdf (sha256:d8104bec2eb382f390ee944aed28ac02da57dc24469628c4826379d0095e127d); EY, Applying IFRS 17, p.71-76, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b)
- note: Not checked: The RSM example cited in part c was not opened. The difficulty rating was not reviewed.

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
- confidence: medium
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Parts a and b were compared with the readings. Part c was worked from the same rules. The editor's notes were then compared with the same sources, and the figures in them reworked.
- sources_checked: CAS, Exam 6I Sample Exam workbook, question 21, https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx (sha256:ca8eb1161e57e57b3d0500c8f9d85448ee6fa182d662e44a2df376335bdde30b); CAS, IFRS Study Note, p.8-10, https://www.casact.org/sites/default/files/2021-09/6I_IFRS_Study_Note.pdf (sha256:d8104bec2eb382f390ee944aed28ac02da57dc24469628c4826379d0095e127d); EY, Applying IFRS 17, p.71-76, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b)
- note: Not checked: The RSM example cited in part c was not opened. The difficulty rating was not reviewed.
