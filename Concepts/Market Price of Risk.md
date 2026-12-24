---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4729cd996449a79f86a45a50aaae5bd1b26540f2689b08f1dd37433f73ce007f
  sources:
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 7, equation (7.14), pp.284-285, sha256:2d96693eb19e6e0959f8df0d08fc07b916aca56ca5377ad5f3ee3f602503f0f6 — https://personal.ntu.edu.sg/nprivault/MA5182/martingale-pricing-hedging.pdf"
    - "SOA, INV 201 curated past solutions (Version 2025-1), PDF p.23, definition and calculation, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
    - "SOA, INV 201 July 2026 solutions, Question 4(a), pp.14-15, sha256:47693d9d238f42a08ff4d01d67d028c0b13f287adcff7992fb25df04bb04c4bf — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-inv201-solutions.pdf"
    - "SOA Research Institute, Understanding the Connection Between Real-World and Risk-Neutral Generators (2022), p.14 and footnote 6, sha256:1e9e1bbe7e266b4393d8078689462d73004836362b7a4991ec822545fcfee7fc — https://www.soa.org/globalassets/assets/files/resources/research-report/2022/understanding-the-connection.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Market Price of Risk.md
---

The **Market Price of Risk** is the expected return above the risk-free rate that investors receive for each unit of volatility they bear. For an asset that pays no income and is driven by one Brownian motion, it is

> $$\lambda = \frac{\mu - r}{\sigma}$$

- $\mu$ is the asset's expected return under the real-world measure.
- $r$ is the risk-free rate.
- $\sigma$ is the asset's volatility.

If the asset pays a continuous dividend yield, $\mu$ is the total return, with the yield included.

> [!example]- What is the market price of risk of this stock? {Example}
> A stock has an expected return of $11\%$ and a volatility of $25\%$. The risk-free rate is $4\%$.
>
> - $\lambda = (0.11 - 0.04)/0.25 = 0.28$.
> - Investors receive $0.28$ percentage points of expected return for each percentage point of volatility.

## One source of risk, one price

Two traded assets driven by the same Brownian motion must have the same market price of risk. If they don't, a mix of the two removes the Brownian motion and earns a riskless return different from $r$, which breaks the [[No-Arbitrage Condition|no-arbitrage condition]].

> [!example]- What is the expected return on this call option? {Example}
> The stock above is at $\$100$ and pays no dividends. A one-year [[European Option|European]] call with $K = \$105$ costs $\$9.56$ in the [[Black-Scholes Model|Black-Scholes model]] and has a delta of $0.5358$.
>
> > [!answer]-
> > - The call is driven by the same Brownian motion as the stock, so its market price of risk is also $0.28$.
> > - The call's volatility is $\sigma S\Delta/c = 0.25 \times 100 \times 0.5358/9.556 = 1.402$, or $140.2\%$.
> > - Its instantaneous expected return is $0.04 + 0.28(1.402) = 0.432$, or $43.2\%$ a year.

An asset whose price moves against the Brownian motion has a negative $\sigma$ in this convention. The same $\lambda$ then gives it an expected return below $r$.

## Changing measure

The market price of risk is what connects the real-world and [[Risk-Neutral Valuation|risk-neutral]] measures. By [[Girsanov's Theorem|Girsanov's theorem]], a Brownian motion under the risk-neutral measure is given by

> $$d\tilde W_t = dW_t + \lambda\,dt$$

- $W_t$ is a Brownian motion under the real-world measure.
- $\tilde W_t$ is a Brownian motion under the risk-neutral measure.

Substituting it into $dS_t = \mu S_t\,dt + \sigma S_t\,dW_t$ replaces the drift $\mu$ with $r$ and leaves the volatility unchanged.

## Interest rate models

A short rate is not a traded price, so its market price of risk cannot be read from its own drift. It is estimated by comparing the real-world model with bond prices. Suppose $dr_t = a(b - r_t)\,dt + \sigma\,dW_t$ in the real world and $\lambda$ is constant. The risk-neutral model has the same $a$ and $\sigma$, with a long-run mean of

> $$\tilde b = b - \frac{\sigma\lambda}{a}$$

- $a$ is the speed of mean reversion and $b$ the real-world long-run mean.

Here $\lambda$ is attached to the Brownian motion that drives the rate. Bond prices fall when the rate rises, so a negative $\lambda$ means that bonds earn more than the short rate on average.

> [!example]- What is the risk-neutral long-run mean of this short rate? {Example}
> The real-world model has $a = 0.15$, $b = 5\%$ and $\sigma = 1.8\%$, with $\lambda = -0.10$.
>
> - $\tilde b = 0.05 - 0.018(-0.10)/0.15 = 0.062$.
> - The risk-neutral long-run mean is $6.2\%$, above the real-world $5\%$.

> [!trap] Mixing sign conventions
> Some sources define $\lambda$ with the opposite sign for interest rates and write $\tilde b = b + \sigma\lambda/a$. Check how the question writes the change of Brownian motion before using a formula.
