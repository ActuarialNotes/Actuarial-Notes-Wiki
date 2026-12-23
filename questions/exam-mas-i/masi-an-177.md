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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6f0b4e700be3aa19ac307c1695f83b7ef7a99be7137455ae34bfef83071c2bee
  sources:
    - "Larsen, Generalized Linear Models, CAS Study Note, canonical link table, PDF pp.2-3 (normal identity, binomial logit, Poisson log, gamma inverse), sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf"
    - "R documentation, stats::family, default links: Gamma inverse, inverse.gaussian 1/mu^2, gaussian identity, binomial logit, poisson log, sha256:3b17399cb447b8a821f9c9bec00204b62ad54f64eb1af6d1e9101094320acfc4 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/family.html"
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
