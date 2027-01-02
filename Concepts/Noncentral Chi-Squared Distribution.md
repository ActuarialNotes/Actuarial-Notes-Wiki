---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:dd6a29d91a7ca454dddcd0b65a5070c8d00aa153adeef7498204adb4df74ab54
  sources:
    - "Wikipedia, Noncentral F-distribution, mean, ν₂ > 2, sha256:3d928f382da3d4a39555628ebf061fe7903d3e125c3593bc30b7c5805774c9a5 — https://en.wikipedia.org/wiki/Noncentral_F-distribution"
    - "Siegrist, Random, special/Fisher, noncentral F definition, sha256:3944665d80391bebd86152461bb25ec44050bdcdaab3e7de15038cd8f8a9ad74 — https://www.randomservices.org/random/special/Fisher.html"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Noncentral Chi-Squared Distribution.md
---

A **Noncentral Chi-Squared Distribution** with $r$ degrees of freedom and noncentrality parameter $\theta$, written $\chi^2(r, \theta)$, is the distribution of the sum of the squares of $r$ independent [[Normal Distribution|normal]] random variables $X_1, \ldots, X_r$ divided by their common variance $\sigma^2$, when their means $\mu_1, \ldots, \mu_r$ are not all 0. A noncentral chi-squared random variable is

> $$Y = \frac{1}{\sigma^2}\sum_{i=1}^{r} X_i^2$$

and its noncentrality parameter is

> $$\theta = \frac{1}{\sigma^2}\sum_{i=1}^{r} \mu_i^2$$

With $\theta = 0$, $Y$ has the central [[Chi-Squared Distribution|chi-squared distribution]] $\chi^2(r)$.

The mean of $Y$ is

> $$E[Y] = r + \theta$$

and its variance is

> $$\text{Var}(Y) = 2r + 4\theta$$

> [!example]- What are the distribution, mean and variance of $Y = \sum_{i=1}^{4} X_i^2/0.05^2$, and what is the probability that it exceeds the 5% critical value of $\chi^2(4)$? {Example}
> Four lines' loss-ratio deviations from plan are independent and normal with standard deviation 0.05, and their true means are 0.05, $-0.05$, 0.10 and 0.
>
> > [!answer]-
> > - The noncentrality parameter is $\theta = (0.0025 + 0.0025 + 0.01 + 0)/0.0025 = 6$.
> > - $Y$ is $\chi^2(4, 6)$, with mean $4 + 6 = 10$ and variance $2 \times 4 + 4 \times 6 = 32$.
> > - The upper 5% value of the central $\chi^2(4)$ is 9.49.
> > - Software gives $P(Y > 9.49) = 0.470$.

## The noncentral F-distribution

If $U$ is $\chi^2(r_1, \theta)$ and $V$ is an independent central $\chi^2(r_2)$, the ratio

> $$W = \frac{U/r_1}{V/r_2}$$

has the noncentral $F$-distribution $F(r_1, r_2, \theta)$. Its mean is

> $$E[W] = \frac{r_2(r_1 + \theta)}{r_1(r_2 - 2)} \quad \text{for } r_2 > 2$$

- $r_2 > 2$.

With $\theta = 0$ it is the central [[F-Distribution|F-distribution]], whose mean $r_2/(r_2 - 2)$ is smaller.

## Power of the one-way ANOVA F test

In a one-way [[ANOVA]] with $k$ groups of $n$ observations, common variance $\sigma^2$ and true group means $\mu_1, \ldots, \mu_k$, the between-groups sum of squares divided by $\sigma^2$ is $\chi^2(k-1, \theta)$ with

> $$\theta = \frac{n}{\sigma^2}\sum_{j=1}^{k} \left(\mu_j - \bar{\mu}\right)^2$$

- $\bar{\mu}$ is the average of the $k$ group means.

The $F$ statistic therefore has the $F(k - 1, k(n-1), \theta)$ distribution, which is central only when all the group means are equal. The [[Power of a Test|power]] of the test is the probability that this noncentral $F$ exceeds the central critical value. With the degrees of freedom and the critical value fixed, the power increases as $\theta$ increases.

The noncentrality parameter depends only on the deviations of the group means from their average. Adding the same constant to every group mean leaves $\theta$ and the power unchanged. A wider spread of the means, more observations per group or a smaller $\sigma$ raises them.

> [!example]- What are the noncentrality parameter, the mean of the $F$ statistic and the power? {Example}
> Mean log severity in three territories is truly 8.0, 8.3 and 8.6, with $\sigma = 0.4$. A one-way ANOVA at the 5% level uses 6 claims per territory.
>
> > [!answer]-
> > - The average of the means is 8.3, so $\sum(\mu_j - \bar{\mu})^2 = 0.09 + 0 + 0.09 = 0.18$.
> > - The noncentrality parameter is $\theta = 6 \times 0.18/0.4^2 = 6.75$.
> > - The statistic is $F(2, 15, 6.75)$, with mean $\dfrac{15(2 + 6.75)}{2(15 - 2)} = 5.05$.
> > - The upper 5% value of the central $F(2, 15)$ is 3.682, and software gives a power of $P(W > 3.682) = 0.546$.

> [!trap] Using the halved noncentrality parameter
> With $\theta = \sum \mu_i^2/\sigma^2$ the mean is $r + \theta$. A text that defines the parameter as $\lambda = \theta/2$ writes the mean as $r + 2\lambda$. Mixing the two gives a mean that is off by $\theta/2$.
