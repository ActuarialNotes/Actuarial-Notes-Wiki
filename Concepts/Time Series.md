---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:de50e431372147383e5d9dec9035e2fffc3f1bf96546aa802084d0c7a06faa4f
  sources:
    - "Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, pp.121-122: autocovariance depends only on the lag, sha256:f4dcd2cfc8e8414d9ef6445c8a00d2454b7f86dbdc935858c896b2bb59d7dba8 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_6"
    - "Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, pp.67-68: white noise and residual series, sha256:90bb93bfb386ccc793b6d0090c34e0da5d9b524b3bbae9e298c4acc3e80d8eb8 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_4"
    - "Autocorrelation Concepts – BYU-Idaho Time Series, autocovariance, autocorrelation and their sample versions (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:d4b082f9698357486b1844f8727f64b304e48911bc98782a6d36cce12e353668 — https://byuistats.github.io/timeseries/chapter_2_lesson_2.html"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §2.3 trend, seasonal, cyclic; §2.8 slow ACF decay, read 2027-01-02, sha256:b1fe80c17d0a15c810296d9b276b38316f9b5e6fe51c6a02fb47e85d459ba83b — https://otexts.com/fpp3/graphics.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Time Series.md
---

![[Media/Figures/Time_Series.svg|340]]

A **Time Series** is a sequence of observations $\{x_t\}$ of one variable, recorded at successive times $t = 1, 2, \ldots, n$. Observations close together in time are usually correlated, and time series analysis models that dependence to explain the series and to forecast it.

For a [[Stationarity|stationary]] series, the dependence between observations $k$ time steps apart is measured by the autocovariance at lag $k$, which is

> $$\gamma_k = \text{Cov}(x_t, x_{t+k})$$

- $\gamma_k$ depends only on the lag $k$, not on $t$.

The lag $k$ autocorrelation $\rho_k = \gamma_k/\gamma_0$ is the correlation between observations $k$ periods apart. As a function of $k$ it is the [[Autocorrelation Function|autocorrelation function]], and its sample version is plotted as a [[Correlogram|correlogram]].

> [!example]- A stationary series has variance $\gamma_0 = 25$ and lag 1 autocovariance $\gamma_1 = 10$. What is the correlation between two consecutive observations? {Example}
> - The correlation between observations one period apart is $\rho_1 = \gamma_1/\gamma_0$.
> - $\rho_1 = 10/25 = 0.4$.

## Components of a time series

A time series is described by the features it shows over time:

1. **[[Deterministic and Stochastic Trend|Trend]]**: a long-run change in the mean level.
2. **[[Seasonality|Seasonal variation]]**: a pattern that repeats within each fixed period, such as each year.
3. **Cycles**: rises and falls with no fixed period.
4. **Random variation**: what remains, often modelled by [[White Noise|white noise]] or a stationary model.

A [[Time Series Decomposition|decomposition]] estimates the trend and the seasonal pattern and leaves the random part.

> [!example]- Monthly premium volume drifts upward over five years and spikes every January. What components does the series show? {Example}
> - The upward drift is a trend.
> - The January spike recurs every 12 months, so it is seasonal variation with period 12.

## Models for a time series

A series that is not stationary is first made stationary, by [[Differencing|differencing]] or by removing a fitted trend. The stationary part is then modelled by an [[Autoregressive Model|autoregressive model]], a [[Moving Average Model|moving average model]] or both, which together with the differencing make an [[ARIMA]] model. The fitted model gives a [[Time Series Forecast|forecast]] with a [[Prediction Interval|prediction interval]].

> [!example]- The sample autocorrelations of a series stay large and positive for many lags. What does this suggest, and what is done next? {Example}
> - Autocorrelations that decay very slowly are the sign of a series that is not stationary.
> - The series is differenced, and the differences are checked for stationarity before a model is fitted.
