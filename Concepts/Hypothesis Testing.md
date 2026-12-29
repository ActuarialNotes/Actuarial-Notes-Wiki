---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:ca9e778ede95fabc48d9ea3dcf15deb394f9d5760ebfb014dc6005cd8cedb635
  sources:
    - "Siegrist, Random (randomservices.org), ch.8 Hypothesis Testing §1 Introduction, critical region, simple and composite hypotheses, two error types and table, significance level, power, tests of a parameter named for the alternative, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html"
    - "Siegrist, Random (randomservices.org), ch.8 Hypothesis Testing §2 Tests in the Normal Model, Z = (M - mu0)/(sigma/sqrt n) standard normal and T = (M - mu0)/(S/sqrt n) Student t with n - 1 degrees of freedom under H0; rejection rules for the three alternatives, sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; MAS-I reading), §13.1 'A Quick Review of Hypothesis Testing', Table 13.1, power, 'failing to reject' rather than 'accepting' H0, printed pp.555-560 (PDF pp.561-566), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "CAS Exam MAS-I Tables, normal table, PDF p.3: Pr(Z < 1.645) = 0.950, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain B tasks 3 and 4, PDF p.4, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "NIST/SEMATECH e-Handbook §7.3.1.1 Analysis of paired observations, t = dbar/(s_d/sqrt N), N - 1 degrees of freedom, sha256:028965d5a8a57e0217f47176978a1e0e5c9eda2471eb6fa5ccdb0e672e74c6fb — https://itl.nist.gov/div898/handbook/prc/section3/prc311.htm"
    - "OpenStax Introductory Statistics 2e §10.7 Matched or Paired Samples (LibreTexts), differences are the data; normal differences; n is the number of pairs, sha256:9b52d3a41bea5c1273858bff1dca16a8573104969541247514690635d49db57b — https://stats.libretexts.org/Bookshelves/Introductory_Statistics/Introductory_Statistics_2e_(OpenStax)/10%3A_Hypothesis_Testing_with_Two_Samples/10.07%3A_Matched_or_Paired_Samples"
    - "NIST/SEMATECH e-Handbook §1.3.6.7.2 Critical Values of the Student t Distribution, 0.95 column: 2.015 at 5 df, 1.753 at 15 df; 0.99 column: 2.602 at 15 df, sha256:4dcb54ccbae3e302654b45a781df2edb0e837c8a15a6315f1cf26c12022d787b — https://www.itl.nist.gov/div898/handbook/eda/section3/eda3672.htm"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Hypothesis Testing.md
---

![[Media/Figures/Hypothesis_Testing.svg|340]]

**Hypothesis Testing** is the use of a [[Random Sample|random sample]] to decide between two hypotheses about the distribution the sample was drawn from: the null hypothesis $H_0$ and the alternative hypothesis $H_1$. A test rejects $H_0$ when the sample falls in a critical region $C$, a set of possible samples chosen before the data are seen.

The four outcomes of a test are:

|  | $H_0$ is true | $H_1$ is true |
| --- | --- | --- |
| **Reject $H_0$** | [[Type I Error]] | Correct decision |
| **Do not reject $H_0$** | Correct decision | [[Type II Error]] |

The significance level of the test is the probability of a Type I error:

> $$\alpha = P(\mathbf{X} \in C \mid H_0)$$

- $\mathbf{X} = (X_1, \ldots, X_n)$ is the sample.

The probability of a Type II error is $\beta$. The [[Power of a Test|power]] of the test, $1 - \beta$, is the probability that the test rejects $H_0$ when $H_1$ is true.

> [!example]- Which error occurred? {Example}
> An actuary tests $H_0$: the current rates are adequate. The test rejects $H_0$ and rates are increased. Later analysis shows that the rates were adequate.
>
> > [!answer]-
> > - $H_0$ was true, because the rates were adequate.
> > - The test rejected $H_0$, so the error is a Type I error.
> > - Its probability before the data were seen was the significance level $\alpha$.

## Simple and composite hypotheses

A hypothesis is **simple** if it specifies the distribution completely, and **composite** otherwise. For a parameter $\theta$ with null hypothesis $H_0: \theta = \theta_0$, the alternative hypothesis decides which tail of the test statistic's distribution forms the critical region:

| Alternative | Written | Critical region |
| --- | --- | --- |
| One-sided, upper | $H_1: \theta > \theta_0$ | Upper tail |
| One-sided, lower | $H_1: \theta < \theta_0$ | Lower tail |
| Two-sided | $H_1: \theta \ne \theta_0$ | Both tails |

