---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:11f09b277540edc09e4e4590892fb04ac2a2748aa1a6a05f116ceca67a08ef1a
  sources:
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C tasks 1, 2 and 7 (PDF p.5), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "CAS Exam MAS-II Content Outline 2026, Domain B (PDF p.2), sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; CAS-hosted copy; MAS-I reading), §6.1.3 pp.234-235 (PDF 242-243): log n > 2 for n > 7, BIC selects smaller models, RSS always falls as variables are added, cross-validation estimates test error directly, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "R Core, 'AIC {stats}' documentation (R-devel), −2 log-likelihood + k·npar, k = 2 for AIC and log(n) for BIC; same data; smaller is better, sha256:49fd6ee491507d23fd514b1279e99b56f6ced9e75e240a6e85f7dcc2ea9b86d6 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/AIC.html"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5), §2.2 Table 1 p.7 (variance functions), §2.7 pp.19-22 (gamma, Poisson), §2.8 p.26 (logit), §6.1.3-6.2.2 pp.64-67 (PDF 74-77: nested and non-nested models, AIC, BIC), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "Larsen, 'Generalized Linear Models', CAS Study Note (rev. June 2016; MAS-I reading), p.2 (variance power: normal 0, Poisson 1, gamma 2), sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf"
    - "Pinheiro & Bates, nlme 'anova.lme' documentation (R-devel), Note: REML likelihood comparisons are not meaningful when the fixed effects differ, sha256:3f85610a5990a6504fb2b7185b2f1fb84430ff93cfe646623fcb892a42685f06 — https://stat.ethz.ch/R-manual/R-devel/library/nlme/html/anova.lme.html"
    - "Bolker et al., GLMM FAQ, 'Testing hypotheses': boundary null; one variance, p-value about twice too large, sha256:95b70e5ceb0095b5dbb48aab78bea073534b6268048d0b197f54008d0f02a01e — https://bbolker.github.io/mixedmodels-misc/glmmFAQ.html"
    - "Venter, 'Tails of Copulas', PCAS LXXXIX (2002), pp.68-69 (copula separates marginals from dependence; same overall correlation, different tails; workers compensation and property correlated in the extreme tails only), pp.83-85 (R(z) = Pr(U > z | V > z); Gumbel and HRT R > 0, normal and Frank none in the limit), pp.91-94 (loss and expense), sha256:fd0251da893a2eddee0e67a44fe11fca86636686a81b3c14bac1815a4956dc06 — https://www.casact.org/sites/default/files/database/proceed_proceed02_02068.pdf"
    - "CAS Exam 7 Spring 2019, sample answers and examiner's report, Q20b, PDF p.89: HRT for lines generally uncorrelated, such as workers comp and homeowners, that are highly correlated in extreme events such as an earthquake, sha256:f6c6d52b71498f5c65eae5da824d1f74f31bf531f5059dcc64f0bfcf7c4b8416 — https://www.casact.org/sites/default/files/2021-03/19-7_0.pdf"
    - "Embrechts, McNeil & Straumann, 'Correlation and Dependency in Risk Management: Properties and Pitfalls', §4.4 PDF p.19: the Gaussian copula is asymptotically independent for ρ < 1, sha256:2705fc20f5bad0de8bf45ab6325cee27fe86f119b9919438a455c3393e6653cd — https://people.math.ethz.ch/~embrecht/ftp/pitfalls.pdf"
    - "Baey & Kuhn, varTestnlme: variance components testing in mixed-effect models, sec.3.1 eqs.(10)-(12), PDF p.7: degrees of freedom of the chi-bar-square mixture when a variance is tested alone or with covariances, sha256:9a0d42aafe7cb6d3673aaf50e552efff621bf98980047882dfca7c07ebff9a47 — https://arxiv.org/pdf/2007.04791"
    - "Newsom, Random Effects Likelihood Ratio Test Examples, Psy 526/626, Portland State Univ., pp.2-3: slope variance and intercept-slope covariance tested together use a chi-bar mixture, 5% critical value 5.14; slope variance alone, with no covariance, uses 2.706, sha256:b7fbf26a73b2d1f7557fdab88c2b45a085afcb71999edf6de53f35d03f6dc8dd — https://web.pdx.edu/~newsomj/mlrclass/ho_LR%20tests.pdf"
    - "Saville & Herring, Testing Random Effects in the Linear Mixed Model Using Approximate Bayes Factors, sec.4.3: random intercept against random intercept and slope, 50:50 mixture of chi-square with 1 and 2 df, sha256:5837d845ec973e8b42c87edbda485aca730850d1cc7e78cc9231743315bd9219 — https://pmc.ncbi.nlm.nih.gov/articles/PMC3136354"
    - "Maciak, NMST422 Longitudinal and Panel Data, Lecture 7 (Charles University), PDF p.20: H0 g12 = g21 = g22 = 0, LRT converges to a mixture of chi-square 1 and 2, sha256:4cb486ee83004a2b3cb1e142b59217d45ac28ac9b6eb5d63f5bb75ebc55bdc01 — https://www.karlin.mff.cuni.cz/~maciak/NMST422/l7.pdf"
    - "SAS/STAT 13.1 User's Guide, Ch.63 The MIXED Procedure, pp.5322-5323: likelihood ratio test of covariance parameters, boundary mixture, ML for fixed effects, sha256:bbde853def15e236149d167e1b35f191c5b2d002efd59792b75f5d22449a72a1 — https://support.sas.com/documentation/onlinedoc/stat/131/mixed.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Model Selection.md
