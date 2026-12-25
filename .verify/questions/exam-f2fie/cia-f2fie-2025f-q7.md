---
target: questions/exam-f2fie/cia-f2fie-2025f-q7.md
created: 2026-12-25
---

## [F-001] The solution to part b names no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: part b, solution by Actuarial Notes
- claim: Vasicek and Cox-Ingersoll-Ross have constant parameters, so they can't match every price on today's curve. Hull-White can.
- evidence: The answer is right. Brigo and Mercurio say the same: in the time-homogeneous models the initial curve is an output of the model, and the exact fit comes from Hull and White's extension or from a deterministic shift.
- source_rank: 1
- proposed_action: Add the source line: Brigo and Mercurio, On deterministic-shift extensions of short-rate models, https://www.ma.imperial.ac.uk/~dbrigo/detshiftrep.pdf
- applied: false
- fingerprint: 80aa205dd532

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question and sample answers were compared with the CIA's paper and sample solutions. Every calculation was reworked in code. The solution to part b written by Actuarial Notes was checked and agrees.
- sources_checked: CIA, Exam F2FIE, Fall 2025: exam paper p.12-13; sample solutions p.12; sample solutions workbook, sha256:f1c3f0c544d147c2e64ca20247bf091aa5833eb51084bac81ec8f069178e2afb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782; Brigo and Mercurio, On deterministic-shift extensions of short-rate models, introduction, sha256:1f7cb1cd323efd44ce54b08326e9ed02a6e291476d3243c11599aebf8718c4f4 — https://www.ma.imperial.ac.uk/~dbrigo/detshiftrep.pdf
