---
id: "capstone-an-019"
exam: "Exam ACIA-CAPSTONE"
topic: "Feature Engineering"
learning_objective: "A5. Predictive analytics"
difficulty: hard
type: multiple-select
bloom: evaluate
wiki_link:
  - Concepts/Feature+Engineering
  - Concepts/Predictor+Variable
  - Concepts/Interaction
answer: "B, E"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:933b26a21e6dbd1c1352354447da0dd76bc2bcc2a3ce4ddbe9d807ac207cb970
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., Springer 2021), section 3.3, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Wikipedia, Leakage (machine learning), sha256:14185ed781b74dac1707073453f7ee34c3815fe9d966b1edd9e41c49d145d167 — https://en.wikipedia.org/wiki/Leakage_(machine_learning)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-019.md
---

An actuary has a linear regression for the severity of a workers' compensation claim, used on the day the claim is reported. Its predictors are the worker's age in years, the worker's years of service and an indicator for a manual job. The actuary can add one more feature at a time.

Which features could improve the predictions and can be used on that day?

Select every option that applies.

- A) The worker's age in months
- B) An indicator that the worker is over 55, multiplied by the manual job indicator
- C) The worker's age plus the worker's years of service
- D) The number of days the worker has been off work since the report
- E) The logarithm of one plus the worker's years of service

## Explanation

A new feature helps when it lets the model describe something its current predictors can't, and when its value is known at the time of the prediction. The answer is **B and E**.

- **A** doesn't apply. Age in months is 12 times age in years, so the model can only fit the same line with a different coefficient.
- **B** applies. The product lets the effect of a manual job differ for older workers. The current model gives every age the same effect.
- **C** doesn't apply. The sum is a linear combination of two predictors already in the model, so it adds no new information and leaves the coefficients without a unique solution.
- **D** doesn't apply. No days have passed on the day of the report. The value exists only in the historical data, so using it would make the model look better in testing than it can be in use.
- **E** applies. The logarithm lets severity change quickly over the first years of service and slowly later, which a straight line in years of service can't do.
