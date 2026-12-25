---
target: questions/exam-f1ila/cia-f1ila-2025s-q2.md
created: 2026-12-24
---

## [F-001] The present value is wrong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- severity: major
- status: open
- locus: part a, sample answer
- claim: A present value of -19,043.35
- evidence: The cash flows add to about -2.18 million before discounting. The worksheet formula multiplies by 1.03% where it needed 1.03. At 3% compounded continuously the present value is about -1.90 million.
- source_rank: 1
- proposed_action: Say so in a note under the answer. The answer stays as the CIA printed it.
- applied: true
- fingerprint: b29bf6621caa

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: A note under the answer now says this. The answer is kept as the CIA printed it.

## [F-002] No answer to part c
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- severity: minor
- status: open
- locus: part c, solution
- claim: The page says that the CIA's answer is on a worksheet tab that its workbook doesn't have.
- evidence: Checked in the CIA's workbook: there is no such tab.
- source_rank: 1
- proposed_action: Add a solution by Actuarial Notes, computed from the question's own table.
- applied: false
- fingerprint: 896e966fe10a

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- status_set: in_review
- checks_run: Question, points, tables and answer compared with the CIA's files by regenerating the question; the English translation read against the French; objective and concept tags read against the CIA's syllabus. Every cash flow recomputed. The notes on errors were written by this checker, so a second checker has to read them before the question can be verified.
- sources_checked: CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q2, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/; CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064

## [F-003] The participant's answer to part c is left out
- entry_type: finding
- author: agent:validate-chk2-f1ila
- run_id: 2026-12-24T03:49Z/95bb
- date: 2026-12-24
- severity: major
- status: open
- locus: part c, answer
- claim: The page says the CIA's answer is on a tab, "F1AIR Q2b", that the workbook doesn't have, and that the CIA published no answer to this part.
- evidence: The CIA's workbook has a tab F1AIR Q2c with a complete answer: the fund, the guarantee under Feature #3, the cash flows and a present value of 203,527.95. The PDF names the wrong tab. The present value repeats the slip of part a, multiplying by 1.03% where it needed 1.03. At 3% compounded continuously the same cash flows are worth 20,287,568, which agrees with the solution by Actuarial Notes.
- source_rank: 1
- proposed_action: Print the answer from tab F1AIR Q2c, translate it, and add a note on the present value. The solution by Actuarial Notes is then not needed, or should no longer say that the CIA published no answer.
- applied: false
- fingerprint: 3ecbde50944a

## [F-004] The margin offset is shown as 0%
- entry_type: finding
- author: agent:validate-chk2-f1ila
- run_id: 2026-12-24T03:49Z/95bb
- date: 2026-12-24
- severity: nit
- status: open
- locus: part a, answer table
- claim: Margin offset: 0%
- evidence: The cell holds 0.005, which is the 0.5% the question gives. The cell's format shows whole percentages only, and the cash flows use 0.5%.
- source_rank: 1
- proposed_action: Show 0.5% in the table.
- applied: false
- fingerprint: 2217924d2992

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f1ila
- run_id: 2026-12-24T03:49Z/95bb
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: Replaced by the finding above. The workbook does have an answer to part c, on tab F1AIR Q2c.

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk2-f1ila
- run_id: 2026-12-24T03:49Z/95bb
- date: 2026-12-24
- status_set: in_review
- checks_run: A second check, by a checker who wrote none of the notes or solutions. Part a reworked from the workbook before the note was read: the cash flows add to -2,175,268 and are worth -1,900,677 at 3% compounded continuously. The solution to part c recomputed: 22,616,145 of payments less 2,328,578 of margin offset is 20,287,568.
- sources_checked: CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q2, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/; CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064
- note: The note on part a and the figures of the solution to part c are right. The question stays in review because the participant's own answer to part c is missing from the page.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f1ila
- run_id: 2026-12-24T03:53Z/0bfd
- date: 2026-12-24
- resolves: F-003
- status: resolved
- note: The page now prints the participant's answer from tab F1AIR Q2c, with a translation and a note on its present value.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f1ila
- run_id: 2026-12-24T03:53Z/0bfd
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Part c's table compared with tab F1AIR Q2c, cell by cell, in the French answer and in the translation: 99 cells each, none different. The translated headings and labels read against the French. The present value reworked from the printed cash flows: 20,352,795 at 3% compounded once a year and 20,287,568 at 3% compounded continuously, against the 203,527.95 printed. The only other change since the last check is that our own solution to part c is gone.
- sources_checked: CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q2, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/; CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064
- note: The answer, its translation and both points of its note are right.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T23:14Z/74ed
- date: 2026-12-25
- resolves: F-004
- status: resolved
- note: The table no longer shows 0%. It now shows 1%, as the workbook does, and a new issue covers that figure.

## [F-005] The margin offset is shown as 1%
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T23:14Z/74ed
- date: 2026-12-25
- severity: nit
- status: open
- locus: Parts (a) and (b), the answers' tables
- claim: Margin offset: 1%
- evidence: The cell in the CIA's sample solutions workbook, tab F1AIR Q2a, row 23, holds 0.005, which is the 0.5% the question gives. Its format shows whole percentages, so the workbook shows 1%. The cash flows use 0.5%.
- source_rank: 1
- proposed_action: Show 0.5% in the table, or add a note that the cell holds 0.5%.
- applied: false
- fingerprint: 4ac92f05b969

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T23:14Z/74ed
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck of the figures corrected in the answer's tables. Each changed row was matched to its row in the CIA's sample solutions workbook, and every changed cell was formatted again from its stored value and number format by separate code. The rest of the file was compared with the version last checked.
- sources_checked: CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q2, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/; CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064; CIA, sample solutions workbook, sha256:d4a88e348e01f4c447adee6470e0d014777c17cf94232f7ddd0f2bd90ceaac13 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=708240&fid=708241#member=F1ILA%20Sample%20Solutions.xlsx
- note: Every changed figure agrees with the workbook, and nothing else in the text changed.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T23:14Z/f95d
- date: 2026-12-25
- resolves: F-005
- status: resolved
- note: Replaced by the next issue: this one named part (b), but the second table is in part (c).

## [F-006] The margin offset is shown as 1% in parts (a) and (c)
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T23:14Z/f95d
- date: 2026-12-25
- severity: nit
- status: open
- locus: Parts (a) and (c), the first table of each answer
- claim: The margin offset reads 1% in both tables.
- evidence: In the CIA's sample solutions workbook, cells E23 of tab F1AIR Q2a and E25 of tab F1AIR Q2c hold 0.005, which is the 0.5% the question gives. Their format shows whole percentages, so the workbook shows 1%.
- source_rank: 1
- proposed_action: Show 0.5% in the tables, or add a note that the cells hold 0.5%.
- applied: false
- fingerprint: 47acfd71f1fc
