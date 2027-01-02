---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:bf52df2f1ec3d84fb5a2d5cadddb732e8202a4da7e13bdc3fe659f165a62cb70
  sources:
    - "Siegrist, Random, point/Unbiased, Cramér-Rao lower bound, sha256:0d9765c5c7b5b8a54b29fc45c3a435d20e2a9200e027609658345087dedcd531 — https://www.randomservices.org/random/point/Unbiased.html"
  open_findings: 0
  open_critical: 0
  log: ".verify/Concepts/Cramér-Rao Lower Bound.md"
---

The **Cramér-Rao Lower Bound** is a lower bound on the variance of an [[Unbiasedness|unbiased]] estimator of a parameter. For an unbiased estimator $\hat{\theta}$ of $\theta$ from a [[Random Sample|random sample]] of size $n$, the bound is

> $$
> \begin{aligned}
> & \text{Var}(\hat{\theta}) \ge \frac{1}{n\,I(\theta)} \\
> & \text{for unbiased } \hat{\theta}
> \end{aligned}
> $$

- $I(\theta)$ is the [[Fisher Information|Fisher information]] of one observation.
- The support of the density $f(x \mid \theta)$ does not depend on $\theta$.

The bound does not apply to a uniform distribution on $(0, \theta)$, whose support depends on $\theta$.

> [!example]- What is the Cramér-Rao lower bound for an unbiased estimator of $\lambda$, and does $\bar{X}$ attain it? {Example}
> Claim counts on 100 policies are independent and Poisson with mean $\lambda$.
>
> > [!answer]-
> > - The Fisher information of a Poisson observation is $I(\lambda) = 1/\lambda$.
> > - The bound is $\frac{1}{100/\lambda} = \frac{\lambda}{100}$.
> > - $\bar{X}$ is unbiased, and $\text{Var}(\bar{X}) = \lambda/100$.
> > - $\bar{X}$ attains the bound.

## Estimating a function of the parameter

For an unbiased estimator $T$ of a function $g(\theta)$, such as a probability or a mean, the bound is

> $$
> \begin{aligned}
> & \text{Var}(T) \ge \frac{\left[g'(\theta)\right]^2}{n\,I(\theta)} \\
> & \text{for } T \text{ unbiased for } g(\theta)
> \end{aligned}
> $$

> [!example]- What is the Cramér-Rao lower bound for an unbiased estimator of the probability of no claims, $e^{-\lambda}$? {Example}
> Claim counts on 100 policies are independent and Poisson with mean $\lambda = 0.2$.
>
> > [!answer]-
> > - With $g(\lambda) = e^{-\lambda}$, the derivative is $g'(\lambda) = -e^{-\lambda}$, so $[g'(\lambda)]^2 = e^{-2\lambda}$.
> > - With $I(\lambda) = 1/\lambda$, the bound is $\lambda e^{-2\lambda}/n$.
> > - At $\lambda = 0.2$ and $n = 100$, the bound is $0.2\,e^{-0.4}/100 = 0.0013406$.

## Efficiency

An unbiased estimator whose variance equals the bound is [[Efficiency|efficient]], and it has the [[Minimum Variance|minimum variance]] of all unbiased estimators. The efficiency of an unbiased estimator $\hat{\theta}$ is

> $$\text{Efficiency} = \frac{1/[n\,I(\theta)]}{\text{Var}(\hat{\theta})}$$

Often no unbiased estimator attains the bound, and then the best one has an efficiency below 1.

> [!example]- What is the efficiency of $(n - 1)/G$ for $n = 20$ and $\alpha = 3$? {Example}
> Claim sizes follow a [[Pareto Distribution|Pareto distribution]] with known $\theta$ and unknown $\alpha$, with density $f(x) = \alpha\theta^\alpha/(x + \theta)^{\alpha + 1}$. With $G = \sum \ln\left((x_i + \theta)/\theta\right)$, the maximum likelihood estimate of $\alpha$ is $n/G$, and $(n - 1)/G$ is unbiased with variance $\alpha^2/(n - 2)$.
>
> > [!answer]-
> > - The log-density is $\ln\alpha + \alpha\ln\theta - (\alpha + 1)\ln(x + \theta)$, and its second derivative in $\alpha$ is $-1/\alpha^2$.
> > - The Fisher information is $I(\alpha) = 1/\alpha^2$, so the bound is $\alpha^2/n = 9/20 = 0.45$.
> > - The variance of the estimator is $\alpha^2/(n - 2) = 9/18 = 0.5$.
> > - The efficiency is $0.45/0.5 = 0.9$.

## Biased estimators

The bound applies only to unbiased estimators. A biased estimator can have a variance below the bound, and also a smaller [[Mean Square Error|mean square error]] than every unbiased estimator. For exponential claim sizes with mean $\theta$ and $n = 20$, the bound is $\theta^2/20 = 0.05\,\theta^2$, which $\bar{X}$ attains. The biased estimator $\sum X_i/21$ has variance $20\theta^2/441 = 0.0454\,\theta^2$ and mean square error $21\theta^2/441 = 0.0476\,\theta^2$.

> [!trap] Applying the bound to a biased estimator
> A variance below the Cramér-Rao lower bound does not mean an error when the estimator is biased. Check that the estimator is unbiased before comparing its variance with the bound.
