---
target: questions/exam-f1fie/f1fie-an-214.md
created: 2026-12-25
---

## [F-001] The type of return is not stated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:38Z/0641
- date: 2026-12-25
- severity: minor
- status: open
- locus: part a, stem
- claim: The question gives five daily returns without saying whether they are simple or log returns.
- evidence: The answer of 29.7% squares the returns as given. A reader who takes them as simple returns and converts them to log returns gets 29.9%. The Variance Swap page defines realized variance with log returns.
- source_rank: 5
- proposed_action: Write "daily log returns" in the stem.
- applied: false
- fingerprint: ba4efff71d39

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:38Z/0641
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before reading the key. Every figure, including those in the working, was recalculated in code and agrees with the key. The cited sources were opened.
- sources_checked: Demeterfi, Derman, Kamal and Zou, More Than You Ever Wanted to Know About Volatility Swaps (1999), volatility and variance swap definitions; section VI, sha256:ad289770b42f89cd0046f1e20ae42e4ecc2f15c419e1cd2705576739f762223e — https://emanuelderman.com/wp-content/uploads/1999/02/gs-volatility_swaps.pdf

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The stem now says daily log returns. Computed again: 29.7%.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a third agent of the stem of part a, with parts a and b computed again. The rest is unchanged since the last pass.
- sources_checked: Demeterfi, Derman, Kamal and Zou, More Than You Ever Wanted to Know About Volatility Swaps (1999), volatility and variance swap definitions; section VI, sha256:ad289770b42f89cd0046f1e20ae42e4ecc2f15c419e1cd2705576739f762223e — https://emanuelderman.com/wp-content/uploads/1999/02/gs-volatility_swaps.pdf
