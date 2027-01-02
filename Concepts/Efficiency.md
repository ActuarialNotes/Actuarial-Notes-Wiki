---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:418e9ba397c8654d2d483f43e41e8e5fcfee5c17ef63591922163e8f29ffbe77
  sources:
    - "Siegrist, Random, point/Estimators, relative efficiency var(V)/var(U), sha256:10914ffca9034209da0111918cfb534d60982bde0bba142a11d61d43114c6e2a — https://www.randomservices.org/random/point/Estimators.html"
    - "Siegrist, Random, point/Unbiased, Cramér-Rao lower bound, sha256:0d9765c5c7b5b8a54b29fc45c3a435d20e2a9200e027609658345087dedcd531 — https://www.randomservices.org/random/point/Unbiased.html"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Efficiency.md
---

![[Media/Figures/Efficiency.svg|340]]

**Efficiency** is the comparison of [[Unbiasedness|unbiased]] estimators of the same parameter by their variances. The efficiency of an unbiased estimator $\hat{\theta}_1$ relative to another unbiased estimator $\hat{\theta}_2$ of $\theta$ is

> $$\text{Efficiency of } \hat{\theta}_1 \text{ relative to } \hat{\theta}_2 = \frac{\text{Var}(\hat{\theta}_2)}{\text{Var}(\hat{\theta}_1)}$$

A relative efficiency above 1 means that $\hat{\theta}_1$ has the smaller variance and is the more efficient estimator. Relative efficiency compares unbiased estimators only. Estimators with a [[Bias|bias]] are compared by their [[Mean Square Error#Comparing estimators by mean square error|mean square errors]].

> [!example]- Losses are uniform on $(0, \theta)$. From 4 losses, $2\bar{X}$ and $\frac{5}{4}X_{(4)}$ are both unbiased for $\theta$. What is the efficiency of $\frac{5}{4}X_{(4)}$ relative to $2\bar{X}$? {Example}
> - A uniform loss on $(0, \theta)$ has variance $\theta^2/12$, so $\text{Var}(2\bar{X}) = 4 \times \theta^2/48 = \theta^2/12$.
> - The sample maximum of $n$ uniform losses has variance $\frac{n\theta^2}{(n+1)^2(n+2)}$, which is $\frac{4\theta^2}{150}$ for $n = 4$.
> - Scaling by $\frac{5}{4}$ multiplies the variance by $\frac{25}{16}$, so $\text{Var}(\frac{5}{4}X_{(4)}) = \theta^2/24$.
> - The efficiency of $\frac{5}{4}X_{(4)}$ relative to $2\bar{X}$ is $\frac{\theta^2/12}{\theta^2/24} = 2$, so the scaled maximum is the more efficient estimator.

## Efficiency against the Cramér–Rao lower bound

Under regularity conditions, no unbiased estimator of $\theta$ from a sample of size $n$ has a variance below the [[Cramér-Rao Lower Bound|Cramér–Rao lower bound]] $1/(nI(\theta))$. The efficiency of an unbiased estimator $\hat{\theta}$ is the ratio of the bound to its variance:

> $$\text{Efficiency} = \frac{1/(nI(\theta))}{\text{Var}(\hat{\theta})}$$

- $I(\theta)$ is the [[Fisher Information|Fisher information]] in one observation.

The efficiency is at most 1. An unbiased estimator with efficiency 1 attains the bound and is called efficient, and it is the [[Minimum Variance|minimum variance unbiased estimator]]. The regularity conditions include that the set of possible values of $X$ does not depend on $\theta$, so the bound does not apply to the uniform distribution on $(0, \theta)$. Under the same conditions, the [[Maximum Likelihood Estimation|maximum likelihood estimator]] is asymptotically efficient. Its variance approaches the bound as $n$ grows.

> [!example]- Claim sizes are exponential with mean $\theta$. What is the efficiency of the sample mean $\bar{X}$ as an estimator of $\theta$? {Example}
> - The log of the density is $\ln f(x) = -\ln\theta - x/\theta$, and its derivative with respect to $\theta$ is $(x - \theta)/\theta^2$.
> - The Fisher information is the variance of that derivative, $I(\theta) = \text{Var}(X)/\theta^4 = 1/\theta^2$.
> - The Cramér–Rao lower bound is $1/(nI(\theta)) = \theta^2/n$.
> - The sample mean is unbiased with variance $\theta^2/n$, so its efficiency is 1 and $\bar{X}$ is efficient.

> [!trap] Putting the wrong variance in the numerator
> The relative efficiency of $\hat{\theta}_1$ to $\hat{\theta}_2$ puts the variance of $\hat{\theta}_2$ on top, so the more efficient estimator scores above 1. Some texts write the ratio the other way up. Check which estimator a question puts in the numerator before reading the answer as 2 or 0.5.
