---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:ecd6bbf14bb24546107759dea4c0ab6a4f7045803bfd281ad74c4f93ca4acf00
  sources:
    - "Introduction, type 1 error, maximum over H0 is the size, usual levels, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html"
    - "Tests in the Normal Model, upper-tailed test rejects when M > μ0 + zσ/√n, sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html"
    - "The Central Limit Theorem, sample mean is approximately normal with mean μ and variance σ²/n, sha256:ee6dc9f8e9feb14f19f96a0206c3289a4aedfc014f5e3dabf79422e1dc29f9e3 — https://www.randomservices.org/random/sample/CLT.html"
    - "James et al., An Introduction to Statistical Learning, 2nd ed., §13.1.2 and Table 13.1 (PDF pp.565-566), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "7.1.3.1. Critical values and p values, §7.1.3.1, critical values and significance level, sha256:2bb4dff3ffa07c6d8fc15cd4e9b5b719024642303385d7b5baaabfd61e8f2e1c — https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm"
    - "CAS Exam MAS-I Tables, normal table p.3, Φ(2.00) = 0.9772, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Type I Error.md
---

![[Media/Figures/Type_I_Error.svg|340]]

A **Type I Error** is the rejection of the null hypothesis $H_0$ of a [[Hypothesis Testing|hypothesis test]] when $H_0$ is true. If the test rejects $H_0$ when the sample $\mathbf{X}$ falls in the critical region $C$, the probability of a Type I error is

> $$\alpha = P(\mathbf{X} \in C \mid H_0)$$

- $\alpha$ is the significance level of the test.

The significance level is chosen before the data are seen, commonly 0.05 or 0.01, and it determines the [[Critical Value|critical value]] of the test.

> [!example]- What is the probability of a Type I error? {Example}
> A single claim $X$ is exponential with mean $\theta$. A test of $H_0: \theta = 100$ against $H_1: \theta = 200$ rejects $H_0$ when $X > 300$.
>
> > [!answer]-
> > - A Type I error is a rejection when $H_0$ is true, so the probability is computed with $\theta = 100$.
> > - The probability of a Type I error is $\alpha = P(X > 300 \mid \theta = 100) = e^{-300/100} = 0.0498$.

## Size of a test with a composite null hypothesis

When $H_0$ is composite, the probability of a Type I error depends on which parameter value in $H_0$ is true. The size of the test is the largest of these probabilities:

> $$\alpha = \max_{\theta \in \omega_0} P(\mathbf{X} \in C \mid \theta)$$

- $\omega_0$ is the set of parameter values under $H_0$.

> [!example]- What is the size of the test? {Example}
> A single claim $X$ is exponential with mean $\theta$. A test of $H_0: \theta \le 100$ against $H_1: \theta > 100$ rejects $H_0$ when $X > 300$.
>
> > [!answer]-
> > - For each $\theta$ in $H_0$, the probability of rejection is $P(X > 300 \mid \theta) = e^{-300/\theta}$.
> > - This probability increases with $\theta$, so its largest value on $\theta \le 100$ is at $\theta = 100$.
> > - The size of the test is $e^{-3} = 0.0498$.

## Probability of a Type I error by the normal approximation

When a test of $H_0: \mu = \mu_0$ rejects for a large sample mean, $\bar{X} > c$, the [[Central Limit Theorem|central limit theorem]] gives the probability of a Type I error approximately as

> $$
> \begin{aligned}
> & \alpha \approx 1 - \Phi\left(\frac{c - \mu_0}{\sigma_0 / \sqrt{n}}\right) \\
> & \text{for a test that rejects when } \bar{X} > c
> \end{aligned}
> $$

- $\Phi$ is the cdf of the standard normal distribution.
- $\mu_0$ and $\sigma_0$ are the mean and the standard deviation of one observation under $H_0$.

> [!example]- What is the probability of a Type I error, by the normal approximation? {Example}
> Claim sizes are exponential with mean $\theta$. A test of $H_0: \theta = 1{,}000$ against $H_1: \theta > 1{,}000$ uses 100 claims and rejects $H_0$ when $\bar{X} > 1{,}200$.
>
> > [!answer]-
> > - Under $H_0$, one claim has mean $\mu_0 = 1{,}000$ and standard deviation $\sigma_0 = 1{,}000$.
> > - The standard deviation of $\bar{X}$ is $1{,}000 / \sqrt{100} = 100$.
> > - The probability of a Type I error is $1 - \Phi\left(\frac{1{,}200 - 1{,}000}{100}\right) = 1 - \Phi(2) = 0.0228$.
