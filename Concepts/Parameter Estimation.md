---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:da4454eb1f6a3d7be95cb6ed91dfcb9febebfca8e9cfe3d830692be351b28c8a
  sources:
    - "Siegrist, Random, §6.1 Estimators: bias(U) = E(U) − θ; mse(U) = var(U) + bias²(U); unbiased; asymptotically unbiased; mean-square consistent implies consistent; U² unbiased for θ² makes U negatively biased for θ, sha256:10914ffca9034209da0111918cfb534d60982bde0bba142a11d61d43114c6e2a — https://www.randomservices.org/random/point/Estimators.html"
    - "Siegrist, Random, §6.3 Maximum Likelihood: likelihood and log-likelihood of a random sample; interior and boundary maxima; invariance; normal MLEs M and T²; Uniform[0, h]: MLE X_(n), mean nh/(n+1), bias −h/(n+1), variance nh²/((n+1)²(n+2)), mse 2h²/((n+1)(n+2)), (n+1)X_(n)/n unbiased, sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html"
    - "Siegrist, Random, §6.2 Method of Moments: matching sample and distribution moments; T² = (n−1)S²/n has bias −σ²/n; for normal samples mse(T²) = (2n−1)σ⁴/n² < mse(S²) = 2σ⁴/(n−1), sha256:43755b5bee6179fca8d7c1c964e7c6a9bb1a9de6f3916130100c69e666a3194e — https://www.randomservices.org/random/point/Moments.html"
    - "Siegrist, Random, §6.5 Best Unbiased Estimators: Cramér–Rao lower bound for a random sample in both derivative forms; does not apply to Uniform[0, a], whose support depends on a, sha256:0d9765c5c7b5b8a54b29fc45c3a435d20e2a9200e027609658345087dedcd531 — https://www.randomservices.org/random/point/Unbiased.html"
    - "Siegrist, Random, §6.6 Sufficient, Complete and Ancillary Statistics: a sufficient statistic contains all the information about θ in the sample, sha256:4d7402f2a960ea2b4232e57e4ee5992ac29801b9269f300f17f8e83074d5a0e4 — https://www.randomservices.org/random/point/Sufficient.html"
    - "Stanford STATS 200 (Autumn 2016), Lecture 15: I(θ) as expected curvature (p.15-3); Theorem 15.4 Var[T] ≥ 1/(nI(θ)); variance of the sample score nI(θ); an unbiased estimator is efficient if its variance equals the bound, and the MLE is asymptotically efficient (p.15-4), sha256:7e9d32d62f5b6fe7374924822c86b27c81b36ee2b25ea596ca774f7678287247 — https://web.stanford.edu/class/archive/stats/stats200/stats200.1172/Lecture15.pdf"
    - "Frees et al., Loss Data Analytics, §4.3.1: table of likelihood contributions (exact, right-censored, interval-censored, left-truncated), the right-censored and left-truncated likelihood, and the exponential MLE = Σ(min(x, u) − d)/number uncensored; §4.1.3 method of moments and percentile matching, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
    - "Tse, Nonlife Actuarial Models (Cambridge, 2009), publisher's preview, contents: §12.1 Methods of moments and percentile matching, §12.3 Maximum likelihood estimation method, sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf"
    - "Mack, Measuring the Variability of Chain Ladder Reserve Estimates (1994), eq. (2): f̂_k = Σ C_{j,k+1}/Σ C_{jk}, j = 1 to I−k (PDF p.6), sha256:f20a3d7ff26247fb26839073418b918b9823e6908829f9ae8f889f636e1a9da5 — https://www.casact.org/sites/default/files/2021-03/7_Mack_1994.pdf"
    - "Clark, LDF Curve-Fitting and Stochastic Reserving (2003), Cape Cod model: MLE of ELR = Σc/ΣP·[G(x_t) − G(x_{t−1})] (printed p.52, PDF p.12), sha256:1db0baa8ca6aef6711e6483601de5be6e180f016b1110a7fb0e49765c0953b9e — https://www.casact.org/sites/default/files/2021-03/7_Clark.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain B tasks 1–9 (PDF p.4); readings Hogg §§4.5–4.7, 6.1–6.5, 7.1–7.6, 9.4 and Tse §§12.1, 12.3 (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Parameter Estimation.md
---

**Parameter Estimation** is the use of a [[Random Sample|random sample]] $X_1, \ldots, X_n$ to assign a value to an unknown parameter $\theta$ of a probability distribution. An [[Estimator|estimator]] $\hat{\theta}$ of $\theta$ is a function of the sample, and its value for an observed sample is an estimate of $\theta$.

The [[Bias|bias]] of an estimator $\hat{\theta}$ is

> $$\text{Bias}(\hat{\theta}) = E[\hat{\theta}] - \theta$$

- $E[\hat{\theta}]$ is the expected value of the estimator over repeated samples.

An estimator is [[Unbiasedness|unbiased]] when its bias is 0 for every value of $\theta$.

> [!example]- What are the biases of $2\bar{X}$ and of the largest observation $X_{(n)}$ as estimators of $\theta$? {Example}
> A random sample of $n$ losses is drawn from a uniform distribution on $(0, \theta)$.
>
> > [!answer]-
> > - The mean of a uniform distribution on $(0, \theta)$ is $\theta/2$, so $E[\bar{X}] = \theta/2$.
> > - $E[2\bar{X}] = \theta$, so $2\bar{X}$ is unbiased.
> > - The largest of $n$ uniform observations has $E[X_{(n)}] = \frac{n}{n+1}\theta$.
> > - The bias of $X_{(n)}$ is $\frac{n}{n+1}\theta - \theta = -\frac{\theta}{n+1}$, so $X_{(n)}$ underestimates $\theta$ on average.

