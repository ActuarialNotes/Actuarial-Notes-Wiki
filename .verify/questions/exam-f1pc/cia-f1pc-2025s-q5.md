---
target: questions/exam-f1pc/cia-f1pc-2025s-q5.md
created: 2026-12-13
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate
- run_id: 2026-12-13T21:23Z/61bb
- date: 2026-12-13
- status_set: in_review
- checks_run: stem diffed both ways against the booklet's English pages and the answer workbook's tabs (verify_paper.py); published answers compared line by line with the sample solutions PDF and workbook; calculation solutions recomputed from the question's tables by scripts/cia_solve.py
- sources_checked: CIA Exam F1PC Spring 2025 paper, Q5, pp. 9-11, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf; CIA Exam F1PC Spring 2025 sample solutions, Q5, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf; CIA Exam F1PC Spring 2025 answer workbook, Q5 tabs, sha256:b5bfc1ce86733541ec51246f95ba6f77985e90741b25371b1eacc5167028e953 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=MemberID-F1PC-Answer%20Sheet.xlsx; CIA Exam F1PC Spring 2025 sample solutions workbook, Q5 tabs, sha256:c0c390c1e06dde81171a113c0be7ab548a888de129475b8eef723d50671d6df6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=F1PC%20Sample%20Solutions.xlsx
- note: Transcription checked against the CIA's own files: stem diffed both ways against the booklet's English pages and the answer workbook's tabs (verify_paper.py); published answers compared line by line with the sample solutions PDF and workbook; calculation solutions recomputed from the question's tables by scripts/cia_solve.py. The file also carries Actuarial Notes' additions (English translations, notes on errors in the published answers, or solutions to parts the CIA left unanswered), labelled in the file as not yet checked by a person; the status stays in_review until a person reviews them. The stem diff's remaining lead is the workbook's own wording, which differs from the booklet's; the stem follows the booklet.

## [F-001] Our notes blamed the trend factor for a double count
- entry_type: finding
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- severity: major
- status: open
- locus: Parts c and d, errors notes
- claim: The trend factor is wrong. Its trended losses of 64,358,559 put a factor of 2.617 on the 24,591,400 of ultimate loss and ALAE.
- evidence: Sample solutions workbook, tab F1PC Q5c: the trended losses are (24,591,400 + 20,000,000) x 1.3121 x 1.10 = 64,358,559. The trend is right; the 20,000,000 of 2024 loss and LAE is counted twice. Part d's 57,272,834 starts from the same sum. The corrected figures already in the notes (ratio 72.2%, about +16%; 1,732, 3,154 and about +31%) stand.
- proposed_action: Correct the notes file and regenerate the question.
- applied: true
- fingerprint: bc0580491eb0

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- status_set: in_review
- checks_run: questions, points, tables and figures compared with the paper and answer workbook; answers compared with the sample solutions and their workbook; every calculation redone in code; objective and concept tags read against the CIA's syllabus; English translation read against the French; error notes and Actuarial Notes' own solutions recomputed or read against their sources
- sources_checked: CIA Exam F1PC June 2025 paper, Q5, pp. 9-11, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf; CIA Exam F1PC June 2025 sample solutions, Q5, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf; CIA Exam F1PC June 2025 sample solutions workbook, Q5 tabs, sha256:c0c390c1e06dde81171a113c0be7ab548a888de129475b8eef723d50671d6df6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=F1PC%20Sample%20Solutions.xlsx

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The notes on parts c and d now name the double count, and the question was regenerated; nothing else in it changed.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-cia2
- run_id: 2026-12-24T00:19Z/602c
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: second agent's check of the text Actuarial Notes wrote: each error note recomputed or read against the answer and its source. The CIA's own text, figures and tags were checked in the pass before this one.
- sources_checked: CIA Exam F1PC June 2025 paper, Q5, pp. 9-11, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf; CIA Exam F1PC June 2025 sample solutions, Q5, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf; CIA Exam F1PC June 2025 sample solutions workbook, Q5 tabs, sha256:c0c390c1e06dde81171a113c0be7ab548a888de129475b8eef723d50671d6df6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=F1PC%20Sample%20Solutions.xlsx
- note: A second agent, which did not write this text, has checked it, which is enough to verify it (maintainer's decision, 24 Dec 2026). No person has read it yet, so its label stays.
