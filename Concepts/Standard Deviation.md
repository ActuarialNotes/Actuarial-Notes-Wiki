---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-19
  last_checked_by: agent:validate-v1
  content_hash: sha256:63f881373994aaf3b5def766c8769259933fee3670c58c46304c375036603389
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), Def. 6.3 D(X) = sqrt(V(X)); Thm 6.9 sigma(S_n) = sigma sqrt(n); PDF pp.265-268 (printed 257-260), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Siegrist (randomservices.org), 4.3 Variance, sd(a + bX) = |b| sd(X), sha256:f0c1c5b0b4846e96d07f956599d1a428069c9402f2481a9e9ab3d6ca123f02bf — https://www.randomservices.org/random/expect/Variance.html"
    - "Siegrist (randomservices.org), 4.5 Covariance and Correlation, variance of a sum, sha256:23ef4758146296b9865ca3f82f0e849934a667dcc8643afaa28147ad146feef7 — https://www.randomservices.org/random/expect/Covariance.html"
    - "SOA Exam P normal distribution table (rev. 4-29-21), Phi(1.00) = 0.8413; z for 0.95 = 1.6449, PDF pp.1-2, sha256:5dbd8a242813fe585c3eb085d32617ff14bcaa0517ca547b263e7b03541a8bcb — https://www.soa.org/globalassets/assets/files/edu/2021/p-1-table-rev-4-29-21.pdf"
    - "SOA Probability Exam syllabus, November 2026, Topic 2 Univariate Random Variables, learning outcomes a)-f), PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Standard Deviation.md
---

![[Media/Figures/Standard_Deviation.svg|340]]

A **Standard Deviation** is the positive square root of the [[Variance|variance]] of a [[Random Variable|random variable]]. The standard deviation of a random variable $X$, $\sigma$, is

> $$\sigma = \sqrt{\text{Var}(X)}$$

The standard deviation is measured in the same units as $X$, while the variance is in squared units. The variance is the square of the standard deviation, $\text{Var}(X) = \sigma^2$.

> [!example]- A claim amount $X$ has $E[X] = 200$ and $E[X^2] = 50{,}000$. What is its standard deviation? {Example}
> - The variance is the second moment less the square of the mean:
>
> $$
> \begin{aligned}
> \text{Var}(X) &= 50{,}000 - 200^2 \\
> &= 10{,}000
> \end{aligned}
> $$
>
> - The standard deviation is $\sigma = \sqrt{10{,}000} = 100$.

## Standard deviation of $aX + b$

For constants $a$ and $b$, the standard deviation of $aX + b$ is

> $$\sigma(aX + b) = |a|\,\sigma(X)$$

The factor is $|a|$, not $a^2$ as for the variance. Adding a constant does not change the standard deviation.

> [!example]- What is the new standard deviation? {Example}
> A claim has standard deviation 190. Every claim rises 10% with inflation, and then a handling fee of 20 is added.
>
> > [!answer]-
> > - The new claim is $1.1X + 20$.
> > - The fee moves every claim and the mean together, so it drops out.
> > - The standard deviation is $1.1 \times 190 = 209$.

## Standard deviation of a sum of independent random variables

Standard deviations do not add. For [[Independent Random Variables|independent]] random variables $X$ and $Y$, the variances add, so the standard deviation of $X + Y$ is

> $$\sigma(X + Y) = \sqrt{\text{Var}(X) + \text{Var}(Y)}$$

The sum of $n$ independent random variables, each with standard deviation $\sigma$, has standard deviation $\sigma\sqrt{n}$.

> [!example]- What is the approximate probability that the total claims exceed 110,000? {Example}
> Each of 400 independent policies has annual claims with mean 250 and standard deviation 500.
>
> > [!answer]-
> > - The total $S$ has mean $400 \times 250 = 100{,}000$.
> > - Its standard deviation is $500\sqrt{400} = 10{,}000$.
> > - By the [[Central Limit Theorem|central limit theorem]], $S$ is approximately [[Normal Distribution|normal]]. The value 110,000 is one standard deviation above the mean, $z = 1$.
> > - The probability is $P(Z > 1) = 0.1587$.

> [!trap] Adding standard deviations
> Two independent claims, each with standard deviation 190, have a total with standard deviation $\sqrt{190^2 + 190^2} \approx 268.7$, not 380. The 380 is the standard deviation of one claim doubled. Add the variances, then take the square root.
