---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:4f1a82fa6058ef4bd6e8e439882c190773038c6efb4adafa6f99a613a9533d43
  sources:
    - "Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018), publisher eBook preview, §1.4.2 items 1-3 and 7, printed pp.9-10 (PDF pp.26-27): sum of squares of n independent N(0,1); mean n, variance 2n; standardized normals (1.4); reproductive property, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf"
    - "CAS Exam MAS-I Tables (version 01/15/2018), 'Lower-tail areas for Chi-square distributions', PDF p.20, read by eye: df 9: 2.70, 19.02; df 19: 7.63, 8.91, 10.12; df 3: 0.35, 7.81, 9.35, 11.34, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random), 'The Chi-Square Distribution', gamma with shape n/2 and scale 2; sum of independent chi-squares adds the degrees of freedom, sha256:f7b0f71fc588c1fe691b9de903b5aa28a70a68b8f4e659aa2adb6ca4abc831b3 — https://www.randomservices.org/random/special/ChiSquare.html"
    - "Siegrist, Random, 'Special Properties of Normal Samples', (n-1)S^2/sigma^2 is chi-square with n-1 d.f.; n(M-mu)^2/sigma^2 = Z^2 is chi-square with 1 d.f., sha256:d9a62017ae3a8488aedac3eceedb15d8b68243ae60894104ab88564ace25ff79 — https://www.randomservices.org/random/sample/Normal.html"
    - "Siegrist, Random, 'Tests in the Normal Model', Tests of the Standard Deviation: V = (n-1)S^2/sigma_0^2, one-sided rejection regions, matching confidence interval for the variance, sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html"
    - "Siegrist, Random, Hypothesis Testing 'Introduction', P-value defined as the smallest significance level for which H0 is rejected, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html"
    - "Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B §B.3.2, PDF pp.6-7, eqs. (B.11)-(B.13): likelihood ratio statistic for nested models = drop in deviance / phi, asymptotically chi-squared on p2 - p1 d.f., sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf"
    - "CAS Exam MAS-I Content Outline 2026, PDF p.6: Hogg, McKean & Craig sections 4.5-4.7 and 8.3 assigned, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Chi-Squared Distribution.md
---

A **Chi-Squared Distribution** with $r$ degrees of freedom, written $\chi^2(r)$, is the distribution of the sum of the squares of $r$ independent standard [[Normal Distribution|normal]] random variables. A chi-squared random variable with $r$ degrees of freedom is

> $$V = Z_1^2 + Z_2^2 + \cdots + Z_r^2$$

- $Z_1, \ldots, Z_r$ are independent standard normal random variables.

Its mean is

> $$E[V] = r$$

and its variance is

> $$\text{Var}(V) = 2r$$

The chi-squared distribution with $r$ degrees of freedom is the [[Gamma|gamma distribution]] with shape $r/2$ and scale 2. A sum of independent chi-squared random variables is chi-squared, with degrees of freedom equal to the sum of their degrees of freedom.

> [!example]- $X_1, \ldots, X_5$ are a random sample from a normal distribution with mean $\mu$ and variance $\sigma^2$. What are the distribution, mean and variance of $\sum_{i=1}^{5}(X_i - \mu)^2/\sigma^2$? {Example}
> - Each $(X_i - \mu)/\sigma$ is standard normal, and the five are independent.
> - The sum of their squares is chi-squared with 5 degrees of freedom.
> - Its mean is 5 and its variance is $2 \times 5 = 10$.

## Sums of squares of a normal sample

For a random sample $X_1, \ldots, X_n$ from a normal distribution, replacing $\mu$ by the [[Sample Mean|sample mean]] $\bar{X}$ costs one degree of freedom, so the [[Sample Variance|sample variance]] $S^2$ satisfies

> $$\frac{(n-1)S^2}{\sigma^2} \sim \chi^2(n-1)$$

The sample mean is normal with variance $\sigma^2/n$, so $n(\bar{X} - \mu)^2/\sigma^2$ is the square of one standard normal random variable and is $\chi^2(1)$.

