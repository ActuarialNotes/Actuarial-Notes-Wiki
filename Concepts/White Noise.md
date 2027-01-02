---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:4c83cd445be2e0ae87b90b4af9a766a21bc42ecd84f002c072388c5ff8a4727b
  sources:
    - "Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, p.68 §4.2.2: definition of discrete and Gaussian white noise, sha256:90bb93bfb386ccc793b6d0090c34e0da5d9b524b3bbae9e298c4acc3e80d8eb8 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_4"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §2.9 95% of spikes within ±1.96/√T, read 2027-01-02, sha256:b1fe80c17d0a15c810296d9b276b38316f9b5e6fe51c6a02fb47e85d459ba83b — https://otexts.com/fpp3/graphics.html"
    - "Dufour (McGill), Estimation of the mean and autocorrelations of a stationary process, p.5 §2.2: √T r_k approximately N(0,1) for white noise, sha256:d3799c9429201930714a93c83247320d6bfa7c320308699fb0ddddec63bb8a0b — https://www.jeanmariedufour.research.mcgill.ca/ResE/Dufour_2008_C_TS_Autocorrelations.pdf"
    - "White Noise and Random Walks - Part 1 – BYU-Idaho Time Series, white noise properties; chance breaches (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:d869ecc6d09a6de21c160eca2715e54f1af5b3c23ae40aacf268cc06e857e7f0 — https://byuistats.github.io/timeseries/chapter_4_lesson_1.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/White Noise.md
---

![[Media/Figures/White_Noise.svg|340]]

**White Noise** is a [[Time Series|time series]] $\{w_t\}$ of uncorrelated variables with mean zero and the same variance $\sigma^2$. Its properties are

> $$E[w_t] = 0, \quad \text{Var}(w_t) = \sigma^2, \quad \text{Cov}(w_t, w_s) = 0 \ (t \ne s)$$

When the $w_t$ are also independent and normal, the series is **Gaussian white noise**. Uncorrelated variables are not necessarily independent, so the normality is an extra assumption. Some texts define white noise more strictly: the $w_t$ are independent and identically distributed with mean zero.

White noise is [[Stationarity|stationary]], and its autocorrelation is $\rho_k = 0$ for every lag $k \ge 1$. It cannot be forecast: future white noise terms have expectation zero, so they drop out of the point forecast of any time series model.

> [!example]- A series is $x_t = 50 + 2t + w_t$, with $\{w_t\}$ white noise. What is the forecast of $x_{21}$ made at time 20? {Example}
> - The future term $w_{21}$ has expectation zero, so it drops out of the forecast.
> - The forecast is $50 + 2(21) = 92$.

## White noise as a residual check

A fitted model has captured the dependence in a series when its residuals look like white noise. For white noise, about 95% of the sample autocorrelations $r_k$ of $n$ observations lie within the bounds

> $$
> \begin{aligned}
> & \text{Approximate 95\% bounds for } r_k = \pm \frac{2}{\sqrt{n}} \\
> & \text{for white noise, large } n
> \end{aligned}
> $$

- The bands are approximately 95% bounds, $\pm 1.96/\sqrt{n}$.

About one sample autocorrelation in 20 falls outside the bands by chance. A large value at a low lag is evidence of structure the model has missed.

> [!example]- After fitting a model to 100 observations, the residuals have $r_1 = 0.05$, $r_2 = -0.31$ and $r_3 = 0.08$. Are the residuals white noise? {Example}
> - The bands are $\pm 1.96/\sqrt{100} = \pm 0.196$.
> - $r_1$ and $r_3$ are inside the bands.
> - $r_2 = -0.31$ is outside, at a low lag.
> - The residuals are not white noise, so the model has missed structure at lag 2.
