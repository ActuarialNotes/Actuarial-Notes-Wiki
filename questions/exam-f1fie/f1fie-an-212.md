---
id: "f1fie-an-212"
exam: "Exam F1FIE"
topic: "Volatility Forecasting"
learning_objective: "Derivatives and hedging"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Volatility+Forecasting
  - Concepts/Volatility
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:a9e85ca17f69fd5b58bb207a336b511182c83cd7627d7a0f19b3d0661fac1790
  sources:
    - "Reserve Bank of Australia, Research Discussion Paper 1999-04, model descriptions, sha256:bd292c1463a1839c1e98b6a8c6c4bc02a44b31c70e9a4dd0afca04fc31b4165c — https://www.rba.gov.au/publications/rdp/1999/1999-04/models-for-forecasting-the-variance-covariance-matrix.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-212.md
---

An insurer hedges its segregated fund guarantees and forecasts the volatility of the equity index every day. Yesterday's forecast was 0.80% a day. The index then fell by 2.50%.

## Part a (2 points)

Calculate today's volatility forecast from an exponentially weighted moving average (EWMA) with a decay factor of 0.94. Give it as a daily rate and as a yearly rate with 252 trading days.

### Answer

0.99% a day, or 15.7% a year

### Explanation

In units of percent squared, the variance is

$$0.94(0.80)^2 + 0.06(2.50)^2 = 0.9766$$

The daily volatility is $\sqrt{0.9766} = 0.99\%$. The yearly rate is ${}0.988\% \times \sqrt{252} = 15.7\%$.

## Part b (3 points)

A GARCH(1, 1) model starts from the same variance of 0.9766 for the next day. Its long-run daily variance is 0.64, and its two weights add to 0.97.

Calculate the yearly volatility it forecasts for the next 21 trading days and for the next 252 trading days.

### Answer

15.0% for 21 days and 13.1% for 252 days

### Explanation

The excess over the long-run variance is ${}0.9766 - 0.64 = 0.3366$, and it shrinks by a factor of 0.97 each day. The average variance over $n$ days is

$$0.64 + 0.3366 \times \frac{1 - 0.97^n}{n(1 - 0.97)}$$

- For 21 days it is ${}0.8925$, and $\sqrt{252 \times 0.8925} = 15.0\%$.
- For 252 days it is ${}0.6845$, and $\sqrt{252 \times 0.6845} = 13.1\%$.

The long-run level is $\sqrt{252 \times 0.64} = 12.7\%$ a year. The longer the period, the closer the forecast is to it.

## Part c (2 points)

The insurer uses a volatility forecast for two purposes: setting a trading limit for tomorrow, and estimating the cost of hedging a 10-year guarantee. Recommend a forecast for each and justify it.

### Explanation

**Tomorrow's limit.** EWMA or GARCH is suitable. Both react to yesterday's fall, and over one day they give nearly the same answer. EWMA is simpler, since it needs only one parameter.

**The 10-year hedge cost.** The EWMA forecast is the same for every future day, so it would assume that 15.7% lasts for ten years. The GARCH forecast returns to its long-run level, which makes the estimate of that level the choice that matters. A long history, or the implied volatility of the longest options that trade, is the better base. The insurer should also test a higher level, because the long-run estimate is itself uncertain and implied volatility includes a premium that the hedger would have to pay.

Source: Reserve Bank of Australia, [Research Discussion Paper 1999-04](https://www.rba.gov.au/publications/rdp/1999/1999-04/models-for-forecasting-the-variance-covariance-matrix.html), on models for forecasting the variance-covariance matrix. The figures are illustrative.
