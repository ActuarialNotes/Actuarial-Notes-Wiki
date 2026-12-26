---
target: questions/exam-6i/cas6i-sample-51.md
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
- confidence: high
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. 29,510,460 and the loss ratios of 89% and 70% were reworked. The test for onerous contracts was compared with the CIA note.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 25, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on the liability for remaining coverage, June 2022, p.28, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Actuarial_Considerations_Related_to_Liability.pdf (sha256:a7e5ecea716dc20bffcc88045f20c950e71400ac3de3bfb1544736dac46a0333)
- note: Not checked: The CIA note was not searched for the layout of the calculation in part a. The difficulty rating was not reviewed.
