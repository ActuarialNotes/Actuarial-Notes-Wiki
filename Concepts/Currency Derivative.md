---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:16810c65c83bb42efb91cc3e309e5027e2fc3c42c40515ae76be2a5e9082cbe4
  sources:
    - "Bjork, Currency Derivatives slides (University of Amsterdam, 2017), slides 250-261, sha256:5d0259945ee713687723da0ceb0eeec16a5f822108aba992f3b2414c68489e90 — https://staff.fnwi.uva.nl/p.j.c.spreij/onderwijs/lisboa/myslides6.pdf"
    - "Haugh, Forwards, Swaps, Futures and Options (Columbia, 2016), pp. 4-5, currency swaps, sha256:6a3caf17b5eb58b25a68e5758bb1885d94d1d7ce4174b3f13319f2d442c5bd02 — https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf"
    - "Hagerty, Financial Futures lecture (Kellogg, Fall 2006), pp. 15-16, F = S e^((r - yield)T), sha256:46ffdd06dc70ea6b1b2ebec8731e997acb6f3114b269aab650ec7bc288a41311 — https://www.kellogg.northwestern.edu/faculty/hagerty/ftp/D65/lecture/Fall2006/financial_futures_Fall2006.pdf"
    - "12 CFR 3.34, Table 1, conversion factors for interest rate and exchange rate contracts, sha256:d5d2284dee2b97c1db0ad580fd83c4d235b7751a6c613b3c7fa8308caf461fe5 — https://www.law.cornell.edu/cfr/text/12/3.34"
    - "OpenStax, Principles of Finance, Section 20.3, sha256:e6bda6128f24f9dfebd629a7cc7ff5c4856e508ddd3b7a07fbd926d0936b5edd — https://openstax.org/books/principles-finance/pages/20-3-exchange-rates-and-risk"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Currency Derivative.md
---

A **Currency Derivative** is a contract whose value depends on an exchange rate. The main ones are currency forwards, futures, options and swaps. Here $S$ is the price of one unit of foreign currency in domestic currency, such as $\$1.10$ for one euro. A long forward on one unit pays

> $$S_T - K$$

- $S_T$ is the exchange rate on the delivery date $T$.
- $K$ is the rate fixed in the contract.

A firm uses one when it has a payment or receipt in another currency and doesn't want its value to change with the exchange rate.

## Forward exchange rate

The forward rate depends on interest rates in both currencies. It is

> $$F_0 = S_0\,e^{(r - r_f)T}$$

- $S_0$ is the exchange rate today.
- $r$ is the domestic risk-free rate, continuously compounded.
- $r_f$ is the foreign risk-free rate, continuously compounded.

Foreign currency can be put in a foreign bank account, so holding it is like holding a stock with a dividend yield of $r_f$. The currency with the higher interest rate is cheaper forward than today.

> [!example]- What does this U.S. insurer lock in, and what does the forward pay at each exchange rate? {Example}
> The insurer will receive $10$ million euros in one year. One euro costs $\$1.10$, the U.S. rate is $5\%$ and the euro rate is $3\%$. The insurer sells the euros forward. In one year the exchange rate is $1.00$, $1.12$ or $1.25$.
>
> > [!answer]-
> > - The forward rate is $1.10e^{(0.05 - 0.03)(1)} = 1.1222$.
> >
> > | $S_T$ | Euros sold at $S_T$ | Short forward pays | Total |
> > | ---: | ---: | ---: | ---: |
> > | 1.00 | 10,000,000 | 1,222,000 | 11,222,000 |
> > | 1.12 | 11,200,000 | 22,000 | 11,222,000 |
> > | 1.25 | 12,500,000 | -1,278,000 | 11,222,000 |
> >
> > - The insurer receives $\$11.222$ million in every case.

A currency [[Futures Contract|futures]] does the same job in standard amounts and dates. A forward can match the exact amount and day.

## Currency option

A currency option gives the right to buy or sell foreign currency at a rate $K$. In the Garman-Kohlhagen model, which is the [[Black-Scholes Model|Black-Scholes model]] with $r_f$ as the dividend yield, a European call is worth

> $$C = S_0e^{-r_fT}N(d_1) - Ke^{-rT}N(d_2)$$

where

> $$d_1 = \frac{\ln(S_0/K) + (r - r_f + \sigma^2/2)T}{\sigma\sqrt{T}}, \qquad d_2 = d_1 - \sigma\sqrt{T}$$

- $\sigma$ is the volatility of the exchange rate.
- $N$ is the standard normal distribution function.

A put is worth $P = Ke^{-rT}N(-d_2) - S_0e^{-r_fT}N(-d_1)$.

> [!example]- What does a put on the insurer's euros cost, and how does it compare with the forward? {Example}
> The insurer above considers a one-year put on $10$ million euros with $K = 1.10$. The volatility of the exchange rate is $10\%$.
>
> > [!answer]-
> > - $d_1 = \left[\ln(1) + (0.05 - 0.03 + 0.005)\right]/0.10 = 0.25$ and $d_2 = 0.15$.
> > - $P = 1.10e^{-0.05}N(-0.15) - 1.10e^{-0.03}N(-0.25) = 0.03242$ for each euro.
> > - The cost is $\$324{,}000$ for $10$ million euros.
> > - The put guarantees at least $\$11$ million before its cost, and the insurer keeps the gain if the euro rises. The forward costs nothing but gives up that gain.

A call on euros priced in dollars is also a put on dollars, because buying euros with dollars is selling dollars for euros.

## Currency swap

A **currency swap** exchanges interest and principal in one currency for interest and principal in another. Unlike in an interest rate swap, the principal is usually exchanged at the end. To the party that receives foreign currency, the value in domestic currency is

> $$S\,B_f - B_d$$

- $B_f$ is the value, in foreign currency, of the bond received.
- $B_d$ is the value, in domestic currency, of the bond paid.

> [!example]- What is this currency swap worth to the U.S. insurer? {Example}
> The insurer receives $3\%$ a year on $10$ million euros and pays $5\%$ a year on $\$11$ million. Two annual payments are left, with the principal due at the end. The continuously compounded rates are $3\%$ in euros and $5\%$ in dollars, and one euro costs $\$1.15$.
>
> > [!answer]-
> > - The euro bond is worth $0.3e^{-0.03} + 10.3e^{-0.06} = 9.991$ million euros.
> > - The dollar bond is worth $0.55e^{-0.05} + 11.55e^{-0.10} = \$10.974$ million.
> > - The swap is worth $1.15(9.991) - 10.974 = \$0.516$ million to the insurer.
> > - At the old exchange rate of $1.10$ it would be worth only $\$0.016$ million, so nearly all the gain comes from the euro.

The exposure to the other party is usually larger than in an interest rate swap, because a move in the exchange rate changes the value of the principal as well as the interest.

## Choosing an instrument

| Exposure | Instrument that fits |
| --- | --- |
| One known amount on a known date | Forward |
| An amount that suits standard contract sizes | Futures |
| A receipt that may not happen, or a wish to keep the gain | Option |
| Interest and principal on a foreign bond | Currency swap |

A derivative hedges the cash that will change hands. The restatement of a foreign branch's accounts is a separate matter ([[Foreign Currency Translation|foreign currency translation]]).

> [!trap] Which rate is subtracted
> With $S$ in domestic currency for one unit of foreign currency, the foreign rate is subtracted. If the quote is turned over, the two rates swap places.
