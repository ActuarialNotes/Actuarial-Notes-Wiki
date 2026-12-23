---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4985e8462d0b7df5a4f71678a5c9fdb6430907aeeef933b2a5b5c0b7e6023f1e
  sources:
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 16, Proposition 16.15, sha256:71475a521fdd89bc4e00b909e3dc192ec927326b4e80966fdffa1cc2b021618c — https://personal.ntu.edu.sg/nprivault/MA5182/change-of-numeraire-forward-measures.pdf"
    - "Federal Reserve Bank of New York, Correlation Products and Risk Management Issues (1995), pp.7-12, sha256:864067b56bb4f75864819b36e098626a08fd53c299abf22947f667f9405eb931 — https://www.newyorkfed.org/medialibrary/media/research/epr/95v01n3/9510maho.pdf"
    - "BIS, Basel Framework CRE50, paragraphs 50.35-50.36, sha256:2de98610a89dab143627a20eecb45a3c1064fec547ecde35f49878139037d15b — https://www.bis.org/committees/bcbs/basel-framework/81382/chapter.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Correlation Risk.md
---

**Correlation Risk** is the risk of loss because the [[Correlation|correlations]] between risk factors differ from those assumed in pricing or hedging. It arises whenever a value depends on two or more factors in a way that cannot be split into separate terms. A change in one factor then alters the sensitivity to another.

## Options on two assets

An option to exchange one asset for another shows the effect most directly. If both prices follow geometric Brownian motion and neither asset pays dividends, the payoff $\max(S_1 - S_2, 0)$ at $T$ is worth, by Margrabe's formula,

> $$S_1N(d_1) - S_2N(d_2)$$

> $$d_1 = \frac{\ln(S_1/S_2) + \tfrac12\hat\sigma^2T}{\hat\sigma\sqrt T}$$

> $$d_2 = d_1 - \hat\sigma\sqrt T$$

The volatility in the formula is that of the ratio of the two prices:

> $$\hat\sigma = \sqrt{\sigma_1^2 + \sigma_2^2 - 2\rho\sigma_1\sigma_2}$$

- $S_1$ and $S_2$ are the prices today, with volatilities $\sigma_1$ and $\sigma_2$.
- $\rho$ is the correlation between the two returns.

A lower correlation makes the ratio more volatile and the option dearer.

> [!example]- What does a wrong correlation cost the seller of this guarantee? {Example}
> For each $\$100$, an insurer promises the better of two index returns after a year. The indexes pay no dividends and have volatilities of $25\%$ and $20\%$. The insurer prices with $\rho = 0.8$, and the correlation turns out to be $0.5$.
>
> > [!answer]-
> > - The better of the two is index 2 plus an option to exchange it for index 1.
> > - At $\rho = 0.8$, $\hat\sigma = \sqrt{0.0625 + 0.04 - 0.08} = 15.0\%$ and the option is worth $\$5.98$.
> > - At $\rho = 0.5$, $\hat\sigma = \sqrt{0.0625 + 0.04 - 0.05} = 22.9\%$ and it is worth $\$9.12$.
> > - The guarantee was underpriced by $\$3.14$, although both volatilities were right.

## Two risks in one guarantee

A long-dated equity guarantee depends on both equity prices and interest rates. Hedging each one alone misses what happens when both move at once.

> [!example]- What do separate equity and interest rate hedges miss here? {Example}
> A 10-year put on a fund at $\$100$ has $K = \$100$, $\sigma = 18\%$, $r = 3\%$ and fees of $2\%$ a year. It is worth $\$13.84$.
>
> > [!answer]-
> > - If the fund falls $20\%$ alone, the put gains $\$6.45$.
> > - If the rate falls to $2\%$ alone, it gains $\$4.51$.
> > - If both happen, it gains $\$12.07$.
> > - The separate gains add to $\$10.95$. Hedges that match each move exactly still miss $\$1.12$.
> > - The missing part is a cross effect. It costs the insurer when falls in equities and in rates come together, which is what a positive correlation between them means.

## Adding up risks

Correlation also sets how much risks offset each other. If two losses have standard deviations $s_1$ and $s_2$, the total has a standard deviation of

> $$\sqrt{s_1^2 + s_2^2 + 2\rho s_1s_2}$$

> [!example]- How does the total change if losses become correlated? {Example}
> Equity losses have a standard deviation of $\$30$ million and interest rate losses one of $\$20$ million.
>
> - With $\rho = 0$, the total is $\sqrt{900 + 400} = \$36.1$ million.
> - With $\rho = 0.5$, it is $\sqrt{900 + 400 + 600} = \$43.6$ million.

## Managing it

Few traded instruments depend on correlation alone, so it is hard to hedge directly.

- Value the product at a range of correlations, and charge for a cautious one.
- Rebalance the equity and interest rate hedges together, from sensitivities recalculated with both factors moved.
- Stress the correlations used to add up risks. Estimates from calm years may not hold in a crisis.

[[Basis Risk|Basis risk]] is a related problem, in which the hedge and the exposure are less correlated than expected. Wrong-way risk on [[Counterparty Risk|counterparties]] is another.

> [!trap] Assuming a lower correlation always reduces risk
> A lower correlation reduces the risk of a sum of losses. It raises the value of an option on the difference between two assets.
