---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:45b7c425c798e59beeb6c27c4dad1ca7ea567ac634e28dfc1f5aa8676e8a27c4
  sources:
    - "Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.5 Log-Linear Models for Contingency Tables, §5.1 PDF pp.1-9 (fitted counts y_i. y_.j / n; deviance (5.6) on (I-1)(J-1) d.f.; Pearson's statistic; additive and saturated Poisson models; Poisson counts given their total are multinomial, same fitted values and tests); §5.2.3-5.2.6 PDF pp.12-18 (complete, block and partial independence, uniform association, log odds ratio as the interaction term), sha256:b98785861711e5e1355ef6f0f2d60e0f655b512c68dc73f295953527563444d2 — https://grodri.github.io/glms/notes/c5.pdf"
    - "Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B §B.3.2, PDF pp.6-7: nested models compared by the drop in deviance, chi-squared on the difference in parameters, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf"
    - "Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018), publisher eBook preview, Contents Ch.9, PDF pp.11-12 (§§9.3-9.7 contingency tables, probability models, log-linear models, inference); Table 1.1, PDF p.21: counts with categorical explanatory variables are fitted by log-linear models, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf"
    - "CAS Exam MAS-I Tables (version 01/15/2018), chi-square table, PDF p.20, column 0.950: 3.84, 5.99, 9.49, 12.59 for 1, 2, 4, 6 d.f., sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
    - "CAS Exam MAS-I Content Outline 2026, PDF p.6: Dobson & Barnett Chapters 1-9 (Ch.9 wholly assigned), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Log-Linear Model.md
---

A **Log-Linear Model** is a [[Poisson Regression|Poisson regression]] for the counts in a contingency table, in which the logarithm of each cell's expected count is a sum of effects of the classifying variables and their [[Interaction|interactions]]. In a table with $I$ rows and $J$ columns, the independence model for the expected count $\mu_{ij}$ in row $i$ and column $j$ is

> $$\ln \mu_{ij} = \beta_0 + \alpha_i + \gamma_j$$

- $\beta_0$ is the intercept.
- $\alpha_i$ is the effect of row $i$ and $\gamma_j$ is the effect of column $j$, each set to 0 at a reference level.

This model has $I + J - 1$ parameters. It says the row and column variables are independent, and its fitted count in each cell is

> $$\hat\mu_{ij} = \frac{y_{i\cdot}\, y_{\cdot j}}{n}$$

- $y_{i\cdot}$ is the total of row $i$ and $y_{\cdot j}$ is the total of column $j$.
- $n$ is the grand total of the observed counts $y_{ij}$.

The cell counts may be independent Poisson variables, or multinomial with the grand total fixed. Conditioning independent Poisson counts on their total gives the multinomial distribution, so the Poisson log-linear model gives the same fitted counts and tests under either.

> [!example]- 600 closed claims are classified by whether they were litigated and whether they were large. What are the fitted counts under the independence model? {Example}
> The observed counts are:
>
> | | Large | Not large | Total |
> | :--- | ---: | ---: | ---: |
> | Litigated | 24 | 76 | 100 |
> | Not litigated | 66 | 434 | 500 |
> | Total | 90 | 510 | 600 |
>
> - Each fitted count is the row total times the column total, divided by 600.
> - The litigated row gets $100 \times 90/600 = 15$ and $100 \times 510/600 = 85$.
> - The not-litigated row gets $500 \times 90/600 = 75$ and $500 \times 510/600 = 425$.

## Testing a log-linear model

The [[Deviance|deviance]] of a log-linear model measures its lack of fit against the saturated model, which has one parameter per cell and deviance 0. The deviance is

> $$D = 2 \sum_{i,j} y_{ij} \ln\!\left(\frac{y_{ij}}{\hat\mu_{ij}}\right)$$

and Pearson's chi-square statistic is

> $$X^2 = \sum_{i,j} \frac{(y_{ij} - \hat\mu_{ij})^2}{\hat\mu_{ij}}$$

Each is approximately [[Chi-Squared Distribution|chi-squared]] with degrees of freedom equal to the number of cells less the number of parameters. For the independence model this is $IJ - (I + J - 1) = (I-1)(J-1)$. A statistic below the critical value means the model fits.

> [!example]- In the claims table above, is litigation independent of claim size at the $5\%$ significance level? {Example}
> - The deviance is $2(11.280 - 8.506 - 8.437 + 9.095) = 6.86$.
> - Each cell differs from its fitted count by 9, so $X^2 = \frac{81}{15} + \frac{81}{85} + \frac{81}{75} + \frac{81}{425} = 7.62$.
> - There are $(2-1)(2-1) = 1$ degree of freedom, with critical value $3.841$.
> - Both statistics exceed $3.841$, so independence is rejected. Litigation and claim size are associated.

## The saturated model

Adding the interaction gives the saturated model, which reproduces every count exactly:

> $$\ln \mu_{ij} = \beta_0 + \alpha_i + \gamma_j + (\alpha\gamma)_{ij}$$

- $(\alpha\gamma)_{ij}$ is the interaction of row $i$ and column $j$, set to 0 when either is at its reference level.

Each cell's fitted value is the sum of the parameters that apply to it, so with two binary variables each of the four cells has its own mean.

> [!example]- In the claims table, with "not litigated" and "not large" as the reference levels, what is the interaction term of the saturated model? {Example}
> - The reference cell gives $\beta_0 = \ln 434$.
> - The litigated, not-large cell gives $\alpha_{\text{lit}} = \ln(76/434)$, and the not-litigated, large cell gives $\gamma_{\text{large}} = \ln(66/434)$.
> - The litigated, large cell gives $\ln 24 = \beta_0 + \alpha_{\text{lit}} + \gamma_{\text{large}} + (\alpha\gamma)$.
> - Solving, $(\alpha\gamma) = \ln\frac{24 \times 434}{76 \times 66} = \ln 2.077 = 0.731$, the log of the odds ratio of the table.

## Three-way tables

With three classifying variables $A$, $B$ and $C$, terms are added hierarchically, and each model says which variables are independent:

| Model | Meaning |
| :--- | :--- |
| $A + B + C$ | All three variables are mutually independent. |
| $AB + C$ | $A$ and $B$ are associated, and the pair $(A, B)$ is independent of $C$. |
| $AB + BC$ | $A$ and $C$ are independent given $B$. |
| $AB + AC + BC$ | Each pair is associated, with no three-factor interaction. |
| $ABC$ | The saturated model. |

Two nested models are compared by the drop in deviance, which is chi-squared with degrees of freedom equal to the difference in their degrees of freedom ([[Likelihood Ratio Test|likelihood ratio test]]).

> [!example]- Which model should be chosen at the $5\%$ significance level, and what does it say? {Example}
> A $2 \times 2 \times 3$ table of $A$, $B$ and $C$ gives deviance $14.0$ on 6 degrees of freedom for $AB + C$ and $4.1$ on 4 degrees of freedom for $AB + BC$.
>
> > [!answer]-
> > - $AB + C$ does not fit, because $14.0$ exceeds the critical value $12.592$ for 6 degrees of freedom.
> > - Adding $BC$ lowers the deviance by $9.9$ on 2 degrees of freedom, above the critical value $5.991$, so $BC$ is kept.
> > - $AB + BC$ fits, because $4.1$ is below the critical value $9.488$ for 4 degrees of freedom.
> > - Under $AB + BC$, $A$ and $C$ are independent given $B$.
