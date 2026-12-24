---
target: questions/exam-6i/cas6i-sample-45.md
created: 2026-12-23
---

## [F-001] A mark ran into the reference
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: nit
- status: open
- locus: answers
- claim: A number stood in front of the CIA reference and read as part of it.
- evidence: In the CAS workbook it is the points value in the column before.
- source_rank: 1
- proposed_action: Follow the workbook.
- applied: true
- fingerprint: 994ae1904292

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
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Part a was compared with the CIA note. The reasons in part b are examples, and each was worked through.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 19, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on the liability for remaining coverage, June 2022, p.28, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Actuarial_Considerations_Related_to_Liability.pdf (sha256:a7e5ecea716dc20bffcc88045f20c950e71400ac3de3bfb1544736dac46a0333); CIA educational note on the appointed actuary under IFRS 17, December 2022, p.15-16 of the PDF, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_Role_of_the_Appointed_Actuary_Under_IFRS_17.pdf (sha256:cef090fa90c49605ee6cc51e4bfb05243e192524bab1769762accf68d13f5e13)
- note: Not checked: The note on the appointed actuary was read only at pages 15 and 16, and the wording of part c was not matched sentence by sentence. The difficulty rating was not reviewed.
