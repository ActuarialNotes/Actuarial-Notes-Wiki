---
target: questions/exam-f1pc/cia-f1pc-2025s-q3.md
created: 2026-12-13
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate
- run_id: 2026-12-13T21:23Z/61bb
- date: 2026-12-13
- status_set: verified
- confidence: high
- checks_run: stem diffed both ways against the booklet's English pages and the answer workbook's tabs (verify_paper.py); published answers compared line by line with the sample solutions PDF and workbook; calculation solutions recomputed from the question's tables by scripts/cia_solve.py
- sources_checked: CIA Exam F1PC Spring 2025 paper, Q3, pp. 5-6, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf; CIA Exam F1PC Spring 2025 sample solutions, Q3, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf; CIA Exam F1PC Spring 2025 answer workbook, Q3 tabs, sha256:b5bfc1ce86733541ec51246f95ba6f77985e90741b25371b1eacc5167028e953 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=MemberID-F1PC-Answer%20Sheet.xlsx; CIA Exam F1PC Spring 2025 sample solutions workbook, Q3 tabs, sha256:c0c390c1e06dde81171a113c0be7ab548a888de129475b8eef723d50671d6df6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=F1PC%20Sample%20Solutions.xlsx
- note: Transcription checked against the CIA's own files: stem diffed both ways against the booklet's English pages and the answer workbook's tabs (verify_paper.py); published answers compared line by line with the sample solutions PDF and workbook; calculation solutions recomputed from the question's tables by scripts/cia_solve.py.

## [F-001] Memo quotes other rates than part b
- entry_type: finding
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, explanation
- claim: The memo speaks of a 5% decrease and 8%.
- evidence: Part b's indicated change is -3.27%; the two answers come from different participants.
- proposed_action: Say that part c rests on a different part b.
- applied: false
- fingerprint: 963a612c2e5d

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: questions, points, tables and figures compared with the paper and answer workbook; answers compared with the sample solutions and their workbook; every calculation redone in code; objective and concept tags read against the CIA's syllabus; English translation read against the French; error notes and Actuarial Notes' own solutions recomputed or read against their sources
- sources_checked: CIA Exam F1PC June 2025 paper, Q3, pp. 5-6, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf; CIA Exam F1PC June 2025 sample solutions, Q3, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf; CIA Exam F1PC June 2025 sample solutions workbook, Q3 tabs, sha256:c0c390c1e06dde81171a113c0be7ab548a888de129475b8eef723d50671d6df6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=F1PC%20Sample%20Solutions.xlsx
