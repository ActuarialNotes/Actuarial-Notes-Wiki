---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:89d945647782cfc4b2c9959f5b26a75055cf126f09871e0dc9fa19016829cc2d
  sources:
    - "Siegrist, Random, ch.8 §1 Introduction to hypothesis testing: rejection region, significance level as the size of the region, power = probability of rejecting H0 under a distribution in H1, type 2 error, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html"
    - "Siegrist, Random, ch.8 §2 Tests in the Normal Model: power functions, Q(μ0) = α, larger n or smaller σ gives a more powerful test, one-sided sample size n = (σ[z(β) − z(α)]/(μ1 − μ0))²; variance test statistic (n−1)S²/σ0², sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html"
    - "Penn State STAT 415, Lesson 10 §10.3: Def. 10.1 power; power function K(μ) = 1 − Φ(·) with α = K(μ0); lowering α raises β; §10.3.3 sample size from 1.645 + 1.28, rounded up, sha256:c5f223c1a3c5a2e6d52b58565b72fe663268e891d5fce901d6a4b6fb7e2138bb — https://online.stat.psu.edu/stat415/Lesson10.html"
    - "CAS Exam MAS-I Tables: normal (PDF p.3: 1.282, 1.645, 1.960; Φ(0.85) = 0.8023, Φ(0.86) = 0.8051), t by two-sided tail area (p.16: df 18, 0.02 → 2.552), F upper-tail areas (p.17: F(10, 5) 0.05 → 4.735; p.18: F(5, 18) 0.10), chi-square by lower-tail area (p.20: df 9, 0.950 → 16.92; df 24, 0.950 → 36.42, 0.990 → 42.98), sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain B tasks 1–9 (PDF p.4); readings Hogg §§4.5–4.7, 6.1–6.5, 7.1–7.6, 9.4 and Tse §§12.1, 12.3 (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Power of a Test.md
---

![[Media/Figures/Power_of_a_Test.svg|340]]

The **Power of a Test** is the probability that a [[Hypothesis Testing|hypothesis test]] rejects the null hypothesis $H_0$, as a function of the true value $\theta$ of the parameter. If the test rejects $H_0$ when the sample $\mathbf{X}$ falls in the critical region $C$, its power at $\theta$ is

> $$1 - \beta(\theta) = P(\mathbf{X} \in C \mid \theta)$$

- $\beta(\theta)$ is the probability of a [[Type II Error|Type II error]] at a value $\theta$ under the alternative hypothesis $H_1$.

At the null value $\theta_0$, the power equals the significance level $\alpha$, the probability of a [[Type I Error|Type I error]].

> [!example]- What are the significance level and the power at $q = 0.8$? {Example}
> In 10 independent trials with success probability $q$, a test of $H_0: q = 0.5$ against $H_1: q > 0.5$ rejects $H_0$ when there are at least 9 successes.
>
> > [!answer]-
> > - The number of successes $S$ is [[Binomial Distribution|binomial]] with 10 trials.
> > - The significance level is $P(S \ge 9 \mid q = 0.5) = \frac{10 + 1}{1{,}024} = 0.0107$.
> > - The power at $q = 0.8$ is $P(S \ge 9 \mid q = 0.8) = 10(0.8)^9(0.2) + (0.8)^{10} = 0.3758$.

## Power of a test for a mean

An upper-tailed test of $H_0: \mu = \mu_0$ at significance level $\alpha$, for a normal sample with known standard deviation $\sigma$, rejects $H_0$ when $\bar{X} > \mu_0 + z_\alpha \sigma / \sqrt{n}$. If the true mean is $\mu_1 > \mu_0$, the power of the test is

> $$1 - \beta = 1 - \Phi\left(z_\alpha - \frac{\mu_1 - \mu_0}{\sigma / \sqrt{n}}\right)$$

- $\Phi$ is the cdf of the standard normal distribution.
- $z_\alpha$ is the upper $\alpha$ point of the standard normal distribution.

The power increases as the sample size $n$ grows, as $\sigma$ shrinks, as $\mu_1$ moves further from $\mu_0$, and as $\alpha$ is raised.

> [!example]- What is the power of the test when the true mean is 5,200? {Example}
> Claim sizes are normal with standard deviation 800. A test of $H_0: \mu = 5{,}000$ against $H_1: \mu > 5{,}000$ uses 100 claims at significance level 0.05.
>
> > [!answer]-
> > - The standard deviation of $\bar{X}$ is $800 / \sqrt{100} = 80$.
> > - The test rejects when $\bar{X} > 5{,}000 + 1.645 \times 80 = 5{,}131.6$.
> > - When $\mu = 5{,}200$, the standardized critical value is $\frac{5{,}131.6 - 5{,}200}{80} = -0.855$.
> > - The power of the test is $P(\bar{X} > 5{,}131.6) = 1 - \Phi(-0.855) = 0.804$.

## Sample size for a required power

For the upper-tailed test of a mean to have significance level $\alpha$ and a probability of a Type II error of at most $\beta$ at $\mu_1 > \mu_0$, the sample size $n$ must satisfy

> $$\sqrt{n} \ge \frac{(z_\alpha + z_\beta)\,\sigma}{\mu_1 - \mu_0}$$

- $z_\beta$ is the upper $\beta$ point of the standard normal distribution.

The smallest sample size is the value from this inequality rounded up to the next whole number, so that the requirement is still met.

> [!example]- How many claims does a test of $H_0: \mu = 5{,}000$ against $H_1: \mu > 5{,}000$ at significance level 0.05 need to have power 0.90 when the true mean is 5,200? {Example}
> Claim sizes are normal with standard deviation 800.
>
> > [!answer]-
> > - Power 0.90 means $\beta = 0.10$, so $z_\beta = 1.282$, and $z_\alpha = 1.645$.
> > - The sample size must satisfy $\sqrt{n} \ge \frac{(1.645 + 1.282)(800)}{200} = 11.708$.
> > - So $n \ge 11.708^2 = 137.08$.
> > - The test needs 138 claims.
