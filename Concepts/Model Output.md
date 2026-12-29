---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:988ff2d1a63a482275bb83d866f636963e32a3e6be69e6b8f017b66679398cf7
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; CAS-hosted copy; MAS-I reading), t (3.14) p.67; RSE (3.15) and R² (3.17) pp.69-70 (PDF 79-80); F (3.23) and E[RSS/(n − p − 1)] = σ² p.76 (PDF 86), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5), §2.2 pp.7-8 (dispersion scales the variance, not the mean), §2.4.2 p.14 (PDF 24: exponentiated coefficients relative to the base level), §6.1.2 p.63, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "R Core, stats::summary.glm documentation (R-devel), coefficient table with t or z ratio and p-value; dispersion estimate; scaled covariance, sha256:337a493832284d0a8dd771f063cc2116b80e2080408c91b6dab9d10d03a1ad40 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/summary.glm.html"
    - "Bolker et al., GLMM FAQ, 'Testing hypotheses': a variance's null value of 0 is on the boundary, and with one variance the p-value is about twice what it should be, sha256:95b70e5ceb0095b5dbb48aab78bea073534b6268048d0b197f54008d0f02a01e — https://bbolker.github.io/mixedmodels-misc/glmmFAQ.html"
    - "Shapland, Using the ODP Bootstrap Model: A Practitioner's Guide (CAS Monograph 4, 2016; Exam 7 reading), §5.5.1 pp.41-43 (PDF 49-51): standard error and CV patterns by year and in total, the main reason for the falling CV (p.42), and the rise in the most recent years, sha256:51b072243c0fe839cd776d9dc77532c544e2d52e025a29610e1aaea2cff07abf — https://www.casact.org/sites/default/files/2021-03/7_Shapland.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C tasks 4 and 7 (PDF p.5), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "CAS Exam MAS-II Content Outline 2026, Domain B tasks 3-4 (PDF p.2), sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf"
    - "CAS Exam 7 Spring 2014, exam and examiner's report, Q9, sample answers 1-6 and examiner's report pp.51-52, sha256:2caeacb1b71970f0958ebaf5a56fb6a822eaa9d16d6d738888a310d19c1339ae — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam7_14-7.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Model Output.md
---

**Model Output** is the set of tables and statistics that [[Statistical Software|statistical software]] reports about a fitted model. The output of a regression or a [[Generalized Linear Model|generalized linear model]] has three parts:

1. The [[Parameter Estimate Tables|parameter estimate table]]: each coefficient's estimate, standard error, test statistic and [[p-Value|p-value]].
2. The [[ANOVA|ANOVA table]], or for a GLM the analysis of deviance: degrees of freedom, sums of squares or [[Deviance|deviances]], and the test statistic for each source.
3. The fit statistics: the residual standard error, [[R-Squared|$R^2$]], the [[Dispersion Parameter|dispersion]] estimate, the null and residual deviance, and [[AIC]].

## Output of a linear regression

A [[Linear Regression|linear regression]] with an intercept and $p$ predictors, fitted to $n$ observations, leaves $n - p - 1$ residual degrees of freedom. The estimate of the error variance $\sigma^2$ is

> $$\hat{\sigma}^2 = \frac{\text{RSS}}{n - p - 1}$$

- $\text{RSS}$ is the [[Residual Sum of Squares|residual sum of squares]].

The residual standard error in the output is $\hat{\sigma}$, so squaring it gives $\hat{\sigma}^2$. The $F$ statistic for the regression as a whole is

> $$F = \frac{(\text{TSS} - \text{RSS})/p}{\text{RSS}/(n - p - 1)}$$

- $\text{TSS}$ is the total sum of squares of the response about its mean.

The output also reports $R^2 = 1 - \text{RSS}/\text{TSS}$.

> [!example]- What are $\hat{\sigma}$, $F$, $R^2$ and that coefficient's $t$ statistic? {Example}
> A regression with 3 predictors is fitted to 50 claims, with $\text{TSS} = 3{,}040$ and $\text{RSS} = 1{,}840$. One coefficient is 0.182 with standard error 0.046.
>
> > [!answer]-
> > - The residual degrees of freedom are $50 - 3 - 1 = 46$, so $\hat{\sigma}^2 = 1{,}840/46 = 40$ and $\hat{\sigma} = 6.32$.
> > - The regression sum of squares is $3{,}040 - 1{,}840 = 1{,}200$, so $F = (1{,}200/3)/40 = 10.0$.
> > - $R^2 = 1 - 1{,}840/3{,}040 = 0.395$.
> > - The $t$ statistic is $0.182/0.046 = 3.96$.

## Output of a generalized linear model

