---
target: questions/exam-6i/cas6i-sample-34.md
created: 2026-12-23
---

## [F-001] The wrong contract is treated as onerous
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: major
- status: open
- locus: part b, answer
- claim: The answer treats contract 4 as onerous.
- evidence: The table marks contract 5 as onerous. The fewest groups are {1, 2}, {3, 4}, {5} and {6}.
- source_rank: 1
- proposed_action: Keep the note under the answer.
- applied: false
- fingerprint: ccd41cefe641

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
- confidence: medium
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Each eligibility decision was reworked, and the grouping was worked out from the readings.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 8, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on PAA eligibility, June 2022, p.18-22, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_Assessing_Eligibility_for_the_Premium_Allocation_Approach.pdf (sha256:9be65b3ac37f848e62a4a5df1359e2dfc4a33f0452ac43d226b0777cb1aa3f33); CAS, IFRS Study Note, p.8-10, https://www.casact.org/sites/default/files/2021-09/6I_IFRS_Study_Note.pdf (sha256:d8104bec2eb382f390ee944aed28ac02da57dc24469628c4826379d0095e127d); EY, Applying IFRS 17, p.71-77, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b)
- note: Not checked: The CIA application note cited for part b was not opened. The difficulty rating was not reviewed.
