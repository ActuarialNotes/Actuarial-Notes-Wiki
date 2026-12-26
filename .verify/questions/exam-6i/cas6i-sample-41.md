---
target: questions/exam-6i/cas6i-sample-41.md
created: 2026-12-23
---

## [F-001] The formulas carry the wrong date
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: minor
- status: open
- locus: part a, answer
- claim: The formulas are dated 01-July-22.
- evidence: The question gives July 1, 2023. The result of 5.00% is not affected.
- source_rank: 1
- proposed_action: Keep the note under the answer.
- applied: false
- fingerprint: e3cb77382cbf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: A note under the answer gives the correction.

## [F-002] "Liquidity" was joined to the marking note
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: minor
- status: open
- locus: part c, answer
- claim: The first adjustment, liquidity, was printed as the last word of the marking note.
- evidence: It is a separate row in the CAS workbook.
- source_rank: 1
- proposed_action: Follow the workbook.
- applied: true
- fingerprint: cc746205b772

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
- confidence: high
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. The rate of 5.00% was reworked. Parts b and c were compared with the CIA note.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 15, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on discount rates and cash flows, October 17, 2025 edition, p.13, 15-17, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628504&fid=628505 (sha256:ba5d55e4e3429fa74681b03719336d5e186a812856f0445a5c4f8438fec5c4dc)
- note: Not checked: The CAS cites an earlier edition of this note, so its page numbers were not matched. The difficulty rating was not reviewed.
