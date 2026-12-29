---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:10edf1f28392c46035fb06e16fc9be3806ca0ad7fbf9f134a16d11e87ecfd420
  sources:
    - "NIST/SEMATECH e-Handbook §7.4.7 multiple comparisons: procedures after the ANOVA F test; repeated pairwise tests do not hold the overall level, sha256:6f38716a174792e2408d854f75eefadb292978ed3782fd08aeda1885e4f5fc08 — https://www.itl.nist.gov/div898/handbook/prc/section4/prc47.htm"
    - "NIST/SEMATECH e-Handbook §7.4.7.1 Tukey's method: studentized range q = w/s; limits ± (1/√2) q σ̂ √(2/n); coefficient exactly 1 − α for equal sizes, sha256:205097389cacdb72fba9a89ac81f6a288b0fda4a1d3730384de3276b116aacc2 — https://www.itl.nist.gov/div898/handbook/prc/section4/prc471.htm"
    - "NIST/SEMATECH e-Handbook §7.4.7.2 Scheffé's method: contrasts, s² = σ̂² Σc²/n, multiplier √((r−1)F), coefficient exactly 1 − α for all contrasts, sha256:711d81d82cf8eb1b874a9ef2a895b1eea1770c26cd92cc03f402500ddc94b3a5 — https://www.itl.nist.gov/div898/handbook/prc/section4/prc472.htm"
    - "NIST/SEMATECH e-Handbook §7.4.7.3 Bonferroni's method: Bonferroni inequality, t at 1 − α/(2g); equal or unequal sizes; Scheffé always wider than Bonferroni 'unless the number of desired contrasts is at least twice the number of factors', sha256:3f81e0be1435df84e2f475ebcc265da7794259b4ca34b656a2e54a47d3bc5c6e — https://www.itl.nist.gov/div898/handbook/prc/section4/prc473.htm"
    - "Penn State STAT 502, Lesson 2: independent tests give 1 − 0.95⁶ = 0.2649; Tukey, Bonferroni and Scheffé all use multiplier × SE; Tukey narrowest for pairwise comparisons only; Scheffé the most conservative; contrast standard error, sha256:12731ead91378b779ed124062bce47906e5f435cec5623f63c165919d83d0573 — https://online.stat.psu.edu/stat502/Lesson02.html"
    - "Penn State STAT 503, Lesson 3 §3.3: if the F test rejects at α, at least one contrast is rejected by Scheffé; Fisher's LSD (ordinary t tests after the F test) does not control the family error rate; Bonferroni uses α/g, sha256:cd638de5b8ff1dfbb3d2f0d5388a0902f1c340d93f7adac3fef0279b26f98a52 — https://online.stat.psu.edu/stat503/Lesson03.html"
    - "CAS Exam MAS-I Tables: normal (PDF p.3: 1.282, 1.645, 1.960; Φ(0.85) = 0.8023, Φ(0.86) = 0.8051), t by two-sided tail area (p.16: df 18, 0.02 → 2.552), F upper-tail areas (p.17: F(10, 5) 0.05 → 4.735; p.18: F(5, 18) 0.10), chi-square by lower-tail area (p.20: df 9, 0.950 → 16.92; df 24, 0.950 → 36.42, 0.990 → 42.98), sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain B tasks 1–9 (PDF p.4); readings Hogg §§4.5–4.7, 6.1–6.5, 7.1–7.6, 9.4 and Tse §§12.1, 12.3 (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Multiple Comparisons.md
---

**Multiple Comparisons** is the testing of several hypotheses about group means, or the building of several [[Confidence Interval|confidence intervals]] for them, at once while holding the family-wise error rate at a chosen $\alpha$. Its procedures are used after an [[ANOVA]] $F$ test to find which means differ. The family-wise error rate is

> $$\text{FWER} = P(\text{at least one true } H_0 \text{ in the family is rejected})$$

If $g$ independent tests are each run at level $\alpha$, the family-wise error rate is $1 - (1 - \alpha)^g$, which grows quickly with $g$.

> [!example]- If none of them affects losses and the tests are independent, what is the probability that at least one variable is found significant? {Example}
> An actuary tests 10 candidate rating variables, each at significance level 0.05.
>
> > [!answer]-
> > - Each test fails to reject a true $H_0$ with probability 0.95.
> > - The probability that all 10 tests fail to reject is $0.95^{10} = 0.599$.
> > - The family-wise error rate is $1 - 0.599 = 0.401$.

## Contrasts of group means

In a one-way ANOVA with $k$ groups, group $i$ has $n_i$ observations and sample mean $\bar{y}_i$, the total number of observations is $N = n_1 + \cdots + n_k$, and $\hat{\sigma}^2$ is the mean squared error on $N - k$ degrees of freedom. A contrast is a combination of the group means

> $$\psi = \sum_{i=1}^{k} a_i \mu_i$$

- The coefficients $a_i$ satisfy $a_1 + \cdots + a_k = 0$.

A pairwise difference $\mu_i - \mu_j$ is the simplest contrast. The contrast is estimated by $\hat{\psi} = \sum a_i \bar{y}_i$, whose standard error is

