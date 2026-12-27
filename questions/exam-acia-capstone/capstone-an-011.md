---
id: "capstone-an-011"
exam: "Exam ACIA-CAPSTONE"
topic: "Partial Least Squares"
learning_objective: "A5. Predictive analytics"
difficulty: medium
type: matching
bloom: analyze
wiki_link:
  - Concepts/Partial+Least+Squares
  - Concepts/Principal+Components+Regression
  - Concepts/Generalized+Additive+Model
  - Concepts/Local+Regression
  - Concepts/Regularization
answer: "1D 2A 3E 4B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:1013d29c26ec8775f22c9fb7d68ee6ac882de669f5a87fe5632901cd2e7be3ea
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., Springer 2021), sections 6.2.2, 6.3, 7.6 and 7.7, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-011.md
---

Match each modelling need to the method that fits it best. Each option is used at most once.

## Items
1. Claim cost depends on 60 highly correlated predictors. The analyst wants a regression on a few combinations of them, built to be related to claim cost.
2. Loss cost rises and falls with driver age and with vehicle value in shapes that no polynomial fits well. The analyst wants a separate curve for each, with the effects added together.
3. One predictor, temperature, is plotted against daily claims. The analyst wants the fit at each temperature to use only the days with similar temperatures, with the closest days weighted most.
4. Of 60 candidate predictors, most are thought to have no effect. The analyst wants a linear model that drops those predictors.

## Matches
- A) Generalized additive model
- B) Lasso regression
- C) Principal components regression
- D) Partial least squares
- E) Local regression

## Explanation

**Item 1: D.** Partial least squares builds each combination using the response, so the first one gives the most weight to the predictors most strongly related to claim cost. **C** also uses a few combinations, but it chooses them from the predictors alone.

**Item 2: A.** A generalized additive model fits a smooth function of each predictor and adds them, so each curve can be read on its own. **E** fits a curve of one predictor, and could be one of the functions inside the additive model.

**Item 3: E.** Local regression fits a weighted regression at each target point, using only the nearest observations.

**Item 4: B.** The lasso's penalty can set coefficients exactly to zero, which removes those predictors. Neither **C** nor **D** drops a predictor, because each of their combinations uses all 60.
