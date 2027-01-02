---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:22b3bc352ac028a6bde17e8cf1782a62656fcfaee4155543637b05bc20ce48dc
  sources:
    - "Siegrist, Random, point/Unbiased, Cramér-Rao lower bound, sha256:0d9765c5c7b5b8a54b29fc45c3a435d20e2a9200e027609658345087dedcd531 — https://www.randomservices.org/random/point/Unbiased.html"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Minimum Variance.md
---

![[Media/Figures/Minimum_Variance.svg|340]]

**Minimum Variance** is the criterion that, among the [[Unbiasedness|unbiased]] estimators of a parameter, prefers the one with the smallest variance. An unbiased estimator $\hat{\theta}^*$ of $\theta$ is the minimum variance unbiased estimator (MVUE) when the condition on its variance is

> $$\text{Var}(\hat{\theta}^*) \le \text{Var}(\hat{\theta})$$

- $\hat{\theta}$ is any unbiased estimator of $\theta$.
- The inequality holds for every value of $\theta$.

The MVUE is also called the uniformly minimum variance unbiased estimator (UMVUE).

> [!example]- Two losses $X_1$ and $X_2$ have mean $\mu$ and variance $\sigma^2$. Among the unbiased estimators $wX_1 + (1 - w)X_2$, which weight $w$ gives the smallest variance? {Example}
> - The variance of the estimator is $\left[w^2 + (1 - w)^2\right]\sigma^2$.
> - Setting the derivative $2w - 2(1 - w)$ to 0 gives $w = 0.5$.
> - The estimator with the smallest variance in this class is the sample mean $\bar{X}$, with variance $0.5\sigma^2$.

## The Cramér–Rao lower bound

Under regularity conditions, the variance of every unbiased estimator of $\theta$ from a sample of size $n$ is at least the [[Cramér-Rao Lower Bound|Cramér–Rao lower bound]]:

> $$
> \begin{aligned}
> & \text{Var}(\hat{\theta}) \ge \frac{1}{nI(\theta)} \\
> & \text{for unbiased } \hat{\theta}
> \end{aligned}
> $$

- $I(\theta)$ is the [[Fisher Information|Fisher information]] in one observation.

An unbiased estimator whose variance equals the bound is [[Efficiency#Efficiency against the Cramér–Rao lower bound|efficient]] and is the MVUE. The bound limits unbiased estimators only, so a biased estimator can have a smaller variance without any contradiction. It says nothing about the [[Mean Square Error|mean square error]] of a biased estimator, which can also be smaller.

> [!example]- Claim sizes are exponential with mean $\theta$, so $I(\theta) = 1/\theta^2$. For 4 claims, is the variance of $\sum X_i/5$ below the Cramér–Rao lower bound? {Example}
> - The bound for an unbiased estimator is $\theta^2/4 = 0.25\theta^2$.
> - The variance of $\sum X_i/5$ is $4\theta^2/25 = 0.16\theta^2$, which is below the bound.
> - There is no contradiction, because $E[\sum X_i/5] = 0.8\theta$ and the estimator is biased.

## Finding a minimum variance unbiased estimator

By the [[Rao-Blackwell Theorem#The Lehmann–Scheffé theorem|Lehmann–Scheffé theorem]], an unbiased estimator that is a function of a [[Rao-Blackwell Theorem#Completeness|complete]] [[Sufficient Statistic|sufficient statistic]] is the unique MVUE. This does not need the Cramér–Rao lower bound to be attained. The MVUEs of the common parameters are:

| Distribution | Parameter | Complete sufficient statistic | MVUE |
| :--- | :--- | :--- | :--- |
| Normal, $\mu$ known | $\sigma^2$ | $\sum (X_i - \mu)^2$ | $\frac{1}{n}\sum (X_i - \mu)^2$ |
| Normal, $\mu$ unknown | $\mu$ | $\sum X_i$ and $\sum X_i^2$ | $\bar{X}$ |
| Normal, $\mu$ unknown | $\sigma^2$ | $\sum X_i$ and $\sum X_i^2$ | $S^2$ |
| Poisson | $\lambda$ | $\sum X_i$ | $\bar{X}$ |
| Exponential | $\theta$ | $\sum X_i$ | $\bar{X}$ |
| Uniform on $(0, \theta)$ | $\theta$ | $X_{(n)}$ | $\frac{n+1}{n}X_{(n)}$ |

> [!example]- A normal sample of 8 has known mean 0, and $\sum x_i^2 = 200$. What is the minimum variance unbiased estimate of $\sigma^2$? {Example}
> - With the mean known, $\sum X_i^2$ is a complete sufficient statistic for $\sigma^2$.
> - Each $X_i^2$ has expected value $\sigma^2$, so $\frac{1}{8}\sum X_i^2$ is unbiased.
> - It is an unbiased function of a complete sufficient statistic, so it is the MVUE.
> - The estimate is $200/8 = 25$.
