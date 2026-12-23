---
target: questions/exam-6i/cas6i-sample-44.md
created: 2026-12-23
---

## [F-001] Reinsurance does not reduce the loss component itself
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: minor
- status: open
- locus: part d, answer
- claim: The answer says the loss component will be reduced.
- evidence: Reinsurance held is accounted for apart from the contracts it covers (EY, p.207 of the PDF). The loss on those contracts stays, and a loss-recovery component on the reinsurance asset offsets it (EY, p.220 of the PDF; CIA reinsurance note, June 2025 edition, p.27).
- source_rank: 1
- proposed_action: Add a note that the offset appears on the reinsurance contract.
- applied: false
- fingerprint: cdfe00a6e848

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. 2.42%, 43,052, 8,197 and 10,697 were reworked. Parts b, d and e were compared with the CIA notes.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 18, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on discount rates and cash flows, October 17, 2025 edition, p.15-17, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628504&fid=628505 (sha256:ba5d55e4e3429fa74681b03719336d5e186a812856f0445a5c4f8438fec5c4dc); CIA educational note on the liability for remaining coverage, June 2022, p.16, 21, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Actuarial_Considerations_Related_to_Liability.pdf (sha256:a7e5ecea716dc20bffcc88045f20c950e71400ac3de3bfb1544736dac46a0333); CIA educational note on reinsurance contracts, June 17, 2025 edition, p.18-19, 27, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=610928&fid=610931 (sha256:ce688039c5e2007481b5c2a36788b7b3ff885423c8798ddd8f93e66ae1a08a19); EY, Applying IFRS 17, p.207, 220 of the PDF, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b)
- note: Not checked: The two Excel files it cites were not opened. The CAS cites an earlier edition of this note, so its page numbers were not matched. The difficulty rating was not reviewed.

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
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. 2.42%, 43,052, 8,197 and 10,697 were reworked. Parts b, d and e were compared with the CIA notes. The editor's notes were then compared with the same sources, and the figures in them reworked.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 18, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on discount rates and cash flows, October 17, 2025 edition, p.15-17, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628504&fid=628505 (sha256:ba5d55e4e3429fa74681b03719336d5e186a812856f0445a5c4f8438fec5c4dc); CIA educational note on the liability for remaining coverage, June 2022, p.16, 21, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Actuarial_Considerations_Related_to_Liability.pdf (sha256:a7e5ecea716dc20bffcc88045f20c950e71400ac3de3bfb1544736dac46a0333); CIA educational note on reinsurance contracts, June 17, 2025 edition, p.18-19, 27, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=610928&fid=610931 (sha256:ce688039c5e2007481b5c2a36788b7b3ff885423c8798ddd8f93e66ae1a08a19); EY, Applying IFRS 17, p.207, 220 of the PDF, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b)
- note: Not checked: The two Excel files it cites were not opened. The CAS cites an earlier edition of this note, so its page numbers were not matched. The difficulty rating was not reviewed.
