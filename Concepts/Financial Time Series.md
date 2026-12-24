---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret2
  content_hash: sha256:da8cc64c8d68ffcf45a53a383eb87328f36bae375977279e620c55d6400bd189
  sources:
    - "Ratliff-Crain, Van Oort, Bagrow, Koehler & Tivnan, Revisiting Cont's Stylized Facts for Modern Stock Markets (arXiv 2311.07738), list of the facts and results for each, sha256:b496e23411069a9643fcc75ed3ccbf680d6da48196486454e2d8489bf53200fb — https://arxiv.org/pdf/2311.07738"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Financial Time Series.md
---

A **Financial Time Series** is a sequence of prices, returns, interest rates or other market values recorded over time. Prices usually wander without returning to any level, so the analysis is mostly done on the log return over each period:

> $$r_t = \ln\frac{P_t}{P_{t-1}}$$

- $P_t$ is the price at time $t$, with any dividends added back.

Log returns add up over time, so the return over $n$ periods is the sum of the $n$ returns.

> [!example]- What are the log returns of this index? {Example}
> An index closes at 100, 104, 99, 101, 96 and 103 on six dates.
>
> > [!answer]-
> > - The first return is $\ln(104/100) = 3.92\%$.
> > - The others are $-4.93\%$, $2.00\%$, $-5.08\%$ and $7.04\%$.
> > - They sum to $2.96\%$, which equals $\ln(103/100)$.
> > - The mean is $0.59\%$ a period and the sample standard deviation is $5.41\%$, so the direction is small beside the variation.

## Properties shared by most markets

Returns on very different assets have much the same statistical features, often called **stylized facts**.

| Property | What it looks like | Why it matters for a pension plan |
| :--- | :--- | :--- |
| Heavy tails | Large moves are far more common than a normal distribution allows | A normal model understates the worst years |
| Volatility clustering | Large moves follow large moves, of either sign | Risk today depends on recent markets |
| Little linear autocorrelation | One day's return says little about the direction of the next | Past returns don't support a timing strategy |
| Gain and loss asymmetry | Falls in stock prices are sharper than rises | Losses arrive faster than they are recovered |
| Leverage effect | Volatility tends to rise when prices fall | A fall and higher risk come together |
| Aggregation | Longer-period returns look closer to normal | A model fitted to daily data can mislead at one year |

Not all of these appear in every market. A [study of returns within the day on recent U.S. stock data](https://arxiv.org/abs/2311.07738) found support for most of them, but none for gain and loss asymmetry or for the leverage effect.

## No autocorrelation, but not independent

A test of [[Autocorrelation Function|autocorrelation]] on returns usually finds little beyond very short intervals. The same test on absolute or squared returns finds positive values that fall slowly over many days. The direction is unpredictable while the size is partly predictable, so the returns aren't independent.

> [!example]- What does the size of the last return say about the next? {Example}
> Eight daily returns, in percent, are $0.2, -0.3, 0.1, -2.1, 2.4, -1.9, 0.3, -0.2$.
>
> > [!answer]-
> > - The signs alternate through both the calm and the volatile days, so a large return doesn't show which way the next will go.
> > - The three large moves are next to each other.
> > - A model with one constant volatility would spread them evenly and would understate the risk on day 5.

## Modeling the volatility

A [[Random Walk|random walk]] with normal steps has constant volatility and thin tails. A [[ARCH Model|GARCH model]] lets the variance depend on the last return and the last variance:

> $$\sigma_t^2 = \omega + \alpha r_{t-1}^2 + \beta \sigma_{t-1}^2$$

- $\sigma_t^2$ is the variance of the return in period $t$, whose mean is taken as zero.
- $\omega$, $\alpha$ and $\beta$ are fitted parameters, with $\alpha + \beta < 1$.

The long-run variance is $\omega/(1 - \alpha - \beta)$. A large return raises the next variance, which then drifts back.

> [!example]- How does one bad day change tomorrow's volatility? {Example}
> A model has $\omega = 0.02$, $\alpha = 0.08$ and $\beta = 0.90$ for daily returns in percent. Yesterday's variance was 1.00 and yesterday's return was $-4\%$.
>
> > [!answer]-
> > - The long-run variance is $0.02/(1 - 0.98) = 1.00$, a volatility of 1% a day.
> > - Today's variance is $0.02 + 0.08 \times 16 + 0.90 \times 1.00 = 2.20$, a volatility of 1.48%.
> > - A return of $+4\%$ would give the same answer, so this model has no leverage effect.

## Use in a pension model

An [[Asset-Liability Management|asset-liability]] study looks years ahead, where clustering from day to day matters less than heavy tails, the link between equities and interest rates, and how quickly rates return to a normal level. The history is also short. Fifty years of data hold only five separate decades, so the long-term average return is far less certain than the volatility.

> [!trap] Reading no autocorrelation as no pattern
> Uncorrelated returns can still be dependent. Check the autocorrelation of squared returns before assuming the volatility is constant.
