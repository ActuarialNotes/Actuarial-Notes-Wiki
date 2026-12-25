---
aliases:
  - EWMA Volatility
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:3cd8d4b9509ef4c41d44a0bf5b482b3454ba81be0fb6908963591aca8dbd4ad8
  sources:
    - "Reserve Bank of Australia, Research Discussion Paper 1999-04, model descriptions, sha256:bd292c1463a1839c1e98b6a8c6c4bc02a44b31c70e9a4dd0afca04fc31b4165c — https://www.rba.gov.au/publications/rdp/1999/1999-04/models-for-forecasting-the-variance-covariance-matrix.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Volatility Forecasting.md
---
**Volatility Forecasting** is the estimation of the [[Volatility|volatility]] an asset's returns will have over a future period. A hedger needs it to set [[Option Greeks|hedge ratios]] and to price options, and a trader of [[Variance Swap|variance swaps]] needs it to judge the strike. Volatility **clusters**, meaning that large moves tend to be followed by large moves, and it returns over time towards a long-run level. Those two facts are what make a forecast possible.

## Equally weighted history

The simplest forecast is the [[Volatility#Historical volatility|historical volatility]] over a recent window. A short window reacts quickly and is noisy. A long one is stable and slow. Every return in the window has the same weight, so the forecast jumps on the day a large return drops out of it.

## Exponentially weighted moving average

The **exponentially weighted moving average** (EWMA) gives each return less weight as it ages. The variance for day $t$ is

> $$\sigma_t^2 = \lambda\,\sigma_{t-1}^2 + (1-\lambda)\,R_{t-1}^2$$

- $R_{t-1}$ is yesterday's return and $\sigma_{t-1}^2$ yesterday's variance.
- $\lambda$ is the decay factor, between 0 and 1.

A lower $\lambda$ reacts faster. J.P. Morgan's RiskMetrics used 0.94 for daily data. The forecast for every future day is the same as for tomorrow, so EWMA has no return to a long-run level.

> [!example]- Yesterday's volatility was 1.0% a day and the index then fell 3.0%. What does EWMA with $\lambda = 0.94$ give for today? {Example}
> - The variance is $0.94(0.010)^2 + 0.06(0.030)^2 = 0.000148$.
> - The volatility is $\sqrt{0.000148} = 1.217\%$ a day.
> - Over 252 trading days, that is $1.217\%\sqrt{252} = 19.3\%$ a year, up from $15.9\%$.

## GARCH

The [[ARCH Model#The GARCH model|GARCH(1, 1) model]] adds a long-run variance $V_L$ to which forecasts return. The variance forecast for $k$ periods after the next one is

> $$E[\sigma_{t+k}^2] = V_L + (\gamma_1 + \delta_1)^k\,(\sigma_t^2 - V_L)$$

- $\sigma_t^2$ is the variance for the next period.
- $\gamma_1$ and $\delta_1$ are the weights on the last squared shock and the last variance, with $\gamma_1 + \delta_1 < 1$.

The forecast for an option or a swap is the average of these over its life, so a burst of volatility raises a one-month forecast by more than a two-year one. EWMA is the special case $\gamma_1 = 1 - \lambda$, $\delta_1 = \lambda$ and no long-run term.

> [!example]- What annual volatility should be used for a 12-month contract? {Example}
> A monthly GARCH(1, 1) model has a long-run variance of $0.0005$ and weights that add to $0.98$. Its variance forecast for the next month is $0.00102$.
>
> > [!answer]-
> > - The excess over the long-run variance is $0.00052$, and its average over 12 months is $0.00052 \times \frac{1 - 0.98^{12}}{12(0.02)} = 0.000466$.
> > - The average monthly variance is $0.0005 + 0.000466 = 0.000966$.
> > - The annual volatility is $\sqrt{12 \times 0.000966} = 10.8\%$.
> > - It lies between the long-run 7.7% and the 11.1% implied by the next month alone.

## Implied volatility

[[Volatility#Implied volatility|Implied volatility]] is the market's forecast, read from option prices. It takes in news that past returns don't show, such as a coming election. It isn't a pure forecast, because the price includes a premium for bearing volatility risk, and it differs by strike and term. The Cboe Volatility Index (VIX) combines S&P 500 options over many strikes to measure the volatility the market expects over the next 30 days.

## Choosing a method

| Method | Reacts to news | Returns to a long-run level | Suits |
| --- | --- | --- | --- |
| Equal weights | Slowly | No | A long-term assumption |
| EWMA | Quickly | No | Short horizons and daily risk limits |
| GARCH | Quickly | Yes | Horizons of weeks to months |
| Implied | At once | Through the prices of longer options | Pricing and marking to market |

A method is judged on data it wasn't fitted to, by comparing each forecast with the volatility realized afterwards.

> [!trap] Scaling a high volatility over a long horizon
> Multiplying today's daily volatility by $\sqrt{252}$ assumes that it lasts all year. After a shock, that overstates the one-year forecast, because volatility usually falls back.
