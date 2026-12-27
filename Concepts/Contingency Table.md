---
aliases:
  - Contingency Tables
  - Two-Way Table
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e8ec714a49b16a1dd9d6c8933bd2212e88ac2dd8b636f6707154280a41fd0dfd
  sources:
    - "NIST/SEMATECH e-Handbook 7.4.5, contingency tables, sha256:80141aa48c8415411b09066d220e0f9246e2743a71196afa0c7aefab84df573d — https://www.itl.nist.gov/div898/handbook/prc/section4/prc45.htm"
    - "NIST/SEMATECH e-Handbook 1.3.6.7.4, chi-square critical values (1 degree of freedom, 0.95: 3.841), sha256:8ffc49157836ba75916a6b896889e5603f9262ca9e32abd6207dc8d89fd0fdb2 — https://www.itl.nist.gov/div898/handbook/eda/section3/eda3674.htm"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Contingency Table.md
---

A **Contingency Table** is a table that classifies $n$ observations by two categorical variables and shows the count in each combination of categories. One variable gives the $I$ rows and the other the $J$ columns, so there are $I \times J$ cells. The table below classifies 300 policies by territory and by whether a claim was made.

| | Claim | No claim | Total |
|---|---|---|---|
| Urban | 36 | 84 | 120 |
| Rural | 24 | 156 | 180 |
| Total | 60 | 240 | 300 |

The count in row $i$ and column $j$ is $O_{ij}$, the row total is $R_i$ and the column total is $C_j$. Dividing each by $n$ estimates a probability.

| Estimate | Formula | From the table |
|---|---|---|
| [[Joint Probability Function|Joint]] probability | $O_{ij}/n$ | Urban with a claim, $36/300 = 0.12$ |
| [[Marginal Probability Function|Marginal]] probability | $R_i/n$ or $C_j/n$ | Any claim, $60/300 = 0.20$ |
| [[Conditional Probability|Conditional]] probability | $O_{ij}/R_i$ | A claim given urban, $36/120 = 0.30$ |

## Expected counts under independence

The two variables are [[Independent Events|independent]] when every joint probability is the product of its marginal probabilities. The estimated expected count in a cell is then $n(R_i/n)(C_j/n)$, which simplifies to

> $$E_{ij} = \frac{R_i\,C_j}{n}$$

> [!example]- How many urban claims would be expected if territory and claims were independent? {Example}
> Use the table of 300 policies above.
>
> > [!answer]-
> > - The urban row total is 120 and the claim column total is 60.
> > - The expected count is $120(60)/300 = 24$.
> > - The observed count is 36, so urban policies had 12 more claims than independence predicts.

## Testing for independence

The [[Chi-Square Goodness-of-Fit Test#Test of independence in a contingency table|chi-square test of independence]] compares the observed and expected counts over all the cells. Its statistic is

> $$Q = \sum_{i=1}^{I}\sum_{j=1}^{J} \frac{(O_{ij} - E_{ij})^2}{E_{ij}}$$

Under $H_0$, that the variables are independent, $Q$ has approximately a [[Chi-Squared Distribution|chi-squared distribution]] with $(I-1)(J-1)$ degrees of freedom. Large values of $Q$ reject $H_0$.

> [!example]- Are claims independent of territory at the 5% level? {Example}
> Use the table of 300 policies above.
>
> > [!answer]-
> > - The expected counts are 24 and 96 for urban, and 36 and 144 for rural.
> > - Every observed count differs from its expected count by 12, and $12^2 = 144$.
> > - The statistic is $Q = \frac{144}{24} + \frac{144}{96} + \frac{144}{36} + \frac{144}{144} = 12.5$.
> > - There is $(2-1)(2-1) = 1$ degree of freedom, and the critical value is $3.84$.
> > - Because $12.5 > 3.84$, independence is rejected.

> [!trap] Testing with percentages
> The statistic $Q$ needs counts. The same percentages from 3,000 policies would give a $Q$ ten times as large, so a table of percentages alone cannot be tested.
