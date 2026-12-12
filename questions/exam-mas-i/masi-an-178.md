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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:53509242e666eb392d7caceb0b26f18a9ca3afcc2527fa20aab072acd94cfe9c
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-i/masi-an-178.md
---
Which of the following statements about the deviance of a generalized linear model fitted by maximum likelihood are true?

Select every option that applies.

- A) A model with a lower deviance will always predict new data better
- B) Adding a predictor to a model never increases its deviance
- C) For a normal response with the identity link, the deviance equals the residual sum of squares
- D) The deviances of a Poisson model and a gamma model of the same data can be compared to choose between them
- E) The saturated model has a deviance of 0

## Explanation

The scaled deviance is $D^* = 2[l_{\text{sat}} - l(\hat{\boldsymbol\beta})]$, twice the gap between the fitted model's maximized log-likelihood and the saturated model's. The answer is **B, C and E**.

- **A** does not hold: the deviance measures fit to the data the model was fitted on. A model with more parameters always fits better there and can predict new data worse.
- **B** holds: the larger model can set the new coefficient to 0, so its maximized log-likelihood is at least as large, and its deviance at least as small.
- **C** holds: the normal log-likelihood gives $D = \sum (y_i - \hat\mu_i)^2$.
- **D** does not hold: each deviance is measured against its own distribution's saturated likelihood, so the two are on different scales. Models are compared by deviance only when they share a response distribution (and one is nested in the other for the likelihood ratio test).
- **E** holds: the saturated model fits every observation exactly, so $l(\hat{\boldsymbol\beta}) = l_{\text{sat}}$.
