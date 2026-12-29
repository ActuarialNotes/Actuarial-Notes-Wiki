---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:b3ca390f3b6990fd31b03e97ed0b6b7bebca31cf2f8a04a9c0adacbcb065dfd5
  sources:
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C task 2 (PDF p.5: model structure, e.g. appropriate link function and distribution) and task 5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018), publisher preview, §1.2 p.3 (PDF p.20): a model is specified by equations linking response and explanatory variables and the response's probability distribution, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; CAS-hosted copy; MAS-I reading), §3.3.1 p.86 (PDF 96: one fewer dummy variable than levels; predictions the same whatever the baseline); §3.3.2 pp.89, 92 (PDF 99, 102: interactions, polynomial terms); §6.1.3 pp.234-235, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5), §2.2 Table 1 p.7, §2.4.1-2.4.3 pp.11-15 (logged predictors, levels, base level), §2.7 pp.19-24 and §2.8 p.26 (gamma for severity, Poisson for frequency, Tweedie for pure premium, binomial with logit), §5.6 p.56 (interactions), §6.2 pp.64-66 (nested models, AIC), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "Larsen, 'Generalized Linear Models', CAS Study Note (rev. June 2016; MAS-I reading), pp.2-3 (variance powers; canonical links identity, logit, log), sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Model Structure.md
---

![[Media/Figures/Model_Structure.svg|340]]

A **Model Structure** is the specified form of an [[Extended Linear Model|extended linear model]]: the distribution of the [[Response Variable|response]], the [[Link Function|link function]], and the terms of the linear predictor. For a [[Generalized Linear Model|generalized linear model]] with mean $\mu_i = E[Y_i]$ and predictors $x_{i1}, \ldots, x_{ip}$, the model structure is

> $$g(\mu_i) = \beta_0 + \beta_1 x_{i1} + \cdots + \beta_p x_{ip}$$

- $g$ is the link function.
- $\beta_0, \ldots, \beta_p$ are the coefficients.
- $Y_i$ has a distribution from the [[Exponential Family|exponential family]], chosen together with $g$.

The right-hand side is the linear predictor $\eta_i$. Specifying the model structure means making three choices:

1. The distribution of $Y_i$.
2. The link function $g$.
3. The terms of $\eta_i$: which predictors appear, how each is transformed, and which [[Interaction|interactions]] are included.

## Distribution and link for the response

The distribution and the link are chosen from the behavior of the response being modeled. The usual choices lead to [[Poisson Regression|Poisson regression]] for counts, a [[Gamma]] model for severity, [[Logistic Regression|logistic regression]] for a binary response and a [[Tweedie Distribution|Tweedie]] model for pure premium.

| Response | Distribution | Usual link |
| --- | --- | --- |
| Continuous, symmetric, constant variance | Normal | Identity |
| Count of events, such as claims | Poisson | Log |
| Positive and right-skewed, variance proportional to $\mu_i^2$, such as claim severity | Gamma | Log |
| Binary, or a proportion of successes | Binomial | Logit |
| Pure premium: a mass at zero and a skewed positive part | Tweedie | Log |

> [!example]- An actuary models the probability that a homeowners policy renews. What distribution and link should the model structure use? {Example}
> - Each policy either renews or does not, so the response is binary.
> - A binary response has a binomial distribution.
> - The logit link keeps the fitted probability between 0 and 1.
> - The model structure is a binomial distribution with a logit link.

## Terms of the linear predictor

A continuous predictor enters $\eta_i$ as a single term, or through a transformation such as $\ln x_{ij}$ or a [[Polynomial Regression|polynomial]]. A [[Categorical Predictor|categorical predictor]] with $k$ levels enters as $k - 1$ indicator variables, and the level with no indicator is the base level. An interaction $x_{i1} x_{i2}$ lets the effect of one predictor depend on the value of another.

Changing which level of a categorical predictor is the base level changes the coefficients, but not the fitted values. The refitted model spans the same columns and reproduces the same group means.

> [!example]- How should the model structure change? {Example}
> A frequency model has main effects for territory and for vehicle age. The data show that newer vehicles have more claims in urban territories than in rural ones.
>
> > [!answer]-
> > - The effect of vehicle age differs by territory, which is an interaction.
> > - Add a territory $\times$ vehicle age term to the linear predictor.
> > - Territory is categorical, so the interaction adds one coefficient for each non-base territory.

## Comparing nested model structures

A model whose terms are a subset of another's is nested within it. The larger model always fits at least as well, so its [[Deviance|deviance]] is lower than or equal to that of the smaller model. The lowest deviance is therefore not a reason to choose a model. A larger structure is kept only when its added terms improve the fit significantly, by an [[ANOVA|analysis of deviance]], or when a penalized criterion favors it. The [[AIC]] of a model with $k$ parameters and maximized log-likelihood $l$ is

> $$\text{AIC} = -2l + 2k$$

> [!example]- Which model structure does AIC prefer? {Example}
> Model 1 has main effects for territory and vehicle age, with 6 parameters and log-likelihood $-2{,}045$. Model 2 adds their interaction, with 12 parameters and log-likelihood $-2{,}030.5$.
>
> > [!answer]-
> > - For Model 1, $\text{AIC} = 4{,}090 + 12 = 4{,}102$.
> > - For Model 2, $\text{AIC} = 4{,}061 + 24 = 4{,}085$.
> > - The lower AIC is preferred, so AIC prefers Model 2, with the interaction.

> [!trap] Choosing the structure with the lowest deviance
> Adding any term lowers the deviance or leaves it unchanged, so the model with the most terms always has the lowest deviance. Compare nested structures with a test of the added terms, or with AIC or BIC, which charge for each parameter.