---

**Model Selection** is the choice, among candidate models fitted to the same data, of the model to use. For a model with maximized log-likelihood $l$ and $k$ estimated parameters, fitted to $n$ observations, the Akaike information criterion is

> $$\text{AIC} = -2l + 2k$$

and the Bayesian information criterion is

> $$\text{BIC} = -2l + k \ln n$$

The model with the lower [[AIC]] or the lower [[BIC]] is preferred. BIC charges $\ln n$ for each parameter, which is more than AIC's 2 when $n \ge 8$, so BIC prefers smaller models than AIC does. Models with the same number of parameters are ranked the same way by both criteria.

> [!example]- Which model does each criterion prefer? {Example}
> Two models are fitted to 200 observations. Model 1 has 4 parameters and maximized log-likelihood $-612.4$. Model 2 has 6 parameters and $-608.1$.
>
> > [!answer]-
> > - For Model 1, $-2l = 1{,}224.8$, so $\text{AIC} = 1{,}224.8 + 8 = 1{,}232.8$ and $\text{BIC} = 1{,}224.8 + 4 \ln 200 = 1{,}246.0$.
> > - For Model 2, $-2l = 1{,}216.2$, so $\text{AIC} = 1{,}216.2 + 12 = 1{,}228.2$ and $\text{BIC} = 1{,}216.2 + 6 \ln 200 = 1{,}248.0$.
> > - AIC prefers Model 2, and BIC prefers Model 1.

## Fit and the number of parameters

Adding a parameter to a model never increases its [[Deviance|deviance]] and never decreases its maximized log-likelihood, so a measure of fit to the same data alone always prefers the larger model and does not account for overfitting. AIC and BIC add a penalty for each parameter. For a model whose deviance is $-2l$ plus a constant, such as a Poisson GLM, dropping one parameter lowers AIC when the deviance rises by less than 2.

Models are compared in one of three ways:

| Models | Compared with |
| --- | --- |
| Nested, one obtained by fixing parameters of the other | [[Likelihood Ratio Test]], or AIC and BIC |
| Not nested, including models with different response distributions | AIC and BIC |
| Any models, by their predictions on data not used to fit them | [[Cross-Validation]] |

## Choosing the model family

The family of an [[Extended Linear Model|extended linear model]] is chosen from the response being modelled:

| Response | Model |
| --- | --- |
| Continuous, roughly symmetric, with constant variance | [[Linear Regression]] |
| Claim counts | [[Poisson Regression|Poisson GLM]] with a log link |
| Positive, skewed amounts whose standard deviation grows in proportion to the mean | Gamma [[Generalized Linear Model|GLM]] with a log link |
| Binary outcome | [[Logistic Regression]] |

