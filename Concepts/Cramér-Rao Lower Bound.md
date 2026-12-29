---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:0c6f3b3ca7db6e45ca107ac19012dc458053b378bd1683c9993c1c090e83984e
  sources:
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B tasks 1, 7, 8 and 9 (PDF p.4); Hogg Domain B §§5.1, 6.1–6.5, 7.1 and Tse §§11.1, 12.1, 12.3 on the reading list (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "Siegrist, Random, §6.5 Best Unbiased Estimators: Cramér–Rao bound (dλ/dθ)²/(n E[l²]) and its interchange assumption (support not depending on θ); an estimator attaining it is the UMVUE; Poisson θ/n and gamma b²/(nk) attained; normal var(S²) = 2σ⁴/(n−1); uniform [0, a]: the theorem does not apply, sha256:0d9765c5c7b5b8a54b29fc45c3a435d20e2a9200e027609658345087dedcd531 — https://www.randomservices.org/random/point/Unbiased.html"
    - "Siegrist, Random, §6.3 Maximum Likelihood: uniform on [0, h]: moments estimator 2M with var h²/(3n); MLE X_(n) with var nh²/((n+1)²(n+2)), consistent; (n+1)X_(n)/n unbiased with var h²/(n(n+2)); Pareto shape with known scale, second derivative −n/a², sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html"
    - "Stanford STATS 200 (Autumn 2016), Lecture 14: consistency = convergence in probability; Theorem 14.1 (regularity conditions; MLE consistent, variance about 1/(nI(θ))); I(θ) = Var[score] = −E[second derivative]; Poisson I(λ) = 1/λ (Example 14.2), pp.14-1–14-2, sha256:bca5236cb18dfe151c931cf0087de47939ab0795ef1a232ed782929f7fa34d7d — https://web.stanford.edu/class/archive/stats/stats200/stats200.1172/Lecture14.pdf"
    - "Stanford STATS 200 (Autumn 2016), Lecture 15: Theorem 15.4 (Var[T] ≥ 1/(nI(θ)) for unbiased T); relative efficiency = ratio of variances of two unbiased estimators; efficient = attains the bound; MLE asymptotically efficient; a biased estimator can beat the bound (footnote 1), pp.15-3–15-4, sha256:7e9d32d62f5b6fe7374924822c86b27c81b36ee2b25ea596ca774f7678287247 — https://web.stanford.edu/class/archive/stats/stats200/stats200.1172/Lecture15.pdf"
    - "Wikipedia, 'Efficiency (statistics)' (fetched 2026-12-29): e(T) = (1/I(θ))/var(T); an efficient estimator is the MVUE but the MVUE need not be efficient; many biased estimators have smaller mean squared error than the best unbiased one; e(T1, T2) = var(T2)/var(T1), above 1 when T1 is preferable, sha256:e7b0989a6100095ac5d5db25805c1af8d376320ca92d28db10cb3c168028ccce — https://en.wikipedia.org/wiki/Efficiency_(statistics)"
    - "Loss Data Analytics, Summary of Distributions: Pareto density αθ^α/(x + θ)^(α+1) and raw moments, sha256:5f81d40290d67f148d0faca80831480805f46c69b8b52d531fb905f4bfc53d93 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSummaryDistributions.html"
  open_findings: 0
  open_critical: 0
  log: ".verify/Concepts/Cramér-Rao Lower Bound.md"
---

The **Cramér-Rao Lower Bound** is a lower bound on the variance of an [[Unbiasedness|unbiased]] estimator of a parameter. For an unbiased estimator $\hat{\theta}$ of $\theta$ from a [[Random Sample|random sample]] of size $n$, the bound is

> $$\text{Var}(\hat{\theta}) \ge \frac{1}{n\,I(\theta)}$$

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

> $$\text{Var}(T) \ge \frac{\left[g'(\theta)\right]^2}{n\,I(\theta)}$$

> [!example]- What is the Cramér-Rao lower bound for an unbiased estimator of the probability of no claims, $e^{-\lambda}$? {Example}
> Claim counts on 100 policies are independent and Poisson with mean $\lambda = 0.2$.
>
> > [!answer]-
> > - With $g(\lambda) = e^{-\lambda}$, the derivative is $g'(\lambda) = -e^{-\lambda}$, so $[g'(\lambda)]^2 = e^{-2\lambda}$.
> > - With $I(\lambda) = 1/\lambda$, the bound is $\lambda e^{-2\lambda}/n$.
> > - At $\lambda = 0.2$ and $n = 100$, the bound is $0.2\,e^{-0.4}/100 = 0.0013406$.

## Efficiency

An unbiased estimator whose variance equals the bound is [[Efficiency|efficient]], and it has the [[Minimum Variance|minimum variance]] of all unbiased estimators. The efficiency of an unbiased estimator $\hat{\theta}$ is

> $$\frac{1/[n\,I(\theta)]}{\text{Var}(\hat{\theta})}$$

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
