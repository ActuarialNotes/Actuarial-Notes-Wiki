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
