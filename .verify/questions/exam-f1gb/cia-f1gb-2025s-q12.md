---
target: questions/exam-f1gb/cia-f1gb-2025s-q12.md
created: 2026-12-24
---

## [F-001] A participant's 2025 Canada Pension Plan amount is wrong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- severity: minor
- status: open
- locus: part c (ii)
- claim: The answer to part c takes $583.32 as the fixed amount for 2025 and writes 0.75% for 75%.
- evidence: The Government of Canada's amounts for January to March 2025 give $598.49 a month. The benefit is then $1,348.49 a month.
- proposed_action: Add a note under the answer.
- applied: true
- fingerprint: 1b974902f3a6

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Paper and answers compared in code with the CIA's files and reproduced exactly by the converter. The figures were recomputed.
- sources_checked: CIA, Exam F1GB, May 2025, paper, sha256:114b0f93c72761819df88bf90ed42d010a44280275f68c42c786a9943752a3ec — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=820887&fid=820888; CIA, Exam F1GB, May 2025, sample solutions, sha256:f7137039607f08130b3a64e97f8caafa2e3cdcc9f7bd1eb8116e8f1a860b7057 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=820887&fid=820888; Employment and Social Development Canada, Canada Pension Plan and Old Age Security, quarterly report January to March 2025, disability flat-rate amount, sha256:1009fcb3a43aa3ec5d38a4396b7a27844a2204cd8a31b7db5de0e1517ca83d2b — https://www.canada.ca/en/employment-social-development/programs/pensions/pension/statistics/2025-quarterly-january-march.html

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: A note under the answer now states the error and the corrected figures or rule.
