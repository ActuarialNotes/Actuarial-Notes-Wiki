---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:82b54c3176e0197527273359084267b33db178a539bdee0a46837aea4acb3aa4
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; MAS-I reading, CAS-hosted copy), sec.3.1.2, eq.3.7 (sample mean, unbiasedness, Var = sigma^2/n, standard error; PDF p.75) and ch.5 exercise 9 (standard error estimated by the sample standard deviation over root n; PDF p.232), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Siegrist, Random, §5.2 The Sample Mean (definition, balance point, outlier exercise), sha256:e21a3da7773a6f7f925b4cb0c583d5331abb1656fe01ed952c8d42b26f238cab — https://www.randomservices.org/random/sample/Mean.html"
    - "Siegrist, Random, §5.4 The Central Limit Theorem (finite variance; mean approximately normal with mean μ and variance σ²/n), sha256:ee6dc9f8e9feb14f19f96a0206c3289a4aedfc014f5e3dabf79422e1dc29f9e3 — https://www.randomservices.org/random/sample/CLT.html"
    - "Siegrist, Random, §5.8 Special Properties of Normal Samples (exact normality, standard score, independence from S²), sha256:d9a62017ae3a8488aedac3eceedb15d8b68243ae60894104ab88564ace25ff79 — https://www.randomservices.org/random/sample/Normal.html"
    - "Taylor, 'An Investigation of the Use of Weighted Averages in the Estimation of the Mean of a Long-Tailed Claim Size Distribution', ASTIN Bulletin 10(1), pp.87-88 (sample mean disturbed by a few large claims; large variance for long-tailed distributions), sha256:cd43e1564d4a9db6c21d55de50a0f35390180c7030cc70d674a8e11fa7aef362 — https://www.casact.org/sites/default/files/database/astin_vol10no1_87.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain B tasks 1, 4 and 8 (PDF p.4), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Sample Mean.md
---

![[Media/Figures/Sample_Mean.svg|340]]

A **Sample Mean** is the average of the observations in a [[Random Sample|random sample]], and it is the usual [[Estimator|estimator]] of the mean $\mu$ of the distribution. The sample mean $\bar{X}$ of a random sample $X_1, \ldots, X_n$ is

> $$\bar{X} = \frac{1}{n}\sum_{i=1}^{n} X_i$$

The sample mean is not resistant to extreme observations. One large claim can move it by any amount, so for heavy-tailed claim data the sample mean and the other sample moments are erratic.

> [!example]- Five claims, in thousands, are 4, 6, 7, 9 and 9. What is the sample mean? {Example}
> - The sum of the observations is $4 + 6 + 7 + 9 + 9 = 35$.
> - The sample mean is $\bar{x} = 35/5 = 7$, or 7,000.

## Mean and variance of the sample mean

If each observation has mean $\mu$ and variance $\sigma^2$, the mean of the sample mean is

> $$E[\bar{X}] = \mu$$

and its variance is

> $$\text{Var}(\bar{X}) = \frac{\sigma^2}{n}$$

These hold whatever the shape of the distribution. The standard deviation of the sample mean, $\sigma/\sqrt{n}$, is its **standard error**. When $\sigma$ is unknown, the standard error is estimated by $S/\sqrt{n}$, where $S$ is the sample standard deviation from the [[Sample Variance|sample variance]]. Halving the standard error requires four times the number of observations.

> [!example]- Claim counts $X_1, \ldots, X_{50}$ are a random sample from a Poisson distribution with mean $\lambda = 0.3$. What is the variance of the estimator $\frac{2}{50}\sum_{i=1}^{50} X_i$ of $2\lambda$? {Example}
> - The estimator is $2\bar{X}$, twice the sample mean.
> - A Poisson distribution has variance $\lambda = 0.3$, so $\text{Var}(\bar{X}) = 0.3/50 = 0.006$.
> - Multiplying by 2 multiplies the variance by 4, so the variance of the estimator is $4 \times 0.006 = 0.024$.

## Distribution of the sample mean

For a random sample from a [[Normal Distribution|normal distribution]], the sample mean is exactly normal with mean $\mu$ and variance $\sigma^2/n$, and it is independent of the sample variance $S^2$. For a random sample from any distribution with finite variance, the [[Central Limit Theorem#The sample mean|central limit theorem]] makes the sample mean approximately normal for large $n$. In either case, the standardized sample mean is

> $$Z = \frac{\bar{X} - \mu}{\sigma/\sqrt{n}}$$

- $Z$ is standard normal for a normal sample, and approximately standard normal for a large sample from any distribution.

> [!example]- What is the approximate probability that the sample mean exceeds 5,300? {Example}
> A random sample of 100 claims is drawn from a distribution with mean 5,000 and standard deviation 1,500.
>
> > [!answer]-
> > - The standard error is $1{,}500/\sqrt{100} = 150$.
> > - The standardized value is $z = (5{,}300 - 5{,}000)/150 = 2.00$.
> > - The probability is approximately $P(Z > 2.00) = 1 - 0.9772 = 0.0228$.

> [!example]- What is the smallest number of claims for which the sample mean is within 100 of $\mu$ with probability at least 0.95? {Example}
> Claim sizes have standard deviation 1,500.
>
> > [!answer]-
> > - The sample mean is within 100 of $\mu$ when $|Z| \le 100\sqrt{n}/1{,}500$.
> > - This has probability at least 0.95 when $100\sqrt{n}/1{,}500 \ge 1.96$, that is, when $n \ge (1.96 \times 15)^2 = 864.36$.
> > - The number of claims is a whole number, so the smallest is $n = 865$.

> [!trap] Dividing the standard deviation by $n$
> The standard error of the sample mean is $\sigma/\sqrt{n}$, not $\sigma/n$. With $\sigma = 1{,}500$ and $n = 100$ it is 150. Dividing by $n$ gives 15 and a probability far too small.
