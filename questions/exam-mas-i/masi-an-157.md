---
id: "masi-an-157"
exam: "Exam MAS-I"
topic: "Naive Bayes"
learning_objective: "Extended Linear Models"
difficulty: medium
type: matching
bloom: understand
wiki_link:
  - Concepts/Naive+Bayes
  - Concepts/Quadratic+Discriminant+Analysis
  - Concepts/Bayes+Theorem
  - Concepts/Logistic+Regression
  - Concepts/Categorical+Predictor
answer: "1B 2A 3D 4C"
points: 4
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a8d5bdd8d2314d2d5f74cfc071f45d7e4a1a6c49e14f649abea0af0a9e257441
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; CAS-hosted copy; MAS-I reading), §4.4 Generative Models for Classification, PDF pp.151-167 (logistic regression models Pr(Y=k|X=x) directly; QDA discriminant (4.28) quadratic in x incl. log pi_k, Kp(p+1)/2 covariance parameters PDF p.163; naive Bayes (4.29)-(4.30), qualitative predictor estimated by class proportions PDF pp.165-166), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; CAS-hosted copy; MAS-I reading), §4.5.1 An Analytical Comparison, PDF pp.168-170 (QDA log-odds quadratic (4.33); naive Bayes additive (4.34); Gaussian naive Bayes with common sigma_j^2 is LDA with diagonal Sigma; 'Neither QDA nor naive Bayes is a special case of the other'), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C 'Extended Linear Models' tasks 1-9 (PDF p.5); Complete Text References: Dobson & Barnett Ch 1-9, Hogg 9.1-9.6, James et al. Ch 1-7 as limited, Larsen (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-i/masi-an-157.md
---

An insurer is choosing a classifier to flag claims for fraud review. For each description below, say which classifier it describes: naive Bayes (as in ISLR §4.4.4), quadratic discriminant analysis (QDA), both, or neither. An option may be used more than once or not at all.

## Items
1. Estimates, separately for each class, the covariance between every pair of predictors.
2. Handles a qualitative predictor by using the share of each class's training observations at each of its levels.
3. Models $P(Y = k \mid X = \mathbf{x})$ directly as a function of $\mathbf{x}$, without specifying how the predictors are distributed within each class.
4. With normal predictor distributions whose variances differ by class, can produce a boundary between two classes that is curved in the predictors.

## Matches
- A) Naive Bayes only
- B) QDA only
- C) Both naive Bayes and QDA
- D) Neither

## Explanation
**Item 1: B.** QDA gives each class its own full covariance matrix $\boldsymbol\Sigma_k$, with $p(p+1)/2$ variances and covariances per class. Naive Bayes assumes the predictors are independent within a class, so every within-class covariance is fixed at zero and only the one-dimensional densities are estimated (**A** and **C** are wrong). A procedure that estimates no covariances at all would be **D**, but QDA does.

**Item 2: A.** Naive Bayes estimates each $f_{kj}$ on its own, so a qualitative predictor's $f_{kj}$ is just the proportion of class-$k$ observations at each level. QDA assumes the predictors are jointly *multivariate normal* within each class, a model for quantitative predictors, so it has no such step (**B** and **C** are wrong). **D** is wrong because naive Bayes does exactly this.

**Item 3: D.** Both naive Bayes and QDA are *generative* classifiers: they model the distribution of $\mathbf{X}$ within each class, $f_k(\mathbf{x})$, and the priors $\pi_k$, then turn these into $P(Y = k \mid \mathbf{x})$ with Bayes' theorem. Modelling the posterior directly, as a function of $\mathbf{x}$, is what logistic regression does. Choosing **A**, **B** or **C** confuses a generative classifier with a discriminative one.

**Item 4: C.** For QDA the discriminant function is quadratic in $\mathbf{x}$, so the boundary is a quadratic curve or surface. Naive Bayes with normal $f_{kj}$ is QDA with a *diagonal* $\boldsymbol\Sigma_k$; when a predictor's variance differs between classes, the log of the posterior ratio keeps an $x_j^2$ term with coefficient $\tfrac{1}{2}\left(1/\sigma_{jl}^2 - 1/\sigma_{jk}^2\right) \neq 0$, so its boundary is curved too (with no cross-product terms). **B** forgets that naive Bayes with normal $f_{kj}$ is a restricted QDA, not a linear method; **A** and **D** are wrong for QDA.
