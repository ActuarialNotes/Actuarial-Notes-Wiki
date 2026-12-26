---
target: Concepts/Butterfly Spread.md
created: 2026-12-23
---

## [F-001] A butterfly was called a short straddle with a strangle bought
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- severity: minor
- status: open
- locus: Butterfly or short straddle
- claim: It said a butterfly is a short straddle with a strangle bought.
- evidence: The payoffs differ by K2 - K1 at every price. The Options Industry Council treats the second position as a separate one, the short iron butterfly, which brings in cash at the start.
- source_rank: 3
- proposed_action: Say that the profit is the same once interest is counted.
- applied: true
- fingerprint: 680e8980c798

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Reworded.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read the whole page. The density formula was read as Haugh's equation (18) and matches the page symbol for symbol. The convexity rule follows from the payoff's minimum of zero, which the Options Industry Council states. Premiums are Black-Scholes values, not market quotes. Every table and example figure was recomputed in code or by hand and matches.
- sources_checked: Options Industry Council, Long Call Butterfly, maximum gain and loss, breakeven, sha256:50b5f53a4fe19ea336e40c3ae4c8e4c044b32c043f6ca5e0d45248311f104a35 — https://www.optionseducation.org/strategies/all-strategies/long-call-butterfly; Options Industry Council, Long Put Butterfly, maximum gain and loss, breakeven, sha256:63aa0c2df68b5158a01e49094a6a0b1e7341b179698c4241e054f771cc49db91 — https://www.optionseducation.org/strategies/all-strategies/long-put-butterfly; Options Industry Council, Short Iron Butterfly, maximum gain and loss, breakeven, sha256:9ece37ce93a24387620bd6a596a65193969b6dac36da654529dd09b80b41ae30 — https://www.optionseducation.org/strategies/all-strategies/short-iron-butterfly; Options Industry Council, Short Straddle, maximum gain and loss, breakeven, sha256:f57825a858c083af9509a383cdb5dac1ddd7b9c3cf11b1ae491d0d8a34cb4120 — https://www.optionseducation.org/strategies/all-strategies/short-straddle; Haugh, Black-Scholes and the Volatility Surface (Columbia), equation (18), p. 6, density from a butterfly, sha256:29f4338ccc498629e2c3f0ecb5c87a7af43f9cb501b9b482ef1f59c1db3083ff — https://www.columbia.edu/~mh2078/ContinuousFE/BlackScholesCtsTime.pdf
