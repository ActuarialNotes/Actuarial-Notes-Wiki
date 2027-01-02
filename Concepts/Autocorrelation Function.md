---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:9507c1f83844cc224c37244bba49d65e79d081179b602af9c5bb001a51c47c7c
  sources:
    - "Autocorrelation Concepts – BYU-Idaho Time Series, sample autocovariance and autocorrelation with divisor n (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:d4b082f9698357486b1844f8727f64b304e48911bc98782a6d36cce12e353668 — https://byuistats.github.io/timeseries/chapter_2_lesson_2.html"
    - "Dufour (McGill), Estimation of the mean and autocorrelations of a stationary process, p.3: c_k, r_k and Theorem 1.2(2), exact Var of the sample mean, sha256:d3799c9429201930714a93c83247320d6bfa7c320308699fb0ddddec63bb8a0b — https://www.jeanmariedufour.research.mcgill.ca/ResE/Dufour_2008_C_TS_Autocorrelations.pdf"
    - "Autoregressive (AR) Models – BYU-Idaho Time Series, ρ_k = α^k for |α| < 1 (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:b085e58ae4830445af7382634a34303532e27b1ba194e463b83ebcee7ff7076c — https://byuistats.github.io/timeseries/chapter_4_lesson_3.html"
    - "Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, p.122 eq. 6.3: zero beyond lag q, sha256:f4dcd2cfc8e8414d9ef6445c8a00d2454b7f86dbdc935858c896b2bb59d7dba8 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_6"
    - "R: Auto- and Cross- Covariance and -Correlation Function..., sample covariance and lag 0 autocorrelation of 1, sha256:508d1a5d5becad172a7f5b67d0aa2411a233c1c04e5031730600c24734d15517 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/acf.html"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §2.8-2.9, read 2027-01-02, sha256:b1fe80c17d0a15c810296d9b276b38316f9b5e6fe51c6a02fb47e85d459ba83b — https://otexts.com/fpp3/graphics.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Autocorrelation Function.md
---

![[Media/Figures/Autocorrelation_Function.svg|340]]

An **Autocorrelation Function** (ACF) is the correlation between the values of a [[Stationarity|stationary]] [[Time Series|time series]] $\{x_t\}$ that are $k$ periods apart, as a function of the lag $k$. The autocorrelation at lag $k$ is

> $$\rho_k = \frac{\gamma_k}{\gamma_0}$$

- $\gamma_k = \text{Cov}(x_t, x_{t+k})$ is the autocovariance at lag $k$, the same for every $t$ in a stationary series.
- $\gamma_0$ is the variance of the series.

$\rho_0 = 1$ always, and $\rho_k = \rho_{-k}$, so only positive lags are reported. Positive autocorrelation means successive values tend to sit on the same side of the mean. The same measure is read off the successive draws of a simulated Markov chain, $k$ iterations apart.

> [!example]- A stationary series has variance $\gamma_0 = 25$ and autocovariance $\gamma_2 = 10$ at lag 2. What is its autocorrelation at lag 2? {Example}
> - $\rho_2 = \gamma_2/\gamma_0 = 10/25 = 0.4$.

## Sample autocorrelation

From $n$ observations $x_1, \ldots, x_n$ with sample mean $\bar{x}$, the sample autocovariance at lag $k$ is

> $$c_k = \frac{1}{n}\sum_{t=1}^{n-k}(x_t - \bar{x})(x_{t+k} - \bar{x})$$

and the sample autocorrelation is

> $$r_k = \frac{c_k}{c_0} = \frac{\sum_{t=1}^{n-k}(x_t - \bar{x})(x_{t+k} - \bar{x})}{\sum_{t=1}^{n}(x_t - \bar{x})^2}$$

- The numerator sums only the $n - k$ available pairs, and the denominator sums over all $n$ observations.
- Both use the one overall mean $\bar{x}$, not a separate mean for each set of pairs.

> [!example]- What are the sample autocorrelations at lags 1 and 2 of the series $10, 11, 13, 12, 14$? {Example}
> - The mean is $\bar{x} = 12$, so the deviations are $-2, -1, 1, 0, 2$.
> - The squared deviations sum to $4 + 1 + 1 + 0 + 4 = 10$.
> - The lag-1 products of deviations sum to $(-2)(-1) + (-1)(1) + (1)(0) + (0)(2) = 1$, so $r_1 = 1/10 = 0.1$.
> - The lag-2 products sum to $(-2)(1) + (-1)(0) + (1)(2) = 0$, so $r_2 = 0$.

## Variance of the sample mean

Autocorrelation changes how well the sample mean of a stationary series estimates $\mu$. For $n$ observations, its variance is

> $$
> \begin{aligned}
> & \text{Var}(\bar{x}) = \frac{\gamma_0}{n}\left[1 + 2\sum_{k=1}^{n-1}\left(1 - \frac{k}{n}\right)\rho_k\right] \\
> & \text{for a stationary series}
> \end{aligned}
> $$

Positive autocorrelations make the variance larger than the $\gamma_0/n$ of independent observations.

> [!example]- A stationary series has variance 9, $\rho_1 = 0.5$ and no autocorrelation beyond lag 1. What is the variance of the mean of 10 observations? {Example}
> - Only the $k = 1$ term is not zero, so the bracket is $1 + 2(1 - 0.1)(0.5) = 1.9$.
> - The variance is $(9/10)(1.9) = 1.71$, against 0.9 for independent observations.

## Autocorrelation of AR and MA models

A stationary [[Autoregressive Model|AR(1)]] model $x_t = \alpha_1 x_{t-1} + w_t$ has autocorrelation

> $$
> \begin{aligned}
> & \rho_k = \alpha_1^{\,k} \\
> & \text{for } |\alpha_1| < 1
> \end{aligned}
> $$

The ACF of an AR model tails off geometrically, alternating in sign when $\alpha_1 < 0$. The ACF of a [[Moving Average Model|moving average]] MA($q$) model cuts off: $\rho_k = 0$ for every $k > q$. An ACF that decays gradually without cutting off rules out a pure MA model. The [[Partial Autocorrelation Function|partial autocorrelation function]] does the reverse job, cutting off for AR models.

> [!example]- An AR(1) model has $\alpha_1 = 0.7$. What are its autocorrelations at lags 1, 2 and 3? {Example}
> - $\rho_1 = 0.7$.
> - $\rho_2 = 0.7^2 = 0.49$.
> - $\rho_3 = 0.7^3 = 0.343$, so the ACF tails off rather than cutting off.

## Autocorrelation of residuals

After a model is fitted, the sample ACF of its [[Residual|residuals]] should look like [[White Noise|white noise]]. If every residual autocorrelation lies within the approximate bounds $\pm 2/\sqrt{n}$, no serial correlation remains and the model's order is adequate. The plot of the sample ACF with its bounds is the [[Correlogram|correlogram]].

Sample autocorrelations of a stationary series die out quickly. Autocorrelations that decay slowly over many lags suggest a non-stationary series, which calls for [[Differencing|differencing]].

> [!example]- An AR(1) is fitted to 100 observations, and the residuals have $r_1 = 0.05$, $r_2 = -0.12$ and $r_3 = 0.08$. Is serial correlation left in the residuals? {Example}
> - The bounds are $\pm 2/\sqrt{100} = \pm 0.2$.
> - All three residual autocorrelations lie inside them.
> - No serial correlation remains, so the AR(1) order is adequate on this evidence.