> [!example]- What is a 95% confidence interval for $\sigma^2$? {Example}
> The logarithms of 10 claim amounts are a random sample from a normal distribution, with sample variance $s^2 = 0.36$.
>
> > [!answer]-
> > - $9S^2/\sigma^2$ is $\chi^2(9)$, and $9s^2 = 3.24$.
> > - In the 9 degrees of freedom row, $P(V \le 2.70) = 0.025$ and $P(V \le 19.02) = 0.975$.
> > - Solving $2.70 \le 3.24/\sigma^2 \le 19.02$ for $\sigma^2$ gives $3.24/19.02 \le \sigma^2 \le 3.24/2.70$.
> > - The 95% [[Confidence Interval|confidence interval]] for $\sigma^2$ is $(0.170, 1.200)$.

## Testing a normal variance

To test $H_0: \sigma^2 = \sigma_0^2$ with a random sample of size $n$ from a normal distribution, the test statistic is

> $$\frac{(n-1)S^2}{\sigma_0^2}$$

- $\sigma_0^2$ is the variance under $H_0$.

Under $H_0$ the statistic is $\chi^2(n-1)$. Against $H_1: \sigma^2 > \sigma_0^2$, $H_0$ is rejected when the statistic exceeds the value that $\chi^2(n-1)$ exceeds with probability $\alpha$. Against $H_1: \sigma^2 < \sigma_0^2$, $H_0$ is rejected when the statistic is below the value that $\chi^2(n-1)$ falls below with probability $\alpha$.

The CAS MAS-I chi-squared table gives lower-tail areas. The entry in column $p$ is the value $c$ with $P(V \le c) = p$, so an upper-tail critical value at level $\alpha$ is read from the column $1 - \alpha$.

> [!example]- What is the smallest significance level at which $H_0: \sigma^2 = 100$ is rejected in favour of $H_1: \sigma^2 < 100$? {Example}
> A random sample of 20 losses from a normal distribution has $s^2 = 45$.
>
> > [!answer]-
> > - The test statistic is $19 \times 45/100 = 8.55$.
> > - In the 19 degrees of freedom row, the lower-tail values are 7.63 at 0.010, 8.91 at 0.025 and 10.12 at 0.050.
> > - The statistic is below 8.91 but not below 7.63.
> > - $H_0$ is rejected at the 2.5% level but not at the 1% level.

## Likelihood ratio tests

For nested models, the [[Likelihood Ratio Test|likelihood ratio statistic]] is twice the difference between the maximized log-likelihoods of the larger and the smaller model. In large samples, under the hypothesis that the smaller model is adequate,

> $$2\bigl(l(\hat{\theta}_{\text{larger}}) - l(\hat{\theta}_{\text{smaller}})\bigr) \sim \chi^2(q)$$

- $q$ is the number of parameters the larger model adds.

For a [[Generalized Linear Model|GLM]], the statistic is the drop in [[Deviance|deviance]], divided by the [[Dispersion Parameter|dispersion parameter]] $\phi$ when $\phi$ is not 1. When the [[p-Value|p-value]] is below the significance level, the smaller model is rejected and the added variables are statistically significant.

> [!example]- Is the variable significant at the 5% level, and between which values does the p-value lie? {Example}
> A claim frequency GLM has maximized log-likelihood $-1{,}250.6$. Adding a rating variable with 4 levels raises it to $-1{,}245.9$.
>
> > [!answer]-
> > - The 4 levels add $q = 3$ parameters.
> > - The statistic is $2\bigl(-1{,}245.9 - (-1{,}250.6)\bigr) = 9.4$.
> > - In the 3 degrees of freedom row, the values are 7.81 at 0.950, 9.35 at 0.975 and 11.34 at 0.990.
> > - The statistic exceeds 7.81, so the variable is significant at the 5% level.
> > - The statistic is between 9.35 and 11.34, so the p-value is between 0.01 and 0.025.

> [!trap] Reading the lower-tail table for an upper-tail test
> The CAS table's column 0.050 holds the value $\chi^2(r)$ falls below with probability 0.05. An upper-tail test at the 5% level uses the column 0.950. With 3 degrees of freedom the critical value is 7.81, not 0.35.
