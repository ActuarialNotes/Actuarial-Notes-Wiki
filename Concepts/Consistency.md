---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:8fe1a7266cd610179a4897fd12e8d8f32e5fa3f8fba600e8e3a05d2ba01daecd
  sources:
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B tasks 1, 7, 8 and 9 (PDF p.4); Hogg Domain B §§5.1, 6.1–6.5, 7.1 and Tse §§11.1, 12.1, 12.3 on the reading list (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "Siegrist, Random, §6.1 Estimators: bias; mse = var + bias²; eff(U, V) = var(V)/var(U) for unbiased U, V; consistency = convergence in probability; mean-square consistent implies consistent (Markov); sample mean and empirical distribution function at a fixed y unbiased and consistent, sha256:10914ffca9034209da0111918cfb534d60982bde0bba142a11d61d43114c6e2a — https://www.randomservices.org/random/point/Estimators.html"
    - "Siegrist, Random, §6.2 The Method of Moments: matching sample and distribution moments; matching mean and variance instead of the first two raw moments; T² (divisor n) has bias −σ²/n and is consistent, sha256:43755b5bee6179fca8d7c1c964e7c6a9bb1a9de6f3916130100c69e666a3194e — https://www.randomservices.org/random/point/Moments.html"
    - "Siegrist, Random, §6.3 Maximum Likelihood: uniform on [0, h]: moments estimator 2M with var h²/(3n); MLE X_(n) with var nh²/((n+1)²(n+2)), consistent; (n+1)X_(n)/n unbiased with var h²/(n(n+2)); Pareto shape with known scale, second derivative −n/a², sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html"
    - "Siegrist, Random, §6.5 Best Unbiased Estimators: Cramér–Rao bound (dλ/dθ)²/(n E[l²]) and its interchange assumption (support not depending on θ); an estimator attaining it is the UMVUE; Poisson θ/n and gamma b²/(nk) attained; normal var(S²) = 2σ⁴/(n−1); uniform [0, a]: the theorem does not apply, sha256:0d9765c5c7b5b8a54b29fc45c3a435d20e2a9200e027609658345087dedcd531 — https://www.randomservices.org/random/point/Unbiased.html"
    - "Wikipedia, 'Continuous mapping theorem' (fetched 2026-12-29), Statement: g may be discontinuous on a set of probability 0 under the limit, so continuity at a constant limit is enough; holds for convergence in probability, sha256:096f005bb006cdb90af325f36342eb7c056c3ade9f466ce12224610993e26284 — https://en.wikipedia.org/wiki/Continuous_mapping_theorem"
    - "Slud, UMD STAT 701, Handout on HW3 (C), Step 1: the sample median is consistent for a unique population median, F(µ − δ) < 1/2 < F(µ + δ), p.1, sha256:0dd97087f1a7d7ed9063a44e73efa3afde19a0cf365f2c014ec99030ab531c26 — https://math.umd.edu/~slud/s701/HW3(C)Handout.pdf"
    - "Ramachandramurty & Sudhakara Rao, 'Some Comments on Quantiles and Order Statistics', Canad. Math. Bull. 16(2), 1973, §1: the sample quantile is consistent for the population quantile if it is unique, sha256:6e77b64ba6ae9ddd0668830e24071bebe97ba67c63456a9282b686a11fb19e1f — https://www.cambridge.org/core/services/aop-cambridge-core/content/view/3A8338A379B82569CF4B59D5347EDFE9/S0008439500060239a.pdf/div-class-title-some-comments-on-quantiles-and-order-statistics-div.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Consistency.md
---

![[Media/Figures/Consistency.svg|340]]

**Consistency** is the property of an [[Estimator|estimator]] that [[Convergence in Probability|converges in probability]] to the parameter it estimates as the sample size grows. The condition for an estimator $\hat{\theta}_n$, computed from a sample of size $n$, to be consistent for a parameter $\theta$ is

> $$\lim_{n \to \infty} P\left(|\hat{\theta}_n - \theta| > \varepsilon\right) = 0$$

- $\varepsilon$ is any positive number. The limit must be 0 for every $\varepsilon$.

This is written $\hat{\theta}_n \xrightarrow{p} \theta$.

> [!example]- Losses are uniform on $(0, \theta)$. Is the largest loss $X_{(n)}$ a consistent estimator of $\theta$? {Example}
> - The largest loss is never above $\theta$, so it misses $\theta$ by more than $\varepsilon$ only when every loss is below $\theta - \varepsilon$.
> - That probability is $P(X_{(n)} < \theta - \varepsilon) = (1 - \varepsilon/\theta)^n$.
> - With $\varepsilon = 0.05\theta$, it is $0.95^{10} = 0.5987$ for $n = 10$ and $0.95^{100} = 0.0059$ for $n = 100$.
> - It goes to 0 as $n$ grows for every $\varepsilon > 0$, so $X_{(n)}$ is consistent for $\theta$.

## Consistency from vanishing bias and variance

By Markov's inequality applied to $(\hat{\theta}_n - \theta)^2$, the probability that $\hat{\theta}_n$ misses $\theta$ by more than $\varepsilon$ is at most

> $$P\left(|\hat{\theta}_n - \theta| > \varepsilon\right) \le \frac{\text{MSE}(\hat{\theta}_n)}{\varepsilon^2}$$

- $\text{MSE}(\hat{\theta}_n)$ is the [[Mean Square Error|mean square error]] of $\hat{\theta}_n$, its variance plus its squared [[Bias|bias]].

If the bias and the variance of $\hat{\theta}_n$ both go to 0 as $n$ grows, the mean square error goes to 0, and $\hat{\theta}_n$ is consistent. An estimator that is biased for every $n$ can therefore be consistent, as long as it is [[Bias#Asymptotic unbiasedness|asymptotically unbiased]] and its variance goes to 0.

> [!example]- For a normal sample, is $\hat{\sigma}^2 = \frac{1}{n}\sum (X_i - \bar{X})^2$ a consistent estimator of $\sigma^2$? {Example}
> - Its bias is $-\sigma^2/n$, which goes to 0 as $n$ grows.
> - Its variance is $2(n-1)\sigma^4/n^2$, which also goes to 0.
> - Both go to 0, so $\hat{\sigma}^2$ is consistent for $\sigma^2$, although it is biased for every $n$.

## Consistency of a function of a consistent estimator

If $\hat{\theta}_n$ is consistent for $\theta$ and the function $g$ is continuous at $\theta$, then

> $$g(\hat{\theta}_n) \xrightarrow{p} g(\theta)$$

By the weak [[Law of Large Numbers|law of large numbers]], the sample mean is consistent for the population mean. Continuous functions of the sample mean, and of other sample averages, are therefore consistent for the same functions of the population moments. The sample median is consistent for the population median when the density is positive there.

> [!example]- Losses are uniform on $(0, \theta)$. Are $2\bar{X}$ and $\sqrt{3 \cdot \frac{1}{n}\sum X_i^2}$ consistent estimators of $\theta$? {Example}
> - The population mean is $\theta/2$, so $\bar{X} \xrightarrow{p} \theta/2$ and $2\bar{X} \xrightarrow{p} \theta$.
> - The population second moment is $E[X^2] = \theta^2/3$, so $\frac{1}{n}\sum X_i^2 \xrightarrow{p} \theta^2/3$.
> - The function $u \mapsto \sqrt{3u}$ is continuous, so the second estimator converges in probability to $\sqrt{\theta^2} = \theta$.
> - Both estimators are consistent for $\theta$.

## Unbiased estimators that are not consistent

An [[Unbiasedness|unbiased]] estimator is consistent only if its distribution also concentrates around $\theta$ as $n$ grows. An estimator built from a fixed number of observations has the same distribution for every $n$, so it is not consistent.

> [!example]- Losses are uniform on $(0, \theta)$. The estimator $X_1 + X_2$ is unbiased for $\theta$. Is it consistent? {Example}
> - The estimator uses the first two losses whatever the sample size, so its distribution does not change with $n$.
> - With $\varepsilon = 0.1\theta$, the probability that it misses $\theta$ by more than $\varepsilon$ is $0.9^2 = 0.81$ for every $n$.
> - The probability does not go to 0, so $X_1 + X_2$ is not consistent.

> [!trap] Multiplying a consistent estimator by a factor that changes with $n$
> A factor that depends on $n$ is not a fixed continuous function, and it can destroy convergence. For a uniform sample, $X_{(n)}$ is consistent for $\theta$, but $X_{(n)}/(n+1)$ goes to 0 and $(n+1)X_{(n)}$ grows without bound. A factor that goes to 1, such as $(n+1)/n$, keeps the estimator consistent.
