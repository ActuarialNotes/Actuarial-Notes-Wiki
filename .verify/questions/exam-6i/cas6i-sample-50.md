---
target: questions/exam-6i/cas6i-sample-50.md
created: 2026-12-23
---

## [F-001] The contracts qualify for the PAA automatically
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: major
- status: open
- locus: parts c and d, answers
- claim: The answers say early cancellation makes eligibility more likely, and that the change in the law could affect eligibility.
- evidence: All five contracts cover losses occurring in 12 months. Coverage of one year or less qualifies without a test (IFRS 17.53(b); EY, p.191 of the PDF), so neither event changes eligibility. "No impact", the first answer the CAS lists for each part, is the right one.
- source_rank: 1
- proposed_action: Add a note that only "no impact" is right for these contracts.
- applied: false
- fingerprint: 9bd8f554da64

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Parts a and b were compared with the CIA note. Parts c and d were worked from the eligibility rule.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 24, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on reinsurance contracts, June 17, 2025 edition, p.8, 16, 21-22, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=610928&fid=610931 (sha256:ce688039c5e2007481b5c2a36788b7b3ff885423c8798ddd8f93e66ae1a08a19); CIA educational note on PAA eligibility, June 2022, p.7-22, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_Assessing_Eligibility_for_the_Premium_Allocation_Approach.pdf (sha256:9be65b3ac37f848e62a4a5df1359e2dfc4a33f0452ac43d226b0777cb1aa3f33); EY, Applying IFRS 17, p.191 of the PDF, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b)
- note: Not checked: The statement that early cancellation makes eligibility more likely was not found in either note. The CAS cites an earlier edition of this note, so its page numbers were not matched. The difficulty rating was not reviewed.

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
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Parts a and b were compared with the CIA note. Parts c and d were worked from the eligibility rule. The editor's notes were then compared with the same sources, and the figures in them reworked.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 24, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on reinsurance contracts, June 17, 2025 edition, p.8, 16, 21-22, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=610928&fid=610931 (sha256:ce688039c5e2007481b5c2a36788b7b3ff885423c8798ddd8f93e66ae1a08a19); CIA educational note on PAA eligibility, June 2022, p.7-22, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_Assessing_Eligibility_for_the_Premium_Allocation_Approach.pdf (sha256:9be65b3ac37f848e62a4a5df1359e2dfc4a33f0452ac43d226b0777cb1aa3f33); EY, Applying IFRS 17, p.191 of the PDF, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b)
- note: Not checked: The statement that early cancellation makes eligibility more likely was not found in either note. The CAS cites an earlier edition of this note, so its page numbers were not matched. The difficulty rating was not reviewed.