## Mean square error

The [[Mean Square Error|mean square error]] of an estimator $\hat{\theta}$ is

> $$\text{MSE}(\hat{\theta}) = E\left[(\hat{\theta} - \theta)^2\right]$$

It equals the variance of the estimator plus the square of its bias:

> $$\text{MSE}(\hat{\theta}) = \text{Var}(\hat{\theta}) + \left[\text{Bias}(\hat{\theta})\right]^2$$

For an unbiased estimator, the mean square error is the variance. A biased estimator can have a smaller mean square error than an unbiased one.

> [!example]- A random sample of 5 losses is drawn from a uniform distribution on $(0, \theta)$. Which of $2\bar{X}$ and $X_{(5)}$ has the smaller mean square error? {Example}
> - A uniform distribution on $(0, \theta)$ has variance $\theta^2/12$, so $\text{Var}(2\bar{X}) = 4 \cdot \frac{\theta^2}{12 \times 5} = \frac{\theta^2}{15}$.
> - $2\bar{X}$ is unbiased, so $\text{MSE}(2\bar{X}) = \theta^2/15$.
> - The variance of the largest of $n$ uniform observations is $\frac{n\theta^2}{(n+1)^2(n+2)}$, which is $\frac{5\theta^2}{252}$ for $n = 5$.
> - The bias of $X_{(5)}$ is $-\theta/6$, so its squared bias is $\frac{\theta^2}{36} = \frac{7\theta^2}{252}$.
> - $\text{MSE}(X_{(5)}) = \frac{12\theta^2}{252} = \frac{\theta^2}{21}$.
> - The biased estimator $X_{(5)}$ has the smaller mean square error, because $\theta^2/21 < \theta^2/15$.

## Properties of an estimator

An estimator $\hat{\theta}$ of $\theta$ is judged by these properties:

1. **[[Unbiasedness]]**: its expected value is $\theta$.
2. **[[Consistency]]**: it converges in probability to $\theta$ as the sample size $n$ grows.
3. **[[Efficiency]]**: it is unbiased and its variance equals the [[Cramér-Rao Lower Bound|Cramér-Rao lower bound]].
4. **[[Minimum Variance]]**: it has the smallest variance of all unbiased estimators of $\theta$.
5. **[[Sufficiency]]**: it is a function of a [[Sufficient Statistic|sufficient statistic]], which carries all the information in the sample about $\theta$.

An estimator whose mean square error tends to 0 as $n$ grows is consistent.

## Methods of estimation

The syllabus uses three methods to find an estimator:

1. The **[[Method of Moments|method of moments]]** sets moments of the distribution equal to moments of the sample.
2. **[[Percentile Matching|Percentile matching]]** sets percentiles of the distribution equal to percentiles of the sample.
3. **[[Maximum Likelihood Estimation|Maximum likelihood estimation]]** chooses the value of $\theta$ that maximizes the probability of the observed sample.

When the data are [[Incomplete Data|incomplete]], because of a [[Deductible|deductible]] or a [[Policy Limit|policy limit]], the likelihood is built from the probability of what was actually observed.

## Parameters of an unpaid claim distribution

On Exam 7, the parameters of an [[Unpaid Claim Distribution|unpaid claim distribution]] are estimated from a loss triangle. In the [[Mack Chain Ladder Model|Mack model]], the estimate of the age-to-age factor from age $k$ to age $k+1$ is the volume-weighted average of the individual link ratios:

> $$\hat{f}_k = \frac{\sum_j C_{j,k+1}}{\sum_j C_{j,k}}$$

- $C_{j,k}$ is the cumulative loss of accident year $j$ at age $k$.
- Both sums run over the accident years that have losses at both ages $k$ and $k+1$.

> [!example]- What is Mack's estimate of the age-to-age factor from age 1 to age 2? {Example}
> Accident year 1 has cumulative losses of 100 at age 1 and 150 at age 2. Accident year 2 has 120 at age 1 and 174 at age 2. Accident year 3 has 110 at age 1.
>
> > [!answer]-
> > - Only accident years 1 and 2 have losses at both ages.
> > - The sum of their losses at age 2 is $150 + 174 = 324$.
> > - The sum of their losses at age 1 is $100 + 120 = 220$.
> > - The estimate is $\hat{f}_1 = 324/220 = 1.4727$.

In Clark's version of the [[Cape Cod Method|Cape Cod method]], the expected ultimate loss of accident year $j$ is its premium $P_j$ multiplied by the expected loss ratio (ELR), and the expected loss to age $x$ is that amount multiplied by the growth curve $G(x)$. With the growth curve held fixed, the maximum likelihood estimate of the ELR is

> $$\widehat{\text{ELR}} = \frac{\sum_j C_j}{\sum_j P_j\, G(x_j)}$$

- $C_j$ is the cumulative loss of accident year $j$ to date.
- $x_j$ is the age of accident year $j$.

> [!example]- What is the maximum likelihood estimate of the ELR? {Example}
> Premiums for accident years 1 to 3 are 1,000, 1,100 and 1,200. The growth curve gives $G(x_1) = 0.85$, $G(x_2) = 0.70$ and $G(x_3) = 0.40$. Cumulative losses to date are 540, 500 and 325.
>
> > [!answer]-
> > - The sum of the losses to date is $540 + 500 + 325 = 1{,}365$.
> > - The premiums multiplied by the growth curve are $850$, $770$ and $480$, and their sum is $2{,}100$.
> > - The estimate is $\widehat{\text{ELR}} = 1{,}365/2{,}100 = 0.65$.
