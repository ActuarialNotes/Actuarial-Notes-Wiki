---
target: questions/exam-6i/cas6i-sample-38.md
created: 2026-12-23
---

## [F-001] LOB E is 12 months after LOB A
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: minor
- status: open
- locus: part b, answer, group 4
- claim: The answer says LOB E starts 13 months after LOB A.
- evidence: LOB A was issued on January 1, 2024 and LOB E will be issued on January 1, 2025. That is 12 months. The grouping does not change, since residential is a separate portfolio.
- source_rank: 1
- proposed_action: Add a note with the right interval.
- applied: false
- fingerprint: d03a968c30ef

## [F-002] Marking notes ran together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: nit
- status: open
- locus: answers
- claim: Two marking notes were joined in one line.
- evidence: They are separate rows in the CAS workbook.
- source_rank: 1
- proposed_action: Follow the workbook.
- applied: true
- fingerprint: 0e1ce15f5796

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
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Parts a and c were compared with the CIA notes, the grouping in part b with the study note, and every ratio in part d was reworked.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 12, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on PAA eligibility, June 2022, p.7, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_Assessing_Eligibility_for_the_Premium_Allocation_Approach.pdf (sha256:9be65b3ac37f848e62a4a5df1359e2dfc4a33f0452ac43d226b0777cb1aa3f33); CAS, IFRS Study Note, p.8-10, https://www.casact.org/sites/default/files/2021-09/6I_IFRS_Study_Note.pdf (sha256:d8104bec2eb382f390ee944aed28ac02da57dc24469628c4826379d0095e127d); CIA educational note on reinsurance contracts, June 17, 2025 edition, p.21, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=610928&fid=610931 (sha256:ce688039c5e2007481b5c2a36788b7b3ff885423c8798ddd8f93e66ae1a08a19)
- note: Not checked: The MSA exhibit and the CIA application note were not opened, so the ratio definitions in part d are checked only against the figures given. The difficulty rating was not reviewed.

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
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Parts a and c were compared with the CIA notes, the grouping in part b with the study note, and every ratio in part d was reworked. The editor's notes were then compared with the same sources, and the figures in them reworked.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 12, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on PAA eligibility, June 2022, p.7, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_Assessing_Eligibility_for_the_Premium_Allocation_Approach.pdf (sha256:9be65b3ac37f848e62a4a5df1359e2dfc4a33f0452ac43d226b0777cb1aa3f33); CAS, IFRS Study Note, p.8-10, https://www.casact.org/sites/default/files/2021-09/6I_IFRS_Study_Note.pdf (sha256:d8104bec2eb382f390ee944aed28ac02da57dc24469628c4826379d0095e127d); CIA educational note on reinsurance contracts, June 17, 2025 edition, p.21, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=610928&fid=610931 (sha256:ce688039c5e2007481b5c2a36788b7b3ff885423c8798ddd8f93e66ae1a08a19)
- note: Not checked: The MSA exhibit and the CIA application note were not opened, so the ratio definitions in part d are checked only against the figures given. The difficulty rating was not reviewed.
