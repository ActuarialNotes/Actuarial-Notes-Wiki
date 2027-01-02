---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:2db46ee9535ee2c2729a487b276886b37388526399141707ba4c408fd9b6db93
  sources:
    - "Bingham (Imperial College), SMF Lecture 10, ARMA processes, pp.1-3: ARMA(1,1) γ0 = σ²(1+2φθ+θ²)/(1−φ²) and ρ_τ = φ^(τ−1)(φ+θ)(1+φθ)/(1+2φθ+θ²) for τ ≥ 1, |φ| < 1, sha256:1e9084f2d6aee00c5acccba8575336d3bff3496968a490812b24fa72ca906395 — https://www.ma.ic.ac.uk/~bin06/SMF/2016/2015/2011/smfl10.pdf"
    - "Seasonal ARIMA Models – BYU-Idaho Time Series, seasonal ARIMA definition and special cases (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:4a3493f77aba749a9fe2410ab6c493d9fa174cb2b0aacc19c9f9ef15097ff03c — https://byuistats.github.io/timeseries/chapter_7_lesson_2.html"
    - "Introduction to Non-stationary Models and Differencing – BYU-Idaho Time Series, ARIMA(p,d,q) definition (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:bfeab49cbef462eb4d183a1e77b3b0874dd7f735921661b7822809acc7fd7259 — https://byuistats.github.io/timeseries/chapter_7_lesson_1.html"
    - "Autoregressive Moving Average (ARMA) Models – BYU-Idaho Time Series, ARMA definition, stationarity, invertibility, ACF/PACF table (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:4bb7a86c62bb1bcb9a875270bd2c488b5c4384532c8c36f2ce5fc564b649cc1a — https://byuistats.github.io/timeseries/chapter_6_lesson_2.html"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), Ch.9 §9.5 ARIMA special cases and order identification, read 2027-01-02, sha256:b47f4229b3706c5257a99aeb8c1b13f89bd6cdb4d977b804f37f384911b67c7b — https://otexts.com/fpp3/arima.html"
    - "6.4.4.6. Box-Jenkins Model Identification, p.1: slow ACF decay, differencing, choosing p and q, sha256:fb284aa9f1ef67b9886732830e084b0612736e6be45246993dfb48af47a5433d — https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc446.htm"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/ARIMA.md
---

![[Media/Figures/ARIMA.svg|340]]

An **ARIMA** (autoregressive integrated moving average) model is a [[Time Series|time series]] model whose $d$th [[Differencing|difference]] follows an ARMA model, an [[Autoregressive Model|autoregressive]] part of order $p$ and a [[Moving Average Model|moving average]] part of order $q$. In the [[Backward Shift Operator|backward shift operator]] $\mathbf{B}$, the ARIMA($p$, $d$, $q$) model is

> $$\alpha(\mathbf{B})(1 - \mathbf{B})^d x_t = \beta(\mathbf{B})w_t$$

- $\alpha(\mathbf{B}) = 1 - \alpha_1\mathbf{B} - \cdots - \alpha_p\mathbf{B}^p$ is the AR polynomial.
- $\beta(\mathbf{B}) = 1 + \beta_1\mathbf{B} + \cdots + \beta_q\mathbf{B}^q$ is the MA polynomial.
- $(1 - \mathbf{B})^d = \nabla^d$ takes the $d$th difference.
- $w_t$ is [[White Noise|white noise]] with variance $\sigma^2$.

With $d = 0$ the model is an ARMA($p$, $q$) model: $p$ lagged values of the series and $q$ lagged white noise terms. ARIMA($p$, 0, 0) is AR($p$), ARIMA(0, 0, $q$) is MA($q$), and ARIMA(0, 1, 0) is the [[Random Walk|random walk]] $x_t = x_{t-1} + w_t$.

> [!example]- A series follows ARIMA(1, 1, 0) with $\alpha_1 = 0.4$, and $x_{99} = 100$ and $x_{100} = 104$. What are the forecasts of $x_{101}$ and $x_{102}$? {Example}
> - The model is $\nabla x_t = 0.4\,\nabla x_{t-1} + w_t$, which expands to $x_t = 1.4x_{t-1} - 0.4x_{t-2} + w_t$.
> - $\hat{x}_{101} = 1.4(104) - 0.4(100) = 105.6$.
> - $\hat{x}_{102} = 1.4(105.6) - 0.4(104) = 106.24$.

## Stationarity and invertibility of an ARMA model

