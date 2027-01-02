---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:ed5ff6ff916c5f85ed7947059b798ccda551f9fe7ebe2e3fc3322f7ed97bd926
  sources:
    - "Siegrist, Random, hypothesis/Normal, power of the right-tailed test, σ known, sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Type II Error.md
---

![[Media/Figures/Type_II_Error.svg|340]]

A **Type II Error** is the failure to reject the null hypothesis $H_0$ of a [[Hypothesis Testing|hypothesis test]] when the alternative hypothesis $H_1$ is true. If the test rejects $H_0$ when the sample $\mathbf{X}$ falls in the critical region $C$, the probability of a Type II error at a parameter value $\theta$ under $H_1$ is

> $$\beta(\theta) = P(\mathbf{X} \notin C \mid \theta)$$

The probability $1 - \beta(\theta)$ is the [[Power of a Test|power]] of the test at $\theta$. When $H_1$ is simple, $\beta$ is a single number.

> [!example]- What is the probability of a Type II error? {Example}
> A single claim $X$ is exponential with mean $\theta$. A test of $H_0: \theta = 100$ against $H_1: \theta = 200$ rejects $H_0$ when $X > 300$.
>
> > [!answer]-
> > - A Type II error is a failure to reject when $H_1$ is true, so the probability is computed with $\theta = 200$.
> > - The test does not reject when $X \le 300$.
> > - The probability of a Type II error is $\beta = P(X \le 300 \mid \theta = 200) = 1 - e^{-300/200} = 0.7769$.

## Type II error of a test for a mean

An upper-tailed test of $H_0: \mu = \mu_0$ at significance level $\alpha$, for a normal sample with known standard deviation $\sigma$, rejects $H_0$ when $\bar{X} > \mu_0 + z_\alpha \sigma / \sqrt{n}$. If the true mean is $\mu_1 > \mu_0$, the probability of a Type II error is

> $$
> \begin{aligned}
> & \beta = \Phi\left(z_\alpha - \frac{\mu_1 - \mu_0}{\sigma / \sqrt{n}}\right) \\
> & \text{for an upper-tailed test, } \mu_1 > \mu_0,\ \sigma \text{ known}
> \end{aligned}
> $$

- $\Phi$ is the cdf of the standard normal distribution.
- $z_\alpha$ is the upper $\alpha$ point of the standard normal distribution.

> [!example]- What is the probability of a Type II error? {Example}
> A test of $H_0: \mu = 100$ against $H_1: \mu = 110$ uses a normal sample of 25 with $\sigma = 20$ and rejects for large $\bar{X}$ at significance level 0.05.
>
> > [!answer]-
> > - The standard deviation of $\bar{X}$ is $20 / \sqrt{25} = 4$.
> > - The test rejects when $\bar{X} > 100 + 1.645 \times 4 = 106.58$.
> > - When $\mu = 110$, the probability that $\bar{X} \le 106.58$ is $\Phi\left(\frac{106.58 - 110}{4}\right) = \Phi(-0.855)$.
> > - The probability of a Type II error is $\beta = 0.196$.

## Factors that affect the probability of a Type II error

For a fixed sample size, lowering $\alpha$ raises the [[Critical Value|critical value]] and increases $\beta$, so the probabilities of a [[Type I Error|Type I error]] and a Type II error trade off against each other. The probability $\beta$ decreases as the sample size $n$ grows, as $\sigma$ shrinks, or as $\mu_1$ moves further from $\mu_0$.

> [!example]- What is the probability of a Type II error now? {Example}
> In the test of $H_0: \mu = 100$ against $H_1: \mu = 110$ with $n = 25$ and $\sigma = 20$, the significance level is lowered from 0.05 to 0.01.
>
> > [!answer]-
> > - The test now rejects when $\bar{X} > 100 + 2.326 \times 4 = 109.304$.
> > - The probability of a Type II error is $\beta = \Phi\left(\frac{109.304 - 110}{4}\right) = \Phi(-0.174) = 0.431$.
> > - Lowering $\alpha$ from 0.05 to 0.01 raised $\beta$ from 0.196 to 0.431.
