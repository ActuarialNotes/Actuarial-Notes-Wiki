---
target: questions/exam-acia-capstone/capstone-an-351.md
created: 2026-12-25
---

## [F-001] No published source is named
- entry_type: finding
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- severity: nit
- status: open
- locus: the Source line
- claim: The Source line cites only Actuarial Notes pages.
- evidence: Opened Damodaran, chapter 29 draft (option to abandon), https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch29.pdf; Damodaran, Capital Budgeting under Uncertainty, https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/cbuncert.html. It supports the option to abandon has the payoff of a put; the abandonment option in a decision tree. The key and every figure recompute.
- proposed_action: Name in the Source line: Damodaran, chapter 29 draft (option to abandon), https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch29.pdf; Damodaran, Capital Budgeting under Uncertainty, https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/cbuncert.html.
- applied: false
- fingerprint: dbcbbf8f77a8

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved before reading the key. Recomputed every figure, the wrong options included, in code. Read the published sources named.
- sources_checked: Damodaran, chapter 29 draft (option to abandon), https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch29.pdf; Damodaran, Capital Budgeting under Uncertainty, https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/cbuncert.html

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Fixed in the current text: outside sources are named, or the wording is corrected. Sources opened.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Read whole after the correction, new sources opened. 0.7, 5.5 and 4.7 recomputed.
- sources_checked: Damodaran, The Options to Expand and Abandon, chapter 29, sha256:ea865563046bfdec05707d80df81274963ee11fa1f38cd39f24f691d7d9555f1 — https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch29.pdf; Damodaran, Capital Budgeting under Uncertainty, sha256:b000d5e8fb2a8c8c2887e3be0037810f6583bfb88a9f3156f743d3262f135375 — https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/cbuncert.html
