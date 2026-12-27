---
target: Concepts/Currency Derivative.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read the whole page. The call formula and the currency as a stock with a yield were read in Bjork. The forward price follows from the yield formula in Hagerty. The put formula follows from the call by parity and is not printed in the sources. The larger exposure of currency swaps rests on the higher factors for exchange rate contracts in 12 CFR 3.34. Every table and example figure was recomputed in code or by hand and matches.
- sources_checked: Bjork, Currency Derivatives slides (University of Amsterdam, 2017), slides 250-261, sha256:5d0259945ee713687723da0ceb0eeec16a5f822108aba992f3b2414c68489e90 — https://staff.fnwi.uva.nl/p.j.c.spreij/onderwijs/lisboa/myslides6.pdf; Haugh, Forwards, Swaps, Futures and Options (Columbia, 2016), pp. 4-5, currency swaps, sha256:6a3caf17b5eb58b25a68e5758bb1885d94d1d7ce4174b3f13319f2d442c5bd02 — https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf; Hagerty, Financial Futures lecture (Kellogg, Fall 2006), pp. 15-16, F = S e^((r - yield)T), sha256:46ffdd06dc70ea6b1b2ebec8731e997acb6f3114b269aab650ec7bc288a41311 — https://www.kellogg.northwestern.edu/faculty/hagerty/ftp/D65/lecture/Fall2006/financial_futures_Fall2006.pdf; 12 CFR 3.34, Table 1, conversion factors for interest rate and exchange rate contracts, sha256:d5d2284dee2b97c1db0ad580fd83c4d235b7751a6c613b3c7fa8308caf461fe5 — https://www.law.cornell.edu/cfr/text/12/3.34; OpenStax, Principles of Finance, Section 20.3, sha256:e6bda6128f24f9dfebd629a7cc7ff5c4856e508ddd3b7a07fbd926d0936b5edd — https://openstax.org/books/principles-finance/pages/20-3-exchange-rates-and-risk
