---
id: "capstone-an-016"
exam: "Exam ACIA-CAPSTONE"
topic: "Time Series"
learning_objective: "A5. Predictive analytics"
difficulty: medium
type: matching
bloom: understand
wiki_link:
  - Concepts/Time+Series
  - Concepts/ARCH+Model
  - Concepts/Exponential+Smoothing
  - Concepts/Random+Walk
  - Concepts/Autoregressive+Model
answer: "1C 2E 3A 4B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:f512f25d3242cce256029238846b65a663f85a12384ae91cab5a09b8db3f7035
  sources:
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice (3rd ed.), chapter 9, ARIMA models, sha256:b47f4229b3706c5257a99aeb8c1b13f89bd6cdb4d977b804f37f384911b67c7b — https://otexts.com/fpp3/arima.html"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice (3rd ed.), chapter 8, Exponential smoothing, sha256:552d604c10adb1d1577ccea5e87c3c92628cf4529815e767992198af0ad33d28 — https://otexts.com/fpp3/ses.html"
    - "Wikipedia, Autoregressive conditional heteroskedasticity, sha256:892755382a6186dd3801f13c532d12adccf43024d98818e908988b84b7a6fdb2 — https://en.wikipedia.org/wiki/Autoregressive_conditional_heteroskedasticity"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-016.md
---

Match each description of a monthly series to the model or method it describes. Each option is used at most once.

## Items
1. Each month's value is last month's value plus an independent change with a constant mean. The variance of the series grows with time.
2. The mean and variance of the series don't change over time, but calm months tend to follow calm months and turbulent months tend to follow turbulent ones.
3. A deviation from the long-run mean shrinks, on average, by the same proportion each month.
4. The forecast is a weighted average of all past values, with weights that fall by the same proportion for each month further back.

## Matches
- A) Autoregressive model of order 1, with a coefficient between 0 and 1
- B) Exponential smoothing
- C) Random walk with drift
- D) White noise
- E) Autoregressive conditionally heteroskedastic model

## Explanation

**Item 1: C.** A random walk with drift adds an independent change to the last value. The changes accumulate, so the variance rises with time and the series isn't stationary.

**Item 2: E.** The conditional variance depends on recent squared shocks, so turbulence comes in clusters. The unconditional mean and variance stay constant. **D** has the same variance every month whatever happened before.

**Item 3: A.** With a coefficient of 0.6, for example, the expected deviation next month is 60% of this month's, so the series returns to its mean. In **C** there is no mean to return to.

**Item 4: B.** Geometric weights on past values define exponential smoothing. It is a method of forecasting more than a description of how the series is generated.
