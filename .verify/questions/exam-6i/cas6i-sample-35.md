---
target: questions/exam-6i/cas6i-sample-35.md
created: 2026-12-23
---

## [F-001] The longer duration is given the wrong effect
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: major
- status: open
- locus: part c, answer
- claim: The answer says LOB A has the longer duration and LOB B the higher risk adjustment.
- evidence: A longer duration gives a higher risk adjustment (IFRS 17.B91(b); CIA risk adjustment note, p.6), so LOB A has the higher one.
- source_rank: 1
- proposed_action: Keep the note under the answer.
- applied: false
- fingerprint: 9b788d2ae932

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: A note under the answer gives the correction.

## [F-002] Marking notes ran together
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

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the CAS workbook.

## [F-003] The duration was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: major
- status: open
- locus: part e, answer
- claim: The answer stopped at the formula.
- evidence: The last row of the CAS workbook's answer reads "Effective D" and 1.53.
- source_rank: 1
- proposed_action: Follow the workbook.
- applied: true
- fingerprint: 1117edf28968

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the CAS workbook.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Every figure in parts c to e was reworked, including the duration of 1.53. Parts a and b were compared with the CIA notes.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 9, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on the risk adjustment, June 2022, p.6, 22-24, 28, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Risk_Adjustment_for_NonFinancial_Risk.pdf (sha256:aa87e24eae02972e88e769255682279dab70f020076df1fecc05e1823efd6ac8); CIA educational note on discount rates and cash flows, October 17, 2025 edition, p.12-15, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628504&fid=628505 (sha256:ba5d55e4e3429fa74681b03719336d5e186a812856f0445a5c4f8438fec5c4dc); CIA educational note on duration, August 10, 2023, p.5, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=38858&fid=17251 (sha256:b8b49f0c35ec5af64b806fe4221ba32bf860035117b4fd36efd984eb36218f5a)
- note: Not checked: The CIA Excel exhibits it cites were not opened. The difficulty rating was not reviewed. The concept Financial Statements was added because the question tests it.