## Test for a mean with known variance

For a random sample from a [[Normal Distribution|normal distribution]] with known standard deviation $\sigma$, the test statistic for $H_0: \mu = \mu_0$ is

> $$Z = \frac{\bar{X} - \mu_0}{\sigma / \sqrt{n}}$$

- $\bar{X}$ is the [[Sample Mean|sample mean]].
- $\mu_0$ is the mean under $H_0$.

Under $H_0$, $Z$ has the standard normal distribution. Against $H_1: \mu > \mu_0$, the test rejects $H_0$ when $Z \ge z_\alpha$, the upper $\alpha$ point of the standard normal distribution and the [[Critical Value|critical value]] of the test.

> [!example]- Does a test of $H_0: \mu = 5{,}000$ against $H_1: \mu > 5{,}000$ at significance level 0.05 reject $H_0$? {Example}
> Claim sizes are normal with standard deviation 800. A sample of 100 claims has mean 5,200.
>
> > [!answer]-
> > - The test statistic is $Z = \frac{5{,}200 - 5{,}000}{800 / \sqrt{100}} = \frac{200}{80} = 2.50$.
> > - The critical value of an upper-tailed test at 0.05 is $z_{0.05} = 1.645$.
> > - Because $2.50 > 1.645$, the test rejects $H_0$.

## Test for a mean with unknown variance

When $\sigma$ is unknown, it is replaced by the sample standard deviation $S$, and the test statistic for $H_0: \mu = \mu_0$ is

> $$T = \frac{\bar{X} - \mu_0}{S / \sqrt{n}}$$

- $S^2$ is the [[Sample Variance|sample variance]], with divisor $n - 1$.

Under $H_0$, $T$ has a [[Student's t-Distribution|$t$ distribution]] with $n - 1$ degrees of freedom.

> [!example]- Does a test of $H_0: \mu = 5{,}000$ against $H_1: \mu > 5{,}000$ reject $H_0$ at significance level 0.05, and at 0.01? {Example}
> Claim severities are normal. A sample of 16 claims has mean 5,400 and sample standard deviation 800.
>
> > [!answer]-
> > - The test statistic is $T = \frac{5{,}400 - 5{,}000}{800 / \sqrt{16}} = \frac{400}{200} = 2.00$, with $16 - 1 = 15$ degrees of freedom.
> > - At 0.05 the critical value is $t_{0.05,15} = 1.753$. Because $2.00 > 1.753$, the test rejects $H_0$.
> > - At 0.01 the critical value is $t_{0.01,15} = 2.602$. Because $2.00 < 2.602$, the test does not reject $H_0$.

## Test for paired observations

When the observations come in dependent pairs, such as the same unit measured twice, the test uses the $n$ within-pair differences $d_i$ as one sample. The test statistic for $H_0: \mu_d = 0$ is

> $$T = \frac{\bar{d}}{s_d / \sqrt{n}}$$

- $\bar{d}$ and $s_d$ are the mean and the sample standard deviation of the differences.
- $\mu_d$ is the mean difference.
- $n$ is the number of pairs, not the number of observations.

Under $H_0$, and with normal differences, $T$ has a $t$ distribution with $n - 1$ degrees of freedom.

> [!example]- At significance level 0.05, are Shop A's estimates higher on average? {Example}
> Two body shops each estimate the repair cost of the same six vehicles. Shop A's estimate minus Shop B's, in hundreds, is $3$, $1$, $4$, $-2$, $2$ and $4$.
>
> > [!answer]-
> > - The estimates are paired by vehicle, so the six differences are one sample, with $\bar{d} = 12/6 = 2$.
> > - The sample variance of the differences is $s_d^2 = \frac{1 + 1 + 4 + 16 + 0 + 4}{5} = 5.2$, so $s_d = 2.280$.
> > - The test statistic is $T = \frac{2}{2.280 / \sqrt{6}} = 2.148$, with 5 degrees of freedom.
> > - The alternative $H_1: \mu_d > 0$ is upper-tailed, and $t_{0.05,5} = 2.015$.
> > - Because $2.148 > 2.015$, the test rejects $H_0$. Shop A's estimates are higher on average.

> [!trap] Treating "do not reject" as "accept"
> A test that does not reject $H_0$ has not shown that $H_0$ is true. With low power, a false $H_0$ is often not rejected, so the conclusion is only that the data are consistent with $H_0$.
