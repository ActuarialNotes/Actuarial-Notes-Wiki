---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:5e600ce8350716b72f4c157aa1e8f0375848e87046d3a335f989dc0842a1acec
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §8.2.1-8.2.5 pp.340-352 (PDF pp.348-360), incl. Algorithm 8.3 p.351, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Hastie, Tibshirani & Friedman, The Elements of Statistical Learning, 2nd ed. (corrected 12th printing, 2017), authors' free PDF, §15.2 p.588, sha256:8d098d65cf53925ba0fc13a52a2790d48a32433223cbd876d0a527cd1afe2e0f — https://hastie.su.domains/ElemStatLearn/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Tree Ensemble.md
---

![[Media/Figures/Tree_Ensemble.svg|340]]

A **Tree Ensemble** is a model that combines the predictions of many [[Decision Tree|decision trees]] into one. A single tree has high variance, and averaging many trees reduces it while keeping their ability to capture complex, nonlinear patterns. The ensemble methods differ in how the trees are grown:

| Method | How the trees are grown | Effect |
| :--- | :--- | :--- |
| [[Bagging]] | Independently, each on a [[Bootstrap|bootstrap]] sample, and averaged | Reduces variance |
| [[Random Forest]] | As in bagging, with a random subset of predictors at each split | Decorrelates the trees, so it reduces variance more |
| [[Boosting]] | Sequentially, each small tree fitted to the residuals of the trees before it | Reduces bias |

An ensemble of bagged trees is more flexible than a single model. Its trees, fitted to bootstrap samples, leave about 37% of the observations out each time, which gives a free test-error estimate, the [[Out-of-Bag Error|out-of-bag error]]. An ensemble of hundreds of trees can't be read like one tree, and [[Variable Importance|variable importance]] recovers some of the interpretability.

> [!example]- Which ensemble method addresses this, and which addresses a model that is too simple? {Example}
> An actuary's single severity tree changes shape every time it is refit on new data.
>
> > [!answer]-
> > - A tree that changes with the data has high variance, which [[Bagging|bagging]] and [[Random Forest|random forests]] reduce by averaging.
> > - A model that is too simple has high bias, which [[Boosting|boosting]] reduces by fitting each new tree to what the model so far gets wrong.

## Bayesian additive regression trees

Bayesian additive regression trees (BART) keep $K$ trees and go over them for $B$ iterations. In iteration 1 every tree predicts $\bar{y}/K$. In each later iteration $b$ the trees are updated in turn: tree $k$ is changed slightly at random, favouring changes that improve its fit to the partial residual, the response minus the current predictions of the other $K - 1$ trees:

> $$r_i = y_i - \sum_{k' < k}\hat{f}^{b}_{k'}(x_i) - \sum_{k' > k}\hat{f}^{b-1}_{k'}(x_i)$$

The prediction of iteration $b$ is the sum of its $K$ trees. The first $L$ iterations, the burn-in period, are thrown away, and the BART prediction is the average of the rest:

> $$\hat{f}(x) = \frac{1}{B - L}\sum_{b=L+1}^{B}\sum_{k=1}^{K}\hat{f}^{b}_{k}(x)$$

BART draws no bootstrap samples. It limits overfitting by changing each tree only slightly and by keeping the trees small.

> [!trap] More trees only overfit with boosting
> Adding trees to a bagged model or a random forest never overfits, because the trees are averaged. Adding trees to a boosted model can, because each one keeps fitting the residuals.
