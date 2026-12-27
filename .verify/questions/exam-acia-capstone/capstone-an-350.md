---
target: questions/exam-acia-capstone/capstone-an-350.md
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
- evidence: Opened Cudina, solutions to McDonald chapter 18, question 18.9, https://web.ma.utexas.edu/users/mcudina/Solns/Chapter18.pdf. It supports E(S | S > K) = S e^(alpha t) N(d1)/N(d2), equation 18.30 in McDonald. The key and every figure recompute.
- proposed_action: Name in the Source line: Cudina, solutions to McDonald chapter 18, question 18.9, https://web.ma.utexas.edu/users/mcudina/Solns/Chapter18.pdf.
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
- sources_checked: Cudina, solutions to McDonald chapter 18, question 18.9, https://web.ma.utexas.edu/users/mcudina/Solns/Chapter18.pdf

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
- checks_run: Read whole after the correction, new sources opened. 39.5%, 22.22, 48.86, 69.61 and 7.74 recomputed.
- sources_checked: Cudina, solutions to McDonald chapter 18, question 18.9, sha256:d0465ee8e7abef496fa192ce15281bc5dc670a790dee0947ff79438eb31d576a — https://web.ma.utexas.edu/users/mcudina/Solns/Chapter18.pdf
