---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:a916544433274570bc46175b6e0b18b83b7c6960c674c698dd4609522e5536cb
  sources:
    - "Estimators, unbiased, mean square error = variance + bias², sha256:10914ffca9034209da0111918cfb534d60982bde0bba142a11d61d43114c6e2a — https://www.randomservices.org/random/point/Estimators.html"
    - "Definitions and Basic Properties, linearity of expected value, sha256:3228c869ff2a03804690236fc072d1cf7bd9b040855c67156791b50e7d3cfba9 — https://www.randomservices.org/random/expect/Properties.html"
    - "The Law of Large Numbers, E(M) = μ, M is unbiased, sha256:8662dfc55683fa40c79a5d453a450730e2ba151716a20eb61a2db307c33f5e85 — https://www.randomservices.org/random/sample/LLN.html"
    - "The Sample Variance, E(S²) = σ², E(W²) = σ² with μ known, sha256:452e2841007fad173229a9bb069a4acdda8e0d0bc6c1632f7239ef585248b0c6 — https://www.randomservices.org/random/sample/Variance.html"
    - "Special Properties of Normal Samples, chi-square and t with n - 1 degrees of freedom, sha256:d9a62017ae3a8488aedac3eceedb15d8b68243ae60894104ab88564ace25ff79 — https://www.randomservices.org/random/sample/Normal.html"
    - "Best Unbiased Estimators, minimum variance unbiased estimator, sha256:0d9765c5c7b5b8a54b29fc45c3a435d20e2a9200e027609658345087dedcd531 — https://www.randomservices.org/random/point/Unbiased.html"
    - "Exam MAS-I content outline 2026, Domain B, p.4, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Unbiasedness.md
---

![[Media/Figures/Unbiasedness.svg|340]]

**Unbiasedness** is the property of an [[Estimator|estimator]] whose expected value equals the parameter it estimates, whatever the value of the parameter. An estimator $\hat{\theta}$ of a parameter $\theta$ is unbiased when, for every value of $\theta$, its expected value is

> $$E[\hat{\theta}] = \theta$$

An unbiased estimator has [[Bias|bias]] 0, and its [[Mean Square Error|mean square error]] equals its variance. Among the unbiased estimators of $\theta$, the one with the smallest variance for every value of $\theta$ is the [[Minimum Variance|minimum variance unbiased estimator]].

> [!example]- A loss $X_1$ is uniform on $(0, \theta)$. Is $2X_1$ an unbiased estimator of $\theta$? {Example}
> - The expected value of a uniform loss on $(0, \theta)$ is $\theta/2$.
> - The expected value of the estimator is $E[2X_1] = 2 \times \theta/2 = \theta$.
> - This holds for every $\theta$, so $2X_1$ is unbiased for $\theta$.

## Linear combinations and the sample mean

Expectation is linear. For random variables $X$ and $Y$ and constants $a$ and $b$, the expected value of $aX + bY$ is

> $$E[aX + bY] = aE[X] + bE[Y]$$

This holds whether or not $X$ and $Y$ are independent. For a sample $X_1, \ldots, X_n$ from a population with mean $\mu$, the expected value of the [[Sample Mean|sample mean]] is therefore

> $$E[\bar{X}] = \mu$$

The average of the [[Order Statistics|order statistics]] $X_{(1)}, \ldots, X_{(n)}$ is the sample mean, so it is also unbiased for $\mu$, even though the order statistics are dependent.

> [!example]- The estimators $\hat{\theta}_1$ and $\hat{\theta}_2$ are both unbiased for $\theta$. Is $w\hat{\theta}_1 + (1 - w)\hat{\theta}_2$ unbiased for $\theta$? {Example}
> - By linearity, the expected value is $wE[\hat{\theta}_1] + (1 - w)E[\hat{\theta}_2]$.
> - This is $w\theta + (1 - w)\theta = \theta$.
> - The combination is unbiased for every weight $w$, whether or not the two estimators are independent.

## Unbiasedness of the sample variance

For a sample of $n$ from a population with variance $\sigma^2$, the expected sum of squared deviations from the sample mean is

> $$E\left[\sum_{i=1}^{n}(X_i - \bar{X})^2\right] = (n-1)\sigma^2$$

Dividing the sum by $n - 1$ gives the [[Sample Variance|sample variance]] $S^2$, whose expected value is

> $$E[S^2] = \sigma^2$$

Dividing by $n$ instead gives a [[Bias#Bias of the variance estimator that divides by the sample size|biased estimator]]. When the population mean $\mu$ is known, the average $\frac{1}{n}\sum (X_i - \mu)^2$ is unbiased for $\sigma^2$, because each $(X_i - \mu)^2$ has expected value $\sigma^2$.

> [!example]- Three losses are 2, 4 and 9. What is the unbiased estimate of the variance of a loss? {Example}
> - The sample mean is $\bar{x} = 15/3 = 5$.
> - The squared deviations are 9, 1 and 16, which sum to 26.
> - Dividing by $n - 1 = 2$ gives the unbiased estimate $26/2 = 13$.

## When unbiasedness matters

The average of $k$ independent estimates of $\theta$, each with bias $b$ and variance $v$, has bias $b$ and variance $v/k$. Bias does not average away, so an unbiased estimator is wanted when estimates from many small samples are averaged or pooled. Unbiasedness also matters when the estimate feeds a procedure built on the unbiased sample variance $S^2$. For a normal sample, $(n-1)S^2/\sigma^2$ has a [[Chi-Squared Distribution|chi-square distribution]] and $(\bar{X} - \mu)/(S/\sqrt{n})$ a [[Student's t-Distribution|$t$ distribution]], each with $n - 1$ degrees of freedom. Neither holds for the estimator that divides by $n$.
