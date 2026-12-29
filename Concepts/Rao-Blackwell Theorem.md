---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:42443c6795b3e7cb1c259123d1634c9ea6ab67a7ec42b5b66bd5f440a8e30400
  sources:
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B tasks 1, 2, 7, 8, 9 (p.4) and Hogg, McKean & Craig sections for Domain B (p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "Siegrist, Random: Sufficient, Complete and Ancillary Statistics, §6.6: definition by the conditional distribution; Fisher–Neyman factorization; MLE and posterior as functions of a sufficient statistic; Rao–Blackwell; completeness; Lehmann–Scheffé; Bernoulli, Poisson, normal, gamma, uniform cases; exponential families, sha256:4d7402f2a960ea2b4232e57e4ee5992ac29801b9269f300f17f8e83074d5a0e4 — https://www.randomservices.org/random/point/Sufficient.html"
    - "Siegrist, Random: Best Unbiased Estimators, §6.5: UMVUE definition; Cramér–Rao bound and its assumption; random-sample version; an unbiased estimator attaining the bound is a UMVUE; Poisson, normal, gamma (k = 1 exponential), uniform cases; best linear unbiased estimator has weights 1/n for equal variances, sha256:0d9765c5c7b5b8a54b29fc45c3a435d20e2a9200e027609658345087dedcd531 — https://www.randomservices.org/random/point/Unbiased.html"
    - "Siegrist, Random: Conditional Expected Value, §3.7: E[E(Y|X)] = E(Y); var(Y) = E[var(Y|X)] + var[E(Y|X)], sha256:23e328f9ee55e32522905aba62841f2920eef0d32fb68d7fbb1f4e0b0eaf62f6 — https://www.randomservices.org/random/expect/Conditional.html"
    - "Shao, UW–Madison Stat 609 Lecture 24: Completeness, slide 3 completeness; slide 6 X_(n) complete and sufficient for uniform(0,θ); slide 9 Theorem 6.2.25, exponential-family statistic sufficient always and complete when the parameter space contains an open set; slide 10 normal pair (ΣX_i, ΣX_i²) and one-to-one functions, sha256:ef589e88120335466f7658d99d2cbe5c2f05b6fcb0adf98b048a4e0e9c8f7cbd — https://pages.stat.wisc.edu/~shao/stat609/stat609-24.pdf"
    - "Shao, UW–Madison Stat 610 Lecture 4: UMVUE, slide 12 Rao–Blackwell; slide 14 Lehmann–Scheffé (unique UMVUE; fails when T is only minimal sufficient) and UMVUE (1 + 1/n)X_(n) for uniform(0,θ), sha256:f8e06dc5bb3e44d43ec3393269095d1184ff72f25d51460e33c245964b189598 — https://pages.stat.wisc.edu/~shao/stat610/stat610-04.pdf"
    - "Shao, UW–Madison Stat 610 Lecture 5: Functions of sufficient and complete statistics, slides 2–5: solving for an unbiased function of T, or conditioning any unbiased W on T; Poisson, normal (X̄ for μ, S² for σ²) examples, sha256:bd30cfa269419ed073032c8fe12b3919c8cf644ebfdd8efb440656066410e57c — https://pages.stat.wisc.edu/~shao/stat610/stat610-05.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Rao-Blackwell Theorem.md
---

The **Rao-Blackwell Theorem** states that conditioning an [[Unbiasedness|unbiased]] estimator on a [[Sufficient Statistic|sufficient statistic]] gives an unbiased estimator with no larger variance. If $W$ is an unbiased estimator of $\theta$ and $T$ is a sufficient statistic for $\theta$, the improved estimator is

> $$\varphi(T) = E[W \mid T]$$

By the [[Variance for Conditional and Marginal Distributions#The law of total expectation|law of total expectation]], $E[\varphi(T)] = E[W] = \theta$, so $\varphi(T)$ is unbiased. By the [[Variance for Conditional and Marginal Distributions#The law of total variance|law of total variance]], the variance of $W$ is

> $$\text{Var}(W) = \text{Var}(\varphi(T)) + E\left[\text{Var}(W \mid T)\right]$$

The second term is never negative, so $\text{Var}(\varphi(T)) \le \text{Var}(W)$ for every value of $\theta$. The theorem holds in the same way for an unbiased estimator of a function of the parameter, such as $e^{-\lambda}$.

Sufficiency is what makes $\varphi(T)$ an estimator. The conditional distribution of the sample given $T$ does not involve $\theta$, so neither does $E[W \mid T]$. Conditioning on a statistic that is not sufficient can give a function of $\theta$, which cannot be computed from the sample.

> [!example]- Claim sizes are exponential with mean $\theta$. Eight claims total $\$12{,}000$. Starting from the first claim $X_1$ as an estimator of $\theta$, what is the improved estimate, and how do the variances compare? {Example}
> - The total $T = \sum X_i$ is sufficient for $\theta$.
> - By symmetry, $E[X_i \mid T]$ is the same for all eight claims, and the eight conditional means add to $E[T \mid T] = T$.
> - So $E[X_1 \mid T] = T/8 = \bar{X}$, and the improved estimate is $12{,}000/8 = 1{,}500$.
> - The variance falls from $\text{Var}(X_1) = \theta^2$ to $\text{Var}(\bar{X}) = \theta^2/8$.

## Completeness

A statistic $T$ is complete if the only function of $T$ with expected value 0 for every value of $\theta$ is 0 itself. For every function $g$, the condition is

> $$E[g(T)] = 0 \text{ for every } \theta \implies P(g(T) = 0) = 1 \text{ for every } \theta$$

Two unbiased estimators that are both functions of a complete statistic are then equal, because their difference is a function of $T$ with expected value 0. The sufficient statistic of a [[Sufficient Statistic#Sufficient statistics of an exponential family|regular exponential family]] is complete.

> [!example]- Two claim counts $X_1$ and $X_2$ are Poisson with mean $\lambda$. Is the statistic $(X_1, X_2)$ complete? {Example}
> - The function $g = X_1 - X_2$ has expected value $\lambda - \lambda = 0$ for every $\lambda$.
> - It is not 0 with probability 1, since $X_1 = 1$ and $X_2 = 0$ has positive probability.
> - So $(X_1, X_2)$ is sufficient but not complete.

## The Lehmann–Scheffé theorem

If $T$ is a complete sufficient statistic for $\theta$, the unique [[Minimum Variance|minimum variance unbiased estimator]] of $\theta$ is the function $\varphi(T)$ whose expected value, for every value of $\theta$, is

> $$E[\varphi(T)] = \theta$$

It can be found by finding a function of $T$ that is unbiased, or by conditioning any unbiased estimator on $T$. Both lead to the same $\varphi(T)$. Without completeness, conditioning improves an estimator but does not guarantee the minimum variance unbiased estimator. The whole sample is always sufficient, and conditioning on it returns $W$ unchanged.

> [!example]- Starting from $W = \mathbf{1}\{X_1 = 0\}$, an unbiased estimator of $e^{-\lambda}$, what is the minimum variance unbiased estimate of $e^{-\lambda}$? {Example}
> Claim counts on five policies are Poisson with mean $\lambda$: 0, 2, 1, 0 and 1.
>
> > [!answer]-
> > - The total $T = \sum X_i$ is complete and sufficient, with $T$ Poisson with mean $5\lambda$.
> > - The sum of the other four counts is Poisson with mean $4\lambda$ and independent of $X_1$.
> > - Conditioning $W$ on $T = t$ gives
> >
> > $$
> > \begin{aligned}
> > E[W \mid T = t] &= \frac{e^{-\lambda} \cdot e^{-4\lambda}(4\lambda)^t/t!}{e^{-5\lambda}(5\lambda)^t/t!} \\
> > &= \left(\frac{4}{5}\right)^t
> > \end{aligned}
> > $$
> >
> > - Here $t = 4$, so the estimate is $0.8^4 = 0.4096$.
