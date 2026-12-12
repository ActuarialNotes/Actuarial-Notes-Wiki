---
id: "masii-an-030"
exam: "Exam MAS-II"
topic: "Random Forest"
learning_objective: "Statistical Learning"
difficulty: medium
type: multiple-select
bloom: understand
wiki_link:
  - Concepts/Random+Forest
  - Concepts/Bagging
  - Concepts/Decision+Tree
answer: "B, C, E"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:12775c800ac6f2478c3706e5bdb0863b15f7f336f0a6e5e058cf58a6be119221
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-ii/masii-an-030.md
---
Which of the following statements about random forests for regression are true?

Select every option that applies.

- A) The trees are grown one after another, each fitted to the residuals of the trees before it
- B) At each split, only a random subset of $m$ of the $p$ predictors is considered
- C) With $m = p$, a random forest is the same as bagging
- D) Estimating the test error requires a separate validation set, since every observation is used in fitting
- E) Restricting the predictors at each split makes the trees less correlated, which lowers the variance of their average

## Explanation

A random forest fits trees to bootstrap samples, as bagging does, and adds one change: each split may use only a random $m$ of the $p$ predictors. The answer is **B, C and E**.

- **A** does not: fitting each tree to the residuals of the earlier ones is boosting. A random forest's trees are grown independently.
- **B** holds: this is what distinguishes a random forest from bagging.
- **C** holds: with every predictor available at every split, only the bootstrap sampling remains.
- **D** does not: each tree leaves out about a third of the observations, and predicting each observation from the trees that did not use it gives the out-of-bag error estimate.
- **E** holds: a strong predictor would otherwise be the first split of most bagged trees, making them alike, and averaging correlated trees reduces variance less.
