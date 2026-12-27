---
target: Concepts/American Option.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read the whole page. The dividend rule was read as Cai's equation (1): exercise before the dividend is optimal only if D exceeds K(1 - B) plus time value, so D > K(1 - e^(-r tau)) is necessary. The put costs and benefits are his equation (2). The tree rule was read in Haugh p. 15. The last section, on a gold buyer, is the page's own reasoning and has no source. Every table and example figure was recomputed in code or by hand and matches.
- sources_checked: Cai, Derivatives lecture 8 (NYU), pp. 1-10, equations (1) and (2), sha256:d813e8f479e5ce6abddb21faa72d27cc2e205faee3139b153dd289f47a77229f — https://www.math.nyu.edu/%7Ecai/Courses/Derivatives/lecture8.pdf; Haugh, Forwards, Swaps, Futures and Options (Columbia, 2016), pp. 10-15, equation (9) and the American put example, sha256:6a3caf17b5eb58b25a68e5758bb1885d94d1d7ce4174b3f13319f2d442c5bd02 — https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf; Haugh, Black-Scholes and the Volatility Surface (Columbia), p. 17, discrete dividends, sha256:29f4338ccc498629e2c3f0ecb5c87a7af43f9cb501b9b482ef1f59c1db3083ff — https://www.columbia.edu/~mh2078/ContinuousFE/BlackScholesCtsTime.pdf; Hagerty, Arbitrage Restrictions lecture (Kellogg, Fall 2006), pp. 10-18, sha256:b5e609894fd42b40779367fccc1dd0114a63e5a38e5a04a3940bdf771a8fb88b — https://www.kellogg.northwestern.edu/faculty/hagerty/ftp/D65/lecture/Fall2006/arbitrage%20restrictionsFall2006.pdf
