---
target: questions/exam-acia-capstone/capstone-an-342.md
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
- evidence: Opened Wang, 15.401 Lecture Notes, Chapter 7 (Portfolio Theory), https://www.its.caltech.edu/~rosentha/courses/BEM103/Readings/JWCh07.pdf. It supports the variance of an equal-weighted portfolio tends to the average covariance. The key and every figure recompute.
- proposed_action: Name in the Source line: Wang, 15.401 Lecture Notes, Chapter 7 (Portfolio Theory), https://www.its.caltech.edu/~rosentha/courses/BEM103/Readings/JWCh07.pdf.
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
- sources_checked: Wang, 15.401 Lecture Notes, Chapter 7 (Portfolio Theory), https://www.its.caltech.edu/~rosentha/courses/BEM103/Readings/JWCh07.pdf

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
- checks_run: Read whole after the correction, new sources opened. 20% limit and 21.2% at 25 shares recomputed.
- sources_checked: Wang, 15.401 Lecture Notes, Chapter 7: Portfolio Theory, sha256:d06173af3c5d0765d12bbe41489433dbc79777e10d3ca363a581a393249a1e0a — https://www.its.caltech.edu/~rosentha/courses/BEM103/Readings/JWCh07.pdf
