---
id: "cas5-an-015"
exam: "Exam 5"
topic: "Deviance"
learning_objective: "Ratemaking"
difficulty: medium
type: multiple-select
bloom: understand
wiki_link:
  - Concepts/Deviance
  - Concepts/Generalized+Linear+Model
  - Concepts/Model+Fit
answer: "A, C, E"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:ef394a229f75283501a93313f014a64e2e5bab414c69a957010f1eb72ddb0d55
  sources:
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.10, measures of deviance, p.180 (PDF p.192), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating (CAS Monograph 5, 2nd ed.), §§6.2.1-6.2.2, pp.64-66 (PDF pp.74-76), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-5/cas5-an-015.md
---

An actuary is using deviance to compare generalized linear models for a classification analysis. Which of the following statements are true? Select every option that applies.

- A) Deviance is a single figure that measures how much the fitted values differ from the observations
- B) Of two nested models fitted to the same data, the one with more parameters has the higher deviance
- C) AIC and BIC can be used to compare two models when neither is nested in the other
- D) A chi-square test on the drop in scaled deviance is designed for models that are not nested
- E) A deviance test weighs the gain in accuracy from added variables against the extra parameters

## Explanation

The answer is **A, C, E**.

- **A** is true. A smaller deviance means the fitted values are closer to the observations.
- **B** is false. Adding parameters never raises the deviance, so the larger model's is the same or lower.
- **C** is true. AIC and BIC each give a model its own score, so the two models don't have to be nested.
- **D** is false. The chi-square and F tests on the change in deviance compare nested models, where one model's variables are a subset of the other's.
- **E** is true. The larger model always fits at least as well, so the test asks whether the improvement is worth the parameters it took.
