---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:a6dc9b73571017b0f680ea9d87363938add18758b44823079eff9e089e23d388
  sources:
    - "Siegrist, Random, point/Moments, gamma distribution: U = M²/T², V = T²/M, sha256:43755b5bee6179fca8d7c1c964e7c6a9bb1a9de6f3916130100c69e666a3194e — https://www.randomservices.org/random/point/Moments.html"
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

> $$
> \begin{aligned}
> & \hat{\theta} = \frac{\hat{\sigma}^2}{\bar{x}} \\
> & \text{for a gamma distribution}
> \end{aligned}
> $$

> $$
> \begin{aligned}
> & \hat{\alpha} = \frac{\bar{x}}{\hat{\theta}} \\
> & \text{for a gamma distribution}
> \end{aligned}
> $$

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
