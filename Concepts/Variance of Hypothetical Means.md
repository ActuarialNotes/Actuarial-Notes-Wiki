---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:c458b937e6be687820b579d5b9ae9cd47877935e5f00b3e7240ef02b0771ef0e
  sources:
    - "Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 7, §7.2, eqs. 7.3-7.11, pp.8-22, sha256:96925bcd1a6a8566e3e151f3d115b6f7dd3058d5e11a31c1607b34da53ed5b4c — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S7.pdf"
    - "Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 8, §8.3, Example 8.7, pp.31-34, sha256:8407bac9845c8175ce2e2dc0f807c31791a98c7649eaf61e31cddad04cfc38c0 — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S8.pdf"
    - "Frees et al., Loss Data Analytics (open text), §§9.3.1, 9.5.1, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html"
    - "CAS Exam MAS-II Content Outline (v06 2026_1_13), pp.2-4: Domain A tasks; Tse Chapters 6.1-6.3, 7.1-7.4, 8.1-8.2, 9.1-9.2, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Variance of Hypothetical Means.md
---

![[Media/Figures/Variance_of_Hypothetical_Means.svg|340]]

The **Variance of Hypothetical Means** (VHM), written $a$, is the variance, across the risks in a portfolio, of each risk's expected outcome. With risk parameter $\Theta$, it is

> $$a = \text{Var}\big(\mu(\Theta)\big)$$

- $\mu(\theta) = E[X \mid \Theta = \theta]$ is the hypothetical mean, the long-run mean of a risk with parameter $\theta$.

The overall mean is $\mu = E[\mu(\Theta)]$. The VHM measures how much the true risk levels differ from one another. With the [[Expected Value of Process Variance|expected value of the process variance]] $v$, it gives the [[Bühlmann Credibility|Bühlmann]] parameter $k = v/a$ and the credibility $Z = n/(n + k)$. A larger VHM lowers $k$ and raises $Z$, so experience rating is most useful in a heterogeneous class. When $a = 0$ every risk has the same mean, and $Z = 0$ for any $n$.

> [!example]- Half the drivers have Poisson claim counts with mean 0.10, and half with mean 0.40. What is the VHM? {Example}
> - The hypothetical means are 0.10 and 0.40, so $\mu = 0.25$.
> - $a = 0.5(0.10 - 0.25)^2 + 0.5(0.40 - 0.25)^2 = 0.0225$.
> - With $v = 0.25$, $k = 0.25/0.0225 = 11.1$.

## Poisson claim counts with a gamma mean

When claim counts are Poisson with mean $\Lambda$, and $\Lambda$ has a gamma distribution with shape $\alpha$ and scale $\beta$, the hypothetical mean and process variance are both $\Lambda$, so

> $$k = \frac{v}{a} = \frac{\alpha\beta}{\alpha\beta^2} = \frac{1}{\beta}$$

The shape $\alpha$ cancels, so $Z = n/(n + 1/\beta)$ does not depend on it. Written with its rate $1/\beta$, the gamma's mean is $\alpha$ divided by the rate and its variance $\alpha$ divided by the rate squared, and $k$ is the rate.

> [!example]- Claim counts are Poisson with mean $\Lambda$, where $\Lambda$ is gamma with $\alpha = 4$ and $\beta = 0.05$. What are $\mu$, $v$, $a$ and $k$? {Example}
> - $\mu = v = E[\Lambda] = 4(0.05) = 0.20$.
> - $a = \text{Var}(\Lambda) = 4(0.05)^2 = 0.01$.
> - $k = 0.20/0.01 = 20 = 1/\beta$.