> $$\text{SE}(\hat{\psi}) = \sqrt{\hat{\sigma}^2 \sum_{i=1}^{k} \frac{a_i^2}{n_i}}$$

For one contrast on its own, the confidence interval is $\hat{\psi} \pm t_{\alpha/2,\,N-k}\,\text{SE}(\hat{\psi})$. The three methods below keep this form and replace the $t$ value with a larger multiplier.

## Bonferroni method

For $g$ contrasts chosen before the data are seen, the Bonferroni method builds each interval at level $\alpha/g$:

> $$\hat{\psi} \pm t_{\alpha/(2g),\,N-k}\,\text{SE}(\hat{\psi})$$

- $t_{\alpha/(2g),\,N-k}$ is the upper $\alpha/(2g)$ point of the [[Student's t-Distribution|$t$ distribution]], which has two-sided tail area $\alpha/g$.

The Bonferroni inequality guarantees that all $g$ intervals hold together with probability at least $1 - \alpha$, whether or not the comparisons are independent and whether or not the group sizes are equal.

> [!example]- Which territories differ from A by the Bonferroni method? {Example}
> Six territories have 4 claims each, and the ANOVA gives $\hat{\sigma}^2 = 2.25$ on 18 degrees of freedom. Before seeing the data, the actuary planned to compare territories B to F with territory A at 90% family confidence. The differences from A are 1.1, 3.8, $-0.6$, 2.9 and 0.8.
>
> > [!answer]-
> > - For a pairwise difference, $\sum a_i^2 / n_i = 1/4 + 1/4$, so $\text{SE}(\hat{\psi}) = \sqrt{2.25 \times 0.5} = 1.061$.
> > - There are $g = 5$ comparisons, so each interval uses two-sided tail area $0.10/5 = 0.02$, and the $t$ table with 18 degrees of freedom gives 2.552.
> > - The half-width is $2.552 \times 1.061 = 2.71$.
> > - Territories C (3.8) and E (2.9) differ from A by more than 2.71.

## Scheffé method

For all contrasts at once, including contrasts chosen after looking at the data, the Scheffé method uses the interval

> $$\hat{\psi} \pm \sqrt{(k - 1)\,F_{\alpha,\,k-1,\,N-k}}\;\text{SE}(\hat{\psi})$$

- $F_{\alpha,\,k-1,\,N-k}$ is the upper $\alpha$ point of the [[F-Distribution|$F$ distribution]] with $k - 1$ and $N - k$ degrees of freedom.

The family confidence is exactly $1 - \alpha$ over every contrast. If the ANOVA $F$ test rejects at level $\alpha$, at least one contrast is significant by the Scheffé method.

> [!example]- For the six territories above, with 90% family confidence, which territories differ from A by the Scheffé method? {Example}
> - With $k = 6$ groups and 18 degrees of freedom, $F_{0.10,5,18} = 2.196$.
> - The multiplier is $\sqrt{5 \times 2.196} = 3.314$, so the half-width is $3.314 \times 1.061 = 3.51$.
> - Only territory C (3.8) differs from A by more than 3.51.

## Tukey method

For all pairwise differences when every group has the same size $n$, the Tukey method uses the interval

> $$\bar{y}_i - \bar{y}_j \pm q_{\alpha,\,k,\,N-k} \sqrt{\frac{\hat{\sigma}^2}{n}}$$

- $q_{\alpha,\,k,\,N-k}$ is the upper $\alpha$ point of the studentized range distribution, the distribution of the range of $k$ independent normal values divided by an independent estimate of their standard deviation.

The family confidence is exactly $1 - \alpha$ over all pairwise differences.

> [!example]- With $q_{0.05,4,20} = 3.958$, which pairs differ at 95% family confidence? {Example}
> Four groups have 6 observations each, with means 10.2, 11.0, 12.5 and 9.8, and $\hat{\sigma}^2 = 1.5$ on 20 degrees of freedom.
>
> > [!answer]-
> > - The half-width is $3.958 \sqrt{1.5 / 6} = 3.958 \times 0.5 = 1.979$.
> > - Group 3 differs from group 1 by $12.5 - 10.2 = 2.3$ and from group 4 by $12.5 - 9.8 = 2.7$, both more than 1.979.
> > - Every other difference is at most $12.5 - 11.0 = 1.5$.
> > - Only the pairs of group 3 with groups 1 and 4 differ.

## Choosing a method

A comparison chosen after looking at the data, such as the largest difference of means, is in effect the largest of all the pairwise comparisons. An ordinary interval for it understates the error rate, so it needs a method that covers all pairs or all contrasts.

| Family of comparisons | Method with the narrowest intervals |
| --- | --- |
| A few contrasts chosen in advance | Bonferroni |
| All pairwise differences, equal group sizes | Tukey, which is exact, while Bonferroni is conservative and Scheffé is widest |
| Any contrasts, including contrasts that are not pairwise or are chosen after the data | Scheffé |

> [!trap] Running an ordinary $t$ test on every pair
> Running an ordinary $t$ test at level $\alpha$ on each pair of means after a significant $F$ test does not hold the family-wise error rate at $\alpha$. With 6 groups there are 15 pairs, and the chance of at least one false difference is far above $\alpha$.
