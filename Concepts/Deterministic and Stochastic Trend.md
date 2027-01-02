---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:ebc84565c360d21494f1d7bf8dbbf7072fe682408b191253266e264370060d1c
  sources:
    - "Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, pp.91-92: stochastic and deterministic trends, short-term extrapolation, standard errors too small, eq. 5.3 and the bias of exp, sha256:4b28ba38212632bb40a078bc297d34212d88e71f459e4d16c23a15d5523b8ccb — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_5"
    - "Log Transformations, Model Selection, and Bias Correction – BYU-Idaho Time Series, Why back-transforming introduces bias: e^{μ+σ²/2} (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:62e369c3d6ae71fd2eaf0f512d22b5aa3d8113996b0ef2a8f1fbaeadb7d11adf — https://byuistats.github.io/timeseries/chapter_5_lesson_2.html"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §5.6 eq. 5.3: back-transformed forecast is the median; adjustment 1 + σ_h²/2, read 2027-01-02, sha256:c8689247b16c40ad8c63fecc40649839a98528b7ef425ce87e3737d2ea8974fc — https://otexts.com/fpp3/toolbox.html"
    - "Fox & Weisberg, Time-Series Regression and Generalized Least Squares in R, p.1: GLS estimator, sha256:27e9d3c8913e367ad2f6d03aab0bda79ecaeef9c19a3edef7c68b62419100974 — https://www.john-fox.ca/Companion/appendices/Appendix-Timeseries-Regression.pdf"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §10.4 stochastic and deterministic trends, read 2027-01-02, sha256:101555eb3529f2466fef4b538b16ebae1ad8c90e80ad69bc8c8d4d9f776846ab — https://otexts.com/fpp3/dynamic-regression.html"
    - "Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, p.138: differencing a deterministic trend leaves an MA(1), sha256:e18e5cf802be378a9843b9a9419c2a435a8be1ccf95f26e73e877a206b41b641 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_7"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Deterministic and Stochastic Trend.md
---

![[Media/Figures/Deterministic_and_Stochastic_Trend.svg|340]]

A **Deterministic Trend** is a trend that is a fixed function of time, such as a line, a polynomial or a sine-cosine term, usually with a plausible physical explanation. A **Stochastic Trend** is a trend that changes direction unpredictably, with no plausible physical explanation, and is modelled as a random process. A linear deterministic trend is

> $$x_t = \alpha_0 + \alpha_1 t + z_t$$

- $\{z_t\}$ is a [[Stationarity|stationary]] series.

The simplest stochastic trend is a [[Random Walk|random walk]] with drift $\delta$:

> $$x_t = x_{t-1} + \delta + w_t$$

- $\{w_t\}$ is [[White Noise|white noise]].

Both have a mean that grows linearly in $t$. They differ in what a shock does. Under a deterministic trend the series returns to the trend line, and under a stochastic trend each shock moves the level for good. High serial correlation with random error is the mark of a stochastic trend.

> [!example]- Which kind of trend is it? {Example}
> A trend regression on 60 quarters gives $R^2 = 0.94$, but its residuals have a lag 1 autocorrelation of 0.93 that decays very slowly. The first differences have a lag 1 autocorrelation of 0.11 and nothing else significant.
>
> > [!answer]-
> > - A deterministic trend would leave stationary residuals, and these residuals are not stationary.
> > - The first differences look like white noise.
> > - The trend is stochastic, and the series is a random walk with drift.

## Fitting a deterministic trend by regression

A deterministic trend is fitted by [[Linear Regression|regression]] of the series on functions of time $t$, and the residuals are then modelled as a stationary series. Its forecast extends the fitted function:

> $$\hat{x}_{t} = \hat{\alpha}_0 + \hat{\alpha}_1 t$$

A deterministic trend follows a fixed form, so it is better suited to extrapolation than a stochastic trend, whose future path is driven by random shocks. Short-term extrapolation is the easiest to justify, because underlying trends usually change slowly relative to the forecast lead time.

> [!example]- A trend regression gives $\hat{x}_t = 140 + 3.2t$. What is the forecast for $t = 50$? {Example}
> - The forecast extends the fitted line to $t = 50$.
> - $\hat{x}_{50} = 140 + 3.2(50) = 300$.

## Forecasting from a regression on the logarithm

When the regression is fitted to $\ln x_t$, the exponential of its forecast estimates the median of $x_t$, which is below the mean. With normal residuals of variance $\sigma^2$, the forecast of the mean is

> $$
> \begin{aligned}
> & \hat{x}_t = e^{\widehat{\ln x_t}}\; e^{\sigma^2/2} \\
> & \text{for normal residuals of } \ln x_t \text{ with variance } \sigma^2
> \end{aligned}
> $$

- $\widehat{\ln x_t}$ is the forecast of the logarithm of the series.

> [!example]- What is the forecast of the mean of $x_t$? {Example}
> A regression on the logarithm of a series forecasts $\ln x_t$ as 5.0, with a residual standard deviation of 0.2.
>
> > [!answer]-
> > - The correction factor is $e^{0.2^2/2} = e^{0.02} = 1.0202$.
> > - The forecast is $e^{5.0}(1.0202) = 148.41(1.0202) = 151.41$.

## Autocorrelated residuals in a trend regression

The standard errors of [[Ordinary Least Squares|least squares]] assume uncorrelated errors. When adjacent errors are positively correlated, those standard errors understate the true ones, so a trend can look significant when it is not. Generalized least squares fits the regression with the errors' correlation modelled, for example as an AR(1), and its estimator is

> $$\hat{\boldsymbol{\beta}}_{GLS} = (\mathbf{X}^T\boldsymbol{\Sigma}^{-1}\mathbf{X})^{-1}\mathbf{X}^T\boldsymbol{\Sigma}^{-1}\mathbf{y}$$

- $\boldsymbol{\Sigma}$ is the covariance matrix of the errors.

With uncorrelated errors of equal variance, it reduces to least squares.

> [!example]- A trend regression's residuals have a lag 1 autocorrelation of 0.6. What happens to the least squares standard errors, and what is done instead? {Example}
> - Positively correlated errors make the least squares standard errors too small.
> - The regression is refitted by generalized least squares with an AR(1) model for the errors.
> - The new residuals are checked to look like white noise.

> [!trap] Differencing a deterministic trend
> Differencing a series whose trend is deterministic removes the trend but over-differences the stationary part, creating a large negative lag 1 autocorrelation. Regressing a series with a stochastic trend on $t$ leaves residuals that are still not stationary. Check which trend it is before choosing the treatment.
