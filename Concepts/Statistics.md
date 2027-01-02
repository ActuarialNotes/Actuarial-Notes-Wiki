---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:1673d9c9871bb584678a67efb77fe50a715c3690950ed2dc19c29b59ab937a6a
  sources:
    - "Siegrist, Random (randomservices.org), Random Samples, Introduction, Statistics: an observable function of the outcome; descriptive and inferential statistics, sha256:0af72fbf0202413525cae99e696cfa70014a803d6c5ac7a7dcafd1577742414f — https://www.randomservices.org/random/sample/Introduction.html"
    - "Siegrist, Random (randomservices.org), Point Estimation, Estimators: basic definitions, sha256:10914ffca9034209da0111918cfb534d60982bde0bba142a11d61d43114c6e2a — https://www.randomservices.org/random/point/Estimators.html"
    - "Siegrist, Random (randomservices.org), Set Estimation, Introduction, Real-Valued Parameters: confidence interval (L(X), U(X)), sha256:e5e6cb402c737c1d63a58ef4509975633f9cfa483f8f0afa8860ff9b6dbb4ee3 — https://www.randomservices.org/random/interval/Introduction.html"
    - "Siegrist, Random (randomservices.org), Hypothesis Testing, Introduction, Hypotheses; hypothesis tests, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Statistics.md
---

![[Media/Figures/Statistics.svg|340]]

**Statistics** is the branch of mathematics that draws conclusions about a [[Probability Distributions|probability distribution]] from a [[Random Sample|random sample]] $X_1, \ldots, X_n$ taken from it. A **statistic** is a function of the sample that does not depend on any unknown parameter. A statistic is itself a random variable, and its distribution is its [[Sampling Distribution|sampling distribution]].

Statistical inference about an unknown parameter $\theta$ of the distribution takes three forms:

1. **[[Parameter Estimation|Point estimation]]** uses one statistic, an [[Estimator|estimator]] $\hat{\theta}$, as the value of $\theta$.
2. **[[Confidence Interval|Interval estimation]]** uses two statistics as the endpoints of an interval that contains $\theta$ with a stated probability.
3. **[[Hypothesis Testing|Hypothesis testing]]** uses a statistic to decide whether the data are consistent with a stated value of $\theta$.

> [!example]- Which of $\bar{X}$, $\bar{X} - \mu$ and $\sum X_i^2 / 4$ are statistics? {Example}
> A random sample $X_1, \ldots, X_n$ is drawn from a normal distribution with unknown mean $\mu$ and known variance $\sigma^2 = 4$.
>
> > [!answer]-
> > - The [[Sample Mean|sample mean]] $\bar{X}$ is computed from the observations alone, so it is a statistic.
> > - $\bar{X} - \mu$ depends on the unknown mean $\mu$, so it is not a statistic.
> > - $\sum X_i^2 / 4$ uses only the observations and the known variance, so it is a statistic.
