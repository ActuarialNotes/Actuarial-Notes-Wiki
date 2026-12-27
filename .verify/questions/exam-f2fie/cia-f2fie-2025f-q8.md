---
target: questions/exam-f2fie/cia-f2fie-2025f-q8.md
created: 2026-12-25
---

## [F-001] The table of parameters is split and printed twice
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: part c
- claim: The parameters appear as a picture, then again as a text table further down, after the instruction to calculate.
- evidence: On the paper (pp.14-15) the page break falls inside one table of six rows, headed Parameters and Values.
- source_rank: 1
- proposed_action: Use this order: the sentence ending developed the following parameters, the full table of six rows, the table of bond prices, the sentence that starts with Where, then the instruction to calculate. Remove the picture q8-6.png and the second table.
- applied: false
- fingerprint: 448b996f660c

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question and sample answers were compared with the CIA's paper and sample solutions. Every calculation was reworked in code. The note under part d is correct: the probability of a negative rate is 0.34%, and 42.14% comes from parameters read from the wrong cells.
- sources_checked: CIA, Exam F2FIE, Fall 2025: exam paper p.14-15; sample solutions p.13; sample solutions workbook, sha256:f1c3f0c544d147c2e64ca20247bf091aa5833eb51084bac81ec8f069178e2afb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The parameters are one table of six rows, printed once, in the order of pages 14 and 15.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The question and answers were compared with the paper's pages, the sample solutions and the workbook. Parts d and e were recalculated.
- sources_checked: CIA, Exam F2FIE, Fall 2025: exam paper p.14-15; sample solutions p.13; sample solutions workbook, sha256:f1c3f0c544d147c2e64ca20247bf091aa5833eb51084bac81ec8f069178e2afb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782
