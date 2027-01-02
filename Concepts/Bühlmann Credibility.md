---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:53515a51bb1eab302c40a586bef3a670f7416d733c56a4fe92426412bcf401a7
  sources:
    - "Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 7, §§7.1-7.3, eqs. 7.3-7.35, pp.3-35, sha256:96925bcd1a6a8566e3e151f3d115b6f7dd3058d5e11a31c1607b34da53ed5b4c — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S7.pdf"
    - "Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 8, §8.3, pp.31-45, 48-49, sha256:8407bac9845c8175ce2e2dc0f807c31791a98c7649eaf61e31cddad04cfc38c0 — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S8.pdf"
    - "Frees et al., Loss Data Analytics (open text), §§9.3, 9.3.1, 9.5.3, eqs. 9.7-9.8, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html"
    - "Werner & Modlin, Basic Ratemaking, 5th ed. (CAS, 2016), Ch.12 pp.220-221 (PDF pp.232-233), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
    - "CAS Exam MAS-II Content Outline (v06 2026_1_13), pp.2-4: Domain A tasks; Tse Chapters 6.1-6.3, 7.1-7.4, 8.1-8.2, 9.1-9.2, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: ".verify/Concepts/Bühlmann Credibility.md"
---

![[Media/Figures/Bühlmann_Credibility.svg|340]]

**Bühlmann Credibility**, also called **greatest accuracy credibility**, is a [[Credibility|credibility]] method that estimates a risk's hypothetical mean $\mu(\Theta)$ by the linear function of its observations $X_1, \ldots, X_n$ with the smallest expected squared error. The credibility premium is

> $$\text{Credibility Premium} = Z\bar{X} + (1 - Z)\mu$$

- $\bar{X}$ is the mean of the risk's $n$ observations.
- $\mu = E[\mu(\Theta)]$ is the overall mean, the complement of credibility.

With $n$ observations the credibility is

> $$Z = \frac{n}{n + k}$$

The Bühlmann credibility parameter $k$ is

> $$k = \frac{v}{a} = \frac{\text{EPV}}{\text{VHM}}$$

- $v$ is the [[Expected Value of Process Variance|expected value of the process variance]] (EPV).
- $a$ is the [[Variance of Hypothetical Means|variance of the hypothetical means]] (VHM).

$n$ counts observations of the unit $v$ and $a$ describe. When they describe one year's loss, each year of a policyholder's experience is one observation.

> [!example]- A risk has $v = 400$ and $a = 100$. Three years of observations give $\bar{X} = 50$, and the overall mean is $\mu = 40$. What is the credibility premium? {Example}
> - $k = 400/100 = 4$.
> - $Z = 3/(3 + 4) = 3/7 = 0.4286$.
> - The premium is $\frac{3}{7}(50) + \frac{4}{7}(40) = 21.43 + 22.86 = 44.29$.

> [!idea] The idea
> A risk's experience earns credibility when risks differ from one another and loses it when each risk's results are noisy.

A larger VHM lowers $k$ and raises $Z$, and a larger EPV raises $k$ and lowers $Z$. $Z$ rises toward 1 as $n$ grows but never reaches 1 for any finite $n$, unlike [[Limited Fluctuation Credibility|limited fluctuation credibility]].

## Computing the structural parameters

When the risks fall into types with known probabilities, $\mu$, $v$ and $a$ are found by weighting each type's hypothetical mean $\mu(\theta)$ and process variance $v(\theta)$ by its probability.

> [!example]- What is the Bühlmann estimate of the driver's claims next year? {Example}
> 60% of drivers have Poisson claim counts with mean 0.1 a year and 40% with mean 0.3. A driver has 1 claim in 2 years.
>
> > [!answer]-
> > - For a Poisson risk the hypothetical mean and the process variance both equal its mean.
> > - $\mu = 0.6(0.1) + 0.4(0.3) = 0.18$, and $v = 0.18$.
> > - $a = 0.6(0.1 - 0.18)^2 + 0.4(0.3 - 0.18)^2 = 0.0096$.
> > - $k = 0.18/0.0096 = 18.75$, and $Z = 2/(2 + 18.75) = 0.0964$.
> > - The driver's mean is $\bar{X} = 0.5$, so the estimate is $0.0964(0.5) + 0.9036(0.18) = 0.211$.

## Bühlmann and Bayesian credibility

The Bühlmann premium is the best linear approximation to the [[Bayesian Credibility|Bayesian premium]] $E[\mu(\Theta) \mid X_1, \ldots, X_n]$. The two are equal when the Bayesian premium is itself linear in the observations, as for a Poisson risk with a gamma prior, which is [[Exact Credibility|exact credibility]].

> [!trap] Observations counted in the wrong unit
> If $v$ and $a$ are for one year's aggregate loss, a policyholder with 3 years of experience has $n = 3$, not its number of claims. Count $n$ in the unit the structural parameters describe.
