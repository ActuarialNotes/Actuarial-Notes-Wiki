---
id: "capstone-an-015"
exam: "Exam ACIA-CAPSTONE"
topic: "ARCH Model"
learning_objective: "A5. Predictive analytics"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/ARCH+Model
  - Concepts/Stationarity
  - Concepts/Time+Series+Forecast
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:11ad21342f7f06b6f6c5cbe90f89640df5aced12d4c45b21048dda66a6c79538
  sources:
    - "Wikipedia, Autoregressive conditional heteroskedasticity, sha256:892755382a6186dd3801f13c532d12adccf43024d98818e908988b84b7a6fdb2 — https://en.wikipedia.org/wiki/Autoregressive_conditional_heteroskedasticity"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-015.md
---

The monthly return on an equity fund is modeled as

$$
y_t = 0.006 + \varepsilon_t, \qquad \text{Var}(\varepsilon_t \mid \varepsilon_{t-1}) = 0.0004 + 0.40\,\varepsilon_{t-1}^2
$$

The shocks are normal given the past. This month's return was $-4.4\%$.

## Part a (2 points)

Calculate the variance of next month's return, given this month's. Give your answer to four decimal places.

### Answer
0.0014

### Explanation

The shock is the return less its mean:

$$
\begin{align*}
\varepsilon_t &= -0.044 - 0.006 \\
&= -0.050 \\
\text{Var}(\varepsilon_{t+1} \mid \varepsilon_t) &= 0.0004 + 0.40(-0.050)^2 \\
&= \mathbf{0.0014}
\end{align*}
$$

- An answer of 0.0012 squares the return of $-4.4\%$ and not the shock.
- An answer of 0.0007 is the long-run variance, ${}0.0004/(1 - 0.40)$, which ignores this month's result.

## Part b (1 point)

What is the point forecast of next month's return, in percent? Give your answer to one decimal place.

### Answer
0.6

### Explanation

The shocks have mean 0 given the past, so the forecast is the mean of the series, **0.6%**. A large loss this month changes the variance of next month's return. It doesn't change its mean.

- An answer of $-4.4$ carries this month's return forward, as a random walk would.

## Part c (1 point)

An analyst tests whether this model suits the fund's returns. Which pattern supports it?

- A) The returns are autocorrelated, and so are their squares.
- B) The returns are autocorrelated, and their squares are not.
- C) The returns are not autocorrelated, and neither are their squares.
- D) The returns are not autocorrelated, and their squares are.

### Answer
D

### Explanation

The model's shocks are uncorrelated, so past returns say nothing about the direction of the next one. A large squared shock raises the next variance, so large squares tend to follow large squares. The answer is **D**.

- **A** and **B** need a mean that depends on past returns, such as an autoregressive term.
- **C** is the pattern of independent returns with a constant variance.
