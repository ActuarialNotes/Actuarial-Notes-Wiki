---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:84411e3c0960b03f721c7d81257b9ba95ce8a67dc22bcf2e2838455fd03bcbe8
  sources:
    - "Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 8, §8.1.2, eqs. 8.3, 8.12-8.18, pp.6, 15-18, sha256:8407bac9845c8175ce2e2dc0f807c31791a98c7649eaf61e31cddad04cfc38c0 — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S8.pdf"
    - "Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 7, eq. 7.4, p.9, sha256:96925bcd1a6a8566e3e151f3d115b6f7dd3058d5e11a31c1607b34da53ed5b4c — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S7.pdf"
    - "Frees et al., Loss Data Analytics (open text), §4.4.1 and §4.4.3.2, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
    - "Mahler & Dean, Credibility, ch. 8 of Foundations of Casualty Actuarial Science, 4th ed., §§5.2-5.3, pp.8-97 to 8-104, sha256:bccdb7968ae276e041bf7f6eb5aea3aea473f1dc7739bc64352419c8a6a0f3c5 — https://www.soa.org/globalassets/assets/files/edu/c-21-01.pdf"
    - "Verrall, Obtaining Predictive Distributions for Reserves Which Incorporate Expert Opinion, Variance 1(1), 2007, pp.59-62 (PDF pp.7-10), sha256:da4a19ac50ec7756ad651c5632e73b71ff99f584d7db436772f94de1ec024506 — https://www.casact.org/sites/default/files/2021-03/7_Verrall.pdf"
    - "Shapland, Using the ODP Bootstrap Model, CAS Monograph 4 (2016), p.12 and footnotes 17-18 (PDF p.20), sha256:51b072243c0fe839cd776d9dc77532c544e2d52e025a29610e1aaea2cff07abf — https://www.casact.org/sites/default/files/2021-03/7_Shapland.pdf"
    - "Meyers, Stochastic Loss Reserving Using Bayesian MCMC Models, 2nd ed., CAS Monograph 8 (2019), pp.1, 17-18 (PDF pp.11, 27-28), sha256:3c01999f6c8a170dc412968658d4f7d673d637e74cb27d84b4173ea60532d2d1 — https://www.casact.org/sites/default/files/2021-02/08-Meyers.pdf"
    - "CAS Exam 7 Content Outline v.1, December 2026, readings, pp.3-5, sha256:e95df415e1a47597af75da3b67ebac19b46b7d188c2dc9bfc7f8704b48118c21 — https://www.casact.org/sites/default/files/2026-03/Exam_7_CO_2026_Fall.pdf"
    - "CAS Exam MAS-II Content Outline (v06 2026_1_13), pp.2-4: Domain A tasks; Tse Chapters 6.1-6.3, 7.1-7.4, 8.1-8.2, 9.1-9.2, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Predictive Distribution.md
---

![[Media/Figures/Predictive_Distribution.svg|340]]

A **Predictive Distribution** is the distribution of the next observation $X_{n+1}$ given the observations $\mathbf{x} = (x_1, \ldots, x_n)$ already seen, with the unknown parameter $\theta$ integrated out against its [[Posterior Distribution|posterior distribution]]. Its density is

> $$f(x_{n+1} \mid \mathbf{x}) = \int f(x_{n+1} \mid \theta)\, \pi(\theta \mid \mathbf{x})\, d\theta$$

- $f(x_{n+1} \mid \theta)$ is the distribution of one observation given $\theta$.

The Bayesian credibility estimate is its mean: $E[X_{n+1} \mid \mathbf{x}] = E_\theta\!\left[\mu(\theta) \mid \mathbf{x}\right]$. Only the mean is needed for a credibility estimate, but the full distribution gives probabilities, such as the chance of two or more claims next year.

> [!example]- What is the probability the driver has a claim next year? {Example}
> Drivers are 75% good (Poisson mean $0.2$) and 25% bad (Poisson mean $0.6$). After one claim in a year, a driver's posterior probabilities are $0.5987$ good and $0.4013$ bad.
>
> > [!answer]-
> > - The probability of no claim is the posterior-weighted average of the class probabilities, $0.5987e^{-0.2} + 0.4013e^{-0.6} = 0.7104$.
> > - The probability of at least one claim is $1 - 0.7104 = 0.2896$.

## Prior predictive distribution

The prior predictive (or marginal) distribution uses the prior $\pi(\theta)$ in place of the posterior:

