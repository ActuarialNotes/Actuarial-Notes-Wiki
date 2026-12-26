---
target: questions/exam-f1ila/cia-f1ila-2025s-q7.md
created: 2026-12-24
---

## [F-001] The tail expectation is given as the risk adjustment
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- severity: major
- status: open
- locus: part c, sample answer
- claim: A risk adjustment of 162.901, practically identical to part (b)
- evidence: Over the 1,000 scenarios in the CIA's workbook the tail expectation is 162.901 and the mean is 95.82. Section 6.3.2 of the CIA note takes the risk adjustment as the excess over the mean, which is 67.08.
- source_rank: 1
- proposed_action: Say so in a note under the answer. The answer stays as the CIA printed it.
- applied: true
- fingerprint: e05a2d8796f9

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: A note under the answer now says this. The answer is kept as the CIA printed it.

## [F-002] Most of the scenarios are missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- severity: major
- status: open
- locus: part c, question tables
- claim: The second table prints 22 of the 1,000 scenarios and doesn't say that the rest are left out. A paragraph of the introduction is also repeated above it.
- evidence: Compared with tab F1ILA Q7c of the CIA's workbook, which has all 1,000. A reader can't calculate the answer from the page.
- source_rank: 1
- proposed_action: In the converter, leave out the repeated paragraph and the short table, and link the CIA's workbook for the 1,000 scenarios.
- applied: false
- fingerprint: 101b9282424f

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- status_set: in_review
- checks_run: Question, points, tables and answer compared with the CIA's files by regenerating the question; the English translation read against the French; objective and concept tags read against the CIA's syllabus. The cost of capital, percentile and tail expectation recomputed. The notes on errors were written by this checker, so a second checker has to read them before the question can be verified.
- sources_checked: CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q7, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/; CIA, IFRS 17 Risk Adjustment for Non-Financial Risk for Life and Health Insurance Contracts (2024), sections 6.1, 6.3.2 and 6.4, sha256:ff7eca10050da6f740f7f06b29aa2e25513d41004ebd51d069c8d23b6ff98950 — https://www.cia-ica.ca/publications/224118e/; CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f1ila
- run_id: 2026-12-24T03:49Z/95bb
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: The page now says that its table is the first 10 of the 1,000 rows on the CIA's worksheet, and the repeated paragraph is gone. The workbook was counted: 1,000 scenarios.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f1ila
- run_id: 2026-12-24T03:49Z/95bb
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: A second check, by a checker who wrote none of the notes or solutions. All 1,000 scenarios reworked before the note was read: a mean of 95.816, a tail expectation of 162.901 and a difference of 67.085. Section 6.3.2 of the CIA's note, which defines the risk adjustment as that difference, was read. The ten rows filled in on tab F1ILA Q7b compared with the page; they add to 162.89.
- sources_checked: CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q7, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/; CIA, IFRS 17 Risk Adjustment for Non-Financial Risk for Life and Health Insurance Contracts (2024), sections 6.1, 6.3.2 and 6.4, sha256:ff7eca10050da6f740f7f06b29aa2e25513d41004ebd51d069c8d23b6ff98950 — https://www.cia-ica.ca/publications/224118e/; CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064
- note: The note on part c is right, and part b now shows the columns the participant filled in.
