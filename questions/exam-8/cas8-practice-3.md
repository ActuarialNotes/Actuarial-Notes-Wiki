---
id: "cas8-practice-3"
exam: "Exam 8"
topic: "Bias-Variance Tradeoff"
learning_objective: "Classification Ratemaking"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/Bias-Variance+Tradeoff
  - Concepts/Regularization
  - Concepts/AIC
  - Concepts/Generalized+Linear+Model
  - Concepts/Model+Selection
points: 1.5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:7d86c5226f62ea3ad24f807c8121950b6964ac62199d7a07e96d3d11af252517
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-8/cas8-practice-3.md
---

Three Generalized Linear Models (GLMs) have been trained and the table shows the Akaike Information Criteria (AIC) metrics along with number of variables:

| Models | AIC | Number of Variables |
|---|---|---|
| Model 1 | 202.10 | 6 |
| Model 2 | 228.22 | 4 |
| Model 3 | 213.37 | 8 |

## Part a (0.5 points)

Describe the bias-variance trade-off in the context of model fitting.

### Explanation

High Bias - underfit model, not enough parameters

High Variance - overfit, too many parameters

## Part b (0.5 points)

Compare and contrast the three given models with respect to the bias-variance trade-off.

### Explanation

Model 1 is more optimal for bias-variance trade-off

Model 2 has higher bias than Model 1, Model 3 has higher variance than Model 1

## Part c (0.5 points)

Describe how a lasso penalization regression allows the modeler to optimize the bias-variance trade-off.

### Explanation

using an appropriate lambda (penalty parameter in lasso penalization) adjusts parameters based on their credibility and volatility, allowing the modeler to find the optimal balance

**Alternate Answer**

This is OK, I would also encourage some discussion of cross validation.

Using a cross validation grid search, an optimal penalty parameter is selected to improve predictions on holdout data through the application of bias.

A proper selection of the penalty parameter through cross validation applies an optimal bias to model parameters, to appropriately reduce their variance and improve predictions on unseen data.

### Examiner Report

Reference: Holmes, T. & Casotto, M. "Penalized Regression and Lasso Credibility," CAS Monograph #13, 2025 revision, including errata. Pg 34-35. 38, 41

Selection Criteria: This question is directly from the text material, but representative of what could be asked in the future.

Pitfalls/Mistakes: This is a straightforward question from the text. No common errors were noted by graders.
