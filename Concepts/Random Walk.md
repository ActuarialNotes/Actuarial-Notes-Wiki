---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:a5cb04c6b7b6813b23e8e4a30d4a3b681ed8f4948518e3ff028556a1b9dfc7b2
  sources:
    - "White Noise and Random Walks - Part 1 – BYU-Idaho Time Series, random walk, covariance tσ², autocorrelation 1/√(1 + k/t), slowly falling correlogram (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:d869ecc6d09a6de21c160eca2715e54f1af5b3c23ae40aacf268cc06e857e7f0 — https://byuistats.github.io/timeseries/chapter_4_lesson_1.html"
    - "White Noise and Random Walks - Part 2 – BYU-Idaho Time Series, differences are white noise; random walk with drift (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:a0ec9bdd7bb25541d79311fa146b675f617bd348932a19d558928a6bba922dfb — https://byuistats.github.io/timeseries/chapter_4_lesson_2.html"
    - "Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, p.138: ∇x_t = w_t, sha256:e18e5cf802be378a9843b9a9419c2a435a8be1ccf95f26e73e877a206b41b641 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_7"
    - "Wang (University of South Carolina), STAT 720 Time Series notes, pp.12, 22: random walk with drift, mean δt, covariance min(t, t+h)σ², sha256:38231699290fcf695e635e5bca31f19bedfdd7d2466afd1bb75aa8f93762a1ad — https://people.stat.sc.edu/wang528/Stat%20720/STAT720%20Notes.pdf"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), Table 5.2: naive forecast SD σ√h, read 2027-01-02, sha256:c8689247b16c40ad8c63fecc40649839a98528b7ef425ce87e3737d2ea8974fc — https://otexts.com/fpp3/toolbox.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Random Walk.md
---

![[Media/Figures/Random_Walk.svg|340]]

A **Random Walk** is a [[Time Series|time series]] $\{x_t\}$ in which each value is the previous value plus a [[White Noise|white noise]] term $w_t$ with variance $\sigma^2$:

> $$x_t = x_{t-1} + w_t$$

It is an [[Autoregressive Model|AR(1)]] model with coefficient $\alpha_1 = 1$, which is ARIMA$(0, 1, 0)$. Substituting back for the earlier values writes the series as its starting value plus the sum of the white noise terms:

> $$x_t = x_0 + w_1 + w_2 + \cdots + w_t$$

With $x_0$ fixed, the variance is

> $$
> \begin{aligned}
> & \text{Var}(x_t) = t\sigma^2 \\
> & \text{for a fixed } x_0
> \end{aligned}
> $$

and the autocorrelation between $x_t$ and $x_{t+k}$ is

> $$
> \begin{aligned}
> & \rho_k(t) = \frac{1}{\sqrt{1 + k/t}} \\
> & \text{for a fixed } x_0
> \end{aligned}
> $$

The variance grows with $t$ and the autocorrelation depends on it, so a random walk is not [[Stationarity|stationary]]. It wanders, with no mean to return to, and its sample [[Autocorrelation Function|autocorrelations]] start near 1 and decay very slowly.

> [!example]- A random walk starts at $x_0 = 100$, and its white noise has variance $\sigma^2 = 4$. What are the mean and standard deviation of $x_{25}$? {Example}
> - Each white noise term has mean zero, so $E[x_{25}] = 100$.
> - The variance is $25 \times 4 = 100$, so the standard deviation is $10$.

## Differencing a random walk

The first [[Differencing|difference]] of a random walk is

> $$\nabla x_t = x_t - x_{t-1} = w_t$$

The differenced series is white noise, so it is stationary. A random walk varies more than its differences do, because each value adds up all the earlier white noise terms.

> [!example]- Why is the standard deviation of a random walk's values larger than that of its first differences? {Example}
> - The first differences are the white noise terms, each with variance $\sigma^2$.
> - The value $x_t$ adds $t$ of those terms, and its variance $t\sigma^2$ grows with time.

## Random walk with drift

A random walk with drift $\delta$ adds a constant to each step:

> $$x_t = x_{t-1} + \delta + w_t$$

Its mean $x_0 + t\delta$ is a linear trend, but the trend is a [[Deterministic and Stochastic Trend|stochastic trend]], because each shock moves the level for good. The $h$-step forecast starts at the last observation and adds the drift for each step:

> $$\hat{x}_{t+h \mid t} = x_t + h\delta$$

The forecast error is the sum of $h$ white noise terms, so its standard deviation is $\sigma\sqrt{h}$. Without drift, the forecast is the last observation for every $h$.

> [!example]- A quarterly index follows $x_t = x_{t-1} + 1.4 + w_t$ with $\sigma = 3$, and $x_{40} = 218$. What is the forecast of $x_{43}$, with a 95% prediction interval? {Example}
> - The forecast is $218 + 3(1.4) = 222.2$.
> - The forecast error is $w_{41} + w_{42} + w_{43}$, with variance $3 \times 3^2 = 27$ and standard deviation $5.20$.
> - The interval is $222.2 \pm 1.96(5.20)$, from $212.0$ to $232.4$.

> [!trap] An AR(1) near 1 is not a random walk
> An AR(1) with $\alpha_1 = 0.98$ wanders like a random walk and has slowly decaying autocorrelations, but it is stationary and returns to its mean in the long run. Only $\alpha_1 = 1$ is a random walk.
