---
target: Concepts/Call Option.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read the whole page. Payoff, exercise style, moneyness and no early exercise without dividends were read. The signs in the price table were read for price, volatility and time in the Options Industry Council page and checked for strike, rate and dividends with the Black-Scholes formula. The premium 8.26 is a Black-Scholes value, not a market quote. Every table and example figure was recomputed in code or by hand and matches.
- sources_checked: Haugh, Forwards, Swaps, Futures and Options (Columbia, 2016), pp. 10-12, sha256:6a3caf17b5eb58b25a68e5758bb1885d94d1d7ce4174b3f13319f2d442c5bd02 — https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf; OpenStax, Principles of Finance, Section 20.3, sha256:e6bda6128f24f9dfebd629a7cc7ff5c4856e508ddd3b7a07fbd926d0936b5edd — https://openstax.org/books/principles-finance/pages/20-3-exchange-rates-and-risk; Options Industry Council, Options Pricing, intrinsic and time value; factors influencing premium, sha256:2cce99d5efe4d9006b07ebabe1c4de734047757d34b2b173b46f1ca68a44d57e — https://www.optionseducation.org/optionsoverview/options-pricing; Haugh, Black-Scholes and the Volatility Surface (Columbia), equations for call price, with dividend yield, pp. 2-3, sha256:29f4338ccc498629e2c3f0ecb5c87a7af43f9cb501b9b482ef1f59c1db3083ff — https://www.columbia.edu/~mh2078/ContinuousFE/BlackScholesCtsTime.pdf
