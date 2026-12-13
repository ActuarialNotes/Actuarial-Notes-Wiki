---
id: "masii-an-032"
exam: "Exam MAS-II"
topic: "Stationarity"
learning_objective: "Time Series with Constant Variance"
difficulty: easy
type: multiple-select
bloom: apply
wiki_link:
  - Concepts/Stationarity
  - Concepts/Random+Walk
  - Concepts/Autoregressive+Model
  - Concepts/Moving+Average+Model
  - Concepts/White+Noise
answer: "B, C, E"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:8bcacdfa512120b1f03dd022adb0ea933c4a5cdf637feff45f3cbe4dbb096e05
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-ii/masii-an-032.md
---
Let $\{w_t\}$ be white noise with variance $\sigma_w^2 > 0$. Which of the following time series are weakly stationary?

Select every option that applies.

- A) $x_t = x_{t-1} + w_t$, with $x_0 = 0$
- B) $x_t = w_t$
- C) $x_t = 0.5\,x_{t-1} + w_t$, started in the infinite past
- D) $x_t = 3 + 0.2\,t + w_t$
- E) $x_t = w_t + 0.9\,w_{t-1}$

## Explanation

A weakly stationary series has a constant mean and an autocovariance that depends only on the lag. The answer is **B, C and E**.

- **A** is not: a random walk has $\operatorname{Var}(x_t) = t\sigma_w^2$, which grows with time.
- **B** is: white noise has mean 0 and variance $\sigma_w^2$ at every time.
- **C** is: an AR(1) with $|\phi| = 0.5 < 1$ is stationary, with variance $\sigma_w^2/(1 - 0.25)$.
- **D** is not: its mean, $\mu_t = 3 + 0.2t$, changes with time. Removing the trend, or differencing, would leave a stationary series.
- **E** is: a finite moving average of white noise is stationary for any coefficients.
