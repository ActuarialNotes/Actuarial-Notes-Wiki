---
target: questions/exam-f1ret/cia-f1ret-2025s-q4.md
created: 2026-12-25
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved first: 511,538.46; 50,343 / 12.907 = 3,900.44; PUC 5,700 and 8.75%; EAN 9.5% and 5,768.5. Entry at 30 is the reading the table supports, and the solution states it. Both error notes are right. The translations were read against the French. Every figure printed in the CIA files was matched to them; only our own additions differ.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q4, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (workbook), Q4c to Q4e, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx; CIA, F1RET June 2025 sample solutions (written), Q4, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf

## [F-001] Table rows split where the booklet wraps a line
- entry_type: finding
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- severity: nit
- status: open
- locus: Part b, Table 2 and Part e, stem table
- claim: PV of past-service benefits for all in-service | 3,900, then a row "members, allowing for future salary increases" with no value
- evidence: In the booklet, p. 9, each of these is one row with one value. In part (b), the row "Valuation date" is split the same way around "January 1, 2025". Each value still stands beside the start of its label.
- source_rank: 1
- proposed_action: Join the split rows. The answer to (e) already prints four of the labels whole.
- applied: false
- fingerprint: f7b7e89e78cf
