---
id: "masii-an-033"
exam: "Exam MAS-II"
topic: "Partial Autocorrelation Function"
learning_objective: "Time Series with Constant Variance"
difficulty: medium
type: multiple-select
bloom: understand
wiki_link:
  - Concepts/Partial+Autocorrelation+Function
  - Concepts/Autocorrelation+Function
  - Concepts/Autoregressive+Model
  - Concepts/Moving+Average+Model
answer: "A, B, E"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:6f6f0c2b86ed3f7ce474e9bba1607eec26e489becc2e80a75dba9193efca8d6d
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-ii/masii-an-033.md
---
Which of the following statements about the autocorrelation function (ACF) and the partial autocorrelation function (PACF) of a stationary series are true?

Select every option that applies.

- A) The PACF of an AR($p$) model is 0 at every lag beyond $p$
- B) The ACF of an MA($q$) model is 0 at every lag beyond $q$
- C) The ACF of an AR(1) model is 0 at every lag beyond 1
- D) The PACF of an MA(1) model is 0 at every lag beyond 1
- E) The ACF of white noise is 0 at every lag other than 0

## Explanation

The two functions identify the order of a model by where one of them cuts off: an AR($p$) model's PACF cuts off after lag $p$ while its ACF tails off, and an MA($q$) model's ACF cuts off after lag $q$ while its PACF tails off. The answer is **A, B and E**.

- **A** holds: once $x_{t-1}, \ldots, x_{t-p}$ are accounted for, earlier values add nothing to an AR($p$) model.
- **B** holds: two values more than $q$ apart share no white-noise terms.
- **C** does not: the AR(1) ACF is $\rho(h) = \phi^h$, which decays geometrically and never reaches 0. It is the PACF that cuts off after lag 1.
- **D** does not: the MA(1) PACF tails off. It is the ACF that cuts off after lag 1.
- **E** holds: white noise values at different times are uncorrelated.
