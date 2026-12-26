---
target: questions/exam-f2fie/f2fie-an-020.md
created: 2026-12-25
---

## [F-001] The only source is another page on this site
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: source line
- claim: The source line names our page Portfolio Rebalancing.
- evidence: Dimensional's article explains tolerance bands and the trade-off between trading cost and drift from target. Vanguard describes rebalancing at a set threshold.
- source_rank: 1
- proposed_action: Replace the line with: Dimensional, Finding Your Balance (https://www.dimensional.com/de-de/insights/finding-your-balance-tradeoffs-and-decisions-in-portfolio-rebalancing), and Vanguard, Rebalancing your portfolio (https://investor.vanguard.com/investor-resources-education/portfolio-management/rebalancing-your-portfolio).
- applied: false
- fingerprint: c402b525cd4f

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question was solved before the key was read, and the answer agrees. Every calculation was reworked in code. The sources listed were opened.
- sources_checked: Finding Your Balance: Tradeoffs and Decisions in Portfolio Rebalancing | Dimensional, tolerance bands and trading cost, sha256:e7dfda56aed3d62cc73db1831ce90abe6741fc70b232bd9b6dd6ea9a7f5af1ba — https://www.dimensional.com/de-de/insights/finding-your-balance-tradeoffs-and-decisions-in-portfolio-rebalancing; Rebalancing your portfolio: How to rebalance | Vanguard, rebalancing at a threshold, sha256:fa9d180198e561c2f61ccc28d9c62f6366a0536e2c38b4364f03b405af5f5b4d — https://investor.vanguard.com/investor-resources-education/portfolio-management/rebalancing-your-portfolio

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The Dimensional and Vanguard pages are cited, and support tolerance bands and their cost.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. Solved from the stem before reading the key, and every figure agrees.
- sources_checked: Finding Your Balance: Tradeoffs and Decisions in Portfolio Rebalancing | Dimensional, tolerance bands and trading cost, sha256:e7dfda56aed3d62cc73db1831ce90abe6741fc70b232bd9b6dd6ea9a7f5af1ba — https://www.dimensional.com/de-de/insights/finding-your-balance-tradeoffs-and-decisions-in-portfolio-rebalancing; Rebalancing your portfolio: How to rebalance | Vanguard, rebalancing at a threshold, sha256:fa9d180198e561c2f61ccc28d9c62f6366a0536e2c38b4364f03b405af5f5b4d — https://investor.vanguard.com/investor-resources-education/portfolio-management/rebalancing-your-portfolio
