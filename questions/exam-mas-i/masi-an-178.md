---
id: "masi-an-178"
exam: "Exam MAS-I"
topic: "Deviance"
learning_objective: "Extended Linear Models"
difficulty: medium
type: multiple-select
bloom: understand
wiki_link:
  - Concepts/Deviance
  - Concepts/Generalized+Linear+Model
answer: "B, C, E"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f5efc866e3d6028f5224c1c32f2c3d2190f02d84b476ac5e7f25a9c01c1be728
  sources:
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §6.1.2-6.2.1 PDF pp.73-75 (deviance definitions and note 12, saturated deviance zero, same distribution needed, added predictors), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-i/masi-an-178.md
---
The deviance of a generalized linear model fitted by maximum likelihood is defined as $2[l_{\text{sat}} - l(\hat{\boldsymbol\beta})]$, where $l_{\text{sat}}$ is the log-likelihood of the saturated model and $l(\hat{\boldsymbol\beta})$ is the maximized log-likelihood of the fitted model.

Which of the following statements about this deviance are true?

Select every option that applies.

- A) A model with a lower deviance will always predict new data better
- B) Adding a predictor to a model never increases its deviance
- C) For a normal response with the identity link and variance $\sigma^2$, the deviance equals the residual sum of squares divided by $\sigma^2$
- D) The deviances of a Poisson model and a gamma model of the same data can be compared to choose between them
- E) The saturated model has a deviance of 0

## Explanation

The deviance is twice the gap between the saturated model's log-likelihood and the fitted model's. The answer is **B, C and E**.

- **A** does not hold: the deviance measures fit to the data the model was fitted on. A model with more parameters always fits better there and can predict new data worse.
- **B** holds: the larger model can set the new coefficient to 0, so its maximized log-likelihood is at least as large, and its deviance at least as small.
- **C** holds: the normal log-likelihoods differ by $\sum (y_i - \hat\mu_i)^2 / (2\sigma^2)$, and the deviance is twice that.
- **D** does not hold: each deviance is measured against its own distribution's saturated likelihood, so the two are on different scales. Models are compared by deviance only when they share a response distribution (and one is nested in the other for the likelihood ratio test).
- **E** holds: the saturated model fits every observation exactly, so $l(\hat{\boldsymbol\beta}) = l_{\text{sat}}$.
