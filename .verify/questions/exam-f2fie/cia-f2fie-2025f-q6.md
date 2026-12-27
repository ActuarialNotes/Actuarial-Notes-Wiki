---
target: questions/exam-f2fie/cia-f2fie-2025f-q6.md
created: 2026-12-25
---

## [F-001] Doubled braces in the formula
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: nit
- status: open
- locus: part d, solution, loss function
- claim: The formula is written with \frac{{2}}{{n}} and \hat{{y}}.
- evidence: It displays correctly. The extra braces come from the file our solution is kept in.
- source_rank: 2
- proposed_action: Use single braces in scripts/cia_solutions and write the question again.
- applied: false
- fingerprint: 1781ec4230f2

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question and sample answers were compared with the CIA's paper and sample solutions. Every calculation was reworked in code. The solution to part d written by Actuarial Notes was checked and agrees.
- sources_checked: CIA, Exam F2FIE, Fall 2025: exam paper p.11; sample solutions p.11; sample solutions workbook, sha256:f1c3f0c544d147c2e64ca20247bf091aa5833eb51084bac81ec8f069178e2afb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782; scikit-learn, Metrics and scoring, mean Poisson deviance; ROC AUC, sha256:1bf3854d260c8caca4f2ae3b5de03f04d9caf76ba5d53797499bf3e585bfa5e9 — https://scikit-learn.org/stable/modules/model_evaluation.html

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The formula has single braces.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The question and answers were compared with the paper's pages, the sample solutions and the workbook.
- sources_checked: CIA, Exam F2FIE, Fall 2025: exam paper p.11; sample solutions p.11; sample solutions workbook, sha256:f1c3f0c544d147c2e64ca20247bf091aa5833eb51084bac81ec8f069178e2afb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782; scikit-learn, Metrics and scoring, mean Poisson deviance; ROC AUC, sha256:1bf3854d260c8caca4f2ae3b5de03f04d9caf76ba5d53797499bf3e585bfa5e9 — https://scikit-learn.org/stable/modules/model_evaluation.html