> $$f(x) = \int f(x \mid \theta)\,\pi(\theta)\,d\theta$$

It is the denominator of [[Bayes Theorem|Bayes' theorem]], and it describes a risk nothing is yet known about. Mixing over the unknown parameter adds variance: the Gamma-Poisson's Negative Binomial has the same mean as the Poisson but a larger variance, from the uncertainty of not knowing which risk was selected. By the law of total variance,

> $$
> \begin{aligned}
> & \mathrm{Var}(N) = E[\Lambda] + \mathrm{Var}(\Lambda) \\
> & \text{for Poisson counts with mean } \Lambda
> \end{aligned}
> $$

- $\Lambda$ is the Poisson mean of the risk selected.

> [!example]- With no experience yet, what are $E[N]$ and $\mathrm{Var}(N)$? {Example}
> Claim counts are Poisson with mean $\Lambda$, and $\Lambda$ is gamma with shape $\alpha = 2$ and scale $\beta = 0.5$.
>
> > [!answer]-
> > - Mixing a Poisson over a gamma gives a negative binomial with $r = \alpha = 2$ and $\beta = 0.5$.
> > - $E[N] = E[\Lambda] = \alpha\beta = 1.0$.
> > - $\mathrm{Var}(N) = \alpha\beta + \alpha\beta^2 = 1.0 + 0.5 = 1.5$.
> > - The variance exceeds the mean, which is why mixed claim counts are overdispersed.

## Gamma-Poisson predictive distribution

For Poisson counts and a gamma prior with shape $\alpha$ and scale $\beta$, the predictive distribution of next year's count is negative binomial with the posterior gamma's parameters in place of the prior's:

> $$
> \begin{aligned}
> & X_{n+1} \mid \mathbf{x} \sim \text{Negative binomial}(r,\ \beta^*) \\
> & r = \alpha + \sum x_i, \quad \beta^* = \frac{\beta}{1 + n\beta}
> \end{aligned}
> $$

Beta-Bernoulli and normal-normal are other [[Conjugate Prior|conjugate pairs]] with predictive distributions in closed form.

> [!example]- What is the probability of two or more claims next year? {Example}
> With the gamma prior above ($\alpha = 2$, $\beta = 0.5$), a driver had 0, 2 and 1 claims in 3 years.
>
> > [!answer]-
> > - The predictive distribution is negative binomial with $r = 2 + 3 = 5$ and $\beta^* = 0.5/(1 + 1.5) = 0.2$.
> > - $P(N = 0) = (1.2)^{-5} = 0.4019$.
> > - $P(N = 1) = 5(0.2)(1.2)^{-6} = 0.3349$.
> > - $P(N \ge 2) = 1 - 0.4019 - 0.3349 = 0.2632$.

## Predictive distribution of unpaid claims

Verrall (2007) calls loss reserving a predictive process: the observed data are used to predict future loss emergence, and the mean of the predictive distribution of future losses is the prediction. Its root mean squared error of prediction is the [[Prediction Error|prediction error]], and prediction variance = process variance + estimation variance. The Exam 7 readings differ in how they obtain the whole distribution:

1. **Verrall (2007).** Bayesian models, simulated by [[Markov Chain Monte Carlo]], give the full predictive distribution of the reserves, and the prediction error is the standard deviation of that distribution. Expert opinion enters through the prior distributions, either on individual development factors or on each accident year's expected ultimate in a stochastic [[Bornhuetter-Ferguson Method|Bornhuetter-Ferguson]] model. Priors with large variances reproduce the [[Chain Ladder Method|chain ladder]], and priors with very small variances reproduce Bornhuetter-Ferguson.
2. **Shapland (2016).** The ODP [[Bootstrap|bootstrap]] resamples residuals to build sample triangles and applies each sample's development factors to give a distribution of point estimates. It then adds process variance by drawing each future incremental value from a gamma distribution with mean $m_{w,d}$ and variance $\phi\, m_{w,d}$. The result reflects both process variance and parameter variance, and some authors call it the full predictive distribution of the cash flows.
3. **Meyers (2019).** A Bayesian MCMC model gives a sample of 10,000 parameter vectors from the posterior distribution. For each one, the loss at development year 10 is simulated (lognormal in his cross classified model), and the simulated outcomes form the predictive distribution, with their mean as the estimate. A model is validated by checking that the percentiles of actual outcomes, over many triangles, are uniformly distributed. On his data the Mack and ODP bootstrap models did not accurately predict the distribution of outcomes.
