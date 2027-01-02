---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e3475bd78a56631a73221bc5598a0c32d12b867f69ca519adb6c8e4227b9c91c
  sources:
    - "Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 8, §8.2, eqs. 8.19-8.24, Table A.3, pp.24-30; §8.3, Examples 8.7-8.9, pp.31-45, sha256:8407bac9845c8175ce2e2dc0f807c31791a98c7649eaf61e31cddad04cfc38c0 — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S8.pdf"
    - "Frees et al., Loss Data Analytics (open text), §4.4.4, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
    - "Frees et al., Loss Data Analytics (open text), §16.3.2, sha256:66a757e0d3dfdac6e4196cd9458ad437bb4ea690dca28797e4c1fe403c5f9e92 — https://openacttexts.github.io/Loss-Data-Analytics/CAppB.html"
    - "Frees et al., Loss Data Analytics (open text), §§9.5.1-9.5.3, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html"
    - "Gelman et al., Bayesian Data Analysis, 3rd ed. (author-hosted edition), §2.5, eqs. 2.9-2.12, pp.39-42 (PDF pp.49-52), sha256:246f7d34daad4971d40fa247f1045bf3fce4f912dcea9b4267b161ee7a70b306 — https://sites.stat.columbia.edu/gelman/book/BDA3.pdf"
    - "CAS Exam MAS-I Tables, Inverse gamma, A.3.2.2, PDF p.12, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
    - "CAS Exam MAS-II Content Outline (v06 2026_1_13), pp.2-4: Domain A tasks; Tse Chapters 6.1-6.3, 7.1-7.4, 8.1-8.2, 9.1-9.2, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Conjugate Prior.md
---

![[Media/Figures/Conjugate_Prior.svg|340]]

A **Conjugate Prior** is a prior distribution for a risk parameter that, combined with a given likelihood, produces a [[Posterior Distribution|posterior distribution]] in the *same* family. Updating then reduces to arithmetic on the parameters, which is what makes [[Bayesian Credibility|Bayesian credibility]] computable by hand. The pairs to know, with $n$ observations $x_1, \ldots, x_n$:

| Likelihood | Prior | Posterior | Credibility $k$ |
| :--- | :--- | :--- | :--- |
| Poisson$(\lambda)$ | Gamma$(\alpha, \beta)$, scale $\beta$ | Gamma$\left(\alpha + \sum x_i,\; \frac{\beta}{1 + n\beta}\right)$ | $1/\beta$ |
| Bernoulli / Binomial | Beta$(a, b)$ | Beta$\left(a + \sum x_i,\; b + n - \sum x_i\right)$ | $a + b$ |
| Normal$(\theta, \sigma^2)$ | Normal$(\mu, \tau^2)$ | Normal, precision-weighted | $\sigma^2/\tau^2$ |
| Exponential, mean $\theta$ | Inverse gamma$(\alpha, \beta)$ | Inverse gamma$(\alpha + n,\; \beta + \sum x_i)$ | $\alpha - 1$ |
| Geometric$(q)$ | Beta$(a, b)$ | Beta$\left(a + n,\; b + \sum x_i\right)$ | $a - 1$ |

For the binomial, $n$ counts the Bernoulli trials.

> [!idea] The idea
> For every pair in the table, the posterior mean of the expected observation is linear in $\bar{x}$, so the [[Bühlmann Credibility|Bühlmann]] and Bayesian estimates of it are identical, not merely close.

The prior's parameters act like observations already seen. A gamma prior with shape $\alpha$ and scale $\beta$ behaves like $1/\beta$ exposures with $\alpha$ claims. Outside a conjugate pair the posterior generally has no closed form, and the Bühlmann estimate is a linear approximation to the Bayesian premium.

## Poisson likelihood with a gamma prior

For Poisson counts with mean $\lambda$, and a gamma prior with shape $\alpha$ and scale $\beta$, the posterior distribution of $\lambda$ is

> $$\lambda \mid \mathbf{x} \sim \text{Gamma}\left(\alpha + \sum x_i,\ \frac{\beta}{1 + n\beta}\right)$$

and its posterior mean is

> $$E[\lambda \mid \mathbf{x}] = \left(\alpha + \sum x_i\right)\frac{\beta}{1 + n\beta}$$

It equals $Z\bar{x} + (1 - Z)\alpha\beta$ with $Z = n/(n + 1/\beta)$.

> [!example]- What is the Bayesian estimate of next year's frequency? {Example}
> A driver's annual claim count is Poisson, and its mean has a gamma prior with $\alpha = 2$ and $\beta = 0.10$. Over 3 years the driver reports 1 claim.
>
> > [!answer]-
> > - The posterior is gamma with shape $2 + 1 = 3$ and scale $0.10/(1 + 0.3) = 0.0769$.
> > - The posterior mean is $3 \times 0.0769 = 0.2308$.
> > - As a check, $k = 1/0.10 = 10$ and $Z = 3/13 = 0.2308$, so $0.2308\left(\tfrac{1}{3}\right) + 0.7692(0.20) = 0.2308$.

## Binomial likelihood with a beta prior

For $n$ Bernoulli trials with $x$ successes, and a beta prior with parameters $a$ and $b$, the posterior distribution is

> $$q \mid x \sim \text{Beta}(a + x,\ b + n - x)$$

