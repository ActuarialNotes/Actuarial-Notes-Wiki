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
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:da9bd670b9fd92842d33e19d6bd9376697188262f03ff76e60a521adab4d732d
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-cfefd-2023f-q1.md
---

(8 6 points) CBA Insurance's Chief Risk Officer (CRO) is interested in understanding CBA's risk exposure, the company's financial breaking point, and the impact of a worst-case scenario. You have been tasked with using stress testing on CBA's financial model to address the CRO's concerns.

## Part a (2 points)

Describe two benefits and two difficulties of stress testing.

### Explanation

Benefits of stress testing:

1. Helps identify an institution's breaking point in order to develop risk mitigation to protect against. It should lend itself to the identification and implementation of hedging or corrective actions.

2. Highlights dependences on correlation assumptions, and evaluate what happens if "normal" correlations break down and all markets move against the institution It should cover 'severe but plausible' scenarios and reflect events which have not necessarily occurred in the past.

Difficulties of stress testing:

1. Computational problems. It is important to push the underlying risk factors rather than the individual prices by any particular multiple. This can be expensive, and there is a limit on how frequently they can be carried out. Realistic scenarios can only shock a relatively small number of salient risk factors, but the realistic portfolios of asset managers are affected by 0 prices. The problem then arises of how one can propagate the scenario-generated shocks from the relatively small number of risk factors stressed 'by hand' in the construction of the stress scenario to the multitude of prices that affect the value of a portfolio.

2. Stress tests do not give any indication of likelihood, so the importance of the results need to be judged. A scenario that would drive the institution into insolvency may or may not be meaningful, depending on the underlying probability. A subjective element in stress testing is probably inevitable, and arguably to be welcomed; however, an unstructured assignments of shocks and probabilities to risk factors and asset prices is unlikely to satisfy elementary financial and logical requirements of consistency. In other words, when security prices are more or less arbitrarily shocked following intuition and 'hunches', there is no guarantee that the resulting prices should reflect any feasible set of 'fair' compensations for the exposures to the underlying risk factors — and in general they will not.

### Examiner Report

Candidates generally did well on this question. This question was testing the applications of stress testing and back testing. Candidates who did very well were familiar with evaluate (rather than describe) and interpret (rather than calculate).

Candidates generally did very well on this question.

## Part b (1 point)

Recommend a specific stress-testing approach that addresses the CRO's concerns. Justify your recommendation.

### Explanation

Mechanical stress testing (such as Maximum Loss Optimization, Factor Push, or CrashMetrics) is recommended.

The CRO is specifically looking to understand the worst-case losses, which mechanical stress testing addresses. Breaking points can be identified through mechanical stress testing in a way that scenario testing would not accomplish. Scenario testing historical scenarios would not necessarily identify the breaking point or worst-case scenario for the company.

A Bayesian–net approach is best suited to produce coherent scenarios. The use of Bayesian nets is recommended for stress testing over other competing approaches because assigning the joint probabilities of complex shocks to a number of macro factors in a logically coherent manner is easiest under this approach.

### Examiner Report

Candidates generally did very well on this question.

## Part c (2 points)

Your manager has recommended the use of Value at Risk (VaR) as opposed to stress testing to gauge the risks to the company in crisis situations.

Evaluate your manager's recommendation.

1. Fall 2023 Continued

At a later date, you are tasked with conducting a Basic Frequency Backtest of the financial model's daily end-of-day Profit and Loss. The results of the Backtest are below.

| Number of Days in Period | 600 |
|---|---|
| Number of Observations with Profits above the Upper Risk Bound (VaR at the 5% confidence level) | 36 |
| Number of Observations with Losses below the Lower Risk Bound (VaR at the 95% confidence level) | 40 |

(dc) (LO 2b) (3 points)

(i) Describe one advantage and one disadvantage of a Basic Frequency Backtest.

(ii) Interpret the results of the Backtest from the table above.

### Explanation

Value at Risk as the better risk measure is an outdated concept. It is no longer viewed as a respectable risk measure, and stress testing is now widely regarded as the better risk measure.

Breakdowns in "normal" correlation relationships: In crises, correlations often swing to extreme values, and losses can be much greater than suggested by VaR estimates based on "normal" correlation assumptions.

Concentration risks: Stress tests can reveal a much larger exposure to a single risk factor than intended, considering the unusual conditions of a crisis, which VaR can overlook because they tend to not pay much attention to crisis conditions.

Macroeconomic risks: Stress tests are better suited for gauging our exposure to macro-economic factors.

(dc) (LO 2b)

(i)

(ii)

(i) An advantage of Basic Frequency Backtesting is that it does not require a great deal of information. A disadvantage is that it throw away information on the sizes of tail losses predicted by risk forecasting models (in other words, a "bad" risk model will pass a frequency test if it generates an acceptably accurate frequency of exceedances, even if its forecasts of losses larger than VaR are very poor).

(ii) With n=600, p = ɑ = .05 at the Upper Risk Bound and p = 1-ɑ = 1-.95 =

.05 at the Lower Risk Bound, n\*p = 30 exceptions expected outside of both Upper and Lower Risk Bounds. Therefore, both the Upper and Lower Risk Bounds have observations in excess of the amount expected.

For the Upper Risk Bound, 36 observations is plausible, using the binom.dist fuction in Excel: =1-BINOM.DIST(36-1 , 600 , 0.05 , 1) = 15.15%.

Since this is greater than the 5% confidence interval, the number of exceedances is plausible, indicating that the risk measure on the right tail is probably not too low.

For the Lower Risk Bound, 40 observations is not plausible, using the binom.dist fuction in Excel: =1-BINOM.DIST(40-1 , 600 , 0.05 , 1) = 4.2%.

Since this is less than the 5% confidence interval, the number of exceedances is not plausible, indicating that the risk measure on the left tail is probably too low.

### Examiner Report

Candidates who did well on this question were able to identify how Value at Risk is not ideal specifically with regards to crisis situations. Many candidates discussed Value at Risk as a general concept but did not address how it performs in a crisis situation, or how it compares to stress testing in such a situation.

Candidates generally performed well on part (i) but did not do well on part (ii). While many candidates were familiar with how to set up the Basic Frequency Backtest formula calculation, not all candidates interpreted the results of it.

Full credit was awarded for candidates who identified that while the observations were in excess of expected at both the upper and lower risk bounds, the observations were plausible at the upper risk bound, and not plausible at the lower risk bound, based on the results of the backtest.
