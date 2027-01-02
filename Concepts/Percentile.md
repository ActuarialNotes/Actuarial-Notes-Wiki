---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e01b69994c377e3ab43849a1a9e23ee86f2584786827834a7ebe80d773cf4a00
  sources:
    - "Siegrist (randomservices.org), 3.6 Distribution and Quantile Functions, quantile of order p; F^{-1}(p) = min{x: F(x) >= p}; ordinary inverse when F strictly increasing; quantile of order 1/2 is a median, sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html"
    - "SOA Exam C tables (Loss Models Appendix A excerpts), A.3.3.1 Exponential VaR_p(X) = -θ ln(1-p), PDF p.11, sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf"
    - "SOA Exam P normal distribution table (rev. 4-29-21), z for Pr(Z<z) = 0.95 is 1.6449, PDF p.2, sha256:5dbd8a242813fe585c3eb085d32617ff14bcaa0517ca547b263e7b03541a8bcb — https://www.soa.org/globalassets/assets/files/edu/2021/p-1-table-rev-4-29-21.pdf"
    - "Pishro-Nik, Introduction to Probability (probabilitycourse.com), 4.2.1 Uniform Distribution, uniform CDF (x-a)/(b-a), sha256:70d3cb92566364ebd351232d5d4cfab6fe10c11a3b08e09d736fee9f03e699a1 — https://www.probabilitycourse.com/chapter4/4_2_1_uniform.php"
    - "Siegrist (randomservices.org), 3.7 Transformations of Random Variables, distribution of r(X) for strictly increasing r, sha256:827bba81a7f85933f2ba982a09155f5277f5ec19838e2ffe70ac0563a56aca69 — https://www.randomservices.org/random/dist/Transformations.html"
    - "SOA Exam C tables (Loss Models Appendix A excerpts), Poisson p_k = e^{-λ} λ^k / k!, PDF p.14, sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf"
    - "SOA Probability Exam syllabus, November 2026, Topic 2 Univariate Random Variables, learning outcomes a)-f), PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 3.7 Transformations: r strictly increasing ⇒ P(r(X) ≤ y) = F[r⁻¹(y)], read 2027-01-02, sha256:827bba81a7f85933f2ba982a09155f5277f5ec19838e2ffe70ac0563a56aca69 — https://www.randomservices.org/random/dist/Transformations.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Percentile.md
---

![[Media/Figures/Percentile.svg|340]]

A **Percentile** of a [[Random Variable|random variable]] $X$ is a value at or below which a given proportion of its probability lies. The $100p$th percentile $x_p$ is the smallest value at which the [[Cumulative Distribution Function (CDF)|CDF]] reaches $p$:

> $$x_p = \min\{x : F(x) \geq p\}$$

- $0 < p < 1$.

When $F$ is continuous and strictly increasing, $x_p$ is the solution of

> $$F(x_p) = p$$

The 50th percentile is the [[Median|median]]. Value at Risk at level $p$ is the $100p$th percentile of a loss.

> [!example]- Losses are exponential with mean 1,000, so $F(x) = 1 - e^{-x/1000}$. What is the 90th percentile? {Example}
> - Setting the CDF to 0.9 gives $e^{-x/1000} = 0.1$.
> - Taking logarithms, $x_{0.9} = -1000 \ln 0.1 \approx 2{,}303$.
> - Since $-\ln a = \ln \frac{1}{a}$, this is $1000 \ln 10$.
> - In general an [[Exponential Distribution|exponential]] with mean $\theta$ has $x_p = -\theta \ln(1 - p)$.

For a density in pieces, evaluate $F$ at each break first to find which piece holds $x_p$, then solve within that piece.

## Percentiles of a uniform distribution

For a [[Uniform Continuous Distribution|uniform]] distribution on $[a, b]$, the CDF is $\frac{x - a}{b - a}$, so the $100p$th percentile is

> $$x_p = a + p(b - a)$$

> [!example]- Losses are uniform on $[0, 1000]$. What are the 25th and 75th percentiles? {Example}
> - $x_{0.25} = 0.25 \times 1000 = 250$.
> - $x_{0.75} = 0.75 \times 1000 = 750$.
> - Half of all losses lie between 250 and 750.

## Percentiles of a normal distribution

A [[Normal Distribution|normal]] percentile comes from the standard normal percentile $z_p$ in the normal table:

> $$x_p = \mu + z_p\,\sigma$$

- $\mu$ is the mean and $\sigma$ is the standard deviation.
- $z_p$ is negative for $p < 0.5$.

Given a percentile and the mean, the same equation solves for $\sigma$.

> [!example]- A loss is normal with mean 100 and standard deviation 15. What is its 95th percentile? {Example}
> - The standard normal table gives $z_{0.95} = 1.645$.
> - $x_{0.95} = 100 + 1.645 \times 15 \approx 124.7$.

## Percentiles of a discrete distribution

When the CDF jumps, it may pass over $p$ without equalling it. The percentile is then the value where it jumps past $p$. A point mass works the same way: if $F(0) \geq p$, the $100p$th percentile is 0.

> [!example]- A monthly claim count is Poisson with mean 3, with $F(3) = 0.6472$ and $F(4) = 0.8153$. What is the 75th percentile? {Example}
> - No count has $F = 0.75$ exactly.
> - The CDF first reaches 0.75 at 4.
> - The 75th percentile is 4.

## Percentiles of a transformed loss

If $g$ is continuous and increasing, the $100p$th percentile of $g(X)$ is $g$ of the $100p$th percentile of $X$:

> $$y_p = g(x_p) \quad \text{for increasing } g$$

Multiplying a loss by a positive constant multiplies every percentile by that constant. Under a deductible $d$, the payment percentile is $x_p - d$ when $x_p > d$, and 0 otherwise.

> [!example]- Losses are uniform on $[0, 1000]$. A policy has a deductible of 200. What is the 75th percentile of the payment per loss? {Example}
> - The 75th percentile of the loss is 750.
> - The payment $\max(X - 200, 0)$ rises with the loss, so its 75th percentile is $750 - 200 = 550$.

## Percentiles given a loss above a deductible

The $100p$th percentile $k$ of a loss, given that it exceeds a deductible $d$, solves

> $$F(k) = 1 - (1 - p)\big[1 - F(d)\big]$$

> [!example]- Losses are uniform on $[0, 1000]$. Among losses above 200, what is the 75th percentile? {Example}
> - $F(200) = 0.2$, so $F(k) = 1 - 0.25 \times 0.8 = 0.8$.
> - The percentile is $k = 800$, above the 750 for all losses.

> [!trap] 'Exceeded with probability 5%' is the 95th percentile
> The amount a loss exceeds with probability $p$ has $P(X \leq x) = 1 - p$. It is the $100(1 - p)$th percentile, not the $100p$th.
