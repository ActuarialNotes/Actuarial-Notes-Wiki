---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:5e81d4aaa2c9d5b42eee57c5f5a4e9b45dba7b691cc45141165a2a771bb44312
  sources:
    - "Siegrist, Random, §5.5 The Sample Variance: divisor n − 1, degrees of freedom, Σ(X_i − M)² = ΣX_i² − nM² with expected value (n − 1)σ², E(S²) = σ², E(S) ≤ σ, sha256:452e2841007fad173229a9bb069a4acdda8e0d0bc6c1632f7239ef585248b0c6 — https://www.randomservices.org/random/sample/Variance.html"
    - "Siegrist, Random, §5.8 Special Properties of Normal Samples: M and S² independent; (n − 1)S²/σ² chi-square with n − 1 df; var(S²) = 2σ⁴/(n − 1), sha256:d9a62017ae3a8488aedac3eceedb15d8b68243ae60894104ab88564ace25ff79 — https://www.randomservices.org/random/sample/Normal.html"
    - "Siegrist, Random, §6.2 Method of Moments: matching sample and distribution moments; T² = (n−1)S²/n has bias −σ²/n; for normal samples mse(T²) = (2n−1)σ⁴/n² < mse(S²) = 2σ⁴/(n−1), sha256:43755b5bee6179fca8d7c1c964e7c6a9bb1a9de6f3916130100c69e666a3194e — https://www.randomservices.org/random/point/Moments.html"
    - "Siegrist, Random, §6.3 Maximum Likelihood: likelihood and log-likelihood of a random sample; interior and boundary maxima; invariance; normal MLEs M and T²; Uniform[0, h]: MLE X_(n), mean nh/(n+1), bias −h/(n+1), variance nh²/((n+1)²(n+2)), mse 2h²/((n+1)(n+2)), (n+1)X_(n)/n unbiased, sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html"
    - "Shao, Stat 610 Lecture 5 (UW–Madison, 2016): (X̄, S²) sufficient and complete for a normal sample; 'the UMVUE of σ² is S²', pp.3–4, sha256:bd30cfa269419ed073032c8fe12b3919c8cf644ebfdd8efb440656066410e57c — https://pages.stat.wisc.edu/~shao/stat610/stat610-05.pdf"
    - "Penn State STAT 415, Lesson 2 §2.2.1 bias = E(u) − θ and Example 2.7 (normal sample, estimator of σ² with divisor n), sha256:bba8efe30ba4e66798f6d0ced600f8c9545648bf0c4f39ff98a9695f0ffe9b72 — https://online.stat.psu.edu/stat415/Lesson02.html"
    - "Penn State STAT 415, Lesson 7 §7.1 Properties of MLEs: consistent, equivariant and asymptotically normal, 'subject to some regularity conditions'; Example 7.1 normal MLEs, sha256:d4a4aa751b770b67b0acc48d6e26af1b745d456c3eed2660e10b38dbabaebcec — https://online.stat.psu.edu/stat415/Lesson07.html"
    - "CAS Exam MAS-I Tables: normal (PDF p.3: 1.282, 1.645, 1.960; Φ(0.85) = 0.8023, Φ(0.86) = 0.8051), t by two-sided tail area (p.16: df 18, 0.02 → 2.552), F upper-tail areas (p.17: F(10, 5) 0.05 → 4.735; p.18: F(5, 18) 0.10), chi-square by lower-tail area (p.20: df 9, 0.950 → 16.92; df 24, 0.950 → 36.42, 0.990 → 42.98), sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain B tasks 1–9 (PDF p.4); readings Hogg §§4.5–4.7, 6.1–6.5, 7.1–7.6, 9.4 and Tse §§12.1, 12.3 (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Sample Variance.md
---

![[Media/Figures/Sample_Variance.svg|340]]

A **Sample Variance** is the sum of the squared deviations of a [[Random Sample|random sample]] from its [[Sample Mean|sample mean]] $\bar{X}$, divided by one less than the number of observations. It is the usual [[Estimator|estimator]] of the variance $\sigma^2$ of the distribution. The sample variance $S^2$ of a random sample $X_1, \ldots, X_n$ is

