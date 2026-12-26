---
id: "capstone-an-126"
exam: "Exam ACIA-CAPSTONE"
topic: "Cox Proportional Hazards Model"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multiple-select
bloom: understand
wiki_link:
  - Concepts/Cox+Proportional+Hazards+Model
answer: "A, D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:ade54eafb05094ecf3e9985c1986e634204c2150da8102ec41e01664b528b461
  sources:
    - "Rodríguez, Non-Parametric Estimation in Survival Models, Cox's model, sha256:17a232a02179f7ca5f6720d3c9f6163be0faa3cbf82840caf7ca014f5737aa85 — https://grodri.github.io/survival/NonParametricSurvival.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-126.md
---

Which of the following statements about the Cox proportional hazards model, with covariates that don't change over time, are true?

Select every option that applies.

- A) The ratio of two lives' hazard rates is the same at every time
- B) The baseline hazard has to follow a named distribution, such as the Weibull
- C) Censored lives are left out of the partial likelihood altogether
- D) Survival curves of two groups that cross are evidence against the model with a single group covariate
- E) A coefficient of zero for a covariate means that the hazard rate is zero

## Explanation

The answer is **A and D**.

- **A** is true. The baseline hazard cancels from the ratio, and what is left doesn't involve time.
- **B** is false. The baseline is left unspecified, which is why the model is called semiparametric.
- **C** is false. A censored life is in the risk set, and so in the bottom of the fraction, for each death that happens while it is observed.
- **D** is true. If one group's hazard rate is always a constant multiple of the other's, its survival curve is always above or always below.
- **E** is false. A coefficient of zero multiplies the hazard rate by ${}e^0 = 1$, so the covariate has no effect.

Source: Rodríguez, [*Non-Parametric Estimation in Survival Models*](https://grodri.github.io/survival/NonParametricSurvival.pdf), sections on regression and Cox's partial likelihood.
