---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:78e8266b3682c47beed27f0f6a3b1d8c64a32e48334bceb7d71107cffdb19cdc
  sources:
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B tasks 1, 2, 7, 8, 9 (p.4) and Hogg, McKean & Craig sections for Domain B (p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "Siegrist, Random: Maximum Likelihood, §6.3: likelihood of a random sample is the product of the densities; Poisson MLE = sample mean; uniform[0,h]: E(X_(n)) = nh/(n+1), (n+1)X_(n)/n unbiased, 2M unbiased; uniform[a,a+1]: any statistic in [X_(n)−1, X_(1)] is an MLE, sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html"
    - "Siegrist, Random: Sufficient, Complete and Ancillary Statistics, §6.6: a sufficient statistic contains all of the information about θ in the sample; a statistic equivalent to a sufficient one is sufficient; definition by the conditional distribution; Fisher–Neyman factorization; MLE and posterior as functions of a sufficient statistic; Rao–Blackwell; completeness; Lehmann–Scheffé; Bernoulli, Poisson, normal, gamma, uniform cases; exponential families, sha256:4d7402f2a960ea2b4232e57e4ee5992ac29801b9269f300f17f8e83074d5a0e4 — https://www.randomservices.org/random/point/Sufficient.html"
    - "Siegrist, Random: Random Samples, Introduction, §5.1: random sample = independent and identically distributed sequence; a statistic is a function of the data; statistics related by a one-to-one function are equivalent and give equivalent information, sha256:0af72fbf0202413525cae99e696cfa70014a803d6c5ac7a7dcafd1577742414f — https://www.randomservices.org/random/sample/Introduction.html"
    - "Shao, UW–Madison Stat 609 Lecture 24: Completeness, slide 3 completeness; slide 6 X_(n) complete and sufficient for uniform(0,θ); slide 9 Theorem 6.2.25, exponential-family statistic sufficient always and complete when the parameter space contains an open set; slide 10 normal pair (ΣX_i, ΣX_i²) and one-to-one functions, sha256:ef589e88120335466f7658d99d2cbe5c2f05b6fcb0adf98b048a4e0e9c8f7cbd — https://pages.stat.wisc.edu/~shao/stat609/stat609-24.pdf"
    - "Shao, UW–Madison Stat 610 Lecture 4: UMVUE, slide 12 Rao–Blackwell; slide 14 Lehmann–Scheffé (unique UMVUE; fails when T is only minimal sufficient) and UMVUE (1 + 1/n)X_(n) for uniform(0,θ), sha256:f8e06dc5bb3e44d43ec3393269095d1184ff72f25d51460e33c245964b189598 — https://pages.stat.wisc.edu/~shao/stat610/stat610-04.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Sufficiency.md
---

![[Media/Figures/Sufficiency.svg|340]]

**Sufficiency** is the criterion that an [[Estimator|estimator]] of a parameter $\theta$ should use the sample only through a [[Sufficient Statistic|sufficient statistic]] $T$. An estimator meets the criterion when, for some function $\varphi$ that does not involve $\theta$, it is

> $$\hat{\theta} = \varphi(T)$$

When $\varphi$ is one-to-one, $\hat{\theta}$ is itself a sufficient statistic, so it holds all of the information that the sample holds about $\theta$.

> [!example]- Claim counts $X_1, \ldots, X_n$ are Poisson with mean $\lambda$, and $T = \sum X_i$ is sufficient for $\lambda$. Which of $\bar{X}$, $X_1$ and $(X_1 + X_2)/2$ meet the sufficiency criterion? {Example}
> - The sample mean is $\bar{X} = T/n$, a function of $T$, so it meets the criterion.
> - Two samples with the same total can have different values of $X_1$, so $X_1$ is not a function of $T$.
> - The same is true of $(X_1 + X_2)/2$, so neither of these meets the criterion.

## Sufficiency of the maximum likelihood estimator

By the [[Sufficient Statistic#The factorization theorem|factorization theorem]], the log-likelihood of the sample is

> $$l(\theta) = \ln g(T, \theta) + \ln h(x_1, \ldots, x_n)$$

- $g$ and $h$ are the factors of the joint pmf or pdf, and $h$ does not involve $\theta$.

Maximizing $l(\theta)$ depends on the sample only through $T$, so a unique [[Maximum Likelihood Estimation|maximum likelihood estimator]] is a function of $T$. When the maximum likelihood estimator is not unique, one can be chosen that is a function of $T$.

> [!example]- What is the maximum likelihood estimate of $\lambda$, and does it meet the sufficiency criterion? {Example}
> Five policies have claim counts 3, 1, 0, 2 and 4, Poisson with mean $\lambda$.
>
> > [!answer]-
> > - The log-likelihood is $l(\lambda) = -n\lambda + T\ln\lambda - \sum \ln x_i!$, with $T = \sum x_i$.
> > - Setting its derivative $-n + T/\lambda$ to 0 gives $\hat{\lambda} = T/n$, a function of $T$ alone.
> > - Here $T = 10$ and $n = 5$, so the estimate is $\hat{\lambda} = 2$.

## Sufficiency and the Rao–Blackwell theorem

An unbiased estimator $W$ that is not a function of $T$ can be improved. By the [[Rao-Blackwell Theorem|Rao–Blackwell theorem]], $E[W \mid T]$ is an unbiased estimator whose variance is no larger than $\text{Var}(W)$ for every value of $\theta$. Sufficiency is what makes $E[W \mid T]$ free of $\theta$, so that it can be computed from the sample. If $T$ is also complete, an unbiased function of $T$ is the [[Minimum Variance|minimum variance unbiased estimator]] by the [[Rao-Blackwell Theorem#The Lehmann–Scheffé theorem|Lehmann–Scheffé theorem]].
