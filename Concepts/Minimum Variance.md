---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:77da7155ae342a14123a83a76e6d01d3307df2fb8b822a0e4c2ba34f6cc8d4b7
  sources:
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B tasks 1, 2, 7, 8, 9 (p.4) and Hogg, McKean & Craig sections for Domain B (p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "Siegrist, Random: Estimators, §6.1: unbiased = E(U) = θ for all θ; mse = var + bias²; for unbiased estimators mse = variance, prefer the smaller variance; E(M) = μ, var(M) = σ²/n; W² and S² unbiased for σ², sha256:10914ffca9034209da0111918cfb534d60982bde0bba142a11d61d43114c6e2a — https://www.randomservices.org/random/point/Estimators.html"
    - "Siegrist, Random: Maximum Likelihood, §6.3: likelihood of a random sample is the product of the densities; Poisson MLE = sample mean; uniform[0,h]: E(X_(n)) = nh/(n+1), (n+1)X_(n)/n unbiased, 2M unbiased; uniform[a,a+1]: any statistic in [X_(n)−1, X_(1)] is an MLE, sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html"
    - "Siegrist, Random: Best Unbiased Estimators, §6.5: UMVUE definition; Cramér–Rao bound and its assumption; random-sample version; an unbiased estimator attaining the bound is a UMVUE; Poisson, normal, gamma (k = 1 exponential), uniform cases; best linear unbiased estimator has weights 1/n for equal variances, sha256:0d9765c5c7b5b8a54b29fc45c3a435d20e2a9200e027609658345087dedcd531 — https://www.randomservices.org/random/point/Unbiased.html"
    - "Siegrist, Random: Sufficient, Complete and Ancillary Statistics, §6.6: definition by the conditional distribution; Fisher–Neyman factorization; MLE and posterior as functions of a sufficient statistic; Rao–Blackwell; completeness; Lehmann–Scheffé; Bernoulli, Poisson, normal, gamma, uniform cases; exponential families, sha256:4d7402f2a960ea2b4232e57e4ee5992ac29801b9269f300f17f8e83074d5a0e4 — https://www.randomservices.org/random/point/Sufficient.html"
    - "Stanford STATS 200 (Autumn 2016), Lecture 15, Theorem 15.4 (pp.15-3–15-4): Var ≥ 1/(nI(θ)) for unbiased estimators under regularity assumptions, I(θ) per observation; efficient = attains the bound, sha256:7e9d32d62f5b6fe7374924822c86b27c81b36ee2b25ea596ca774f7678287247 — https://web.stanford.edu/class/archive/stats/stats200/stats200.1172/Lecture15.pdf"
    - "Shao, UW–Madison Stat 609 Lecture 24: Completeness, slide 3 completeness; slide 6 X_(n) complete and sufficient for uniform(0,θ); slide 9 Theorem 6.2.25, exponential-family statistic sufficient always and complete when the parameter space contains an open set; slide 10 normal pair (ΣX_i, ΣX_i²) and one-to-one functions, sha256:ef589e88120335466f7658d99d2cbe5c2f05b6fcb0adf98b048a4e0e9c8f7cbd — https://pages.stat.wisc.edu/~shao/stat609/stat609-24.pdf"
    - "Shao, UW–Madison Stat 610 Lecture 4: UMVUE, slide 12 Rao–Blackwell; slide 14 Lehmann–Scheffé (unique UMVUE; fails when T is only minimal sufficient) and UMVUE (1 + 1/n)X_(n) for uniform(0,θ), sha256:f8e06dc5bb3e44d43ec3393269095d1184ff72f25d51460e33c245964b189598 — https://pages.stat.wisc.edu/~shao/stat610/stat610-04.pdf"
    - "Shao, UW–Madison Stat 610 Lecture 5: Functions of sufficient and complete statistics, slides 2–5: solving for an unbiased function of T, or conditioning any unbiased W on T; Poisson, normal (X̄ for μ, S² for σ²) examples, sha256:bd30cfa269419ed073032c8fe12b3919c8cf644ebfdd8efb440656066410e57c — https://pages.stat.wisc.edu/~shao/stat610/stat610-05.pdf"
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

> $$\text{Var}(\hat{\theta}) \ge \frac{1}{nI(\theta)}$$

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