> $$S^2 = \frac{1}{n-1}\sum_{i=1}^{n} \left(X_i - \bar{X}\right)^2$$

- $n - 1$ is the degrees of freedom of $S^2$, the number of observations less the one used in estimating $\mu$ by $\bar{X}$.

The sample standard deviation $S$ is the square root of $S^2$. Applied to the differences $d_1, \ldots, d_n$ of paired observations, the same formula gives the sample variance of the differences, $s_d^2$.

The sum of squared deviations equals the sum of squares less $n\bar{X}^2$, so the sample variance is also

> $$S^2 = \frac{1}{n-1}\left(\sum_{i=1}^{n} X_i^2 - n\bar{X}^2\right)$$

> [!example]- Five claim amounts, in thousands, are 4, 6, 9, 11 and 20. What is the sample variance? {Example}
> - The sample mean is $\bar{x} = 50/5 = 10$.
> - The sum of squares is $16 + 36 + 81 + 121 + 400 = 654$.
> - The sample variance is $s^2 = (654 - 5 \times 10^2)/4 = 154/4 = 38.5$.

## Unbiasedness of the sample variance

The expected sum of squared deviations from the sample mean is $(n-1)\sigma^2$. Dividing it by $n - 1$ makes the sample variance an [[Unbiasedness|unbiased]] estimator of $\sigma^2$:

> $$E[S^2] = \sigma^2$$

For a random sample from a [[Normal Distribution|normal distribution]], $S^2$ is the minimum variance unbiased estimator of $\sigma^2$.

The estimator that divides by $n$ is $\hat{\sigma}^2 = \frac{n-1}{n}S^2$, the [[Maximum Likelihood Estimation|maximum likelihood estimator]] of $\sigma^2$ for a normal sample. Its expected value is

> $$E[\hat{\sigma}^2] = \frac{n-1}{n}\sigma^2$$

The estimator $\hat{\sigma}^2$ underestimates $\sigma^2$ by $\sigma^2/n$ on average, and this [[Bias|bias]] goes to 0 as $n$ grows. For a normal sample, $\hat{\sigma}^2$ has a smaller [[Mean Square Error|mean square error]] than $S^2$, because its smaller variance outweighs its squared bias.

> [!example]- What are the bias and the mean square error of $S^2$ and of $\hat{\sigma}^2$? {Example}
> A random sample of 10 observations is drawn from a normal distribution with variance 50.
>
> > [!answer]-
> > - $S^2$ is unbiased. For a normal sample $\text{Var}(S^2) = 2\sigma^4/(n-1) = 2 \times 2{,}500/9 = 555.6$, which is its mean square error.
> > - $E[\hat{\sigma}^2] = 0.9 \times 50 = 45$, so the bias of $\hat{\sigma}^2$ is $-5$.
> > - $\text{Var}(\hat{\sigma}^2) = 0.9^2 \times 555.6 = 450$, so the mean square error of $\hat{\sigma}^2$ is $450 + (-5)^2 = 475$.
> > - The biased estimator $\hat{\sigma}^2$ has the smaller mean square error.

## Sample variance of a normal sample

For a random sample from a normal distribution, the sample variance is independent of the sample mean, and

> $$\frac{(n-1)S^2}{\sigma^2} \sim \chi^2(n-1)$$

- $\chi^2(n-1)$ is the [[Chi-Squared Distribution|chi-squared distribution]] with $n - 1$ degrees of freedom.

> [!example]- A random sample of 10 observations is drawn from a normal distribution with variance 4. What value does the sample variance exceed with probability 0.05? {Example}
> - $9S^2/4$ has a chi-squared distribution with 9 degrees of freedom.
> - The value that $\chi^2(9)$ exceeds with probability 0.05 is 16.92.
> - The sample variance exceeds $16.92 \times 4/9 = 7.52$ with probability 0.05.

> [!trap] Dividing by $n$ for an unbiased estimate
> Dividing the sum of squared deviations by $n$ gives $\hat{\sigma}^2$, which underestimates $\sigma^2$ on average. For the five claims above it gives $154/5 = 30.8$, not the unbiased estimate 38.5.
