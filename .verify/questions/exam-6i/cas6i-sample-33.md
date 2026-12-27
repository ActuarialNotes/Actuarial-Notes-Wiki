---
target: questions/exam-6i/cas6i-sample-33.md
created: 2026-12-23
---

## [F-001] Marking notes ran together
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
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Every figure was reworked. Part b was compared with the CIA note.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 7, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on the liability for remaining coverage, June 2022, p.34-35, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Actuarial_Considerations_Related_to_Liability.pdf (sha256:a7e5ecea716dc20bffcc88045f20c950e71400ac3de3bfb1544736dac46a0333)
- note: Nothing in the question was left unchecked. The difficulty rating was not reviewed.
