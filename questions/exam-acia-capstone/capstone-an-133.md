---
id: "capstone-an-133"
exam: "Exam ACIA-CAPSTONE"
topic: "Individual Risk Model"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Individual+Risk+Model
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:395c6d29482f25cb5ef4ed4320e3766474d845223b72098dfd2f37d7a4dff082
  sources:
    - "Actuarial Community, Loss Data Analytics, sections 5.2 and 5.3, sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-133.md
---

An actuary has to choose between the individual risk model and the collective risk model for a group life insurance policy with 80 employees. Each employee has a different amount of insurance and a different mortality rate.

Which reason best supports the individual risk model?

- A) It lets the number of deaths follow a Poisson distribution
- B) It assumes that the amounts paid are identically distributed
- C) It doesn't require the employees' lifetimes to be independent
- D) It keeps each employee's own probability of death and amount of insurance
- E) It removes the need to know the number of employees

## Explanation

The individual risk model adds one term for each policy or person, and the terms don't have to have the same distribution. Each employee's mortality rate and amount go in directly. The answer is **D**.

**Why not the others**

- **A** and **B** describe the collective risk model, which adds a random number of identically distributed claims.
- **C** Both models assume independence in their usual form. If one event could kill several employees, neither would hold without a change.
- **E** The number of terms in the individual risk model is fixed and known, so the number of employees is needed.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html), sections 5.2 and 5.3, on the two models.
