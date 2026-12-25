---
target: questions/exam-acia-capstone/capstone-an-321.md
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
- evidence: Opened OpenStax, Principles of Finance, 19.2 What Is Trade Credit?, https://openstax.org/books/principles-finance/pages/19-2-what-is-trade-credit. It supports the annual rate of forgoing a discount (it uses a 360-day year, the question states 365). The key and every figure recompute.
- proposed_action: Name in the Source line: OpenStax, Principles of Finance, 19.2 What Is Trade Credit?, https://openstax.org/books/principles-finance/pages/19-2-what-is-trade-credit.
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
- sources_checked: OpenStax, Principles of Finance, 19.2 What Is Trade Credit?, https://openstax.org/books/principles-finance/pages/19-2-what-is-trade-credit
