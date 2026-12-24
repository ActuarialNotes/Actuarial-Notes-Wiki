---
target: questions/exam-6i/cas6i-sample-36.md
created: 2026-12-23
---

## [F-001] A reference was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: nit
- status: open
- locus: part b, answer
- claim: The reference for part b was left out.
- evidence: The CAS workbook cites "CIA IFRS 1 chapter 3.2.1 page 11-12".
- source_rank: 1
- proposed_action: Follow the workbook.
- applied: true
- fingerprint: 54f3923d7be9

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
- confidence: medium
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. The service result of -11,300 was reworked and its make-up compared with the study note. Part b was compared with the CIA note and EY.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 10, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on reinsurance contracts, June 17, 2025 edition, p.10-12, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=610928&fid=610931 (sha256:ce688039c5e2007481b5c2a36788b7b3ff885423c8798ddd8f93e66ae1a08a19); EY, Applying IFRS 17, p.225 of the PDF, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b); CAS, IFRS Study Note, p.23-24, https://www.casact.org/sites/default/files/2021-09/6I_IFRS_Study_Note.pdf (sha256:d8104bec2eb382f390ee944aed28ac02da57dc24469628c4826379d0095e127d)
- note: Not checked: The CCIR instructions were not opened, so the page and line numbers in part a were not checked. The CAS cites an earlier edition of this note, so its page numbers were not matched. The difficulty rating was not reviewed.
