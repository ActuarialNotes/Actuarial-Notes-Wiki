---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:086b6612e635d8b47db499c8600f43e1018788b0bae0c07ba22966ab5f534b46
  sources:
    - "Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 9, §§9.1-9.3, eqs. 9.2-9.48, pp.3-28, sha256:40eebe6032ec3d5f4d4c77655f66bec52ee819ef3b80d3e382abe4db101985a4 — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S9.pdf"
    - "Frees et al., Loss Data Analytics (open text), §§9.6.2-9.6.3, eqs. 9.11-9.12, Examples 9.6.1-9.6.5, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html"
    - "CAS Exam MAS-II Content Outline (v06 2026_1_13), pp.2-4: Domain A tasks; Tse Chapters 6.1-6.3, 7.1-7.4, 8.1-8.2, 9.1-9.2, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Empirical Bayes Credibility.md
---

![[Media/Figures/Empirical_Bayes_Credibility.svg|340]]

**Empirical Bayes Credibility** is the estimation of the structural parameters $\mu$, $v$ and $a$ of a [[Bühlmann Credibility|Bühlmann]] or [[Bühlmann-Straub Credibility|Bühlmann-Straub]] model from the observed experience itself. With $r$ risks each observed for $n$ periods with equal exposure, risk $i$ has observations $X_{ij}$ and mean $\bar{X}_i$, and the overall mean is estimated by the average of the risk means, $\hat{\mu} = \bar{X}$. The EPV estimate is

> $$\hat{v} = \frac{1}{r(n - 1)}\sum_{i=1}^{r}\sum_{j=1}^{n}\left(X_{ij} - \bar{X}_i\right)^2$$

and the VHM estimate is

> $$
> \begin{aligned}
> & \hat{a} = \frac{1}{r - 1}\sum_{i=1}^{r}\left(\bar{X}_i - \bar{X}\right)^2 - \frac{\hat{v}}{n} \\
> & \text{for } n \text{ periods per risk, equal exposures}
> \end{aligned}
> $$

$\hat{v}$ is the average of the risks' sample variances. $\hat{a}$ is the sample variance of the risk means, corrected by $\hat{v}/n$ for the process variance those means contain. This nonparametric method makes no assumption about the distribution of the observations.

> [!example]- Risk 1 reports 4 and 6 claims in two years, and risk 2 reports 10 and 12. What is the credibility estimate for risk 1? {Example}
> - $\bar{X}_1 = 5$, $\bar{X}_2 = 11$ and $\bar{X} = 8$.
> - $\hat{v} = (1 + 1 + 1 + 1)/(2 \times 1) = 2$.
> - $\hat{a} = \big((5 - 8)^2 + (11 - 8)^2\big)/1 - 2/2 = 17$.
> - $\hat{k} = 2/17 = 0.118$, and $Z = 2/(2 + 0.118) = 0.944$.
> - Risk 1's estimate is $0.944(5) + 0.056(8) = 5.17$.

## Semiparametric estimation

Assuming a family for the observations given $\Theta$ shortens one estimate. For Poisson claim counts the process variance equals the hypothetical mean, so $\hat{v} = \hat{\mu} = \bar{X}$. With one period per risk, the VHM estimate is

> $$
> \begin{aligned}
> & \hat{a} = S^2 - \bar{X} \\
> & \text{for Poisson counts, one period per risk}
> \end{aligned}
> $$

- $S^2$ is the sample variance of the risks' claim counts, with divisor $r - 1$.

> [!example]- What is the credibility estimate for a policyholder with 3 claims? {Example}
> 100 policyholders have 0, 1, 2 and 3 claims in one year in the numbers 50, 30, 15 and 5.
>
> > [!answer]-
> > - $\bar{X} = (30 + 30 + 15)/100 = 0.75$, so $\hat{v} = 0.75$.
> > - $S^2 = 78.75/99 = 0.7955$, so $\hat{a} = 0.7955 - 0.75 = 0.0455$.
> > - $\hat{k} = 0.75/0.0455 = 16.5$, and $Z = 1/(1 + 16.5) = 0.0571$.
> > - The estimate is $0.0571(3) + 0.9429(0.75) = 0.879$.

With unequal exposures the same idea carries over with exposure weights, as in [[Bühlmann-Straub Credibility#Estimating the structural parameters|Bühlmann-Straub's estimators]].

> [!trap] A negative VHM estimate
> When the risk means differ no more than the process variance explains, $\hat{a}$ comes out negative. It is then set to 0, which gives $Z = 0$ and puts all the weight on the overall mean.
