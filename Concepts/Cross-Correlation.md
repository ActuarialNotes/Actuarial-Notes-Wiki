---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:1b5447b5ab4564f3cb4c5c58dd244210ee592e3bc8266acfe9394421c9bb339a
  sources:
    - "Leading Variables and Associated Variables – BYU-Idaho Time Series, sample ccvf and ccf, x_{t+k} against y_t (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:9912446fb71050f660e855c915071593c7d3e610b1ed3599e4267135fdc6ba07 — https://byuistats.github.io/timeseries/chapter_3_lesson_1.html"
    - "Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, pp.45-46: leading variables; building activity lags approvals by one quarter, sha256:aa814aba1c6b51c7ecf76c9b89ce562cef652e8ab2c2d6dc75848d2e2acbea4a — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_3"
    - "Bartlett (UC Berkeley), Stat 153 Lecture 24, pp.6-10: jointly stationary series, ρ_xy(h) = ρ_yx(−h), lagged model, 1/√n when one series is white, sha256:e3199df56029bee331d7e383ea32297ba2068c294bfef730baeebc3663945d77 — https://www.stat.berkeley.edu/~bartlett/courses/153-fall2005/lectures/24.pdf"
    - "R: Auto- and Cross- Covariance and -Correlation Function..., ccf(x, y) estimates the correlation of x[t+k] and y[t]; lag in units of time, sha256:508d1a5d5becad172a7f5b67d0aa2411a233c1c04e5031730600c24734d15517 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/acf.html"
    - "Penn State STAT 510, Lesson 8 (R: correlation of x_{t+h} and y_t, h negative means x leads; Minitab: x_t with y_{t+h}), read 2027-01-02 — https://online.stat.psu.edu/stat510/Lesson08"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Cross-Correlation.md
---

The **Cross-Correlation** of two [[Time Series|time series]] $x_t$ and $y_t$ at lag $h$, $\rho_{xy}(h)$, is the correlation between $x_{t+h}$ and $y_t$, one series set against the other shifted by $h$ periods. Read across the lags as the **cross-correlation function** (ccf), it shows whether one series **leads** the other.

The **cross-covariance function** (ccvf) is the [[Covariance|covariance]] of the pairs $(x_{t+h}, y_t)$:

> $$\gamma_{xy}(h) = \mathrm{Cov}(x_{t+h},\, y_t) = E\big[(x_{t+h} - \mu_x)(y_t - \mu_y)\big]$$

- $\mu_x$ and $\mu_y$ are the means of the two series.

It depends on the lag $h$ alone when the two series are **jointly stationary**: each is [[Stationarity|stationary]], and the cross-covariance does not change with $t$. The cross-correlation is

> $$\rho_{xy}(h) = \frac{\gamma_{xy}(h)}{\sqrt{\gamma_x(0)\,\gamma_y(0)}}$$

- $\gamma_x(0)$ and $\gamma_y(0)$ are the variances of the two series.
- $-1 \le \rho_{xy}(h) \le 1$.

With $y = x$ the ccf is the [[Autocorrelation Function|ACF]]. Unlike the ACF, the ccf is not symmetric: $\rho_{xy}(h) \ne \rho_{xy}(-h)$ in general. Instead $\rho_{xy}(h) = \rho_{yx}(-h)$, so the plot runs over negative and positive lags, and swapping the two series mirrors it.

## Sample cross-correlation

From $n$ observations of each series, the sample cross-covariance at lag $h \ge 0$ is

> $$\hat{\gamma}_{xy}(h) = \frac{1}{n}\sum_{t=1}^{n-h}(x_{t+h} - \bar{x})(y_t - \bar{y})$$

- $\bar{x}$ and $\bar{y}$ are the sample means.

As in the sample ACF, the sum has $n - h$ terms but is divided by $n$. Negative lags come from $\hat{\gamma}_{xy}(-h) = \hat{\gamma}_{yx}(h)$. The sample cross-correlation is

> $$\hat{\rho}_{xy}(h) = \frac{\hat{\gamma}_{xy}(h)}{\sqrt{\hat{\gamma}_x(0)\,\hat{\gamma}_y(0)}}$$

- $\hat{\gamma}_x(0)$ and $\hat{\gamma}_y(0)$ are the lag-0 sample autocovariances, each series' sum of squared deviations divided by $n$.

The autocovariances at lag $h$ do not enter the denominator.

