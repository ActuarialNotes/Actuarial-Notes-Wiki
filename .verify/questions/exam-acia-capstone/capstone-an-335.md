---
target: questions/exam-acia-capstone/capstone-an-335.md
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
- evidence: Opened SEC, Investor.gov, Bid Price/Ask Price, https://www.investor.gov/introduction-investing/investing-basics/glossary/ask-price. It supports the bid is what a buyer pays, the ask what a seller takes, and the difference is the spread. The key and every figure recompute.
- proposed_action: Name in the Source line: SEC, Investor.gov, Bid Price/Ask Price, https://www.investor.gov/introduction-investing/investing-basics/glossary/ask-price.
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
- sources_checked: SEC, Investor.gov, Bid Price/Ask Price, https://www.investor.gov/introduction-investing/investing-basics/glossary/ask-price
