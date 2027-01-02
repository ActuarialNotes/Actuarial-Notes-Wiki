---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:ba71077c13325c031730c841f53550514c681ed005811b5ea8d5781d74720cd4
  sources:
    - "Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, pp.137-138: ∇x_t; differencing a linear trend gives b + w_t − w_{t−1}; ∇^d = (1−B)^d, sha256:e18e5cf802be378a9843b9a9419c2a435a8be1ccf95f26e73e877a206b41b641 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_7"
    - "Introduction to Non-stationary Models and Differencing – BYU-Idaho Time Series, lag-12 difference; second difference removes a curved trend (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:bfeab49cbef462eb4d183a1e77b3b0874dd7f735921661b7822809acc7fd7259 — https://byuistats.github.io/timeseries/chapter_7_lesson_1.html"
    - "Nau (Duke), Identifying the order of differencing, over-differencing: lag-1 autocorrelation of −0.5 or more negative, higher variance, sha256:ab8cd6bad4963f5305f0342f2405a3731ad405a74601274c158122ca42ceac9e — https://people.duke.edu/~rnau/411arim2.htm"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), Ch.9 §9.1 seasonal differencing, read 2027-01-02, sha256:b47f4229b3706c5257a99aeb8c1b13f89bd6cdb4d977b804f37f384911b67c7b — https://otexts.com/fpp3/arima.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Differencing.md
---

![[Media/Figures/Differencing.svg|340]]

**Differencing** is the replacement of a [[Time Series|time series]] by its changes from one period to the next. It turns a series with a stochastic trend into a [[Stationarity|stationary]] one. The first difference of a series $\{x_t\}$ is

> $$\nabla x_t = x_t - x_{t-1}$$

In the [[Backward Shift Operator|backward shift operator]], $\nabla = 1 - \mathbf{B}$, and differencing $d$ times is $\nabla^d = (1 - \mathbf{B})^d$. The number of differences is the $d$ of an [[ARIMA]]$(p, d, q)$ model.

> [!example]- A series is $12, 15, 19, 22, 27$. What are its first differences? {Example}
> - Each first difference is a value minus the one before it.
> - The differences are $3, 4, 3, 5$.

## Differencing a linear trend

For a linear trend plus a stationary series, $x_t = \alpha_0 + \alpha_1 t + z_t$, the first difference is

> $$\nabla x_t = \alpha_1 + z_t - z_{t-1}$$

The intercept cancels and the slope remains as a constant. One difference removes a linear trend, and a second removes a quadratic one.

> [!example]- A series is $x_t = 5 + 2t + z_t$, with $\{z_t\}$ white noise. What is the mean of its first differences? {Example}
> - The first difference is $2 + z_t - z_{t-1}$.
> - The white noise terms have mean zero, so the mean of the differences is $2$, the slope.

## Seasonal differencing

The seasonal difference at lag $s$ removes a pattern that repeats every $s$ periods:

> $$\nabla_s x_t = x_t - x_{t-s} = (1 - \mathbf{B}^s)\,x_t$$

- $s = 4$ for quarterly data and $s = 12$ for monthly data.

> [!example]- What is the seasonal difference at the second Q1? {Example}
> Quarterly claim counts are 210 in Q1 of one year and 234 in Q1 of the next.
>
> > [!answer]-
> > - The seasonal difference compares a quarter with the same quarter a year earlier, at lag $s = 4$.
> > - $\nabla_4 x_t = 234 - 210 = 24$.

## Choosing the number of differences

A series whose sample [[Autocorrelation Function|autocorrelations]] decay very slowly is differenced. When the autocorrelations of the differences die out quickly, the differences are stationary and no further difference is needed. Differencing more than needed inflates the variance and creates a large negative autocorrelation at lag 1.

> [!example]- How many differences should be taken? {Example}
> A series' autocorrelations fall from 0.97 at lag 1 to 0.71 at lag 10. After one difference they are 0.31, 0.05 and −0.02, and after a second they are −0.48, 0.02 and 0.01.
>
> > [!answer]-
> > - The slow decay of the original autocorrelations shows the series is not stationary.
> > - After one difference the autocorrelations die out quickly, so the differences are stationary.
> > - The second difference creates a large negative lag 1 autocorrelation, the sign of differencing too often.
> > - One difference should be taken.