With a log link, the fitted mean is $\mu_i = e^{\eta_i}$, so the output's coefficients act multiplicatively. A one-unit increase in predictor $x_j$, or a move from the base level to another level, multiplies the expected response by

> $$e^{\hat{\beta}_j}$$

- $\hat{\beta}_j$ is the estimated coefficient, with the other predictors held fixed.

The dispersion parameter $\phi$ of a Gamma or normal GLM measures the spread of the response around its mean. It scales the standard errors, but it does not enter the prediction of the mean.

> [!example]- What is the predicted mean severity in territory B? {Example}
> A Gamma severity GLM with a log link reports an intercept of 7.00, a coefficient of 0.18 for territory B (territory A is the base level) and a dispersion estimate of 1.4.
>
> > [!answer]-
> > - The linear predictor for territory B is $7.00 + 0.18 = 7.18$.
> > - The predicted mean severity is $e^{7.18} = 1{,}312.9$.
> > - Territory B's severity is $e^{0.18} = 1.197$ times territory A's, which is $e^{7.00} = 1{,}096.6$.
> > - The dispersion estimate does not enter the predicted mean.

## Output of a linear mixed model

A [[Linear Mixed Model|linear mixed model]] reports a table of fixed effects, read like a parameter estimate table, and the [[Variance Components|variance components]] of the random effects and the residual. It also reports $-2$ times the maximized log-likelihood. For two nested models, the [[Likelihood Ratio Test|likelihood ratio test]] statistic is

> $$\text{LRT} = (-2l_0) - (-2l_1)$$

- $l_0$ is the maximized log-likelihood of the restricted (null) model.
- $l_1$ is the maximized log-likelihood of the larger model.

The statistic is compared with a chi-squared distribution whose degrees of freedom are the number of added parameters, when the null value of each tested parameter lies inside its range. To test whether a random effect is needed, the null hypothesis is that its variance is zero. Zero is on the boundary of the range of a variance, so the reference distribution is an equal mixture of $\chi^2_0$ and $\chi^2_1$, and the p-value is half the $\chi^2_1$ p-value.

> [!example]- Is the random intercept needed? {Example}
> A model of loss ratios with a random intercept for each agency has $-2l = 412.8$. The same model without the random intercept has $-2l = 425.1$.
>
> > [!answer]-
> > - The likelihood ratio test statistic is $425.1 - 412.8 = 12.3$.
> > - The null hypothesis is that the agency variance is zero, which is on the boundary.
> > - The $\chi^2_1$ p-value of 12.3 is 0.00045, so the p-value is $0.5 \times 0.00045 = 0.00023$.
> > - The random intercept is needed.

## Output of a stochastic reserving model

A [[Stochastic Reserving|stochastic reserving]] model, such as the [[ODP Bootstrap Model|ODP bootstrap model]], reports a simulated [[Unpaid Claim Distribution|unpaid claim distribution]]: by accident year and in total, the mean unpaid, its standard error, its percentiles and its [[Coefficient of Variation|coefficient of variation]]. The coefficient of variation is

> $$\text{CV} = \frac{\text{standard error of unpaid}}{\text{mean unpaid}}$$

Before the distribution is used, its output is checked for reasonableness:

1. The standard error should increase from the oldest to the most recent accident year, because the more recent years have larger mean unpaid amounts.
2. The standard error of the total should be larger than that of any single accident year.
3. The CV should generally decrease from the oldest to the most recent accident year, because a more recent year has more future incremental payments, and their random variations tend to offset one another. A CAS sample answer gives a second reason: the variability is measured against a higher mean.
4. The CV of the total should be smaller than that of any single accident year, because of diversification across years.
5. The CV of the most recent year or two may rise again, when parameter uncertainty outweighs process uncertainty. A large rise, or a year with a CV below the total's, is a problem to investigate.

> [!example]- An ODP bootstrap reports the mean unpaid and its standard error by accident year, in thousands. Does the output pass the reasonableness checks? {Example}
>
> | Accident year | Mean unpaid | Standard error | CV |
> | --- | --- | --- | --- |
> | 2019 | 180 | 95 | 0.53 |
> | 2020 | 520 | 190 | 0.37 |
> | 2021 | 1,150 | 310 | 0.27 |
> | 2022 | 2,400 | 520 | 0.22 |
> | 2023 | 3,900 | 1,400 | 0.36 |
> | Total | 8,150 | 1,650 | 0.20 |
>
> - The standard error rises from 95 to 1,400, and the total's 1,650 is larger than every single year's.
> - The CV falls from 0.53 to 0.22 through 2022, and the total's 0.20 is smaller than every single year's.
> - The CV of 2023 rises from 0.22 to 0.36, which is a large rise for the most recent year.
> - The output passes the first four checks, and the 2023 projection should be investigated before the distribution is used.
