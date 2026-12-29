---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:a5ca4b372170be022536020e335d1aabfca26b19fc3fc5eb09a5ffd5668d9b06
  sources:
    - "Siegrist, Random, §6.3 Maximum Likelihood: likelihood and log-likelihood of a random sample; interior and boundary maxima; invariance; normal MLEs M and T²; Uniform[0, h]: MLE X_(n), mean nh/(n+1), bias −h/(n+1), variance nh²/((n+1)²(n+2)), mse 2h²/((n+1)(n+2)), (n+1)X_(n)/n unbiased, sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html"
    - "Siegrist, Random, §6.5 Best Unbiased Estimators: Cramér–Rao lower bound for a random sample in both derivative forms; does not apply to Uniform[0, a], whose support depends on a, sha256:0d9765c5c7b5b8a54b29fc45c3a435d20e2a9200e027609658345087dedcd531 — https://www.randomservices.org/random/point/Unbiased.html"
    - "Stanford STATS 200 (Autumn 2016), Lecture 14, Theorem 14.1 and its regularity conditions (common support, interior θ0, differentiable log-likelihood, unique score root); I(θ) = Var[z] = −E[z′]; Example 14.2 Poisson I(λ) = 1/λ, pp.14-1–14-2, sha256:bca5236cb18dfe151c931cf0087de47939ab0795ef1a232ed782929f7fa34d7d — https://web.stanford.edu/class/archive/stats/stats200/stats200.1172/Lecture14.pdf"
    - "Stanford STATS 200 (Autumn 2016), Lecture 15: I(θ) as expected curvature (p.15-3); Theorem 15.4 Var[T] ≥ 1/(nI(θ)); variance of the sample score nI(θ); an unbiased estimator is efficient if its variance equals the bound, and the MLE is asymptotically efficient (p.15-4), sha256:7e9d32d62f5b6fe7374924822c86b27c81b36ee2b25ea596ca774f7678287247 — https://web.stanford.edu/class/archive/stats/stats200/stats200.1172/Lecture15.pdf"
    - "Penn State STAT 415, Lesson 7 §7.1 Properties of MLEs: consistent, equivariant and asymptotically normal, 'subject to some regularity conditions'; Example 7.1 normal MLEs, sha256:d4a4aa751b770b67b0acc48d6e26af1b745d456c3eed2660e10b38dbabaebcec — https://online.stat.psu.edu/stat415/Lesson07.html"
    - "Frees et al., Loss Data Analytics, §3.5.2: likelihood contributions for grouped data (probability of the interval (c_{j−1}, c_j]), censored data S(u) and truncated data f(x)/S(d); Example with [S(25)/S(5)]², sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
    - "Frees et al., Loss Data Analytics, §4.3.1: table of likelihood contributions (exact, right-censored, interval-censored, left-truncated), the right-censored and left-truncated likelihood, and the exponential MLE = Σ(min(x, u) − d)/number uncensored; §4.1.3 method of moments and percentile matching, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
    - "Frees et al., Loss Data Analytics, Appendix C §17.2.2 Asymptotic Properties of MLE: consistent, asymptotically normal and efficient 'under certain regularity conditions'; variance estimated from the observed Fisher information, sha256:3d597f08f5d5e9a3ec4283da37ed9b7f1a637796e1761aac8f977fe2f34a6211 — https://openacttexts.github.io/Loss-Data-Analytics/CAppC.html"
    - "Goldburd, Khare & Tevet, Generalized Linear Models for Insurance Rating: §2.3.1 standard error of a coefficient in GLM output; §6.1.1 'A GLM is fit by finding the set of parameters for which the likelihood is the highest', sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "Rodríguez, Generalized Linear Model Theory (Appendix B): iterative weighted least squares leads to the maximum likelihood estimates; large-sample variance from the information matrix, B.2, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain B tasks 1–9 (PDF p.4); readings Hogg §§4.5–4.7, 6.1–6.5, 7.1–7.6, 9.4 and Tse §§12.1, 12.3 (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Maximum Likelihood Estimation.md
---

![[Media/Figures/Maximum_Likelihood_Estimation.svg|340]]

**Maximum Likelihood Estimation** is a method of [[Parameter Estimation|parameter estimation]] that estimates a parameter $\theta$ by the value $\hat{\theta}$ that maximizes the probability of the observed sample. For independent observations $x_1, \ldots, x_n$ from a distribution with pdf or pmf $f(x \mid \theta)$, the likelihood function is

> $$L(\theta) = \prod_{i=1}^{n} f(x_i \mid \theta)$$

The log-likelihood is

> $$l(\theta) = \ln L(\theta) = \sum_{i=1}^{n} \ln f(x_i \mid \theta)$$

The logarithm is an increasing function, so $L(\theta)$ and $l(\theta)$ have their maximum at the same value $\hat{\theta}$, the maximum likelihood estimate. When the maximum is at a point where $l(\theta)$ is differentiable, $\hat{\theta}$ is the solution of

> $$l'(\hat{\theta}) = 0$$

- $l'(\theta)$ is the score function, the first derivative of the log-likelihood with respect to $\theta$.

> [!example]- Five claim sizes are 2, 3, 5, 4 and 6. Claim sizes are exponential with mean $\theta$. What is the maximum likelihood estimate of $\theta$? {Example}
> - The exponential pdf is $f(x \mid \theta) = \frac{1}{\theta}e^{-x/\theta}$, so $\ln f(x \mid \theta) = -\ln\theta - x/\theta$.
> - The sum of the claim sizes is 20, so $l(\theta) = -5\ln\theta - 20/\theta$.
> - The score function is $l'(\theta) = -5/\theta + 20/\theta^2$.
> - Setting the score function to 0 gives $\hat{\theta} = 20/5 = 4$, the sample mean.

## Maximum at a boundary

The maximum of $L(\theta)$ can be at the edge of the values of $\theta$ that the data allow, where the score function is not 0. For a sample from a [[Uniform Continuous Distribution|uniform distribution]] on $(0, \theta)$, the likelihood is $\theta^{-n}$ when $\theta$ is at least every observation, and 0 otherwise. The likelihood decreases in $\theta$, so the maximum likelihood estimate is the largest observation:

> $$\hat{\theta} = X_{(n)}$$

- $X_{(n)}$ is the largest of the [[Order Statistics|order statistics]] $X_{(1)} \le \cdots \le X_{(n)}$.

> [!example]- Five losses from a uniform distribution on $(0, \theta)$ are 2, 7, 4, 9 and 3. What is the maximum likelihood estimate of $\theta$? {Example}
> - The likelihood is $\theta^{-5}$ for $\theta \ge 9$ and 0 for $\theta < 9$.
> - $\theta^{-5}$ decreases as $\theta$ increases, so the likelihood is largest at the smallest allowed value.
> - The maximum likelihood estimate is $\hat{\theta} = 9$.

## Invariance

If $\hat{\theta}$ is the maximum likelihood estimate of $\theta$, then the maximum likelihood estimate of a function $g(\theta)$ is

> $$\widehat{g(\theta)} = g(\hat{\theta})$$

> [!example]- What is the maximum likelihood estimate of the probability that a claim exceeds 10? {Example}
> Claim sizes are exponential with mean $\theta$, and the maximum likelihood estimate of $\theta$ is 4.
>
> > [!answer]-
> > - The probability that a claim exceeds 10 is $g(\theta) = e^{-10/\theta}$.
> > - Its maximum likelihood estimate is $g(4) = e^{-10/4} = 0.0821$.

## Likelihood for incomplete data

When the data are [[Incomplete Data|incomplete]] because of [[Censoring|censoring]] or [[Truncation|truncation]], each observation contributes to the likelihood the probability of what was observed. With $F(x)$ the cdf and $S(x) = 1 - F(x)$ the survival function, the contributions are:

| Observation | Contribution to $L(\theta)$ |
| --- | --- |
| exact value $x$ | $f(x)$ |
| right-censored at $u$, known only to exceed $u$ | $S(u)$ |
| known only to lie in the interval $(a, b]$ | $F(b) - F(a)$ |
| exact value $x$, left-truncated at $d$ | $f(x)/S(d)$ |
| right-censored at $u$, left-truncated at $d$ | $S(u)/S(d)$ |

> [!example]- What is the maximum likelihood estimate of $\theta$? {Example}
> Ground-up losses are exponential with mean $\theta$. Only losses above a deductible of 500 are reported, and a loss above 10,000 is recorded as 10,000. The five reported losses are 1,500, 2,500, 4,000, 10,000 and 10,000.
>
> > [!answer]-
> > - Each exact loss contributes $f(x)/S(500) = \frac{1}{\theta}e^{-(x - 500)/\theta}$.
> > - Each loss recorded at 10,000 is right-censored and contributes $S(10{,}000)/S(500) = e^{-9{,}500/\theta}$.
> > - The exact losses exceed 500 by 1,000, 2,000 and 3,500, and each censored loss is 9,500 above 500, a total of 25,500.
> > - The log-likelihood is $l(\theta) = -3\ln\theta - 25{,}500/\theta$.
> > - Setting $l'(\theta) = -3/\theta + 25{,}500/\theta^2$ to 0 gives $\hat{\theta} = 25{,}500/3 = 8{,}500$.

## Properties of the maximum likelihood estimator

Under regularity conditions, which include that the support of $f(x \mid \theta)$ does not depend on $\theta$, the maximum likelihood estimator is [[Consistency|consistent]]. For a large sample it is approximately normal with mean $\theta$ and variance $1/[nI(\theta)]$, where $I(\theta)$ is the [[Fisher Information|Fisher information]]. This variance is the [[Cramér-Rao Lower Bound|Cramér-Rao lower bound]], so the estimator is asymptotically efficient. The uniform distribution on $(0, \theta)$ does not meet these conditions, because its support depends on $\theta$.

## Maximum likelihood for a generalized linear model

The coefficients $\beta_0, \ldots, \beta_p$ of a [[Generalized Linear Model|generalized linear model]] are maximum likelihood estimates. The log-likelihood is the sum of $\ln f(y_i)$ under the response distribution, with each mean $\mu_i$ given by $g(\mu_i) = \eta_i$. Statistical software maximizes it numerically.
