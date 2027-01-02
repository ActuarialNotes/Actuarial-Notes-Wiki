---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:0590428e46c3353f37d1b00d350c32a07069019a9ce543ca4bdb8ef7d71bd2df
  sources:
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §7.4 seasonal dummies and Fourier terms; K at most m/2; 11 terms for monthly data, read 2027-01-02, sha256:3c956f23116c2507936129390a4b0b6429e1cb683dd62bffa7eb97d38d55064c — https://otexts.com/fpp3/regression.html"
    - "Reschenhofer (University of Vienna), Cycles, pp.1-3: frequencies 2πk/n for k ≤ [n/2]; sin(πt) = 0 when n is even, sha256:a01fe440e591de2e934573b77df8cd334908f268580f1dd4ce76157f921660e4 — https://homepage.univie.ac.at/erhard.reschenhofer/pdf/zr/Cycles.pdf"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §3.2, §3.4, read 2027-01-02, sha256:a34c7f8fc5726dd8bc5910967a1135b881d4096d84a70ee5b0a90780e5ca4984 — https://otexts.com/fpp3/decomposition.html"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §2.3 seasonal and cyclic; §2.8 seasonal lags, read 2027-01-02, sha256:b1fe80c17d0a15c810296d9b276b38316f9b5e6fe51c6a02fb47e85d459ba83b — https://otexts.com/fpp3/graphics.html"
    - "Exploration of Autocorrelation Concepts – BYU-Idaho Time Series, chocolate series autocorrelations (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:962c872f517f84ce974fa6efcafdb5282fe355fc22b96ac1f1734a6714827306 — https://byuistats.github.io/timeseries/chapter_2_lesson_3.html"
    - "Seasonal ARIMA Models – BYU-Idaho Time Series, seasonal difference (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:4a3493f77aba749a9fe2410ab6c493d9fa174cb2b0aacc19c9f9ef15097ff03c — https://byuistats.github.io/timeseries/chapter_7_lesson_2.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Seasonality.md
---

![[Media/Figures/Seasonality.svg|340]]

**Seasonality** is a pattern in a [[Time Series|time series]] that repeats with a fixed, known period $s$: 4 for quarterly data, 12 for monthly data. A cycle differs from it by having no fixed period. In an additive model, the seasonal effect $s_t$ is

> $$x_t = m_t + s_t + z_t$$

- $m_t$ is the trend and $z_t$ the random part.
- $s_t = s_{t+s}$, and the $s$ seasonal effects sum to zero.

In the sample [[Autocorrelation Function|autocorrelations]], seasonality shows as larger values at lags $s, 2s, 3s, \ldots$ than at the lags around them.

> [!example]- The seasonal effects of a quarterly additive model are $-40$, $25$ and $60$ for Q1 to Q3. What is the Q4 effect? {Example}
> - The four effects sum to zero.
> - The Q4 effect is $-(-40 + 25 + 60) = -45$.

## Additive and multiplicative seasonality

In multiplicative seasonality the seasonal effect scales the level instead of adding to it:

> $$x_t = m_t \times s_t \times z_t$$

A seasonal effect that grows with the level is multiplicative. Taking logs turns a multiplicative model into an additive one, $\log x_t = \log m_t + \log s_t + \log z_t$.

> [!example]- Is the seasonality additive or multiplicative? {Example}
> Quarterly claim counts exceed the yearly average in Q1 by 180 when the average is 900, by 310 when it is 1,550 and by 420 when it is 2,100.
>
> > [!answer]-
> > - As a share of the level, the excess is $180/900$, $310/1{,}550$ and $420/2{,}100$, each $20\%$.
> > - The effect is constant in proportion and grows in amount, so it is multiplicative.
> > - On $\log x_t$ the Q1 effect is the constant $\log 1.2 = 0.182$.

## Seasonal effects in a regression

A deterministic seasonal pattern is fitted by [[Linear Regression|regression]] on indicator variables, one for each season, or on sine and cosine terms of period $s$. The harmonic form of the seasonal effect is

> $$s_t = \sum_{i=1}^{\lfloor s/2 \rfloor}\left[a_i\sin\frac{2\pi i t}{s} + b_i\cos\frac{2\pi i t}{s}\right]$$

- $a_i$ and $b_i$ are the coefficients of the $i$th harmonic, which has $i$ cycles in each period of $s$.
- When $s$ is even, the sine term at $i = s/2$ is $\sin(\pi t) = 0$, so it is left out and $s - 1$ coefficients remain.

A few harmonics are often enough for a smooth seasonal pattern, so the harmonic form can need fewer parameters than an indicator for each season. A stochastic seasonal pattern is removed by the seasonal [[Differencing|difference]] $\nabla_s x_t = x_t - x_{t-s}$.

> [!example]- What is the forecast for $t = 48$, a December? {Example}
> A monthly regression has a linear trend and an indicator for each month, with $\hat{x}_t = 200 + 1.5t + \hat{s}_{\text{month}}$ and a December effect of 35.
>
> > [!answer]-
> > - The trend part is $200 + 1.5(48) = 272$.
> > - Adding the December effect gives $272 + 35 = 307$.
