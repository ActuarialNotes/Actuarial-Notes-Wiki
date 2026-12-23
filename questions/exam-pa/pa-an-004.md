---
id: "pa-an-004"
exam: "Exam PA"
topic: "Bias-Variance Tradeoff"
learning_objective: "Predictive Analytics Problem Definition"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Bias-Variance+Tradeoff
  - Concepts/Overfitting
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d9a07b5a0622c29dca193bead665017d35383fdfd9ce639fed268fc67d6bea3f
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (CAS-hosted copy), §2.2.1 PDF pp.43-44 (training error falls, test error is U-shaped, test error above training error), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §4.3 PDF pp.48-49 (choose among candidates on the holdout; overfitting), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-pa/pa-an-004.md
---

An actuary fits four claim frequency models of increasing flexibility to the same training data and evaluates each on the same holdout data.

| Model | Predictors and terms | Training deviance | Holdout deviance |
| :--- | :--- | ---: | ---: |
| 1 | 6 predictors | 3,100 | 3,180 |
| 2 | 12 predictors | 2,900 | 3,020 |
| 3 | 25 predictors | 2,750 | 3,060 |
| 4 | 25 predictors and 40 interactions | 2,400 | 3,350 |

Which model should be selected, and why?

- A) Model 2, because its holdout deviance is the lowest
- B) Model 1, because the gap between its training and holdout deviance is the smallest
- C) Model 3, because its training deviance is lower than Model 2's and its holdout deviance is close to it
- D) Model 4, because its training deviance is the lowest
- E) None of them, because every model's holdout deviance exceeds its training deviance

## Explanation

As flexibility increases, the training error falls every time, because the fitting procedure minimizes it. The test error first falls and then rises, in a U-shape. Here the holdout deviance falls from Model 1 to Model 2 and rises after it, so Model 2 is at the bottom of the U. Models 3 and 4 have gained less in bias than they lost in variance, and Model 4, with a training deviance of 2,400 and a holdout deviance of 3,350, is clearly overfitting. The answer is **A**.

**Why not the others**

- **B** uses the gap as the criterion. A small gap shows the model is not overfitting, but Model 1 is less flexible than the minimum and underfits: its holdout deviance, 3,180, is higher than Model 2's.
- **C** gives weight to the training deviance. The extra predictors lower the training deviance but raise the holdout deviance from 3,020 to 3,060, so they fit noise.
- **D** chooses on training error, which always favours the most flexible model.
- **E** misreads the normal pattern. A model almost always fits its training data better than new data; the comparison that matters is between the models' holdout deviances.
