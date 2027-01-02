---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:656997366f4ea7fe3c3497e136b21b580e73922988cf6db8db4cb66798771476
  sources:
    - "James et al., An Introduction to Statistical Learning, 2nd ed., §3.1.2 Eq. 3.14 (PDF p.77), §4.3.2 Table 4.1 z-statistic (PDF p.146), Table 4.11 Poisson regression (PDF p.178), §13.1 (PDF pp.563-566), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Introduction, P-value as the smallest significance level that rejects H0, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html"
    - "Tests in the Normal Model, P-value 2[1 - Φ(|Z|)] for the two-sided test; Z and t are symmetric about 0, sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html"
    - "Balakrishnan, §22.1 p-values, sha256:0770209dedee94e5af6d737ea4c6beb4f85386be3fa29e3d7d0c8335e56c56e5 — https://www.stat.cmu.edu/~siva/teaching/705/lec22.pdf"
    - "7.1.3.1. Critical values and p values, §7.1.3.1, critical values and p values, sha256:2bb4dff3ffa07c6d8fc15cd4e9b5b719024642303385d7b5baaabfd61e8f2e1c — https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm"
    - "Goldburd et al., GLMs for Insurance Rating, CAS Monograph 5, 2nd ed., §2.3.2-2.4.1 (PDF pp.19-20), §5.3 (PDF p.57), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "CAS Exam MAS-I Tables, normal table p.3, t table p.16, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/p-Value.md
---

![[Media/Figures/p-Value.svg|340]]

A **p-Value** is the probability, computed under the null hypothesis $H_0$, that the test statistic of a [[Hypothesis Testing|hypothesis test]] is at least as extreme as the value observed, in the direction of the alternative hypothesis $H_1$. For an upper-tailed test with test statistic $W$ and observed value $w$, the p-value is

> $$p = P(W \ge w \mid H_0)$$

The p-value is the smallest significance level at which $H_0$ would be rejected. A test at significance level $\alpha$ rejects $H_0$ when $p \le \alpha$, which is exactly when $w$ is beyond the [[Critical Value|critical value]].

> [!example]- What is the p-value, and does the test reject $H_0$ at significance level 0.05, and at 0.01? {Example}
> A $z$ test of $H_0: \mu = 5{,}000$ against $H_1: \mu > 5{,}000$ gives $z = 2.50$.
>
> > [!answer]-
> > - The alternative is upper-tailed, so the p-value is $P(Z \ge 2.50) = 0.0062$.
> > - Because $0.0062 < 0.05$ and $0.0062 < 0.01$, the test rejects $H_0$ at both levels.

## p-value of a two-sided test

For a two-sided alternative and a test statistic whose distribution under $H_0$ is symmetric about 0, such as $Z$ or $T$, the p-value counts both tails:

> $$
> \begin{aligned}
> & p = 2P(W \ge |w| \mid H_0) \\
> & \text{for } W \text{ symmetric about 0 under } H_0
> \end{aligned}
> $$

The one-sided p-value is half the two-sided p-value when $w$ lies on the side that $H_1$ points to. When a table gives only some percentiles, the p-value is bracketed by the tail areas of the two percentiles on either side of $|w|$.

> [!example]- A $t$ test with 12 degrees of freedom gives $t = 2.30$, and the alternative hypothesis is two-sided. Between which values does the p-value lie? {Example}
> - The table gives $t_{0.025,12} = 2.179$ and $t_{0.01,12} = 2.681$.
> - Because $2.179 < 2.30 < 2.681$, the upper tail beyond 2.30 is between 0.01 and 0.025.
> - The two-sided p-value is twice the upper tail, so it is between 0.02 and 0.05.
> - The test rejects $H_0$ at significance level 0.05 but not at 0.02.

## p-value of a regression coefficient

In the output of a [[Linear Regression|linear regression]] or a [[Generalized Linear Model|generalized linear model]], the test statistic for a coefficient $\beta_j$ is

> $$z = \frac{\hat{\beta}_j}{\text{SE}(\hat{\beta}_j)}$$

- $\text{SE}(\hat{\beta}_j)$ is the standard error of the estimate $\hat{\beta}_j$.

In a linear regression with $p$ predictors this ratio is a $t$ statistic, with $n - p - 1$ degrees of freedom. For a Poisson or logistic regression, the standard normal distribution applies in large samples.

The p-value beside it tests $H_0: \beta_j = 0$, given the other terms in the model. It does not test any other value, such as $\beta_j = 1$. The predictor is significant at level $\alpha$ when this p-value is less than $\alpha$. A coefficient that is not significant for a numeric predictor shows only that there is no significant linear trend in that predictor on the scale of the linear predictor. It does not show that the predictor has no predictive value.

> [!example]- A Poisson GLM gives a territory coefficient $\hat{\beta} = 0.184$ with standard error 0.101. What is the two-sided p-value, and is the coefficient significant at 0.05? {Example}
> - The test statistic is $z = \frac{0.184}{0.101} = 1.82$.
> - The two-sided p-value is $2P(Z \ge 1.82) = 0.069$.
> - Because $0.069 > 0.05$, the coefficient is not significant at 0.05.

> [!trap] Reading the p-value as the probability that $H_0$ is true
> The p-value is a probability about the data, computed assuming $H_0$ is true. A p-value of 0.03 does not mean that $H_0$ has probability 0.03 of being true.
