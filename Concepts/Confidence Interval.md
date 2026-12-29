---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:ce61a351603883bd1c7164140fa0e21892401a70ba599cc0810a5fe820d70048
  sources:
    - "Siegrist, Random (randomservices.org), Ch.7 §1 'Introduction', confidence level; the true value is either in the computed set or is not, sha256:e5e6cb402c737c1d63a58ef4509975633f9cfa483f8f0afa8860ff9b6dbb4ee3 — https://www.randomservices.org/random/interval/Introduction.html"
    - "Siegrist, Random (randomservices.org), Ch.7 §2 'Estimation in the Normal Model', z, t and chi-square intervals for a normal sample; the variance interval is not symmetric about S^2 and is not robust to non-normal data, sha256:21c59dd27f38c17148de5af35d53d94a01c51cd4f230c81d75e91173a9917586 — https://www.randomservices.org/random/interval/Normal.html"
    - "Siegrist, Random (randomservices.org), Ch.8 §1 'Introduction', a test at level alpha rejects theta_0 if and only if it is outside the 1 - alpha confidence set, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.5.8 'Chi-Square Test for the Variance', interval for the variance, and square roots of its endpoints for the standard deviation (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:0df98eb701942f4e455460df290f604eb5a674dbdd39bf2a60e8901f2ab31ae2 — https://www.itl.nist.gov/div898/handbook/eda/section3/eda358.htm"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §7.1.4 'What are confidence intervals?', interval for a normal mean with known standard deviation (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:d9c8a8895102d8c7c361f79ac352e3d69b7c87988fd7c6e07ebd064f8edec424 — https://www.itl.nist.gov/div898/handbook/prc/section1/prc14.htm"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed., §3.1.2 p.66 (PDF p.76): 95% interval and the estimate plus or minus 2 standard errors, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Penn State STAT 415, Lesson 7, §7.2: asymptotic interval for a maximum likelihood estimator, with I the information of the whole sample, sha256:d4a4aa751b770b67b0acc48d6e26af1b745d456c3eed2660e10b38dbabaebcec — https://online.stat.psu.edu/stat415/Lesson07.html"
    - "Rodriguez, Generalized Linear Models (Princeton lecture notes), Ch.3, §3.2.3 p.12: Wald interval for a coefficient; exponentiate its endpoints, sha256:2243f2c49c0e15545740a0b4fb8d98ad8a5b3e37653c13feee545195801efedc — https://grodri.github.io/glms/notes/c3.pdf"
    - "Rodriguez, Generalized Linear Models (Princeton lecture notes), Ch.4, §4.1.3 p.5: with a log link, exp(beta_j) multiplies the mean, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf"
    - "CAS Exam MAS-I Tables (version 01/15/2018), t table p.16 (15 df, 0.05 two-sided: 2.131; Inf row 1.960); chi-square table p.20 (15 df: 6.26 and 27.49), sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Confidence Interval.md
---

![[Media/Figures/Confidence_Interval.svg|340]]

A **Confidence Interval** for a parameter $\theta$ is an interval computed from a [[Random Sample|random sample]] that contains $\theta$ with a stated probability $1 - \alpha$, called the confidence coefficient, before the sample is drawn. For the mean $\mu$ of a [[Normal Distribution|normal distribution]] with known standard deviation $\sigma$, the $100(1 - \alpha)\%$ confidence interval is

> $$\bar{X} \pm z_{\alpha/2} \frac{\sigma}{\sqrt{n}}$$

- $\bar{X}$ is the [[Sample Mean|sample mean]].
- $z_{\alpha/2}$ is the upper $\alpha/2$ point of the standard normal distribution.

The probability $1 - \alpha$ belongs to the procedure. Once an interval is computed, it either contains $\theta$ or it does not.

> [!example]- What is the 95% confidence interval for the mean claim size? {Example}
> Claim sizes are normal with standard deviation 300. A sample of 36 claims has mean 1,200.
>
> > [!answer]-
> > - The standard deviation of $\bar{X}$ is $300 / \sqrt{36} = 50$.
> > - For 95% confidence, $z_{0.025} = 1.96$, so the half-width is $1.96 \times 50 = 98$.
> > - The 95% confidence interval is $1{,}200 \pm 98$, or $(1{,}102,\ 1{,}298)$.

## Confidence interval for a mean with unknown variance

When $\sigma$ is unknown, it is replaced by the sample standard deviation $S$, and the $100(1 - \alpha)\%$ confidence interval for $\mu$ is

> $$\bar{X} \pm t_{\alpha/2,\,n-1} \frac{S}{\sqrt{n}}$$

- $t_{\alpha/2,\,n-1}$ is the upper $\alpha/2$ point of the [[Student's t-Distribution|$t$ distribution]] with $n - 1$ degrees of freedom.

The CAS MAS-I $t$ table is headed by the two-sided tail area, so $t_{0.025,15} = 2.131$ is in the column headed 0.05.

> [!example]- What is the 95% confidence interval for the mean claim size? {Example}
> Claim sizes are normal. A sample of 16 claims has mean 8,400 and sample standard deviation 1,200.
>
> > [!answer]-
> > - The estimated standard deviation of $\bar{X}$ is $1{,}200 / \sqrt{16} = 300$.
> > - With 15 degrees of freedom, $t_{0.025,15} = 2.131$, so the half-width is $2.131 \times 300 = 639$.
> > - The 95% confidence interval is $8{,}400 \pm 639$, or $(7{,}761,\ 9{,}039)$.

## Confidence interval for a variance

For a random sample from a normal distribution, $(n-1)S^2/\sigma^2$ has a [[Chi-Squared Distribution|chi-squared distribution]] with $n - 1$ degrees of freedom, and the $100(1 - \alpha)\%$ confidence interval for $\sigma^2$ is

> $$\left(\frac{(n-1)S^2}{\chi^2_{\alpha/2,\,n-1}},\ \frac{(n-1)S^2}{\chi^2_{1-\alpha/2,\,n-1}}\right)$$

- $\chi^2_{\alpha/2,\,n-1}$ and $\chi^2_{1-\alpha/2,\,n-1}$ are the upper $\alpha/2$ and the upper $1 - \alpha/2$ points of the chi-squared distribution.

The interval is not symmetric about $S^2$, and it requires a normal population at every sample size.

> [!example]- A sample of 16 claims from a normal distribution has sample standard deviation 1,200. What is the 95% confidence interval for the standard deviation? {Example}
> - With 15 degrees of freedom, $\chi^2_{0.025,15} = 27.488$ and $\chi^2_{0.975,15} = 6.262$.
> - The numerator is $(n-1)S^2 = 15 \times 1{,}200^2 = 21{,}600{,}000$.
> - The lower endpoint for $\sigma^2$ is $\frac{21{,}600{,}000}{27.488} = 785{,}797$.
> - The upper endpoint for $\sigma^2$ is $\frac{21{,}600{,}000}{6.262} = 3{,}449{,}377$.
> - Taking square roots, the 95% confidence interval for $\sigma$ is $(886,\ 1{,}857)$.

## Large-sample confidence interval

For an estimator $\hat{\theta}$ that is approximately normal in large samples, such as a [[Maximum Likelihood Estimation|maximum likelihood estimator]], the approximate $100(1 - \alpha)\%$ confidence interval is

> $$\hat{\theta} \pm z_{\alpha/2}\,\text{SE}(\hat{\theta})$$

- $\text{SE}(\hat{\theta})$ is the standard error of $\hat{\theta}$. For a maximum likelihood estimator it is $1/\sqrt{n I(\hat{\theta})}$, with $I(\theta)$ the [[Fisher Information|Fisher information]] of one observation.

At 95% confidence, $z_{0.025} = 1.96$, which is why an interval of about two standard errors on either side of an estimate is read as an approximate 95% confidence interval.

> [!example]- What is an approximate 95% confidence interval for the expected number of claims? {Example}
> A portfolio has 400 claims in a year, and the number of claims is Poisson.
>
> > [!answer]-
> > - The estimate of the Poisson mean is 400, and the variance of a Poisson count equals its mean, so the standard error is $\sqrt{400} = 20$.
> > - The half-width is $1.96 \times 20 = 39.2$.
> > - The approximate 95% confidence interval is $(360.8,\ 439.2)$.

## Confidence intervals and hypothesis tests

A two-sided [[Hypothesis Testing|hypothesis test]] of $H_0: \theta = \theta_0$ at significance level $\alpha$ rejects $H_0$ exactly when $\theta_0$ lies outside the $100(1 - \alpha)\%$ confidence interval. For a coefficient $\beta_j$ of a [[Generalized Linear Model|generalized linear model]] with a log link, the interval $\hat{\beta}_j \pm 1.96\,\text{SE}(\hat{\beta}_j)$ tests $H_0: \beta_j = 0$ at the 5% level, and exponentiating its endpoints gives the interval for the multiplicative relativity $e^{\beta_j}$. A relativity whose interval contains 1.00, the relativity of the base level, is not significantly different from the base level. At the same confidence level, a narrower interval, like a narrower [[Prediction Interval|prediction interval]], pins the quantity down more precisely.

> [!example]- What is the 95% confidence interval for the urban relativity, and is the relativity significantly different from the base level? {Example}
> A log-link GLM gives $\hat{\beta} = 0.35$ with standard error 0.12 for an urban territory.
>
> > [!answer]-
> > - On the scale of the linear predictor, the interval is $0.35 \pm 1.96 \times 0.12 = (0.115,\ 0.585)$.
> > - Exponentiating the endpoints gives the interval for the relativity, $(e^{0.115},\ e^{0.585}) = (1.12,\ 1.80)$.
> > - The interval does not contain 1.00, so the urban relativity is significantly different from the base level at the 5% level.
