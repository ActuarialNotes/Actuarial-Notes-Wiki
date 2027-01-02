---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e0aec2c32091ff290cb8440f3db872c20732cead3637b6833d87700467eb465c
  sources:
    - "Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, pp.121-122: strict and second-order stationarity; MA processes are stationary, sha256:f4dcd2cfc8e8414d9ef6445c8a00d2454b7f86dbdc935858c896b2bb59d7dba8 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_6"
    - "Autoregressive (AR) Models – BYU-Idaho Time Series, characteristic equation and stationarity of AR processes (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:b085e58ae4830445af7382634a34303532e27b1ba194e463b83ebcee7ff7076c — https://byuistats.github.io/timeseries/chapter_4_lesson_3.html"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), Ch.9 §9.1 signs of non-stationarity; §9.3 −1 < φ1 < 1, read 2027-01-02, sha256:b47f4229b3706c5257a99aeb8c1b13f89bd6cdb4d977b804f37f384911b67c7b — https://otexts.com/fpp3/arima.html"
    - "White Noise and Random Walks - Part 1 – BYU-Idaho Time Series, random walk covariance tσ² (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:d869ecc6d09a6de21c160eca2715e54f1af5b3c23ae40aacf268cc06e857e7f0 — https://byuistats.github.io/timeseries/chapter_4_lesson_1.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Stationarity.md
---

![[Media/Figures/Stationarity.svg|340]]

**Stationarity** is the property of a [[Time Series|time series]] whose mean and autocovariances do not change over time. A series $\{x_t\}$ is second-order stationary when, for every $t$,

> $$E[x_t] = \mu$$

> $$\text{Cov}(x_t, x_{t+k}) = \gamma_k$$

- $\gamma_k$ depends only on the lag $k$.

Taking $k = 0$, the variance $\gamma_0$ is also constant. A series is stationary in the mean when $E[x_t]$ is constant, and stationary in the variance when $\text{Var}(x_t)$ is constant. Strict stationarity, which needs the whole joint distribution to be unchanged by a shift in time, is a stronger condition.

> [!example]- A random walk $x_t = x_{t-1} + w_t$ starts at $x_0 = 0$, and its white noise has variance $\sigma^2$. Is it stationary? {Example}
> - Its mean is $0$ at every $t$, so it is stationary in the mean.
> - Its variance is $t\sigma^2$, which grows with $t$.
> - It is not stationary in the variance, so it is not stationary.

The signs that a series is not stationary are a trend in its level, a variance that changes over time, and sample [[Autocorrelation Function|autocorrelations]] that decay very slowly and nearly linearly. A stationary series has autocorrelations that die out quickly. [[Differencing]] removes a stochastic trend, and a log transform steadies a variance that grows with the level.

## Stationarity of an AR(1) model

The [[Autoregressive Model|AR(1)]] model is

> $$
> \begin{aligned}
> & x_t = \alpha_1 x_{t-1} + w_t \\
> & \text{stationary if and only if } |\alpha_1| < 1
> \end{aligned}
> $$

- $\{w_t\}$ is [[White Noise|white noise]].
- The model is stationary if and only if $\lvert \alpha_1 \rvert < 1$.

A constant added to the model shifts the mean but does not change this condition. At $\alpha_1 = 1$ the model is a [[Random Walk|random walk]].

> [!example]- Which of $x_t = 0.9x_{t-1} + w_t$, $x_t = -0.5x_{t-1} + w_t$ and $x_t = 1.1x_{t-1} + w_t$ are stationary? {Example}
> - $\lvert 0.9 \rvert < 1$ and $\lvert -0.5 \rvert < 1$, so the first two are stationary.
> - $\lvert 1.1 \rvert > 1$, so the third is not.

## Stationarity of an AR($p$) model

An AR($p$) model $x_t = \alpha_1 x_{t-1} + \cdots + \alpha_p x_{t-p} + w_t$ is stationary when every root of its characteristic equation is greater than 1 in absolute value. The characteristic equation, written in the [[Backward Shift Operator|backward shift operator]] $\mathbf{B}$, is

> $$
> \begin{aligned}
> & 1 - \alpha_1\mathbf{B} - \cdots - \alpha_p\mathbf{B}^p = 0 \\
> & \text{stationary when every root has } |\mathbf{B}| > 1
> \end{aligned}
> $$

A [[Moving Average Model|moving average model]] of finite order is stationary for any coefficients.

> [!example]- Is $x_t = 0.5x_{t-1} + 0.6x_{t-2} + w_t$ stationary? {Example}
> - The characteristic equation is $1 - 0.5\mathbf{B} - 0.6\mathbf{B}^2 = 0$.
> - Its roots are $\mathbf{B} = 0.940$ and $\mathbf{B} = -1.773$.
> - The root $0.940$ is less than 1 in absolute value, so the model is not stationary.
