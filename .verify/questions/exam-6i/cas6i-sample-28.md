---
target: questions/exam-6i/cas6i-sample-28.md
created: 2026-12-23
---

## [F-001] The answer says the company cannot use its own assets
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: major
- status: open
- locus: part b, answer
- claim: The answer says the company cannot use its own assets for the reference portfolio.
- evidence: The CIA note says the reference portfolio "may be based on actual assets held by the entity" (October 2025 edition, p.15), and EY says the same (p.138 of the PDF). The company removes credit and market risk from the yield, and adjusts for liquidity when the assets and the claims are not reasonably alike. The CAS gives this only as another possible answer.
- source_rank: 1
- proposed_action: Add a note that the company can use its own assets with those adjustments.
- applied: false
- fingerprint: 91c3f6bb1e7e

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Both parts were compared with the CIA note and EY.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 2, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on discount rates and cash flows, October 17, 2025 edition, p.15, 20, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628504&fid=628505 (sha256:ba5d55e4e3429fa74681b03719336d5e186a812856f0445a5c4f8438fec5c4dc); EY, Applying IFRS 17, p.136-139 of the PDF, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b)
- note: Not checked: The CAS cites an earlier edition of this note, so its page numbers were not matched. The difficulty rating was not reviewed.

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
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Both parts were compared with the CIA note and EY. The editor's notes were then compared with the same sources, and the figures in them reworked.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 2, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on discount rates and cash flows, October 17, 2025 edition, p.13-18, 20, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628504&fid=628505 (sha256:ba5d55e4e3429fa74681b03719336d5e186a812856f0445a5c4f8438fec5c4dc); EY, Applying IFRS 17, p.136-139 of the PDF, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b)
- note: Not checked: The CAS cites an earlier edition of this note, so its page numbers were not matched. The difficulty rating was not reviewed.
