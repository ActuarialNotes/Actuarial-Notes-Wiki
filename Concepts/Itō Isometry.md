---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ae3da23a1c8af1cb4e499c4dce226b3db5f8bd31614d8d3ce0a09c061fe6a3a7
  sources:
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 4, Lemma 4.7, Propositions 4.12 and 4.21, sha256:450f58a061c576493c1908c80487c92e198583cb464c01b4fd83a0d06fb791b4 — https://personal.ntu.edu.sg/nprivault/MA5182/brownian-motion-stochastic-calculus.pdf"
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 17, equations (17.2)-(17.3), sha256:3ff44894bcc442a707b359681391a7bccbec41a3a56236e49d1f248bae550cf4 — https://personal.ntu.edu.sg/nprivault/MA5182/short-rates-bond-pricing.pdf"
  open_findings: 0
  open_critical: 0
  log: ".verify/Concepts/Itō Isometry.md"
---

The **Itō Isometry** gives the variance of an [[Itō Integral|Itō integral]] as an ordinary integral of the squared integrand. For an adapted process $u_t$ with $E\left[\int_0^T u_t^2\,dt\right] < \infty$, it is

> $$E\left[\left(\int_0^T u_t\,dW_t\right)^2\right] = E\left[\int_0^T u_t^2\,dt\right]$$

- $W_t$ is a standard Brownian motion.

The integral has a mean of zero, so the left side is its variance. If $u_t$ is not random, the expectation on the right can be dropped.

> [!example]- What is the standard deviation of this interest rate in two years? {Example}
> A short rate follows $dr_t = 0.4(0.03 - r_t)\,dt + 0.02\,dW_t$. Its random part at time $T$ is $\int_0^T 0.02e^{-0.4(T-t)}\,dW_t$.
>
> - By the isometry, the variance is $\int_0^2 0.02^2e^{-0.8(2-t)}\,dt$.
> - That integral is $0.0004(1 - e^{-1.6})/0.8 = 0.000399$.
> - The standard deviation is $\sqrt{0.000399} = 0.0200$, or 2.00 percentage points.

## Why it holds

Write the integral as a sum of terms $u_{t_{i-1}}(W_{t_i} - W_{t_{i-1}})$ and square it. Each cross term has a mean of zero, because the later increment is independent of everything before it. Each squared term has a mean of $E[u_{t_{i-1}}^2](t_i - t_{i-1})$. The sum of those means tends to the right side of the formula.

## Covariance of two integrals

For two integrals over the same Brownian motion, both with a finite expected squared integral, the covariance is

> $$E\left[\int_0^T u_t\,dW_t\int_0^T v_t\,dW_t\right] = E\left[\int_0^T u_tv_t\,dt\right]$$

> [!example]- What is the correlation between $W_2$ and $\int_0^2 t\,dW_t$? {Example}
> - $W_2$ is $\int_0^2 1\,dW_t$, so its variance is $2$.
> - The variance of the other integral is $\int_0^2 t^2\,dt = 8/3$.
> - The covariance is $\int_0^2 1 \times t\,dt = 2$.
> - The correlation is $2/\sqrt{2 \times 8/3} = 0.866$.

## Random integrands

When $u_t$ is random, take the expectation of $u_t^2$ first and then integrate over time.

> [!example]- What is the variance of this discounted stock price in a year? {Example}
> Under the risk-neutral measure, the discounted price of a stock satisfies $d\tilde S_t = 0.20\tilde S_t\,dW_t$ with $\tilde S_0 = 10$.
>
> > [!answer]-
> > - The change over the year is the Itō integral $\int_0^1 0.20\tilde S_t\,dW_t$.
> > - The expected square of a driftless geometric Brownian motion is $E[\tilde S_t^2] = 100e^{0.04t}$.
> > - By the isometry, the variance is $\int_0^1 0.04 \times 100e^{0.04t}\,dt$.
> > - That is $100(e^{0.04} - 1) = 4.08$, a standard deviation of $2.02$.
> > - It agrees with the variance of a [[Lognormal Distribution|lognormal]] variable with this mean and volatility.

> [!trap] Squaring the integral of the integrand
> The variance uses $\int u_t^2\,dt$. Squaring $\int u_t\,dt$ gives $4$ for $\int_0^2 t\,dW_t$, where the right variance is $8/3$.
