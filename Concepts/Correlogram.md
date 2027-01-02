---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:4790577ad392c68b93ad972f2ecfb1f78855a581e6c57806ab55a23b7de8b1ee
  sources:
    - "Dufour (McGill), Estimation of the mean and autocorrelations of a stationary process, p.5 §2.2 and p.6 Theorem 3.1 and §3.2: mean −(T−k)/(T(T−1)), E(r_1) = −1/T, normal approximation, sha256:d3799c9429201930714a93c83247320d6bfa7c320308699fb0ddddec63bb8a0b — https://www.jeanmariedufour.research.mcgill.ca/ResE/Dufour_2008_C_TS_Autocorrelations.pdf"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §2.8 trend and seasonality in ACF plots; §2.9, read 2027-01-02, sha256:b1fe80c17d0a15c810296d9b276b38316f9b5e6fe51c6a02fb47e85d459ba83b — https://otexts.com/fpp3/graphics.html"
    - "Exploration of Autocorrelation Concepts – BYU-Idaho Time Series, reading a correlogram (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:962c872f517f84ce974fa6efcafdb5282fe355fc22b96ac1f1734a6714827306 — https://byuistats.github.io/timeseries/chapter_2_lesson_3.html"
    - "White Noise and Random Walks - Part 1 – BYU-Idaho Time Series, multiple testing in a correlogram (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:d869ecc6d09a6de21c160eca2715e54f1af5b3c23ae40aacf268cc06e857e7f0 — https://byuistats.github.io/timeseries/chapter_4_lesson_1.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Correlogram.md
---

A **Correlogram** is a plot of the sample autocorrelations $r_k$ of a [[Time Series|time series]] against the lag $k$. It is drawn with bounds that mark how large an autocorrelation must be before it can be told apart from zero. It is the picture through which the [[Autocorrelation Function|autocorrelation function]] is read, both to identify a model and to check its residuals. The [[Partial Autocorrelation Function|partial autocorrelation function]] is plotted the same way.

For a [[White Noise|white noise]] series of $n$ observations, $r_k$ is approximately normal with mean $-1/n$ and variance $1/n$, so the approximate 95% bounds are

> $$
> \begin{aligned}
> & \text{95\% bounds for } r_k = -\frac{1}{n} \pm \frac{2}{\sqrt{n}} \\
> & \text{for white noise}
> \end{aligned}
> $$

For large $n$ the bounds are simply $\pm 2/\sqrt{n}$. If a question prints its own bounds, use the ones it gives.

The first bar is always $r_0 = 1$, and it is ignored when testing for autocorrelation. A series shows significant autocorrelation if at least one bar beyond lag 0 crosses the bounds, at an early lag or a later one. A series whose bars all lie within the bounds is consistent with white noise.

> [!example]- A series of $n = 100$ observations has $r_1 = 0.15$, $r_7 = 0.23$ and every other $r_k$ between $-0.1$ and $0.1$. Does it show significant autocorrelation? {Example}
> - The bounds are $-1/100 \pm 2/\sqrt{100} = -0.01 \pm 0.2$, from $-0.21$ to $0.19$.
> - $r_1 = 0.15$ is inside them.
> - $r_7 = 0.23$ is outside them, so the series shows significant autocorrelation.

## Patterns in a correlogram

1. A slow, near-linear decay from close to $1$ means a trend or other non-[[Stationarity|stationarity]]. [[Differencing|Difference]] the series before reading anything else.
2. Peaks at lags $12, 24, \ldots$ for monthly data, or $4, 8, \ldots$ for quarterly data, mean [[Seasonality|seasonality]].
3. A geometric decay, alternating in sign if the coefficient is negative, suggests an [[Autoregressive Model|AR]] model.
4. Spikes up to lag $q$ and nothing after suggest an [[Moving Average Model|MA($q$)]] model.
5. All bars inside the bounds look like white noise.

The slow decay shows that a trend is there, not which way it runs. A rising and a falling trend give the same correlogram, since $r_k$ is unchanged when every $x_t$ is replaced by $-x_t$. The correlogram measures linear correlation between observations at different lags. It says nothing about their distribution, such as whether they are normal.

> [!example]- What does the correlogram show? {Example}
> A series of $n = 96$ monthly claim counts has $r_1 = 0.91$, and its autocorrelations decline slowly to $0.55$ at lag 24, with local peaks at lags 12 and 24.
>
> > [!answer]-
> > - The bounds are about $\pm 2/\sqrt{96} = \pm 0.204$, and every bar is far outside them.
> > - The slow decay says the series is not stationary, with a trend in claim volume.
> > - The peaks at lags 12 and 24 say there is an annual cycle.
> > - No AR or MA order can be read until the trend and the seasonal pattern are removed, for example by a first difference and a lag-12 difference.

## Residual correlogram

After a model is fitted, the correlogram of its [[Residual|residuals]] should look like white noise. If it does not, the lag of the surviving spike says what is missing:

1. A spike at a short lag, such as lag 2 after an AR(1) fit, suggests the AR or MA order is too low.
2. A spike at the seasonal lag, 12 for monthly data or 4 for quarterly, suggests a seasonal term the model lacks.
3. Autocorrelations decaying slowly across many lags suggest a trend the model has not removed.

The bounds are pointwise 95% limits, so about 1 lag in 20 crosses them by chance. A few marginal breaches at unremarkable lags are weak evidence. A clear breach at a short lag or at the seasonal lag is not.

> [!example]- Is the model adequate? {Example}
> An AR(1) is fitted to 120 months of claim frequency. Its residual correlogram, plotted to lag 24, has $r_5 = 0.19$ and $r_{12} = 0.31$, with every other lag within $\pm 0.10$.
>
> > [!answer]-
> > - The bounds are about $\pm 2/\sqrt{120} = \pm 0.183$.
> > - $r_5 = 0.19$ is only just outside, at an unremarkable lag. With 24 lags plotted, about $24/20 = 1.2$ breaches are expected by chance.
> > - $r_{12} = 0.31$ is well outside, at the seasonal lag.
> > - The model is not adequate: it has left the annual pattern in the residuals, so a seasonal term is needed.

> [!trap] A trending series in the correlogram
> On a trending series nearly every bar is significant, and the plot says nothing about the AR or MA order. Remove the trend first, as described in [[Deterministic and Stochastic Trend]], then read the correlogram of what remains.
