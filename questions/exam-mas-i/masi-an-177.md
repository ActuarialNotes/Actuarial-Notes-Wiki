---
id: "masi-an-177"
exam: "Exam MAS-I"
topic: "Link Function"
learning_objective: "Extended Linear Models"
difficulty: easy
type: multiple-select
bloom: remember
wiki_link:
  - Concepts/Link+Function
  - Concepts/Generalized+Linear+Model
  - Concepts/Exponential+Family
answer: "A, C, D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:6f0b4e700be3aa19ac307c1695f83b7ef7a99be7137455ae34bfef83071c2bee
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-i/masi-an-177.md
---
Every exponential-family distribution has a canonical link function. Which of the following pair a GLM response distribution with its **canonical** link?

Select every option that applies.

- A) Poisson with the log link
- B) Gamma with the log link
- C) Binomial with the logit link
- D) Normal with the identity link
- E) Inverse Gaussian with the log link

## Explanation

The canonical link sets the linear predictor equal to the natural parameter $\theta$ of the exponential-family form $f(y) = \exp\{[y\theta - b(\theta)]/\phi + c(y, \phi)\}$. The answer is **A, C and D**.

- **A** applies: the Poisson's natural parameter is $\ln \mu$.
- **B** does not: the gamma's canonical link is the inverse, $\mu^{-1}$ (or $-\mu^{-1}$, by sign convention). The log link is the one most often used with a gamma in ratemaking, which is why it is mistaken for the canonical one.
- **C** applies: the binomial's natural parameter is $\ln\dfrac{\pi}{1 - \pi}$.
- **D** applies: the normal's natural parameter is $\mu$ itself.
- **E** does not: the inverse Gaussian's canonical link is $\mu^{-2}$.
