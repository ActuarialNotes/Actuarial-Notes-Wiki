---
target: questions/exam-f1ret/cia-f1ret-2025s-q8.md
created: 2026-12-25
---

## [F-001] An assumption in 8(a) is left in French
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: minor
- status: open
- locus: Parts a and b, explanation
- claim: J'assume des décrément de début d'année; Red equiv actuariell; Salaire; Age début pmt
- evidence: The first is the participant's timing assumption, that decrements happen at the start of the year. The figures depend on it and an English reader can't see it.
- source_rank: 1
- proposed_action: Translate it, and the French headings, through the translation file.
- applied: false
- fingerprint: dbe983d8b8b4

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved first: 52,366; 56,071 and 82,691, a ratio of 147.5%. The annuity of 9.25 is used, though the table rounds it to 9.2. The solution to (c)(ii) agrees with the Act and Regulation it cites. The translations were read against the French. Every figure printed in the CIA files was matched to them; only our own additions differ.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q8, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (workbook), Q8a and Q8b, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx; CIA, F1RET June 2025 sample solutions (written), Q8c to Q8e, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf; Ontario, R.R.O. 1990, Regulation 909, sections 40, 41 and 44, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc; Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, sections 26 to 29 — https://www.ontario.ca/laws/statute/90p08

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The timing assumption in (a) and the headings in (a) and (b) are now in English, with the French folded below. Every number is the same in both and matches the workbook.

## [F-002] A leftover table and a missing remark in (a)
- entry_type: finding
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- severity: minor
- status: open
- locus: Part a, stem and explanation
- claim: Table 1 appears a second time in (a), with nothing beside "Early retirement benefit"
- evidence: In the booklet, p. 21, part (a) has no table; Table 1 is in the stem, complete. In the workbook, cell J32, above the reduction column, the participant also wrote "Comme la reduction est assez élevé on doit faire le test pour reducation actu". It explains why the column of equivalent reductions is there, and the page leaves it out.
- source_rank: 1
- proposed_action: Delete the second Table 1. Add the remark to the original answer, and in English: "As the reduction is quite large, we must test it against the actuarial reduction."
- applied: false
- fingerprint: 040ec93ba8b6

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the translations in (a) and (b) against the workbook. Two slips of the conversion found in (a); no figure or answer depends on them. The rest is unchanged since the last pass.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q8, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (workbook), Q8a and Q8b, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx; CIA, F1RET June 2025 sample solutions (written), Q8c to Q8e, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf; Ontario, R.R.O. 1990, Regulation 909, sections 40, 41 and 44, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc; Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, sections 26 to 29 — https://www.ontario.ca/laws/statute/90p08

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T21:00Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The deletion in part (a) only. In the booklet, Table 1 is printed once, before part (a), and the stem has all four rows; part (a) has no table. No other text changed since the last pass. This settles the first half of F-002. F-002 stays open for its second half, the remark in workbook cell J32, which is not on the page yet.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q8, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (workbook), Q8a and Q8b, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx; CIA, F1RET June 2025 sample solutions (written), Q8c to Q8e, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf; Ontario, R.R.O. 1990, Regulation 909, sections 40, 41 and 44, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc; Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, sections 26 to 29 — https://www.ontario.ca/laws/statute/90p08

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T23:14Z/74ed
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck of the figures corrected in the answer's tables. Each changed row was matched to its row in the CIA's sample solutions workbook, and every changed cell was formatted again from its stored value and number format by separate code. The rest of the file was compared with the version last checked.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q8, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (workbook), Q8a and Q8b, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx; CIA, F1RET June 2025 sample solutions (written), Q8c to Q8e, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf; Ontario, R.R.O. 1990, Regulation 909, sections 40, 41 and 44, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc; Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, sections 26 to 29 — https://www.ontario.ca/laws/statute/90p08
- note: Every changed figure agrees with the workbook, and nothing else in the text changed.
