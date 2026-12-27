---
target: questions/exam-f2pc/cia-f2pc-2025f-q3.md
created: 2026-12-23
---

## [F-001] One large claim added at half its size, and IBNR measured from the wrong base
- entry_type: finding
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, explanation
- claim: IBNR of -70,248 for 202302 and -1,737,228 for 202402
- evidence: Each large claim is 10,000 (part a). The 202302 row adds 5,000, so its reported claims should be 33,235,178 and its ultimate 33,159,930. The answer then takes IBNR from the reported claims without the large claims. Taken from the reported claims with them, it is -75,248 for 202302 and -1,747,228 for 202402 on the answer's own factors.
- proposed_action: Keep the participant's words and list this under "Errors in this answer".
- applied: false
- fingerprint: b3655baae839

## [F-002] Factors said to be unchanged differ from question 2
- entry_type: finding
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part c, explanation
- claim: CDF will remain the same, so no need to recalculate anything
- evidence: The factors used are 0.9541 and 0.9977; question 2's sample answer, by another participant, has 0.9597 and 0.9991.
- proposed_action: Keep the participant's words and list this under "Errors in this answer".
- applied: false
- fingerprint: e8cd11fd82df

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: questions, points, tables and figures compared with the paper and answer workbook; answers compared with the sample solutions and their workbook; every calculation redone in code; objective and concept tags read against the CIA's syllabus
- sources_checked: CIA Exam F2PC Fall 2025 paper, Q3, pp. 3-5, sha256:a2172d478d41143fe7f1d606208d775b7b1cc93d3ef17b53da71490f2d6ef068 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2-2025-1-PC-EQ-EN-FR.pdf; CIA Exam F2PC Fall 2025 sample solutions, Q3, sha256:b1bc94e17224e3e05e0bde4f43beb214fb3e8d8c6c063578bb640c7932fa4aa0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/Fall%202025%20F2PC%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2PC Fall 2025 sample solutions workbook, Q3 tabs, sha256:5dc6bc17c9247ddf0ab49092ccbb56d878a566e864d991f21c0634eb75db0a94 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2PC%20Sample%20solutions.xlsx

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The error note under part c now says this, with the right figures. The answer is kept as the CIA printed it.

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- status_set: in_review
- checks_run: questions, points, tables and figures compared with the paper and answer workbook; answers compared with the sample solutions and their workbook; every calculation redone in code; objective and concept tags read against the CIA's syllabus; error notes, where there are any, recomputed and read against the sources
- sources_checked: CIA Exam F2PC Fall 2025 paper, Q3, pp. 3-5, sha256:a2172d478d41143fe7f1d606208d775b7b1cc93d3ef17b53da71490f2d6ef068 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2-2025-1-PC-EQ-EN-FR.pdf; CIA Exam F2PC Fall 2025 sample solutions, Q3, sha256:b1bc94e17224e3e05e0bde4f43beb214fb3e8d8c6c063578bb640c7932fa4aa0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/Fall%202025%20F2PC%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2PC Fall 2025 sample solutions workbook, Q3 tabs, sha256:5dc6bc17c9247ddf0ab49092ccbb56d878a566e864d991f21c0634eb75db0a94 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2PC%20Sample%20solutions.xlsx
- note: The checks pass. The file carries Actuarial Notes' own additions (an English translation, an error note, or both), so it stays in review until a person has read them.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-cia2
- run_id: 2026-12-24T00:19Z/602c
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: second agent's check of the text Actuarial Notes wrote: each error note recomputed or read against the answer and its source. The CIA's own text, figures and tags were checked in the pass before this one.
- sources_checked: CIA Exam F2PC Fall 2025 paper, Q3, pp. 3-5, sha256:a2172d478d41143fe7f1d606208d775b7b1cc93d3ef17b53da71490f2d6ef068 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2-2025-1-PC-EQ-EN-FR.pdf; CIA Exam F2PC Fall 2025 sample solutions, Q3, sha256:b1bc94e17224e3e05e0bde4f43beb214fb3e8d8c6c063578bb640c7932fa4aa0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/Fall%202025%20F2PC%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2PC Fall 2025 sample solutions workbook, Q3 tabs, sha256:5dc6bc17c9247ddf0ab49092ccbb56d878a566e864d991f21c0634eb75db0a94 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2PC%20Sample%20solutions.xlsx
- note: A second agent, which did not write this text, has checked it, which is enough to verify it (maintainer's decision, 24 Dec 2026). No person has read it yet, so its label stays.
