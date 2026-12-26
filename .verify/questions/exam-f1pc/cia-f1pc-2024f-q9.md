---
target: questions/exam-f1pc/cia-f1pc-2024f-q9.md
created: 2026-12-26
---

## [F-001] The set-up for part (e) is under part (d)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:07Z/532d
- date: 2026-12-26
- severity: minor
- status: open
- locus: Part d, after Julie's email
- claim: Part (d) continues after its question with "After receiving the data, you build the following two GLMs", the GLM 1 and GLM 2 table and "After you have built both models, you ask Julie to help you evaluate the model fit".
- evidence: In the CIA paper (pp. 18-19) part (d) ends at "explaining why". The two-model table and the sentence after it follow part (d) and introduce part (e). The words and cells themselves match the paper.
- source_rank: 1
- proposed_action: Move the passage from "After receiving the data" to "choose between the models" to the start of part (e).
- applied: false
- fingerprint: df557a90a81c

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:07Z/532d
- date: 2026-12-26
- status_set: in_review
- checks_run: Pages read as images beside the file; every word, figure, table cell, part letter and point value compared by script with the paper's text; tags, objective and points checked. The paper has no solutions, so no answer was checked.
- sources_checked: Canadian Institute of Actuaries, Exam FCIA-1: Property and casualty insurance, October 2, 2024, Past Exam for Practice, Question 9, pp. 18-19, sha256:48967e5b236a878be19ddb07ce0253a2d253f7c4f909afbd9f5399b7208be404 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616994&fid=616995
- note: The question's words and figures match the CIA's paper; the open issue is about where a passage or table sits, or one that is absent.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:20Z/589d
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: The two-model table and the sentences around it now open part (e), as on pp. 18-19 of the paper.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:20Z/589d
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: Page compared again with the paper after the corrections, word by word by script; the model table and part (e) read against pp. 18-19. No answer was published to check.
- sources_checked: Canadian Institute of Actuaries, Exam FCIA-1: Property and casualty insurance, October 2, 2024, Past Exam for Practice, Question 9, pp. 18-19, sha256:48967e5b236a878be19ddb07ce0253a2d253f7c4f909afbd9f5399b7208be404 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616994&fid=616995
- note: The question matches the CIA's paper. The CIA published no solution.
