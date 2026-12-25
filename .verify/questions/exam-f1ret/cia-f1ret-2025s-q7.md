---
target: questions/exam-f1ret/cia-f1ret-2025s-q7.md
created: 2026-12-25
---

## [F-001] French labels left in the answer to (b)
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: nit
- status: open
- locus: Part b, explanation
- claim: Sommes des salaires carrières; Rente mensuelle
- evidence: The labels are French in the CIA workbook and no English is shown.
- source_rank: 1
- proposed_action: Give the English labels: total career salary, monthly pension.
- applied: false
- fingerprint: 038c7f333fc4

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved first: 3,154.78 a month from the guarantee; an account of 599,745, which pays 3,728 a month, 574 more. The participant's 559,024.98 leaves out year 30, so the note is right. Company B's plan is a cash balance plan, as the note says. The translations were read against the French. Every figure printed in the CIA files was matched to them; only our own additions differ.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q7, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (workbook), Q7b and Q7c, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx; CIA, F1RET June 2025 sample solutions (written), Q7a and Q7d, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The two labels in (b) are now in English, with the French folded below. Every number is the same in both and matches the workbook.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the labels in (b) against the workbook. The rest is unchanged since the last pass.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q7, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (workbook), Q7b and Q7c, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx; CIA, F1RET June 2025 sample solutions (written), Q7a and Q7d, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T23:14Z/74ed
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck of the figures corrected in the answer's tables. Each changed row was matched to its row in the CIA's sample solutions workbook, and every changed cell was formatted again from its stored value and number format by separate code. The rest of the file was compared with the version last checked.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q7, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (workbook), Q7b and Q7c, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx; CIA, F1RET June 2025 sample solutions (written), Q7a and Q7d, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf
- note: Every changed figure agrees with the workbook, and nothing else in the text changed.
