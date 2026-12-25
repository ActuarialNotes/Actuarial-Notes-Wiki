---
target: Concepts/Variance Swap.md
created: 2026-12-25
---

## [F-001] The effect of a jump has the wrong sign for this contract
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:38Z/0641
- date: 2026-12-25
- severity: major
- status: open
- locus: Where the hedge fails, third sentence
- claim: A dealer who has sold the swap and holds the options portfolio gains from a large fall and loses from a large rise.
- evidence: The source shows this for realized variance measured with simple returns, the change in price divided by the price. The page defines realized variance with log returns, and the result is then reversed. Calculated for one jump, before annualizing: after a 20% fall the portfolio captures 0.0463 and the swap owes 0.0498 on log returns, so the dealer loses. After a 20% rise the figures are 0.0354 and 0.0332, so the dealer gains. On simple returns the swap owes 0.0400 both times, which gives the page's statement.
- source_rank: 2
- proposed_action: Replace the sentence with: "When realized variance is measured with log returns, a dealer who has sold the swap and holds the portfolio loses from a large fall and gains from a large rise. With simple returns the signs are reversed."
- applied: false
- fingerprint: f876be7428c0

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:38Z/0641
- date: 2026-12-25
- status_set: in_review
- checks_run: Every formula and worked example was recalculated in code. The statements of fact were compared with the sources listed.
- sources_checked: Demeterfi, Derman, Kamal and Zou, More Than You Ever Wanted to Know About Volatility Swaps (1999), definitions; section on the effect of jumps, equations 35 to 42; capped swaps, sha256:ad289770b42f89cd0046f1e20ae42e4ecc2f15c419e1cd2705576739f762223e — https://emanuelderman.com/wp-content/uploads/1999/02/gs-volatility_swaps.pdf