> [!example]- What are the sample cross-correlations at lags $-1$, $0$ and $1$, and which series leads? {Example}
> Over six quarters an insurer wrote $x_t = 3, 6, 4, 7, 5, 5$ (hundreds of new policies) and received $y_t = 5, 3, 6, 4, 6, 6$ (tens of claims).
>
> > [!answer]-
> > - Both means are $5$, so the deviations are $(-2, 1, -1, 2, 0, 0)$ for $x$ and $(0, -2, 1, -1, 1, 1)$ for $y$.
> > - Their sums of squares are $10$ and $8$. The $1/n$ factors cancel, so each $\hat{\rho}_{xy}(h)$ is a sum of deviation products divided by $\sqrt{10 \times 8} = 8.944$.
> > - Lag $-1$ pairs $x_{t-1}$ with $y_t$: $(-2)(-2) + (1)(1) + (-1)(-1) + (2)(1) + (0)(1) = 8$, so $\hat{\rho}_{xy}(-1) = 8/8.944 = 0.894$.
> > - Lag $0$ pairs $x_t$ with $y_t$: $0 - 2 - 1 - 2 + 0 + 0 = -5$, so $\hat{\rho}_{xy}(0) = -5/8.944 = -0.559$.
> > - Lag $1$ pairs $x_{t+1}$ with $y_t$: $0 + 2 + 2 + 0 + 0 = 4$, so $\hat{\rho}_{xy}(1) = 4/8.944 = 0.447$.
> > - Lag $-1$ is the peak, so **new policies lead claims by one quarter**.
> > - The lag-0 correlation is negative, so correlating the two columns side by side would have missed the relationship.

## Reading lead and lag

In R, `ccf(x, y)` at lag $k$ estimates the correlation between $x_{t+k}$ and $y_t$, and `type = "covariance"` gives the ccvf. A peak at a **negative** lag $h = -\ell$ means $x_{t-\ell}$ moves with $y_t$, so $x$ **leads** $y$ by $\ell$ periods. A peak at a positive lag means $x$ lags $y$. A negative peak means the two move in opposite directions. R returns and plots the lag in units of time, not observations, so on a quarterly `ts` object a one-quarter lead peaks at $-0.25$.

The peak marks the lead because, if $y_t = A x_{t-\ell} + w_t$ with noise $w_t$ uncorrelated with $x_t$, then $\gamma_{yx}(h) = A\,\gamma_x(h - \ell)$. The cross-covariance is the input's own autocovariance moved to lag $\ell$, and it is largest in absolute value there.

## Significance bounds

If $x_t$ and $y_t$ are independent and at least one of them is iid [[White Noise|white noise]] (independent, not merely uncorrelated), $\hat{\rho}_{xy}(h)$ is approximately normal with mean $0$ and standard deviation $1/\sqrt{n}$. Values outside $\pm 2/\sqrt{n}$ then point to a real relationship.

When both series carry their own structure (a [[Deterministic and Stochastic Trend|trend]] or a seasonal cycle), independent series can show sizeable cross-correlations. Remove the trend, or **prewhiten** one series (strip its own structure so that what is left is white noise), before reading the plot.

> [!example]- Which of these cross-correlations are significant, and what do they say? {Example}
> Over $n = 100$ months, $x_t$ is the monthly change in a construction-cost index, already prewhitened to iid white noise, and $y_t$ is the monthly change in average property claim severity. The sample variances are $\hat{\gamma}_x(0) = 0.36$ and $\hat{\gamma}_y(0) = 2.25$, and the sample cross-covariances are:
>
> | $h$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
> |:-:|:-:|:-:|:-:|:-:|:-:|:-:|
> | $\hat{\gamma}_{xy}(h)$ | $0.063$ | $0.405$ | $0.108$ | $0.045$ | $-0.081$ | $0.027$ |
>
> > [!answer]-
> > - The denominator is $\sqrt{0.36 \times 2.25} = 0.9$.
> > - Dividing each cross-covariance by $0.9$ gives $\hat{\rho}_{xy}(h) = 0.07,\ 0.45,\ 0.12,\ 0.05,\ -0.09,\ 0.03$ for $h = -3, \ldots, 2$.
> > - $x_t$ is iid white noise, so the bounds $\pm 2/\sqrt{100} = \pm 0.2$ apply.
> > - Only lag $-2$ is outside them, so **cost changes lead severity changes by two months**.
> > - The positive sign says they move in the same direction, which makes $x_{t-2}$ a candidate predictor of $y_t$.

## Use in forecasting

A related variable that leads the one to be forecast by one or more periods is an efficient basis for a [[Time Series Forecast|forecast]]. The closer the relationship and the longer the lead, the better. Cowpertwait's example is Australian building activity, which tends to lag building approvals by about a quarter. The lags the ccf picks out are candidate predictors in a lagged [[Linear Regression|regression]] of $y_t$ on past values of $x_t$.

> [!trap] Reading the sign of the lag backwards
> In R's `ccf(x, y)`, a peak at a negative lag means $x$ leads $y$. Minitab shifts $y$ instead, so its plot reads the other way round.
