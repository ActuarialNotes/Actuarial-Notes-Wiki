---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:e1ce2e9841d585b5430a2d1b95d5589e3dbcfc22e0d16999db027e162d8217f7
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), §2.1 eq. (2.1), error independent of X with mean 0 (PDF p.27); eq. (2.2) (PDF p.28); training data §2.1.2 (PDF p.32); §2.1.4-2.1.5 supervised and unsupervised, clustering, regression and classification (PDF pp.37-40); §2.2.1 MSE (PDF pp.40, 43); §2.2.3 error rate on test observations (PDF p.48), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), Chapter 12 on unsupervised learning, principal components as directions (PDF pp.505-507), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "CAS Exam MAS-I Content Outline 2026, James et al. reading list, Chapters 1-7 (p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Supervised Learning.md
---

![[Media/Figures/Supervised_Learning.svg|340]]

**Supervised Learning** is the fitting of a model that predicts a response $Y$ from predictors $X = (X_1, X_2, \ldots, X_p)$, using training data in which the response of every observation is recorded. The model of the relationship between the response and the predictors is

> $$Y = f(X) + \varepsilon$$

- $f$ is a fixed but unknown function of the predictors.
- $\varepsilon$ is a random error term, independent of $X$, with mean 0.

The prediction of the response is

> $$\hat{Y} = \hat{f}(X)$$

- $\hat{f}$ is the estimate of $f$ fitted to the training data.

In [[Unsupervised Learning|unsupervised learning]] the data have no response, and the method looks for structure among the predictors, such as the groups found by [[Clustering|clustering]] or the directions found by [[Principal Components Analysis|principal components analysis]]. A method is supervised when its training data contain a known response. Whether the cases it will later predict have known outcomes does not matter, because every predictive model is used on cases whose outcome is not yet known. The regression methods of the syllabus are supervised, from [[Linear Regression|linear regression]] and [[Logistic Regression|logistic regression]] to ridge regression and the lasso ([[Regularization|regularization]]).

> [!example]- Which of these are supervised learning? {Example}
> - Predicting each policy's claim count next year from past policy years.
> - Flagging likely fraudulent claims from past investigated claims.
> - Grouping territories into rating regions by their loss characteristics.
>
> > [!answer]-
> > - The claim count model is supervised, because the past policy years record each policy's claim count.
> > - The fraud model is supervised, because each investigated claim is recorded as fraudulent or not.
> > - Grouping territories is unsupervised, because no territory has a recorded region to fit against.

## Regression and classification

A supervised learning problem is a regression problem when the response is quantitative, such as a claim amount, and a classification problem when the response is qualitative, such as fraudulent or not. A regression model is judged by its mean squared error and a classification model by its error rate, both measured on [[Test Error|test observations]] that were not used to fit it.
