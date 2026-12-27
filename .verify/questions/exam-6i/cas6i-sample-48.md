---
target: questions/exam-6i/cas6i-sample-48.md
created: 2026-12-23
---

## [F-001] The opening liability is overstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: major
- status: open
- locus: part a, answer
- claim: The answer gives a liability for remaining coverage of 2,500.
- evidence: At the start it is the premium received less acquisition costs paid, 2,500 - 250 = 2,250 (CIA note, p.24). The parts agree: 1,625 claims + 70 maintenance + 162.5 risk adjustment + 392.5 margin = 2,250.
- source_rank: 1
- proposed_action: Add a note giving 2,250.
- applied: false
- fingerprint: efe947caaf6f

## [F-002] The maintenance expenses carry the wrong year
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: minor
- status: open
- locus: question, table
- claim: The question says the maintenance expenses are incurred in 2023.
- evidence: The contracts are issued on January 1, 2024, and the answer uses the expenses in 2024.
- source_rank: 1
- proposed_action: Keep the note under the answer.
- applied: false
- fingerprint: b1dd4449bd26

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: A note under the answer gives the correction.

## [F-003] A mark ran into the reference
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

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the CAS workbook.

## [F-004] The margin was rounded down
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: nit
- status: open
- locus: part a, answer
- claim: The contractual service margin was printed as 392.
- evidence: The CAS workbook's cell holds 392.5 and displays 393.
- source_rank: 1
- proposed_action: Follow the workbook.
- applied: true
- fingerprint: 36588cfd4987

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Corrected from the CAS workbook.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Every figure in parts a to c was reworked. Part d was compared with the CIA note.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 22, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on the liability for remaining coverage, June 2022, p.18, 22-26, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Actuarial_Considerations_Related_to_Liability.pdf (sha256:a7e5ecea716dc20bffcc88045f20c950e71400ac3de3bfb1544736dac46a0333)
- note: Not checked: The Excel illustration it cites and form page 20.14 were not opened. The difficulty rating was not reviewed.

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
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. Every figure in parts a to c was reworked. Part d was compared with the CIA note. The editor's notes were then compared with the same sources, and the figures in them reworked.
- sources_checked: CAS, IFRS 17 Sample Questions workbook, December 2024, question 22, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934); CIA educational note on the liability for remaining coverage, June 2022, p.18, 22-26, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Actuarial_Considerations_Related_to_Liability.pdf (sha256:a7e5ecea716dc20bffcc88045f20c950e71400ac3de3bfb1544736dac46a0333)
- note: Not checked: The Excel illustration it cites and form page 20.14 were not opened. The difficulty rating was not reviewed.
