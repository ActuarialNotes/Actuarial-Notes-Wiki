---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:dbb4f0e8887b7b19abd97b7276b72b74a72aeca8adef1d1920d48ac4863fb505
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §6.1.3 eq (6.2), the AIC display and footnote 4, printed pp.233-234 (PDF pp.241-242), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §6.1.2-6.1.3 and §6.2.2 eq (18), printed pp.63-66 (PDF pp.73-76), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "R Core Team, R documentation 'AIC {stats}' (R-devel manual), Description and Details (AIC, BIC/SBC formulas; smaller is better; same data, response not transformed), sha256:49fd6ee491507d23fd514b1279e99b56f6ced9e75e240a6e85f7dcc2ea9b86d6 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/AIC.html"
    - "Ding, Tarokh & Yang, 'Model Selection Techniques - An Overview', IEEE Signal Processing Magazine 2018 (arXiv:1810.09583v1), Kullback-Leibler motivation of AIC, PDF p.10, sha256:fd9744e006712c6d59f8da05f42769eeed90244d857e031cc70ec41d139446b6 — https://arxiv.org/pdf/1810.09583v1"
    - "Gelman et al., Bayesian Data Analysis, 3rd ed. (author-hosted electronic edition), §7.2, PDF pp.182-184 (AIC from the maximum likelihood estimate; effective number of parameters; WAIC = -2 lppd + 2 p_WAIC), sha256:246f7d34daad4971d40fa247f1045bf3fce4f912dcea9b4267b161ee7a70b306 — http://www.stat.columbia.edu/~gelman/book/BDA3.pdf"
    - "CAS Exam MAS-II Fall 2019, Q37 and Q31 — official exam booklet (scan) and final answer key, booklet p.38 (PDF p.42) and p.32 (PDF p.36), key PDF p.48 (both A), sha256:dd761e69d355bb8dbcebacdbd2d889a2355b283f98efc97460d39c5d069f8f65 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasii_fmasii-19.pdf"
    - "CAS Exam MAS-II Content Outline 2026 (MASII_CO_S_2026 v06), domains and tasks, PDF pp.2-3; readings p.4, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf"
    - "CAS Exam MAS-II Fall 2018, Q22 and Q24 — official exam booklet (scan), booklet pp.22 and 24 (PDF pp.26 and 28), key PDF p.47 (C and D), sha256:0a81ba9f359acaf07d1101b20b0f8040e4a845e6e91e718c7ff965afa9c08ed0 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasii_fmasii-18.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/AIC.md
---

![[Media/Figures/AIC.svg|340]]

The **AIC**, or Akaike information criterion, is a measure for comparing models fitted by [[Maximum Likelihood Estimation|maximum likelihood]] that penalizes the maximized log-likelihood for the number of parameters. For a model with maximized log-likelihood $l$ and $k$ estimated parameters, the AIC is

> $$\text{AIC} = -2l + 2k$$

- $k$ counts every estimated parameter, including the intercept.

The model with the lowest AIC is preferred. The models compared need not be nested, which is the case a [[Likelihood Ratio Test|likelihood ratio test]] cannot handle. They must be fitted to the same data, meaning the same observations of the same response. A model for $\ln Y$ cannot be compared with a model for $Y$. Information criteria such as the AIC estimate how far a model is from the true distribution, measured by the Kullback-Leibler divergence.

> [!example]- Which model has the lower AIC? {Example}
> A Poisson GLM with an intercept and 3 predictors has maximized log-likelihood $-120$. A Poisson GLM with an intercept and 1 predictor, fitted to the same data, has $-124$.
>
> > [!answer]-
> > - The first model has $k = 4$ parameters, so its AIC is $-2(-120) + 2(4) = 248$.
> > - The second model has $k = 2$ parameters, so its AIC is $-2(-124) + 2(2) = 252$.
> > - The first model has the lower AIC, so its better fit outweighs its two extra parameters.

The number of parameters can be recovered from the AIC and the log-likelihood, $k = (\text{AIC} + 2l)/2$. A model with AIC 250.4 and log-likelihood $-121.2$ has $k = (250.4 - 242.4)/2 = 4$ parameters.

## AIC in terms of the deviance

For models fitted to the same data that assume the same distribution with the same dispersion parameter, $-2l$ differs from the scaled [[Deviance|deviance]] $D^*$ by the same constant, $-2l_{\text{sat}}$. Models can therefore be compared with the deviance in place of $-2l$, by the value of

> $$D^* + 2k$$

The lowest value of $D^* + 2k$ picks the same model as the lowest AIC.

## AIC for least squares

For a linear model with normal errors fitted by least squares with $p$ predictors, the AIC is, up to a constant,

> $$\text{AIC} = \frac{1}{n}\left(\text{RSS} + 2p\,\hat{\sigma}^2\right)$$

- $\text{RSS}$ is the [[Residual Sum of Squares|residual sum of squares]] of the model.
- $\hat{\sigma}^2$ is the estimate of the error variance from the full model containing all the predictors, used for every model compared.

> [!example]- Which has the lower AIC? {Example}
> Regressions are fitted to 50 observations. The full model has residual standard error 2. Model A has 2 predictors and $\text{RSS} = 230$, and model B has 4 predictors and $\text{RSS} = 210$.
>
> > [!answer]-
> > - The error variance estimate is $\hat{\sigma}^2 = 2^2 = 4$, used for both models.
> > - Model A has $\text{AIC} = \frac{230 + 2(2)(4)}{50} = 4.92$.
> > - Model B has $\text{AIC} = \frac{210 + 2(4)(4)}{50} = 4.84$.
> > - Model B has the lower AIC, because its extra predictors lower the RSS by 20, more than the 16 they add to the penalty.

## AIC for a Bayesian model

For the Bayesian models on past Exam MAS-II papers, the deviance is $-2$ times the log pointwise predictive density, the sum over observations of the logarithm of each observation's posterior predictive likelihood:

> $$D = -2\sum_{i=1}^{n} \ln p(y_i)$$

- $p(y_i)$ is the posterior predictive likelihood of observation $i$.

The AIC adds a penalty for the effective number of parameters $k$, $\text{AIC} = D + 2k$. Exam MAS-II Fall 2019 Q37 calls this measure the AIC. Other past questions and Gelman et al.'s *Bayesian Data Analysis* call it the WAIC. A lower deviance is a better fit to the data, and a lower AIC is a better model once overfitting is penalized.

> [!example]- Which has the lower deviance, and which the lower AIC? {Example}
> Model $q$ has 3 effective parameters and posterior predictive likelihoods 0.20, 0.30 and 0.25 for three observations. Model $r$ has 5 effective parameters and likelihoods 0.22, 0.33 and 0.27.
>
> > [!answer]-
> > - Model $q$ has deviance $-2(\ln 0.20 + \ln 0.30 + \ln 0.25) = 8.399$ and AIC $8.399 + 2(3) = 14.399$.
> > - Model $r$ has deviance $-2(\ln 0.22 + \ln 0.33 + \ln 0.27) = 7.864$ and AIC $7.864 + 2(5) = 17.864$.
> > - Model $r$ has the lower deviance, but model $q$ has the lower AIC, so model $q$ is preferred once overfitting is penalized.
