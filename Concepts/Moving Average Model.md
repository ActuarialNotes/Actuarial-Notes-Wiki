---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:4c8605b32df105396ef8fed5e08650800579014567d09e71bcf8ea8423f9d3af
  sources:
    - "Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, p.122 eqs 6.1-6.3: MA(q) definition, variance σ²(1+β1²+…+βq²), ρ(k), sha256:f4dcd2cfc8e8414d9ef6445c8a00d2454b7f86dbdc935858c896b2bb59d7dba8 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_6"
    - "Moving Average (MA) Models – BYU-Idaho Time Series, MA(q) autocorrelation, invertibility theorem, ACF/PACF table (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:20f4f7c05781e8ace7a6718c9f22a05b4aac072488fc52c157e180e96714a387 — https://byuistats.github.io/timeseries/chapter_6_lesson_1.html"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), Ch.9 §9.4 invertibility limits, read 2027-01-02, sha256:b47f4229b3706c5257a99aeb8c1b13f89bd6cdb4d977b804f37f384911b67c7b — https://otexts.com/fpp3/arima.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Moving Average Model.md
---

![[Media/Figures/Moving_Average_Model.svg|340]]

A **Moving Average Model** of order $q$, MA($q$), expresses the value $x_t$ of a [[Time Series|time series]] as the current [[White Noise|white noise]] term plus a linear combination of the previous $q$ white noise terms. The MA($q$) model is

> $$x_t = w_t + \beta_1 w_{t-1} + \beta_2 w_{t-2} + \cdots + \beta_q w_{t-q}$$

- $\beta_1, \ldots, \beta_q$ are the model's coefficients.
- $w_t$ has mean 0 and variance $\sigma^2$.

A series with mean $\mu$ adds $\mu$ to the right-hand side. A shock affects the series for exactly $q$ periods and then leaves it. An MA model is the "MA" in [[ARIMA]]. Its [[Autocorrelation Function|ACF]] cuts off after lag $q$, and its [[Partial Autocorrelation Function|PACF]] tails off.

An MA model is always [[Stationarity|stationary]], because a finite sum of white noise terms has a constant mean and variance whatever the coefficients. The condition on the coefficients is invertibility: every root of $1 + \beta_1\mathbf{B} + \cdots + \beta_q\mathbf{B}^q = 0$ lies outside the unit circle. A pure [[Autoregressive Model|autoregressive model]] has no MA terms, so it is always invertible.

> [!example]- A series follows $x_t = 50 + w_t + 0.4w_{t-1}$, and the latest estimated noise term is $\hat{w}_t = -3$. What are the forecasts of $x_{t+1}$ and $x_{t+2}$? {Example}
> - The future noise terms are forecast as 0.
> - $\hat{x}_{t+1} = 50 + 0.4(-3) = 48.8$.
> - $\hat{x}_{t+2} = 50$, because the shock at time $t$ has left the model after one period.

## Variance and autocorrelation of an MA($q$) model

With $\beta_0 = 1$, the variance of an MA($q$) model is

> $$\text{Var}(x_t) = \sigma^2\sum_{i=0}^{q}\beta_i^2, \quad \beta_0 = 1$$

and its autocorrelation at lag $k$ is

> $$
> \begin{aligned}
> & \rho_k = \frac{\sum_{i=0}^{q-k}\beta_i\,\beta_{i+k}}{\sum_{i=0}^{q}\beta_i^2} \\
> & \text{for } k = 1, \ldots, q \text{, and } 0 \text{ for } k > q
> \end{aligned}
> $$

> [!example]- What are the autocorrelations of $x_t = w_t + 0.5w_{t-1} + 0.4w_{t-2}$? {Example}
> - The sum of the squared coefficients is $1 + 0.25 + 0.16 = 1.41$.
> - $\rho_1 = [1(0.5) + 0.5(0.4)]/1.41 = 0.7/1.41 = 0.496$.
> - $\rho_2 = 1(0.4)/1.41 = 0.284$, and $\rho_k = 0$ beyond lag 2.

## The MA(1) model

The MA(1) model $x_t = w_t + \beta_1 w_{t-1}$ has variance and lag-1 autocorrelation

> $$\text{Var}(x_t) = \sigma^2(1 + \beta_1^2)$$

> $$\rho_1 = \frac{\beta_1}{1 + \beta_1^2}$$

Its autocorrelations at lags 2 and beyond are 0. The lag-1 autocorrelation of an MA(1) can never exceed $0.5$ in absolute value.

> [!example]- A series follows $x_t = 50 + w_t + 0.4w_{t-1}$ with $\sigma^2 = 25$. What are its variance and its lag-1 autocorrelation? {Example}
> - $\text{Var}(x_t) = 25(1 + 0.4^2) = 25(1.16) = 29$.
> - $\rho_1 = 0.4/1.16 = 0.345$.

> [!trap] An MA(1) cannot have a large lag-1 autocorrelation
> A sample ACF with $r_1 = 0.7$ that cuts off after lag 1 does not fit an MA(1), whose $|\rho_1|$ is at most $0.5$.
