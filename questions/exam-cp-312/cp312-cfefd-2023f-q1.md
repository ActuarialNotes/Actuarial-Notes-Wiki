---
id: "cp312-cfefd-2023f-q1"
exam: "Exam CP-312"
originally_exam: "Exam CFEFD"
topic: "Model Validation"
learning_objective: "Other types of Models for Financial Business"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Model+Validation
  - Concepts/Stress+Testing
  - Concepts/Market+Risk
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:86bf90f0c567c639a585e46bb121e8209629248cb6d410c8451cc0b35b4cb1a2
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 50–51, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 84–87, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
    - "SOA, CP 312 curated past exam workbook, tab CFEFD F23 1c(ii), sha256:626ef294abd610819944d009b1a1307d96623ea0630f9b2523ff60d432760885 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-cfefd-2023f-q1.md
---

CBA Insurance's Chief Risk Officer (CRO) is interested in understanding CBA's risk exposure, the company's financial breaking point, and the impact of a worst-case scenario. You have been tasked with using stress testing on CBA's financial model to address the CRO's concerns.

*Part (c) is no longer on this exam and left out.*

## Part a (2 points)

Describe two benefits and two difficulties of stress testing.

### Explanation

Benefits of stress testing:

1. It should lend itself to the identification and implementation of hedging or corrective actions.

2. It should cover 'severe but plausible' scenarios and reflect events which have not necessarily occurred in the past.

Difficulties of stress testing:

1. Computational problems. Realistic scenarios can only shock a relatively small number of salient risk factors, but the realistic portfolios of asset managers are affected by 0 prices. The problem then arises of how one can propagate the scenario-generated shocks from the relatively small number of risk factors stressed 'by hand' in the construction of the stress scenario to the multitude of prices that affect the value of a portfolio.

2. Stress tests do not give any indication of likelihood, so the importance of the results need to be judged. A subjective element in stress testing is probably inevitable, and arguably to be welcomed; however, an unstructured assignments of shocks and probabilities to risk factors and asset prices is unlikely to satisfy elementary financial and logical requirements of consistency. In other words, when security prices are more or less arbitrarily shocked following intuition and 'hunches', there is no guarantee that the resulting prices should reflect any feasible set of 'fair' compensations for the exposures to the underlying risk factors — and in general they will not.

### Examiner Report

Candidates generally did well on this question. This question was testing the applications of stress testing and back testing. Candidates who did very well were familiar with evaluate (rather than describe) and interpret (rather than calculate).

Candidates generally did very well on this question.

## Part b (1 point)

Recommend a specific stress-testing approach that addresses the CRO's concerns. Justify your recommendation.

### Explanation

A Bayesian–net approach is best suited to produce coherent scenarios. The use of Bayesian nets is recommended for stress testing over other competing approaches because assigning the joint probabilities of complex shocks to a number of macro factors in a logically coherent manner is easiest under this approach.

### Examiner Report

Candidates generally did very well on this question.

## Part d (3 points)

At a later date, you are tasked with conducting a Basic Frequency Backtest of the financial model's daily end-of-day Profit and Loss. The results of the Backtest are below.

| Number of Days in Period | 600 |
|---|---|
| Number of Observations with Profits above the Upper Risk Bound (VaR at the 5% confidence level) | 36 |
| Number of Observations with Losses below the Lower Risk Bound (VaR at the 95% confidence level) | 40 |

(i) Describe one advantage and one disadvantage of a Basic Frequency Backtest.

(ii) Interpret the results of the Backtest from the table above.

### Explanation

(i) An advantage of Basic Frequency Backtesting is that it does not require a great deal of information. A disadvantage is that it throw away information on the sizes of tail losses predicted by risk forecasting models (in other words, a "bad" risk model will pass a frequency test if it generates an acceptably accurate frequency of exceedances, even if its forecasts of losses larger than VaR are very poor).

(ii) With n=600, p = ɑ = .05 at the Upper Risk Bound and p = 1-ɑ = 1-.95 = .05 at the Lower Risk Bound, n\*p = 30 exceptions expected outside of both Upper and Lower Risk Bounds. Therefore, both the Upper and Lower Risk Bounds have observations in excess of the amount expected.

For the Upper Risk Bound, 36 observations is plausible, using the binom.dist fuction in Excel: =1-BINOM.DIST(36-1 , 600 , 0.05 , 1) = 15.15%.

Since this is greater than the 5% confidence interval, the number of exceedances is plausible, indicating that the risk measure on the right tail is probably not too low.

For the Lower Risk Bound, 40 observations is not plausible, using the binom.dist fuction in Excel: =1-BINOM.DIST(40-1 , 600 , 0.05 , 1) = 4.2%.

Since this is less than the 5% confidence interval, the number of exceedances is not plausible, indicating that the risk measure on the left tail is probably too low.

### Examiner Report

Candidates generally performed well on part (i) but did not do well on part (ii). While many candidates were familiar with how to set up the Basic Frequency Backtest formula calculation, not all candidates interpreted the results of it.

Full credit was awarded for candidates who identified that while the observations were in excess of expected at both the upper and lower risk bounds, the observations were plausible at the upper risk bound, and not plausible at the lower risk bound, based on the results of the backtest.
