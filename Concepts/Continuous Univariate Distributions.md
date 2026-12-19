---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-19
  last_checked_by: agent:validate-v1
  content_hash: sha256:8062f9bb699b6872abbc5e69c2eae5e56041b3c36df0abf21401919aa104715a
  sources:
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 3.2 Continuous Distributions: f >= 0 with integral over S equal to 1, sha256:a6b8f96ad2620d57282798c6fc697c4a604cbd64cdd2407b61e97864aeccc4df — https://www.randomservices.org/random/dist/Continuous.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 3.6 Distribution and Quantile Functions: F(x) = integral from -inf to x of f; f = F' where f is continuous; right-tail function F^c(t) = P(X > t); symmetric about a gives F(a - t) = 1 - F(a + t), sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 5.21 The Uniform Distribution on an Interval: E(X) = (a+b)/2, sha256:8e9ed89d801bc2780eab168757688e254a9484275e8d068c1fd000bf625c8558 — https://www.randomservices.org/random/special/UniformContinuous.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 14.2 The Exponential Distribution: E(X) = 1/r; memoryless property characterizes the exponential, sha256:db0eebaa01377dfc5e07ca838f9ae6c3b06b9653e6d10032de301cb07c4aad63 — https://www.randomservices.org/random/poisson/Exponential.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 5.8 The Gamma Distribution: E(X) = bk, sha256:24d8bfbac0c1cdc05848961605509fb8cc7f4182127be1ff73bf9be78fedfeb6 — https://www.randomservices.org/random/special/Gamma.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 14.3 The Gamma Distribution: T_n, the n-th arrival time, has the gamma density with shape n, sha256:bbea5da3e0577d07d2670905b5727657c25b044f8382e17cee3bdfdd723bbe16 — https://www.randomservices.org/random/poisson/Gamma.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 5.17 The Beta Distribution: E(X) = a/(a+b) on (0,1), sha256:9ef44a035fff82ca4d81ae3db74baa55abdc511dfea0522006c4a62e60909032 — https://www.randomservices.org/random/special/Beta.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 5.6 The Normal Distribution: mean mu, defined on all reals, sha256:f4e2fe70308bf064dc44f62716075c9be463a2de262cb0aca8de1d6a0c6ffc84 — https://www.randomservices.org/random/special/Normal.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 6.4 The Central Limit Theorem: sums and averages approximately normal, sha256:ee6dc9f8e9feb14f19f96a0206c3289a4aedfc014f5e3dabf79422e1dc29f9e3 — https://www.randomservices.org/random/sample/CLT.html"
    - "SOA, Tables for Exam C (Fall 2009), A.3.3.2 Lognormal E[X^k] = exp(k mu + k^2 sigma^2/2) (PDF p.11), sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Continuous Univariate Distributions.md
---

![[Media/Figures/Continuous_Univariate_Distributions.svg|340]]

A **Continuous Univariate Distribution** is the probability distribution of a single [[Continuous Random Variable|continuous random variable]] $X$. It is given by a [[Probability Density Function (PDF)|probability density function]] $f(x) \ge 0$ whose total area is 1:

> $$\int_{-\infty}^{\infty} f(x)\,dx = 1$$

The density is 0 outside the values $X$ can take, so every integral runs only over that range.

> [!example]- A repair cost $X$, in thousands, has density $f(x) = cx$ for $0 < x < 4$. What is $c$? {Example}
> - The total area must be 1, and $\int_0^4 cx\,dx = 8c$.
> - $8c = 1$, so $c = \frac{1}{8}$.

## The CDF and the survival function

The [[Cumulative Distribution Function (CDF)|cumulative distribution function]] is the area to the left of $x$, and the **survival function** $S(x) = P(X > x)$ is the area to the right:

> $$F(x) = \int_{-\infty}^{x} f(t)\,dt$$

> $$S(x) = 1 - F(x)$$

- The density is the derivative of the CDF, $f(x) = F'(x)$.

The distribution of a function of $X$, such as $cX$ or $X^2$, is found from $F$ by the [[Transformations of Random Variables#Events about a transformed random variable|CDF method]].

> [!example]- For the repair cost with density $\frac{x}{8}$ on $(0, 4)$, what is the probability that it exceeds 3? {Example}
> - $F(x) = \int_0^x \frac{t}{8}\,dt = \frac{x^2}{16}$.
> - $F(3) = \frac{9}{16} = 0.5625$.
> - $S(3) = 1 - 0.5625 = 0.4375$.

## Symmetric densities

A density symmetric about $m$ satisfies

> $$f(m + x) = f(m - x)$$

So the density on one side of $m$ is the mirror image of the density on the other. Exactly half the probability lies on each side, $P(X \le m) = P(X \ge m) = \tfrac{1}{2}$, so $m$ is the median.

> [!example]- $X$ has a density symmetric about 4, and $P(4 < X \le 5) = 0.3$. What is the 80th percentile of $X$? {Example}
> - Half the probability lies below 4, so $P(X \le 5) = 0.5 + 0.3 = 0.8$.
> - The 80th percentile is 5.

## Named continuous distributions

Each named distribution fits a different kind of quantity:

| Quantity | Distribution | Values | Mean |
| --- | --- | --- | --- |
| Every value in a range equally likely | [[Uniform Continuous Distribution]] $(a, b)$ | $(a, b)$ | $\frac{a + b}{2}$ |
| Memoryless waiting time | [[Exponential Distribution]] $(\theta)$ | $(0, \infty)$ | $\theta$ |
| Waiting time to the $\alpha$th event | [[Gamma]] $(\alpha, \theta)$ | $(0, \infty)$ | $\alpha\theta$ |
| A proportion | [[Beta]] $(\alpha, \beta)$ | $(0, 1)$ | $\frac{\alpha}{\alpha + \beta}$ |
| A sum or average of many variables | [[Normal Distribution]] $(\mu, \sigma^2)$ | all reals | $\mu$ |
| A loss whose logarithm is normal | [[Lognormal Distribution]] $(\mu, \sigma^2)$ | $(0, \infty)$ | $e^{\mu + \sigma^2/2}$ |

> [!example]- Which distribution fits each of these quantities? {Example}
> - The share of claims that are fraudulent.
> - The time until the next claim, when claims arrive at a constant rate.
> - The average of 100 independent claims.
>
> > [!answer]-
> > - A share lies between 0 and 1, so it is beta.
> > - A waiting time at a constant rate is memoryless, so it is exponential.
> > - An average of many independent claims is approximately normal.

> [!trap] Memorylessness used where it doesn't hold
> For the repair cost, $P(X > 3 \mid X > 2) = \frac{S(3)}{S(2)} = \frac{7}{12}$. Treating the cost as memoryless would give $S(1) = 0.9375$, but only the exponential is memoryless. For any other density, divide the two survival probabilities.
