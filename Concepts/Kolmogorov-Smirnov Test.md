---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:dc964bbd367708d37bbdee679b67e12a1a45e276728cdec695475442f71ef337
  sources:
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.5.16 'Kolmogorov-Smirnov Goodness-of-Fit Test', statistic with (i-1)/N and i/N; continuous distributions only; critical values do not depend on F when it is fully specified, and need simulation when parameters are estimated; 5% critical values 0.294 at N = 20 and 0.04301 at N = 1000 (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:6094dc9f5e9a25d0eabc4689bc5ef04536f24c32d88b0b53ff1b84ba4c20d330 — https://www.itl.nist.gov/div898/handbook/eda/section3/eda35g.htm"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.5.14 'Anderson-Darling Test', statistic; more weight in the tails; critical values depend on the distribution tested (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:22513fff28b5171c7be65e46652efb0cbfe80a12724ca03e60c8c01444408d98 — https://www.itl.nist.gov/div898/handbook/eda/section3/eda35e.htm"
    - "Frees et al., Loss Data Analytics, Ch.4, Table 4.2: K-S as max |F_n - F| with i/n and (i-1)/n; Anderson-Darling puts more weight on the tails, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
    - "SOA Exam C Sample Questions, Question #172(iii) p.111: 1.22, 1.36, 1.48 and 1.63 over sqrt(n) at 0.10, 0.05, 0.025 and 0.01; Question #244(B): estimating the parameters lowers the probability of rejecting, sha256:2e44cec57f895a09b66bd11d32297b3d776d306d4a26b6146c30c1022b9130ed — https://www.soa.org/globalassets/assets/files/edu/edu-exam-c-sample-quest.pdf"
    - "SOA Exam C Sample Solutions (C-09-15), Question #172 p.62; Question #244 p.86, key A, so statement (B) is true, sha256:de58b71716cce5fbbe82cd3b31d1533db67686a86cabe407844ae403534a9a4a — https://www.soa.org/globalassets/assets/files/edu/edu-exam-c-sample-sol.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), reading list, PDF p.6: Tse §13.2, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Kolmogorov-Smirnov Test.md
---

A **Kolmogorov-Smirnov Test** is a [[Hypothesis Testing|hypothesis test]] of whether individual observations come from a hypothesized continuous distribution with cdf $F^*(x)$. Its test statistic, the largest vertical distance between $F^*$ and the [[Empirical Distribution|empirical distribution function]] $F_n$ of the sample, is

> $$D = \max_{x} \left| F_n(x) - F^*(x) \right|$$

- $F_n(x)$ is the proportion of the $n$ observations that are at most $x$.

The empirical distribution function is a step function that jumps by $1/n$ at each observation, so the largest distance is found by comparing $F^*$ with the step just before and just at each observation. Computed this way, the test statistic is

> $$D = \max_{1 \le i \le n} \left\{ F^*(x_{(i)}) - \frac{i - 1}{n},\ \ \frac{i}{n} - F^*(x_{(i)}) \right\}$$

- $x_{(1)} \le \cdots \le x_{(n)}$ are the [[Order Statistics|order statistics]] of the sample.

The test rejects $H_0$ when $D$ exceeds the critical value. For a fully specified $F^*$, the large-sample critical values are $1.22/\sqrt{n}$, $1.36/\sqrt{n}$, $1.48/\sqrt{n}$ and $1.63/\sqrt{n}$ at significance levels 0.10, 0.05, 0.025 and 0.01, the same for every continuous $F^*$.

> [!example]- Does a Kolmogorov-Smirnov test at significance level 0.05 reject an [[Exponential Distribution|exponential distribution]] with mean 400? {Example}
> Eight claims are observed: 45, 110, 180, 260, 390, 520, 800 and 1,350.
>
> > [!answer]-
> > The hypothesized cdf is $F^*(x) = 1 - e^{-x/400}$, compared with the empirical step just before and at each claim:
> >
> > | $x_{(i)}$ | $F^*(x_{(i)})$ | $\frac{i-1}{8}$ | $\frac{i}{8}$ | Larger distance |
> > | --- | --- | --- | --- | --- |
> > | 45 | 0.1064 | 0.000 | 0.125 | 0.1064 |
> > | 110 | 0.2404 | 0.125 | 0.250 | 0.1154 |
> > | 180 | 0.3624 | 0.250 | 0.375 | 0.1124 |
> > | 260 | 0.4780 | 0.375 | 0.500 | 0.1030 |
> > | 390 | 0.6228 | 0.500 | 0.625 | 0.1228 |
> > | 520 | 0.7275 | 0.625 | 0.750 | 0.1025 |
> > | 800 | 0.8647 | 0.750 | 0.875 | 0.1147 |
> > | 1,350 | 0.9658 | 0.875 | 1.000 | 0.0908 |
> >
> > - The largest distance is $D = 0.1228$, at $x = 390$.
> > - The critical value at 0.05 is $1.36/\sqrt{8} = 0.481$.
> > - Because $0.1228 < 0.481$, the test does not reject the exponential distribution with mean 400.

## Estimated parameters

The tabled critical values assume that $F^*$ is fully specified without reference to the data. When its parameters are estimated from the same sample, $F^*$ is fitted closer to $F_n$, so $D$ tends to be smaller, the tabled critical values are too large and the test rejects less often than its stated significance level. Unlike the [[Chi-Square Goodness-of-Fit Test|chi-square goodness-of-fit test]], whose degrees of freedom are reduced by one for each estimated parameter, the Kolmogorov-Smirnov test has no simple adjustment, and its critical values must then be found by simulation.

## Anderson-Darling test

The Anderson-Darling test weights the squared distance between $F_n$ and $F^*$ more heavily in the tails of the distribution. With $u_i = F^*(x_{(i)})$, its test statistic is

> $$A^2 = -n - \frac{1}{n} \sum_{i=1}^{n} (2i - 1)\left[\ln u_i + \ln(1 - u_{n+1-i})\right]$$

Unlike those of $D$, the critical values of $A^2$ depend on the hypothesized distribution.

> [!example]- Four losses, 20, 70, 130 and 260, are tested against an exponential distribution with mean 100. What is the Anderson-Darling statistic? {Example}
> - The values $u_i = 1 - e^{-x_{(i)}/100}$ are 0.1813, 0.5034, 0.7275 and 0.9257.
> - For an exponential distribution, $\ln(1 - u_{5-i}) = -x_{(5-i)}/100$, which gives $-2.6$, $-1.3$, $-0.7$ and $-0.2$.
> - The terms $(2i - 1)\left[\ln u_i + \ln(1 - u_{5-i})\right]$ are $-4.3078$, $-5.9590$, $-5.0909$ and $-1.9402$, which sum to $-17.2979$.
> - The statistic is $A^2 = -4 + \frac{17.2979}{4} = 0.3245$.
