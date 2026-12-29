---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:0e12ad899c8d027f52820819ed9167b92b74442dbd0d3f2ef6dfcaca8955e800
  sources:
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B tasks 1, 7, 8 and 9 (PDF p.4); Hogg Domain B §§5.1, 6.1–6.5, 7.1 and Tse §§11.1, 12.1, 12.3 on the reading list (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "Siegrist, Random, §6.1 Estimators: bias; mse = var + bias²; eff(U, V) = var(V)/var(U) for unbiased U, V; consistency = convergence in probability; mean-square consistent implies consistent (Markov); sample mean and empirical distribution function at a fixed y unbiased and consistent, sha256:10914ffca9034209da0111918cfb534d60982bde0bba142a11d61d43114c6e2a — https://www.randomservices.org/random/point/Estimators.html"
    - "Siegrist, Random, §6.3 Maximum Likelihood: uniform on [0, h]: moments estimator 2M with var h²/(3n); MLE X_(n) with var nh²/((n+1)²(n+2)), consistent; (n+1)X_(n)/n unbiased with var h²/(n(n+2)); Pareto shape with known scale, second derivative −n/a², sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html"
    - "Siegrist, Random, §6.5 Best Unbiased Estimators: Cramér–Rao bound (dλ/dθ)²/(n E[l²]) and its interchange assumption (support not depending on θ); an estimator attaining it is the UMVUE; Poisson θ/n and gamma b²/(nk) attained; normal var(S²) = 2σ⁴/(n−1); uniform [0, a]: the theorem does not apply, sha256:0d9765c5c7b5b8a54b29fc45c3a435d20e2a9200e027609658345087dedcd531 — https://www.randomservices.org/random/point/Unbiased.html"
    - "Stanford STATS 200 (Autumn 2016), Lecture 14: consistency = convergence in probability; Theorem 14.1 (regularity conditions; MLE consistent, variance about 1/(nI(θ))); I(θ) = Var[score] = −E[second derivative]; Poisson I(λ) = 1/λ (Example 14.2), pp.14-1–14-2, sha256:bca5236cb18dfe151c931cf0087de47939ab0795ef1a232ed782929f7fa34d7d — https://web.stanford.edu/class/archive/stats/stats200/stats200.1172/Lecture14.pdf"
    - "Stanford STATS 200 (Autumn 2016), Lecture 15: Theorem 15.4 (Var[T] ≥ 1/(nI(θ)) for unbiased T); relative efficiency = ratio of variances of two unbiased estimators; efficient = attains the bound; MLE asymptotically efficient; a biased estimator can beat the bound (footnote 1), pp.15-3–15-4, sha256:7e9d32d62f5b6fe7374924822c86b27c81b36ee2b25ea596ca774f7678287247 — https://web.stanford.edu/class/archive/stats/stats200/stats200.1172/Lecture15.pdf"
    - "Wikipedia, 'Efficiency (statistics)' (fetched 2026-12-29): e(T) = (1/I(θ))/var(T); an efficient estimator is the MVUE but the MVUE need not be efficient; many biased estimators have smaller mean squared error than the best unbiased one; e(T1, T2) = var(T2)/var(T1), above 1 when T1 is preferable, sha256:e7b0989a6100095ac5d5db25805c1af8d376320ca92d28db10cb3c168028ccce — https://en.wikipedia.org/wiki/Efficiency_(statistics)"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Efficiency.md
---

![[Media/Figures/Efficiency.svg|340]]

**Efficiency** is the comparison of [[Unbiasedness|unbiased]] estimators of the same parameter by their variances. The efficiency of an unbiased estimator $\hat{\theta}_1$ relative to another unbiased estimator $\hat{\theta}_2$ of $\theta$ is

> $$\frac{\text{Var}(\hat{\theta}_2)}{\text{Var}(\hat{\theta}_1)}$$

A relative efficiency above 1 means that $\hat{\theta}_1$ has the smaller variance and is the more efficient estimator. Relative efficiency compares unbiased estimators only. Estimators with a [[Bias|bias]] are compared by their [[Mean Square Error#Comparing estimators by mean square error|mean square errors]].

> [!example]- Losses are uniform on $(0, \theta)$. From 4 losses, $2\bar{X}$ and $\frac{5}{4}X_{(4)}$ are both unbiased for $\theta$. What is the efficiency of $\frac{5}{4}X_{(4)}$ relative to $2\bar{X}$? {Example}
> - A uniform loss on $(0, \theta)$ has variance $\theta^2/12$, so $\text{Var}(2\bar{X}) = 4 \times \theta^2/48 = \theta^2/12$.
> - The sample maximum of $n$ uniform losses has variance $\frac{n\theta^2}{(n+1)^2(n+2)}$, which is $\frac{4\theta^2}{150}$ for $n = 4$.
> - Scaling by $\frac{5}{4}$ multiplies the variance by $\frac{25}{16}$, so $\text{Var}(\frac{5}{4}X_{(4)}) = \theta^2/24$.
> - The efficiency of $\frac{5}{4}X_{(4)}$ relative to $2\bar{X}$ is $\frac{\theta^2/12}{\theta^2/24} = 2$, so the scaled maximum is the more efficient estimator.

## Efficiency against the Cramér–Rao lower bound

Under regularity conditions, no unbiased estimator of $\theta$ from a sample of size $n$ has a variance below the [[Cramér-Rao Lower Bound|Cramér–Rao lower bound]] $1/(nI(\theta))$. The efficiency of an unbiased estimator $\hat{\theta}$ is the ratio of the bound to its variance:

> $$\frac{1/(nI(\theta))}{\text{Var}(\hat{\theta})}$$

- $I(\theta)$ is the [[Fisher Information|Fisher information]] in one observation.

The efficiency is at most 1. An unbiased estimator with efficiency 1 attains the bound and is called efficient, and it is the [[Minimum Variance|minimum variance unbiased estimator]]. The regularity conditions include that the set of possible values of $X$ does not depend on $\theta$, so the bound does not apply to the uniform distribution on $(0, \theta)$. Under the same conditions, the [[Maximum Likelihood Estimation|maximum likelihood estimator]] is asymptotically efficient. Its variance approaches the bound as $n$ grows.

> [!example]- Claim sizes are exponential with mean $\theta$. What is the efficiency of the sample mean $\bar{X}$ as an estimator of $\theta$? {Example}
> - The log of the density is $\ln f(x) = -\ln\theta - x/\theta$, and its derivative with respect to $\theta$ is $(x - \theta)/\theta^2$.
> - The Fisher information is the variance of that derivative, $I(\theta) = \text{Var}(X)/\theta^4 = 1/\theta^2$.
> - The Cramér–Rao lower bound is $1/(nI(\theta)) = \theta^2/n$.
> - The sample mean is unbiased with variance $\theta^2/n$, so its efficiency is 1 and $\bar{X}$ is efficient.

> [!trap] Putting the wrong variance in the numerator
> The relative efficiency of $\hat{\theta}_1$ to $\hat{\theta}_2$ puts the variance of $\hat{\theta}_2$ on top, so the more efficient estimator scores above 1. Some texts write the ratio the other way up. Check which estimator a question puts in the numerator before reading the answer as 2 or 0.5.
