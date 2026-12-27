---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:576b83e300ca97222320c85fd1eaa8e7d338b548af2ba1da599e1e25ec006e97
  sources:
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 9, Lemma 9.1, Proposition 9.2, equations (9.10)-(9.18), section 9.3, sha256:a08fa096cd4981de41f3012025a3f9c64b4cdbfe128338d6d19710b7cb2caed1 — https://personal.ntu.edu.sg/nprivault/MA5182/volatility-estimation.pdf"
    - "SOA, INV 201 curated past solutions (Version 2025-1), QFI QF Fall 2021 Q11(b), PDF pp.115-116, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
    - "SOA, INV 201 July 2026 solutions, Question 4(c), p.16, sha256:47693d9d238f42a08ff4d01d67d028c0b13f287adcff7992fb25df04bb04c4bf — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-inv201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Local Volatility.md
---

**Local Volatility** is a volatility $\sigma(t, S)$ that depends only on time and the current asset price. Replacing the constant volatility of the [[Black-Scholes Model|Black-Scholes model]] with it lets a model match the market prices of European options at every strike and maturity. Under the risk-neutral measure, the price of an asset that pays no dividends follows

> $$dS_t = rS_t\,dt + \sigma(t, S_t)S_t\,dW_t$$

- $r$ is the risk-free rate and $W_t$ a Brownian motion under the risk-neutral measure.

The volatility changes over time, but only because $t$ and $S_t$ change. There is one source of risk, so the stock and the bond still [[Replicating Portfolio|replicate]] every option, and an option price satisfies the [[Black-Scholes-Merton PDE]] with $\sigma(t, S)$ in place of $\sigma$.

## Dupire's formula

If European call prices $C(T, K)$ are free of arbitrage and smooth in both the maturity $T$ and the strike $K$, the local volatility that reproduces them is

> $$\sigma(T, K)^2 = \frac{\dfrac{\partial C}{\partial T} + rK\dfrac{\partial C}{\partial K}}{\tfrac12K^2\dfrac{\partial^2 C}{\partial K^2}}$$

The derivatives are taken across options with different maturities and strikes, all priced today. The second derivative in the denominator is positive because it is proportional to the risk-neutral density of the asset price:

> $$f_T(K) = e^{rT}\frac{\partial^2 C}{\partial K^2}$$

- $f_T(K)$ is the risk-neutral density of $S_T$ at $K$.

> [!example]- What local volatility do these call prices give at a price of \$95 in one year? {Example}
> A stock that pays no dividends is at $\$100$ and $r = 2\%$. The market prices of European calls are:
>
> | Maturity | $K = 90$ | $K = 95$ | $K = 100$ |
> | --- | ---: | ---: | ---: |
> | 0.75 years | | $10.6017$ | |
> | 1 year | $15.2722$ | $11.8839$ | $8.9160$ |
> | 1.25 years | | $13.0424$ | |
>
> > [!answer]-
> > - $\partial C/\partial T \approx (13.0424 - 10.6017)/0.5 = 4.8814$.
> > - $\partial C/\partial K \approx (8.9160 - 15.2722)/10 = -0.6356$.
> > - $\partial^2 C/\partial K^2 \approx (8.9160 - 2 \times 11.8839 + 15.2722)/25 = 0.01682$.
> > - The numerator is $4.8814 + 0.02(95)(-0.6356) = 3.6737$.
> > - The denominator is $0.5(9{,}025)(0.01682) = 75.88$.
> > - $\sigma^2 = 0.0484$, so the local volatility is $22.0\%$.

The one-year options in this table have an implied volatility of $21.5\%$ at $K = 90$, $20.75\%$ at $95$ and $20\%$ at $100$. Local volatility changes faster with the price than implied volatility does with the strike.

## Uses and limits

- A local volatility model fits the whole [[Volatility Smile|volatility smile]], so it can price an [[Exotic Option|exotic option]] consistently with the European options used to hedge it.
- Real markets quote a limited set of strikes and maturities. The prices must be interpolated first, and small errors in them become large errors in the second derivative.
- Its deltas differ from Black-Scholes deltas, since the volatility moves with the asset price.

[[Stochastic Volatility#Compared with local volatility|Stochastic volatility]] models give volatility a source of risk of its own.

## How the smile moves

Traders use simple rules for what happens to implied volatility when the stock price moves:

- **Sticky strike** keeps the implied volatility of each strike unchanged.
- **Sticky delta** keeps the implied volatility unchanged for each delta, so the smile moves with the stock price.
- A **local volatility model** fitted to a smile that slopes down with the strike has implied volatility at each strike rising when the stock falls.

> [!trap] Using implied volatility as the local volatility
> An implied volatility is one number for the whole life of an option. A local volatility applies at one future date and price. They agree when volatility is constant.
