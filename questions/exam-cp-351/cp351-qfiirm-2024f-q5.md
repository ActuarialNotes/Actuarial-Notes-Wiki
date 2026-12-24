---
id: "cp351-qfiirm-2024f-q5"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Market Risk"
learning_objective: "Measuring Risks from Assets and Liabilities"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Market+Risk
  - Concepts/Model+Selection
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:941072543b578665423c70f0c77b6ecb2ac7818399bb3d23657894e284a65c78
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.35, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.47-50, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
    - "CP 351 curated past exam workbook, tab QFI IRM F24 Q5; QFI IRM F24 Q5 (Solution), sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2024f-q5.md
---

Your manager asked you to recommend the best model to evaluate equity risk using the expected shortfall measure. She provided you with the following information on the maximum log-likelihoods for three models, after fitting the model using 500 data points for both monthly and daily data.

| Model | Maximum Log-likelihood (Monthly) | Maximum Log-likelihood (Daily) | Number of Parameters |
|---|---|---|---|
| ILN | 595 | 1335 | 2 |
| GARCH | 611 | 1609 | 4 |
| RSLN | 619 | 1579 | 6 |

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx), tab *QFI IRM F24 Q5*.

## Part a (2 points)

Explain which models above are appropriate for short-term risk assessment and which are appropriate for long-term risk assessment.

### Explanation

The ILN model is typically used for very short-term applications with higher frequency time steps.

- It is similar to geometric Brownian motion (GBM) and forms the basis for the Black-Scholes formula. It provides a good fit for stock data over short horizons, assuming no major market events occur.
- ILN is scalable, converging to GBM as time steps increase, offering tractability. However, it doesn't fit well for longer time periods and fails to capture volatility clustering or extreme market disruptions, making it unsuitable for long-term risk assessment.

The RSLN model needs more data for an adequate fit, and would be used for longer horizons.

- RSLN assumes that the stochastic log-return process randomly switches between K different underlying processes, each with different parameters. Each process represents a different regime for the state of the economy. The model can be used for continuous or discrete time processes.
- Regime switching lognormal models with 2 or 3 regimes have proved quite robust for fitting stock prices over longer time periods, and are also relatively tractable. Generally, more frequent data requires more regimes.
- Like GARCH model, the RSLN model allows sudden jumps in volatility. A major difference between the models lies in the subsequent behavior. In the GARCH model, the volatility will trend back to a lower value over some period. Under the RSLN model, the volatility switches suddenly from high to low. Goodness of fit tests for long-run returns have been found to favor the regime switching framework, because the swift change from low to high volatility, and from high to low volatility in the RS model is more consistent with markets, where sudden upward jumps in volatility are common. Therefore, RSLN is a good fit for long term risk assessment.

The GARCH model is flexible, and is used in a wide range of short and longer term settings.

- GARCH is a part of a family of discrete time models with time-varying volatility.
- Unlike ILN, where stock returns/log-returns are independent and identically distributed normal random variables, the GARCH model incorporates stochastic volatility and volatility clustering, through the dependence on stock returns at a given time t.
- Even with fixed parameters, GARCH can take a wide range of paths, and are therefore more flexible in both short- and long-term risk assessment.

### Examiner Report

This question aims to test candidates' understanding on the advantages and limitations of various risk metrics. To receive maximum points, candidates must not only demonstrate the ability to select the appropriate market risk models, but also provide explanation as to how different approaches form a set of complementary investment metrics. Overall, candidates did well in question (a), but most struggled to receive full credit in question (b) and (c).

The candidate performed well on this question overall. Most were able to correctly identify that the ILN model is suitable for short-term applications, the RSLN model is better for longer-term horizons, and the GARCH model works for both. However, many candidates did not provide sufficient explanation to justify these choices, resulting in partial credit.

## Part b (2 points)

Describe practical considerations in deciding which model to use.

### Explanation

The GARCH and RSLN models are fatter tailed than the ILN model, and generate serial correlation in the log-returns and in the volatility. If this is not critical to the model results, then using the ILN model may be adequate.

When calculating a VaR risk measure, it may not be necessary or worthwhile to ensure that a model provides a good fit in the extremes of the distribution, beyond the relevant α-quantile. On the other hand, the Expected Shortfall risk measure takes the full tail of the loss distribution into consideration, so it is more important to fit a fat-tailed distribution to fat-tailed data.

### Examiner Report

Candidates performed poorly on this question, primarily because they did not effectively connect the practical considerations to the overall context, where the manager asked for a recommendation on the best model to evaluate equity risk using the expected shortfall measure. However, most candidates earned partial credit for discussing general factors to consider when choosing a model.

## Part c (2 points)

Recommend one of these models using both of Akaike Information Criterion and Bayes Information Criterion, based on:

(i) (1 point) daily data

The response for portion of this part is to be provided in the Excel spreadsheet.

(ii) (1 point) monthly data

The response for portion of this part is to be provided in the Excel spreadsheet.

### Explanation

Akaike Information Criteria (AIC) or Bayes Information Criterion (BIC) should be used to choose the model with the highest AIC or BIC. AIC (= ll – k) and BIC

= ll – (k log(n))/2, where ll is the maximum log-likelihood, k is the number of parameters, and n is the number of data points in the sample.

| Model | Maximum Log- likelihood (Monthly) | Maximum Log- likelihood (Daily) | Number of Parameters | Daily AIC | Daily BIC | Monthly AIC | Monthly BIC |
|---|---|---|---|---|---|---|---|
| ILN | 595 | 1335 | 2 | 1,333 | 1,332 | 593 | 592 |
| GARCH(1,1) | 611 | 1609 | 4 | 1,605 | 1,604 | 607 | 606 |
| RSLN | 619 | 1579 | 6 | 1,573 | 1,571 | 613 | 611 |

> [!note] Editor's note
> The BIC columns use a base-10 logarithm. The BIC takes the natural logarithm, and $\ln(500) = 6.215$ gives daily figures of 1,328.8 (ILN), 1,596.6 (GARCH) and 1,560.4 (RSLN), and monthly figures of 588.8, 598.6 and 600.4. The recommended models don't change.

ILN fit is poor for both data sets. Therefore, it is not recommended.

Daily, recommend: GARCH

The GARCH model provides a much better overall fit for the daily data, using both AIC and BIC, compared to the other two models.

Monthly, recommend: RSLN

Using AIC and BIC criteria, RSLN model provides a slightly better fit for monthly data. The monthly data is more relevant to your company's assessment on stock monthly return.

### Examiner Report

The candidate performed poorly on this question, as most were unable to correctly calculate the highest AIC or BIC. However, many earned partial credit for demonstrating the correct reasoning in selecting the appropriate model, assuming they had calculated the AIC and BIC correctly.
