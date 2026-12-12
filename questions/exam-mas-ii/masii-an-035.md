---
id: "masii-an-035"
exam: "Exam MAS-II"
topic: "Autoregressive Model"
learning_objective: "Time Series with Constant Variance"
difficulty: medium
type: fill-in
bloom: apply
wiki_link:
  - Concepts/Autoregressive+Model
  - Concepts/Stationarity
answer: "61.4|61.9|60"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ae6648d61adc6533a952009e9e3be7b1570e9e6ccb21b711a2da9e4e9c1335c6
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-ii/masii-an-035.md
---
A stationary series follows $x_t = 12 + 0.5\,x_{t-1} + 0.3\,x_{t-2} + w_t$, where $w_t$ is white noise. The latest values are $x_9 = 58$ and $x_{10} = 64$.

The one-step forecast of $x_{11}$ is {{1}}, the two-step forecast of $x_{12}$ is {{2}}, and the series' mean, which the forecasts approach as the horizon grows, is {{3}}.

## Explanation

A forecast replaces each future noise term by its mean, 0, and each future value by its own forecast:

$$
\begin{align*}
\hat{x}_{11} &= 12 + 0.5(64) + 0.3(58) = \mathbf{61.4} \\
\hat{x}_{12} &= 12 + 0.5(61.4) + 0.3(64) = \mathbf{61.9} \\
\mu &= \frac{12}{1 - 0.5 - 0.3} = \mathbf{60}
\end{align*}
$$

**Common wrong entries**

- **12** for the mean is the constant alone. The mean of a model with a constant is the constant divided by one minus the coefficients.
- **60.1** for the two-step forecast keeps $x_9 = 58$ at lag 2. At $t = 12$ the second lag is $x_{10} = 64$: each step moves both lags forward.
