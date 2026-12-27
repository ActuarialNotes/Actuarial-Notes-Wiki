---
target: questions/exam-f1gb/cia-f1gb-2025s-q10.md
created: 2026-12-24
---

## [F-001] A participant's stop-loss recovery ignores the out-of-pocket limit
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- severity: minor
- status: open
- locus: part d
- claim: The answer to part d has the plan paying $14,000 for Employee 2 and recovering $4,000.
- evidence: Part a has the plan paying $15,000 for Employee 2 and $5,000 for Employee 1, so the recovery is $5,000 for Employee 2 and nothing for Employee 1.
- proposed_action: Add a note under the answer.
- applied: true
- fingerprint: 4f862e7a15d1

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Paper and answers compared in code with the CIA's files and reproduced exactly by the converter. The figures were recomputed.
- sources_checked: CIA, Exam F1GB, May 2025, paper, sha256:114b0f93c72761819df88bf90ed42d010a44280275f68c42c786a9943752a3ec — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=820887&fid=820888; CIA, Exam F1GB, May 2025, sample solutions, sha256:f7137039607f08130b3a64e97f8caafa2e3cdcc9f7bd1eb8116e8f1a860b7057 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=820887&fid=820888

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: A note under the answer now states the error and the corrected figures or rule.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:59Z/4f11
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Part (d): the plan pays $5,000 for Employee 1 and $15,000 for Employee 2 in part (a). A stop-loss level of $10,000 then recovers nothing and $5,000, as the note says. Checked by an agent who wrote none of this question or its notes, and who worked the part before reading the note.
- sources_checked: CIA, Exam F1GB, May 2025, paper, sha256:114b0f93c72761819df88bf90ed42d010a44280275f68c42c786a9943752a3ec — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=820887&fid=820888; CIA, Exam F1GB, May 2025, sample solutions, sha256:f7137039607f08130b3a64e97f8caafa2e3cdcc9f7bd1eb8116e8f1a860b7057 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=820887&fid=820888
