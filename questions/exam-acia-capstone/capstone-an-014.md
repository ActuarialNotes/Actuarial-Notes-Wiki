---
id: "capstone-an-014"
exam: "Exam ACIA-CAPSTONE"
topic: "Exponential Smoothing"
learning_objective: "A5. Predictive analytics"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Exponential+Smoothing
  - Concepts/Time+Series+Forecast
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:032acd375edba9195339eb4465a066cd4c9eacd3af834625ecc7d8eca9349863
  sources:
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice (3rd ed.), chapter 8, Exponential smoothing, sha256:552d604c10adb1d1577ccea5e87c3c92628cf4529815e767992198af0ad33d28 — https://otexts.com/fpp3/ses.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-014.md
---

An insurer forecasts its monthly number of glass claims with simple exponential smoothing. The smoothed value is

$$
\hat{s}_t = 0.2\,y_t + 0.8\,\hat{s}_{t-1}
$$

The smoothed value for March is 250. The insurer then observes 300 claims in April and 270 in May.

## Part a (2 points)

Calculate the forecast of the number of claims in July, made at the end of May.

### Answer
262

### Explanation

Update the smoothed value twice:

$$
\begin{align*}
\hat{s}_{\text{April}} &= 0.2(300) + 0.8(250) \\
&= 260 \\
\hat{s}_{\text{May}} &= 0.2(270) + 0.8(260) \\
&= 262
\end{align*}
$$

Simple exponential smoothing forecasts the last smoothed value at every horizon, so the forecast for July is **262**.

- An answer of 274 puts the weight of 0.8 on each new value and 0.2 on the past.
- An answer of 270 repeats the last observation.

## Part b (1 point)

Claims have been rising by about 10 a month for a year. What is the effect on these forecasts?

- A) They are too high, because the April value of 300 raises the smoothed value for good.
- B) They are too low, because the smoothed value lags a rising series and the forecast is flat.
- C) They are unbiased, because the weights on the past values add to 1.
- D) They are too low, and raising the weight on the past from 0.8 to 0.9 would correct this.

### Answer
B

### Explanation

The smoothed value is an average of past values, so it sits below a series that keeps rising. The forecast then stays at that level at every horizon and doesn't continue the trend. The answer is **B**.

- **A** is wrong because the weight on the April value shrinks by a factor of 0.8 each month.
- **C** is true of the weights, but an average of older values is still too low for a rising series.
- **D** makes the lag longer. A method with a trend term, such as double exponential smoothing, is the usual remedy.
