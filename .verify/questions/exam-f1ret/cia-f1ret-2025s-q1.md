---
target: questions/exam-f1ret/cia-f1ret-2025s-q1.md
created: 2026-12-25
---

## [F-001] 1(e) prints an advantage as a disadvantage and gives no recommendation
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: minor
- status: open
- locus: Part e, explanation
- claim: CAE: … Disadvantage: simpler for employees to understand
- evidence: The French says the same, so the translation is right. The question also asks for a recommendation to the sponsors, and the answer gives none.
- source_rank: 1
- proposed_action: Add an error note: being simpler is an advantage, and the recommendation is missing.
- applied: false
- fingerprint: f31c6f60ff78

## [F-002] French labels left in the answers to (a) and (b)
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: nit
- status: open
- locus: Parts a and b, explanation
- claim: Régime 1, Régime 2, années, taux d'accum
- evidence: The labels are French in the CIA workbook and no English is shown.
- source_rank: 1
- proposed_action: Give the English labels through the translation file: Plan 1, Plan 2, years, accrual rate.
- applied: false
- fingerprint: 38cf5dc1f9e3

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved first: 22,507.50, 44,820, 1.9913, 27,453.18, 44,393.02 and 0.928%. The four answers on solvency reserve accounts agree with the guideline. The translations were read against the French. Every figure printed in the CIA files was matched to them; only our own additions differ.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q1, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (workbook), Q1a and Q1b, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx; CIA, F1RET June 2025 sample solutions (written), Q1c to Q1e, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf; Alberta Superintendent of Pensions, Interpretive Guideline 07: Solvency Reserve Account (March 2015), pp. 1-3, sha256:ae53fc0c95581c82ca2abb42078cc5198c5a7d9a1aecc4e63a596eb8734cd5a0

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The note under (e) says both things: being simpler is an advantage, and no recommendation is given. The answer read again in the CIA solutions, p. 5, which prints it that way.

## [F-002/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The labels in (a) and (b) now have English versions that match the workbook, with the French folded below. Every number is the same in both.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the English labels in (a) and (b), against the workbook, and of the note under (e), against the written solutions. The rest is unchanged since the last pass.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q1, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (workbook), Q1a and Q1b, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx; CIA, F1RET June 2025 sample solutions (written), Q1c to Q1e, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf; Alberta Superintendent of Pensions, Interpretive Guideline 07: Solvency Reserve Account (March 2015), pp. 1-3, sha256:ae53fc0c95581c82ca2abb42078cc5198c5a7d9a1aecc4e63a596eb8734cd5a0
