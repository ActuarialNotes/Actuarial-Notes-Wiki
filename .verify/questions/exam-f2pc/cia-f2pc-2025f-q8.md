---
target: questions/exam-f2pc/cia-f2pc-2025f-q8.md
created: 2026-12-23
---

## [F-001] Capital is held on one year of unpaid claims, not all of them
- entry_type: finding
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part a, explanation
- claim: Risk adjustment 34,122, 1.14%
- evidence: Under the cost of capital method, capital is held on all claims still unpaid: 20% of 3,000,000 = 600,000 in year 1, a charge of 36,000. Discounted, the charges are 34,285.71 and 3,265.31, so the risk adjustment is 37,551, or 1.25%.
- proposed_action: Keep the participant's words and list this under "Errors in this answer".
- applied: false
- fingerprint: 0a3cae2cd7a6

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: questions, points, tables and figures compared with the paper and answer workbook; answers compared with the sample solutions and their workbook; every calculation redone in code; objective and concept tags read against the CIA's syllabus
- sources_checked: CIA Exam F2PC Fall 2025 paper, Q8, pp. 11-13, sha256:a2172d478d41143fe7f1d606208d775b7b1cc93d3ef17b53da71490f2d6ef068 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2-2025-1-PC-EQ-EN-FR.pdf; CIA Exam F2PC Fall 2025 sample solutions, Q8, sha256:b1bc94e17224e3e05e0bde4f43beb214fb3e8d8c6c063578bb640c7932fa4aa0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/Fall%202025%20F2PC%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2PC Fall 2025 sample solutions workbook, Q8 tabs, sha256:5dc6bc17c9247ddf0ab49092ccbb56d878a566e864d991f21c0634eb75db0a94 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2PC%20Sample%20solutions.xlsx

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The error note under part a now says this, with the right figures. The answer is kept as the CIA printed it.

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- status_set: in_review
- checks_run: questions, points, tables and figures compared with the paper and answer workbook; answers compared with the sample solutions and their workbook; every calculation redone in code; objective and concept tags read against the CIA's syllabus; error notes, where there are any, recomputed and read against the sources
- sources_checked: CIA Exam F2PC Fall 2025 paper, Q8, pp. 11-13, sha256:a2172d478d41143fe7f1d606208d775b7b1cc93d3ef17b53da71490f2d6ef068 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2-2025-1-PC-EQ-EN-FR.pdf; CIA Exam F2PC Fall 2025 sample solutions, Q8, sha256:b1bc94e17224e3e05e0bde4f43beb214fb3e8d8c6c063578bb640c7932fa4aa0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/Fall%202025%20F2PC%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2PC Fall 2025 sample solutions workbook, Q8 tabs, sha256:5dc6bc17c9247ddf0ab49092ccbb56d878a566e864d991f21c0634eb75db0a94 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2PC%20Sample%20solutions.xlsx
- note: The checks pass. The file carries Actuarial Notes' own additions (an English translation, an error note, or both), so it stays in review until a person has read them.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-cia2
- run_id: 2026-12-24T00:19Z/602c
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: second agent's check of the text Actuarial Notes wrote: each error note recomputed or read against the answer and its source. The CIA's own text, figures and tags were checked in the pass before this one.
- sources_checked: CIA Exam F2PC Fall 2025 paper, Q8, pp. 11-13, sha256:a2172d478d41143fe7f1d606208d775b7b1cc93d3ef17b53da71490f2d6ef068 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2-2025-1-PC-EQ-EN-FR.pdf; CIA Exam F2PC Fall 2025 sample solutions, Q8, sha256:b1bc94e17224e3e05e0bde4f43beb214fb3e8d8c6c063578bb640c7932fa4aa0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/Fall%202025%20F2PC%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2PC Fall 2025 sample solutions workbook, Q8 tabs, sha256:5dc6bc17c9247ddf0ab49092ccbb56d878a566e864d991f21c0634eb75db0a94 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2PC%20Sample%20solutions.xlsx
- note: A second agent, which did not write this text, has checked it, which is enough to verify it (maintainer's decision, 24 Dec 2026). No person has read it yet, so its label stays.
