---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:17356371879504fa9230623a1b17d0a82af41113d3aa935de5d85c37b2be44d6
  sources:
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §3.2-3.4: components, 2×m moving average weights, classical decomposition, read 2027-01-02, sha256:a34c7f8fc5726dd8bc5910967a1135b881d4096d84a70ee5b0a90780e5ca4984 — https://otexts.com/fpp3/decomposition.html"
    - "Multiplicative Models – BYU-Idaho Time Series, centred moving average and seasonal effects (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:fb183b0ff86791c651ad7199ebf520ec540a4c93624e1386a9f57562b8006850 — https://byuistats.github.io/timeseries/chapter_1_lesson_5.html"
    - "R: Classical Seasonal Decomposition by Moving Averages, decompose(): additive and multiplicative models, symmetric window, sha256:e29ee62a2e4e806082508c64437d415e423d0f6aa734935ab925eb2053b8799c — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/decompose.html"
    - "Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, p.92: trend m_t, sha256:4b28ba38212632bb40a078bc297d34212d88e71f459e4d16c23a15d5523b8ccb — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_5"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Time Series Decomposition.md
---

![[Media/Figures/Time_Series_Decomposition.svg|340]]

A **Time Series Decomposition** is the split of a [[Time Series|time series]] into a trend, a seasonal effect and a random part, so each can be studied on its own. The additive decomposition is

> $$x_t = m_t + s_t + z_t$$

- $m_t$ is the [[Deterministic and Stochastic Trend|trend]].
- $s_t$ is the [[Seasonality|seasonal effect]].
- $z_t$ is the random part, usually correlated over time.

When the seasonal effect grows with the trend, the multiplicative decomposition $x_t = m_t \times s_t \times z_t$ is used instead.

## Estimating the trend

The trend is estimated by a moving average centred on $t$, with a window equal to the seasonal period. For monthly data the window is 12 months, and the centred moving average is

> $$
> \begin{aligned}
> & \hat{m}_t = \frac{\frac{1}{2}x_{t-6} + x_{t-5} + \cdots + x_{t+5} + \frac{1}{2}x_{t+6}}{12} \\
> & \text{for monthly data}
> \end{aligned}
> $$

The half weights at the ends keep the even-length window centred on $t$. For quarterly data the window runs from $x_{t-2}$ to $x_{t+2}$, with the half weights at the ends and the total divided by 4.

> [!example]- Five consecutive quarterly values are 880, 1,020, 1,150, 950 and 920. What is the centred moving average at the third quarter? {Example}
> - The window is centred on 1,150, with half weights on the two end values.
> - $\hat{m}_t = (440 + 1{,}020 + 1{,}150 + 950 + 460)/4 = 1{,}005$.

## Estimating the seasonal effect

In the additive decomposition, the seasonal effect at time $t$ is estimated by the observation minus the estimated trend:

> $$\hat{s}_t = x_t - \hat{m}_t$$

In the multiplicative decomposition it is $x_t/\hat{m}_t$. The estimates for each season are averaged over the years and adjusted so that the $s$ effects sum to zero, or average 1 when multiplicative. The seasonally adjusted series is $x_t - \hat{s}_t$.

> [!example]- A quarter's value is 1,150 and its centred moving average is 1,005. What is its seasonal effect under each decomposition? {Example}
> - Additive: $1{,}150 - 1{,}005 = 145$.
> - Multiplicative: $1{,}150/1{,}005 = 1.144$.

> [!trap] The moving average loses the ends
> A centred moving average of window $s$ has no value for the first and last $s/2$ observations. The most recent trend, the one a forecast needs, is the one the decomposition cannot estimate.