with mean

> $$E[q \mid x] = \frac{a + x}{a + b + n}$$

- $q$ is the success probability.

It equals $Z\bar{x} + (1 - Z)\frac{a}{a + b}$ with $Z = n/(n + a + b)$.

> [!example]- A claim probability $q$ has a Beta$(1, 9)$ prior. In 20 policy years there are 4 claims. What is the posterior mean of $q$? {Example}
> - The posterior is Beta$(5, 25)$: the 4 claims are added to $a$, and the 16 claim-free years to $b$.
> - Its mean is $5/30 = 0.1667$.
> - In credibility form, $Z = 20/30$, so $\tfrac{2}{3}(0.2) + \tfrac{1}{3}(0.1) = 0.1667$.

## Normal likelihood with a normal prior

For normal observations with mean $\theta$ and known variance $\sigma^2$, and a normal prior with mean $\mu$ and variance $\tau^2$, the posterior is normal with mean

> $$
> \begin{aligned}
> & E[\theta \mid \mathbf{x}] = Z\bar{x} + (1 - Z)\mu \\
> & \text{where } Z = \frac{n}{n + \sigma^2/\tau^2}
> \end{aligned}
> $$

- $Z$ is the Bühlmann credibility of the $n$ observations.

The posterior variance is

> $$\text{Var}(\theta \mid \mathbf{x}) = \left(\frac{1}{\tau^2} + \frac{n}{\sigma^2}\right)^{-1}$$

The precisions of the prior and the data add.

> [!example]- What is the posterior distribution of the mean? {Example}
> Observations are normal with variance 100, and their mean has a normal prior with mean 50 and variance 25. Four observations average 60.
>
> > [!answer]-
> > - $k = 100/25 = 4$, so $Z = 4/(4 + 4) = 0.5$.
> > - The posterior mean is $0.5(60) + 0.5(50) = 55$.
> > - The posterior variance is $1/(1/25 + 4/100) = 12.5$.

## Exponential likelihood with an inverse gamma prior

For exponential claim sizes with mean $\theta$, and an inverse gamma prior with parameters $\alpha$ and $\beta$, the posterior distribution is

> $$\theta \mid \mathbf{x} \sim \text{Inverse gamma}\left(\alpha + n,\ \beta + \sum x_i\right)$$

with mean

> $$E[\theta \mid \mathbf{x}] = \frac{\beta + \sum x_i}{\alpha + n - 1}$$

The prior mean is $\beta/(\alpha - 1)$.

> [!example]- What is the Bayesian estimate of its mean claim size? {Example}
> Claim sizes are exponential with mean $\theta$, and $\theta$ is inverse gamma with $\alpha = 4$ and $\beta = 3{,}000$. A risk has 2 claims totalling 2,500.
>
> > [!answer]-
> > - The prior mean is $3{,}000/3 = 1{,}000$.
> > - The posterior mean is $(3{,}000 + 2{,}500)/(4 + 2 - 1) = 1{,}100$.
> > - In credibility form, $k = 3$ and $Z = 2/5$, so $0.4(1{,}250) + 0.6(1{,}000) = 1{,}100$.

The same model can be written with the exponential rate $\lambda = 1/\theta$. A gamma prior for $\lambda$ with shape $\alpha$ and scale $\beta$, where this $\beta$ is the reciprocal of the inverse gamma's, gives the posterior distribution

> $$
> \begin{aligned}
> & \lambda \mid \mathbf{x} \sim \text{Gamma}\left(\alpha + n,\ \frac{\beta}{1 + \beta\sum x_i}\right) \\
> & \text{for a Gamma}(\alpha,\ \text{scale } \beta) \text{ prior on the rate } \lambda
> \end{aligned}
> $$

## Geometric likelihood with a beta prior

For $n$ geometric counts with probability function $q(1 - q)^x$, $x = 0, 1, 2, \ldots$, and a beta prior for $q$ with parameters $a$ and $b$, the posterior distribution is

> $$
> \begin{aligned}
> & q \mid \mathbf{x} \sim \text{Beta}\left(a + n,\ b + \sum x_i\right) \\
> & \text{for } p(x) = q(1 - q)^x, \quad x = 0, 1, 2, \ldots
> \end{aligned}
> $$

Given $q$, the mean count is $(1 - q)/q$. Its posterior mean is

> $$E\left[\frac{1 - q}{q} \,\middle|\, \mathbf{x}\right] = \frac{b + \sum x_i}{a + n - 1}$$

- $a > 1$, so that the prior mean $b/(a - 1)$ is finite.

It equals $Z\bar{x} + (1 - Z)\frac{b}{a - 1}$ with $Z = n/(n + a - 1)$.

> [!example]- What is the posterior mean count for this policyholder? {Example}
> A geometric claim count has a beta prior for $q$ with $a = 4$ and $b = 2$. A policyholder has 1, 0 and 2 claims in three years.
>
> > [!answer]-
> > - The posterior is Beta$(4 + 3, 2 + 3)$, which is Beta$(7, 5)$.
> > - The posterior mean count is $5/(7 - 1) = 0.8333$.
> > - With credibility, $Z = 3/(3 + 3) = 0.5$ and the prior mean is $2/3$, so the estimate is $0.5(1) + 0.5(0.6667) = 0.8333$.
