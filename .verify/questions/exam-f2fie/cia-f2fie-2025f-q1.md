---
target: questions/exam-f2fie/cia-f2fie-2025f-q1.md
created: 2026-12-25
---

## [F-001] A sentence in the question is cut in two
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: question text, just above the graph
- claim: The sentence stops at mapped onto a. Its end, mean-variance efficient frontier to identify optimal risk-return trade-offs, is only inside the picture.
- evidence: The paper (p.2) prints one sentence. The picture also shows the bottom half of the line above.
- source_rank: 1
- proposed_action: Finish the sentence in the text with the paper's words, and crop the picture to the graph.
- applied: false
- fingerprint: ec8b997da141

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question and sample answers were compared with the CIA's paper and sample solutions. Every calculation was reworked in code. The answers are right. The required return is 8.29% and portfolio 5 has the highest Sharpe ratio at the current risk, so no note is needed under part a. The note under part c is correct.
- sources_checked: CIA, Exam F2FIE, Fall 2025: exam paper p.2-3; sample solutions p.5; sample solutions workbook, sha256:f1c3f0c544d147c2e64ca20247bf091aa5833eb51084bac81ec8f069178e2afb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The sentence is whole again. The text, table and answers match pages 2 and 3 of the paper, and the cropped picture still shows the whole graph: axes, titles, all eight labels and frame.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The question and answers were compared with the paper's pages, the sample solutions and the workbook.
- sources_checked: CIA, Exam F2FIE, Fall 2025: exam paper p.2-3; sample solutions p.5; sample solutions workbook, sha256:f1c3f0c544d147c2e64ca20247bf091aa5833eb51084bac81ec8f069178e2afb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782
