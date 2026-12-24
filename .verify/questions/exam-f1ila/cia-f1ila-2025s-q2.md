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
