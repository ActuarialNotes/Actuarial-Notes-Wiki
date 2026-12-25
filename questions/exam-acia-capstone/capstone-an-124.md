---
id: "capstone-an-124"
exam: "Exam ACIA-CAPSTONE"
topic: "Cox Proportional Hazards Model"
learning_objective: "A4. Actuarial mathematics"
difficulty: easy
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Cox+Proportional+Hazards+Model
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:fe7160d7e6f3df71fd85762fc9b71ff66128de75871deb56ff76b43a0a9796d7
  sources:
    - "Rodríguez, Non-Parametric Estimation in Survival Models, Cox's model and partial likelihood, sha256:17a232a02179f7ca5f6720d3c9f6163be0faa3cbf82840caf7ca014f5737aa85 — https://grodri.github.io/survival/NonParametricSurvival.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-124.md
---

A Cox proportional hazards model of mortality has two covariates: age in years, with coefficient 0.04, and an indicator for regular exercise, with coefficient ${}-0.35$.

What is the hazard rate of a person aged 65 who exercises, as a multiple of the hazard rate of a person aged 55 who doesn't?

- A) 1.05
- B) 0.05
- C) 1.49
- D) 0.70
- E) 2.12

## Explanation

The baseline hazard cancels, so only the differences in the covariates matter:

$$
e^{0.04(65 - 55) - 0.35(1 - 0)} = e^{0.05} = 1.05
$$

The answer is **A**. Ten years of age slightly more than offsets the effect of exercise.

**Why not the others**

- **B** is the difference in the linear predictor, before taking the exponential.
- **C** is ${}e^{0.40}$, the effect of age alone.
- **D** is ${}e^{-0.35}$, the effect of exercise alone.
- **E** is ${}e^{0.75}$, which adds the exercise coefficient as if it raised the hazard rate.

Source: Rodríguez, [*Non-Parametric Estimation in Survival Models*](https://grodri.github.io/survival/NonParametricSurvival.pdf), section on regression and Cox's model.