> [!example]- Which model family fits? {Example}
> Average repair costs per claim are modelled by vehicle class. The costs are positive, and their standard deviation grows in proportion to their mean.
>
> > [!answer]-
> > - A constant ratio of standard deviation to mean means that the variance is proportional to $\mu^2$.
> > - That is the variance function of the gamma distribution, so a gamma GLM fits.
> > - A log link keeps the fitted means positive.

## Testing a variance component

In a [[Linear Mixed Model|linear mixed model]], whether a random effect is needed is tested with $H_0$ that its variance is 0. A variance cannot be negative, so the null value lies on the boundary of the parameter space, and the likelihood ratio statistic $w$ does not have the usual chi-squared distribution. For a variance tested alone, as for a model's only random effect or a second one uncorrelated with the first, it has a 50:50 mixture of a chi-squared distribution with 0 degrees of freedom and one with 1, and its p-value is

> $$
> \begin{aligned}
> & p = \tfrac{1}{2} P(\chi^2_1 \ge w) \\
> & \text{for a variance tested alone}
> \end{aligned}
> $$

- $\chi^2_1$ is a chi-squared random variable with 1 degree of freedom.

For a second random effect correlated with the first, such as a random slope added to a random intercept, $H_0$ sets its variance and its covariance with the first to 0. The distribution is then a 50:50 mixture with 1 and 2 degrees of freedom, and the p-value is

> $$
> \begin{aligned}
> & p = \tfrac{1}{2} P(\chi^2_1 \ge w) + \tfrac{1}{2} P(\chi^2_2 \ge w) \\
> & \text{for a variance and one covariance}
> \end{aligned}
> $$

The test rejects $H_0$, and selects the model with the random effect, when this p-value is below the significance level. The mixture applies only to a parameter on the boundary. Models whose fixed effects differ are compared with ML log-likelihoods, and models that differ only in their random effects or covariance structure may be compared with [[Restricted Maximum Likelihood|REML]] log-likelihoods.

> [!example]- Adding a random intercept to a linear mixed model lowers $-2l$ by 2.9. Does the random intercept improve the model at significance level 0.05? {Example}
> - The statistic is $w = 2.9$, and $P(\chi^2_1 \ge 2.9) = 0.0886$.
> - The variance of the random intercept is on the boundary under $H_0$, so the p-value is $0.0886 / 2 = 0.0443$.
> - Because $0.0443 < 0.05$, the test rejects $H_0$ and keeps the random intercept.

## Choosing a copula

In an enterprise risk model, a [[Copula|copula]] joins the marginal distributions of several lines of business into a joint distribution and describes their dependence separately from the marginals. Copulas with the same correlation differ in where the dependence is strongest, and the dependence in the right tail is measured by the right-tail concentration function, which is

> $$R(z) = P(U > z \mid V > z)$$

- $U$ and $V$ are the percentiles of the two variables in their own distributions.

If $R(z)$ stays above 0 as $z$ approaches 1, the copula has right-tail dependence, and extreme losses in the two variables tend to occur together. The Gumbel and heavy right tail (HRT) copulas have right-tail dependence, and the normal and Frank copulas have none in the limit. A copula with right-tail dependence fits lines that are mostly unrelated but can be hit together by one catastrophe, such as an earthquake affecting property and workers compensation, and loss and ALAE, where large losses come with large ALAE. Candidate copulas are tested against the data, and the copula chosen is combined with the marginals.

> [!example]- Which should set capital? {Example}
> A normal copula and a Gumbel copula with the same rank correlation fit the joint losses of two property lines about equally well, but the Gumbel copula gives a higher 1-in-200 combined loss.
>
> > [!answer]-
> > - Capital is set in the tail, where fit to the body of the data cannot tell the two copulas apart.
> > - The normal copula has no right-tail dependence, so it treats the lines' extreme losses as nearly independent.
> > - Both lines can be hit by the same catastrophe, which is evidence for right-tail dependence, so the Gumbel copula should set capital.