An ARMA($p$, $q$) model is [[Stationarity|stationary]] if and only if every root of $\alpha(\mathbf{B}) = 0$ lies outside the unit circle. A root on or inside the unit circle makes it non-stationary. It is invertible if and only if every root of $\beta(\mathbf{B}) = 0$ lies outside the unit circle. A unit root in $\alpha(\mathbf{B})$ is what differencing removes, so an ARIMA model with $d \ge 1$ is not stationary but its $d$th difference is.

> [!example]- Is $x_t = 0.9x_{t-1} + w_t + 1.5w_{t-1}$ stationary and invertible? {Example}
> - The AR equation $1 - 0.9\mathbf{B} = 0$ has root $1/0.9 = 1.11$, outside the unit circle, so the model is stationary.
> - The MA equation $1 + 1.5\mathbf{B} = 0$ has root $-1/1.5 = -0.67$, inside the unit circle, so the model is not invertible.

## The ARMA(1, 1) model

The ARMA(1, 1) model $x_t = \alpha x_{t-1} + w_t + \beta w_{t-1}$ with $|\alpha| < 1$ has variance and autocorrelation

> $$
> \begin{aligned}
> & \text{Var}(x_t) = \sigma^2\,\frac{1 + 2\alpha\beta + \beta^2}{1 - \alpha^2} \\
> & \text{for } x_t = \alpha x_{t-1} + w_t + \beta w_{t-1}, \ |\alpha| < 1
> \end{aligned}
> $$

> $$
> \begin{aligned}
> & \rho_k = \alpha^{k-1}\,\frac{(\alpha + \beta)(1 + \alpha\beta)}{1 + 2\alpha\beta + \beta^2} \\
> & \text{for } k \ge 1
> \end{aligned}
> $$

After lag 1 the autocorrelation decays as in an AR(1) model, $\rho_k = \alpha\,\rho_{k-1}$.

> [!example]- An ARMA(1, 1) model has $\alpha = 0.7$, $\beta = 0.5$ and $\sigma^2 = 1$. What are its variance, $\rho_1$ and $\rho_2$? {Example}
> - $1 + 2\alpha\beta + \beta^2 = 1 + 0.7 + 0.25 = 1.95$.
> - The variance is $1.95/(1 - 0.49) = 3.824$.
> - $\rho_1 = (1.2)(1.35)/1.95 = 0.831$, and $\rho_2 = 0.7(0.831) = 0.582$.

## Identifying the orders

1. Plot the series and its [[Correlogram|correlogram]]. A slowly decaying ACF means the series is not stationary: difference it, and count the differences as $d$.
2. Read the [[Autocorrelation Function|ACF]] and [[Partial Autocorrelation Function|PACF]] of the stationary series together. An ACF cutting off after lag $q$ suggests MA($q$). A PACF cutting off after lag $p$ suggests AR($p$). Both tailing off suggests ARMA.
3. Fit the model and check that the correlogram of its residuals looks like white noise.

> [!example]- What model is suggested? {Example}
> After a first difference, an insurance loss series has an ACF with one significant spike, at lag 1, and a PACF that tails off.
>
> > [!answer]-
> > - The ACF cuts off after lag 1, which suggests MA(1) for the differenced series.
> > - The PACF tails off, so there is no pure AR part.
> > - One difference was needed, so $d = 1$, and the model is ARIMA(0, 1, 1).

## Seasonal ARIMA

A seasonal ARIMA($p$, $d$, $q$)($P$, $D$, $Q$)$_s$ model adds AR, differencing and MA terms at the seasonal lag $s$, such as $s = 12$ for monthly data, to model [[Seasonality|seasonality]]:

> $$\alpha_s(\mathbf{B}^s)\,\alpha(\mathbf{B})(1 - \mathbf{B}^s)^D(1 - \mathbf{B})^d x_t = \beta_s(\mathbf{B}^s)\,\beta(\mathbf{B})\,w_t$$

- $\alpha_s(\mathbf{B}^s)$ is the seasonal AR polynomial, of order $P$ in $\mathbf{B}^s$.
- $\beta_s(\mathbf{B}^s)$ is the seasonal MA polynomial, of order $Q$ in $\mathbf{B}^s$.
- $(1 - \mathbf{B}^s)^D$ takes the seasonal difference $D$ times.

> [!example]- What is the ARIMA(0, 1, 0)(0, 0, 1)$_{12}$ model with seasonal MA coefficient 0.6, written out? {Example}
> - One difference and no other non-seasonal terms give $x_t - x_{t-1}$ on the left.
> - The seasonal MA polynomial is $1 + 0.6\mathbf{B}^{12}$, which gives $w_t + 0.6w_{t-12}$ on the right.
> - The model is $x_t = x_{t-1} + w_t + 0.6w_{t-12}$.
