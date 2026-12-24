---
target: questions/exam-f1pc/cia-f1pc-2025s-q6.md
created: 2026-12-13
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate
- run_id: 2026-12-13T21:23Z/61bb
- date: 2026-12-13
- status_set: in_review
- checks_run: stem diffed both ways against the booklet's English pages and the answer workbook's tabs (verify_paper.py); published answers compared line by line with the sample solutions PDF and workbook; calculation solutions recomputed from the question's tables by scripts/cia_solve.py
- sources_checked: CIA Exam F1PC Spring 2025 paper, Q6, pp. 12, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf; CIA Exam F1PC Spring 2025 sample solutions, Q6, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf; CIA Exam F1PC Spring 2025 answer workbook, Q6 tabs, sha256:b5bfc1ce86733541ec51246f95ba6f77985e90741b25371b1eacc5167028e953 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=MemberID-F1PC-Answer%20Sheet.xlsx; CIA Exam F1PC Spring 2025 sample solutions workbook, Q6 tabs, sha256:c0c390c1e06dde81171a113c0be7ab548a888de129475b8eef723d50671d6df6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=F1PC%20Sample%20Solutions.xlsx
- note: Transcription checked against the CIA's own files: stem diffed both ways against the booklet's English pages and the answer workbook's tabs (verify_paper.py); published answers compared line by line with the sample solutions PDF and workbook; calculation solutions recomputed from the question's tables by scripts/cia_solve.py. The file also carries Actuarial Notes' additions (English translations, notes on errors in the published answers, or solutions to parts the CIA left unanswered), labelled in the file as not yet checked by a person; the status stays in_review until a person reviews them.

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- status_set: in_review
- checks_run: questions, points, tables and figures compared with the paper and answer workbook; answers compared with the sample solutions and their workbook; every calculation redone in code; objective and concept tags read against the CIA's syllabus; English translation read against the French; error notes and Actuarial Notes' own solutions recomputed or read against their sources
- sources_checked: CIA Exam F1PC June 2025 paper, Q6, pp. 12, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf; CIA Exam F1PC June 2025 sample solutions, Q6, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf; CIA Exam F1PC June 2025 sample solutions workbook, Q6 tabs, sha256:c0c390c1e06dde81171a113c0be7ab548a888de129475b8eef723d50671d6df6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=F1PC%20Sample%20Solutions.xlsx; FSCO, Bulletin A-1/01, sha256:f288bb55556ff52bd354c558e679322fa0032beb4d8c842bc28bac640277f80a — https://www.fsrao.ca/media/6941/download; CIA, Bias and Fairness in Pricing and Underwriting of P&C Risks (2023), sha256:558193e3d8344daf933360215a5e1463758c5d833da639bd91b280febfbf8bb2 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36259&fid=17085; Office of the Privacy Commissioner of Canada, PIPEDA fair information principles, sha256:ff5b8e128ac150661050eacc824f51e51dc8627eb2f6cfcf36dfd09874be163f — https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-cia2
- run_id: 2026-12-24T00:19Z/602c
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: second agent's check of the text Actuarial Notes wrote: each English translation read against the French sentence by sentence, every figure compared; written solutions read against the documents they cite. The CIA's own text, figures and tags were checked in the pass before this one.
- sources_checked: CIA Exam F1PC June 2025 paper, Q6, pp. 12, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf; CIA Exam F1PC June 2025 sample solutions, Q6, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf; CIA Exam F1PC June 2025 sample solutions workbook, Q6 tabs, sha256:c0c390c1e06dde81171a113c0be7ab548a888de129475b8eef723d50671d6df6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=F1PC%20Sample%20Solutions.xlsx; FSCO, Bulletin A-1/01, sha256:f288bb55556ff52bd354c558e679322fa0032beb4d8c842bc28bac640277f80a — https://www.fsrao.ca/media/6941/download; CIA, Bias and Fairness in Pricing and Underwriting of P&C Risks (2023), sha256:558193e3d8344daf933360215a5e1463758c5d833da639bd91b280febfbf8bb2 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36259&fid=17085
- note: A second agent, which did not write this text, has checked it, which is enough to verify it (maintainer's decision, 24 Dec 2026). No person has read it yet, so its label stays.
