---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:515af9a47daf6e92720904a1c1476f4c5e96f588d940d16b5219d4034ecf6977
  sources:
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B tasks 1, 7, 8 and 9 (PDF p.4); Hogg Domain B §§5.1, 6.1–6.5, 7.1 and Tse §§11.1, 12.1, 12.3 on the reading list (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "Siegrist, Random, §6.2 The Method of Moments: matching sample and distribution moments; matching mean and variance instead of the first two raw moments; T² (divisor n) has bias −σ²/n and is consistent, sha256:43755b5bee6179fca8d7c1c964e7c6a9bb1a9de6f3916130100c69e666a3194e — https://www.randomservices.org/random/point/Moments.html"
    - "Siegrist, Random, §6.3 Maximum Likelihood: uniform on [0, h]: moments estimator 2M with var h²/(3n); MLE X_(n) with var nh²/((n+1)²(n+2)), consistent; (n+1)X_(n)/n unbiased with var h²/(n(n+2)); Pareto shape with known scale, second derivative −n/a², sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html"
    - "Siegrist, Random, §5.2 The Sample Mean, 'Approximating the Mean': (1/n) Σ n_j t_j with class midpoints t_j, sha256:e21a3da7773a6f7f925b4cb0c583d5331abb1656fe01ed952c8d42b26f238cab — https://www.randomservices.org/random/sample/Mean.html"
    - "Loss Data Analytics, ch.4: §4.1.1 sample moments, F_n as the average of indicators, step function with probability 1/n on each observation, kernel density estimator; §4.1.3 method of moments (gamma example) and starting values for maximum likelihood; §4.3.2 F_n with right-censored data, Kaplan–Meier, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
    - "Loss Data Analytics, Summary of Distributions: Pareto density αθ^α/(x + θ)^(α+1) and raw moments, sha256:5f81d40290d67f148d0faca80831480805f46c69b8b52d531fb905f4bfc53d93 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSummaryDistributions.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Method of Moments.md
---

![[Media/Figures/Method_of_Moments.svg|340]]

The **Method of Moments** is a method of [[Parameter Estimation|parameter estimation]] that sets the [[Moment|moments]] of a distribution equal to the corresponding moments of the sample and solves for the parameters. For a distribution with $k$ unknown parameters and a sample $x_1, \ldots, x_n$, the $k$ equations are

> $$E[X^r] = \frac{1}{n}\sum_{i=1}^{n} x_i^r$$

- $E[X^r]$ is the $r$th raw moment of the distribution, written in terms of its parameters.
- $\frac{1}{n}\sum x_i^r$ is the $r$th raw moment of the sample.
- $r = 1, 2, \ldots, k$.

A parameter whose value is given rather than estimated needs no equation. Method of moments estimates are easy to compute, and they are used as starting values for the numerical search for a [[Maximum Likelihood Estimation|maximum likelihood estimate]].

> [!example]- What is the method of moments estimate of $\theta$? {Example}
> Losses follow a [[Pareto Distribution|Pareto distribution]] with $\alpha = 3$ and unknown $\theta$, so $E[X] = \theta/(\alpha - 1)$. The sample mean of the losses is 500.
>
> > [!answer]-
> > - There is one unknown parameter, so one equation is needed: $E[X] = \bar{x}$.
> > - The equation is $\theta/2 = 500$.
> > - The method of moments estimate is $\hat{\theta} = 1{,}000$.

## Matching the mean and the variance

For two parameters, the first two moment equations are equivalent to setting the mean of the distribution equal to $\bar{x}$ and its variance equal to

> $$\hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^{n} x_i^2 - \bar{x}^2$$

- $\hat{\sigma}^2$ divides by $n$, not by $n - 1$ as the [[Sample Variance|sample variance]] $S^2$ does.

> [!example]- A random sample of 10 values from a normal distribution has $\sum x_i = 100$ and $\sum x_i^2 = 2{,}000$. What is the method of moments estimate of the variance? {Example}
> - The first sample moment is $\bar{x} = 100/10 = 10$.
> - The second sample moment is $2{,}000/10 = 200$.
> - The estimate of the variance is $\hat{\sigma}^2 = 200 - 10^2 = 100$.

For a [[Gamma|gamma distribution]] with $E[X] = \alpha\theta$ and $\text{Var}(X) = \alpha\theta^2$, dividing the variance equation by the mean equation gives

> $$\hat{\theta} = \frac{\hat{\sigma}^2}{\bar{x}}$$

> $$\hat{\alpha} = \frac{\bar{x}}{\hat{\theta}}$$

> [!example]- Claim amounts have a sample mean of 500 and $\hat{\sigma}^2 = 125{,}000$. What are the method of moments estimates of the parameters of a gamma distribution? {Example}
> - The scale estimate is $\hat{\theta} = 125{,}000/500 = 250$.
> - The shape estimate is $\hat{\alpha} = 500/250 = 2$.

## Grouped data

For [[Grouped Data|grouped data]], only the number of observations $n_j$ in each interval $(c_{j-1}, c_j]$ is known. If the values are assumed uniform within each interval, the sample mean is

> $$\bar{x} = \frac{1}{n}\sum_j n_j\, t_j$$

- $t_j = (c_{j-1} + c_j)/2$ is the midpoint of interval $j$.

> [!example]- What is the fitted probability that a loss exceeds 2,000? {Example}
> Of 100 losses, 60 are in $(0, 1{,}000]$, 30 are in $(1{,}000, 3{,}000]$ and 10 are in $(3{,}000, 5{,}000]$. Losses are uniform within each interval. An exponential distribution is fitted by the method of moments.
>
> > [!answer]-
> > - The midpoints of the intervals are 500, 2,000 and 4,000.
> > - The counts multiplied by the midpoints are 30,000, 60,000 and 40,000, which sum to 130,000.
> > - The sample mean is $130{,}000/100 = 1{,}300$.
> > - The exponential mean equals the sample mean, so $\hat{\theta} = 1{,}300$.
> > - The fitted probability is $e^{-2{,}000/1{,}300} = 0.2147$.

> [!trap] An estimate below the largest observation
> The method of moments ignores which values of a parameter the data allow. For a uniform distribution on $(0, \theta)$, $E[X] = \theta/2$, so the estimate is $2\bar{x}$. A sample with $\bar{x} = 6$ and largest value 14 gives $\hat{\theta} = 12$, which is impossible because a value of 14 was observed. The [[Maximum Likelihood Estimation#Maximum at a boundary|maximum likelihood estimate]] is the largest observation, 14.
