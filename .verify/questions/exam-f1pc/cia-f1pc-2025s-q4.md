---
target: questions/exam-f1pc/cia-f1pc-2025s-q4.md
created: 2026-12-13
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate
- run_id: 2026-12-13T21:23Z/61bb
- date: 2026-12-13
- status_set: in_review
- checks_run: stem diffed both ways against the booklet's English pages and the answer workbook's tabs (verify_paper.py); published answers compared line by line with the sample solutions PDF and workbook; calculation solutions recomputed from the question's tables by scripts/cia_solve.py
- sources_checked: CIA Exam F1PC Spring 2025 paper, Q4, pp. 7-8, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf; CIA Exam F1PC Spring 2025 sample solutions, Q4, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf
- note: Transcription checked against the CIA's own files: stem diffed both ways against the booklet's English pages and the answer workbook's tabs (verify_paper.py); published answers compared line by line with the sample solutions PDF and workbook; calculation solutions recomputed from the question's tables by scripts/cia_solve.py. The file also carries Actuarial Notes' additions (English translations, notes on errors in the published answers, or solutions to parts the CIA left unanswered), labelled in the file as not yet checked by a person; the status stays in_review until a person reviews them.

## [F-001] Section names of the Standards of Practice are wrong
- entry_type: finding
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part a, explanation
- claim: 1500 (Assumptions), 1600 (Reporting), 1700 (Appointed actuary's opinion)
- evidence: Standards of Practice, General Standards: 1500 is Another Person's Work, 1600 Assumptions and Methods, 1700 Reporting.
- proposed_action: Keep the participant's words and list this under "Errors in this answer".
- applied: false
- fingerprint: 37f3766bbe01

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- status_set: in_review
- checks_run: questions, points, tables and figures compared with the paper and answer workbook; answers compared with the sample solutions and their workbook; every calculation redone in code; objective and concept tags read against the CIA's syllabus; English translation read against the French; error notes and Actuarial Notes' own solutions recomputed or read against their sources
- sources_checked: CIA Exam F1PC June 2025 paper, Q4, pp. 7-8, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf; CIA Exam F1PC June 2025 sample solutions, Q4, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf; CIA Exam F1PC June 2025 sample solutions workbook, Q4 tabs, sha256:c0c390c1e06dde81171a113c0be7ab548a888de129475b8eef723d50671d6df6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=F1PC%20Sample%20Solutions.xlsx; CIA, Standards of Practice (effective April 1, 2026), sections 1500-1700, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005

## [F-002] Translation adds a word to the model's name
- entry_type: finding
- author: agent:validate-chk-pc-cia2
- run_id: 2026-12-24T00:19Z/602c
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part c (ii), English translation
- claim: a generalized linear mixed model (GLMM)
- evidence: The French reads "un modèle linéaire mixte (GLMM)", a linear mixed model.
- proposed_action: Translate the words the participant wrote.
- applied: true
- fingerprint: 65e057462ce9

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-cia2
- run_id: 2026-12-24T00:19Z/602c
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: Corrected in the question and in its sidecar. The CIA's own words are unchanged.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-cia2
- run_id: 2026-12-24T00:19Z/602c
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: second agent's check of the text Actuarial Notes wrote: each English translation read against the French sentence by sentence, every figure compared; each error note recomputed or read against the answer and its source. The CIA's own text, figures and tags were checked in the pass before this one.
- sources_checked: CIA Exam F1PC June 2025 paper, Q4, pp. 7-8, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf; CIA Exam F1PC June 2025 sample solutions, Q4, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf; CIA Exam F1PC June 2025 sample solutions workbook, Q4 tabs, sha256:c0c390c1e06dde81171a113c0be7ab548a888de129475b8eef723d50671d6df6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=F1PC%20Sample%20Solutions.xlsx
- note: A second agent, which did not write this text, has checked it, which is enough to verify it (maintainer's decision, 24 Dec 2026). No person has read it yet, so its label stays.
