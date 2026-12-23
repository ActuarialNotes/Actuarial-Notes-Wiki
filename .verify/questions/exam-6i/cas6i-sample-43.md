---
target: questions/exam-6i/cas6i-sample-43.md
created: 2026-12-23
---

## [F-001] The answer does not use the discount factors in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: major
- status: open
- locus: answer, loss component
- claim: The answer gives a loss component of 11,077.
- evidence: With the two-decimal factors printed in the question, the answer is 8,647 + 2,513 = 11,160.
- source_rank: 1
- proposed_action: Keep the note under the answer.
- applied: false
- fingerprint: 2520e54b0dee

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
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. The whole calculation was reworked, once with the printed factors and once with the question's.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 17, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on the liability for remaining coverage, June 2022, p.21-28, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Actuarial_Considerations_Related_to_Liability.pdf (sha256:a7e5ecea716dc20bffcc88045f20c950e71400ac3de3bfb1544736dac46a0333)
- note: Not checked: The Excel file it is based on was not opened. The difficulty rating was not reviewed.
