---
id: "cp312-cfefd-2020f-q4"
exam: "Exam CP-312"
originally_exam: "Exam CFEFD"
topic: "Model Validation"
learning_objective: "Other types of Models for Financial Business"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Model+Validation
  - Concepts/Model+Risk
  - Concepts/Market+Risk
  - Concepts/Stress+Testing
points: 12
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7444ac96b9d0334a9abc1cfcd2a28350bbf40c9d3afd6c4e8e9bab50f8e9ca34
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 62–64, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 106–111, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-cfefd-2020f-q4.md
---

**Questions 4 pertains to the Case Study.**

**Each question should be answered independently.**

The SOA has taken this sitting's case study off its site. Its [current one](https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-fall-cfe-201-case-study.pdf) covers the same companies, but its figures may differ.

Mr. Patel has hired you to review Big Ben's model risk (Case Study Section 6). He provides RPPC's Model Risk Framework (Case Study Section 1.3.10).

## Part a (2 points)

Recommend two improvements to RPPC's Model Risk Management Framework to strengthen the model validation process. Justify your recommendation.

### Explanation

RPPC should require benchmark modeling.

Risk manager should use the benchmark model to check the performance of the proposed model.

RPPC should require independent output validation

Validate that the model output reasonably represents that is being modeled. Includes testing against historical actual results, performing statistical tests on model output to assess their reasonableness, running tests of variations on key assumptions to test against expectations, comparing model output to those of an alternative model.

According to Section 3.6.2 ASOP 56, model output validation is required as follows:

"Model Output Validation—The actuary should validate that the model output reasonably represents that which is being modeled. Depending on the intended purpose, model output validation may include the following: a. b. c. d. e. 3.6.3 testing, where applicable, preliminary model output against historical actual results to verify that modeled output would bear a reasonable relationship to actual results over a given time period if input to the model were set to be consistent with the conditions prevailing during such period; evaluating whether the model applied to hold-out data produces model output that is reasonably consistent with model output developed without the hold-out data, as may be used for predictive models; performing statistical or analytical tests on model output to assess their reasonableness; running tests of variations on key assumptions to test that changes in the output are consistent with the expectations given the changes in the input; and comparing model output to those of an alternative model(s), where appropriate."

### Examiner Report

The best candidates demonstrated an understanding of the application of quantitative methods with a risk management focus and an understanding of testing results and its implications.

Candidates needed to identify two improvements and provide descriptions for each to receive full credit. Candidates had difficulty providing complete answers for this question. In addition to the answers listed below, graders also considered reasonable solutions specific to model validation to receive credit.

## Part b (2 points)

You begin your review with Big Ben's stress testing models. Patel says, "Stress tests have limited value because you don't know their likelihood."

Critique Patel's statement.

### Explanation

He is correct that stress tests on their own do not give any indication of likelihood. However, stress tests can be integrated into formal risk modelling by assigning probabilities to stress test scenarios. The resulting estimates then incorporate both traditional market risk estimates and the outcomes of stress tests, as well as the probabilities of each.

He is incorrect that stress tests have limited value.

Stress testing highlights exposures that other risk measurement approaches might easily overlook, i.e., can identify an institution's breaking point.

Stress tests can be an effective means of communicating risk information because they are easy to understand and free of any dependence on probability notions.

Stress tests can guide decision-making and setting position limits, allocating capital, and managing funding risks.

Stress testing can help firms design systems to protect against bad events.

### Examiner Report

To receive full credit on this question, candidates are expected to comment on the validity of each item and provide explanations on each.

## Part c (3 points)

(i) Critique Big Ben's stress testing.

(ii) Recommend two improvements to Big Ben's stress testing. Justify your recommendation.

### Explanation

(i) Big Ben's stress test model is run annually, which is BAD because stress tests should be run frequently enough to ensure that results are up to date and relevant. A bank should run every week/ month

Big Ben runs one historical scenario based on 2008/2009 financial crisis, which is GOOD because historical scenarios are plausible and easily understood, but BAD because it's only one scenario. It is important to strike a balance between hypothetical plausible and historical scenarios.

Big Ben's stress scenario is calculated over a 1-year holding period.

It is important to carry out stress events on longer holding periods.

(ii) Recommendation #1: Big Ben should perform liquidity stress tests.

Distress after the Lehman failure confirms the importance of the spiral between market and funding liquidity and its fragile link to the solvency of an institution.

A stress test is very good at identifying liquidity risk factors that might not otherwise be apparent and quantifying liquidity exposures.

Liquidity effects (impacts of interest rates on collateral requirements or credit triggers, widening bid-ask spreads, increasing execution times, etc) can be quite subtle. VaR systems cannot do them justice, but they are amenable to well-designed stress tests. The information provided by liquidity stress tests can be crucial in determining how to deal with the risks concerned.

Recommendation #2: Big Ben should perform credit stress tests.

Credit risk testing is the most important area of stress testing for a bank due to its loan portfolios, and given the inherent uncertainty in predicting credit risk and the expert judgement involved. Credit risk involves assumptions on PD, LGD, and EAD which impact banks in various ways. Big Ben should perform interest rate and currency risk stress testing.

### Examiner Report

In general candidates scored well in part (i) but in part (ii) most candidates recommended points to improve general testing, but not stress testing. To receive full credit, candidates were expected to (i)identify each strength/weakness of Big Ben's model (ii)provide improvement recommendations and a brief description of its importance.

## Part d (2 points)

You then turn your attention to Big Ben's backtesting results. You are concerned that you are only provided the statement: "The model has been deemed to have passed the backtesting because recent tests have shown that after-tax profits are not systematically under or over estimated."

(i) Describe two pieces of important backtesting information not provided in the above statement.

(ii) Explain how the missing information described in (i) can be a concern to Big Ben.

### Explanation

The backtest result statement does not indicate the frequency of exceedences.

If the number of tail losses is greater than expected, the risk measures are too low or there could be a problem with the VaR model.

The backtest result statement does not indicate the size of exceedences.

Model forecasts of losses larger than VaR may be very poor.

### Examiner Report

The candidates were expected to identify the issues and explain each impact on Big Ben to receive full credit.

## Part e (3 points)

You request daily time series data to review the backtesting results. The following table provides forecasted and observed profits for five consecutive trading days. Profits are assumed to be normally distributed.

| Observation Day | Realized P/L | Forecast Mean | Forecast Standard Deviation |
|---|---|---|---|
| T | 4,065 | 3,250 | 967 |
| T+1 | 4,297 | 5,665 | 1,629 |
| T+2 | 2,981 | 2,275 | 838 |
| T+3 | 3,505 | 4,051 | 650 |
| T+4 | 2,977 | 1,922 | 1,252 |

(i) Interpret the backtesting results above.

(ii) Recommend whether further action is needed based on the results above. Justify your recommendation.

### Explanation

(i) Using the Rosenblatt transformation, it can be shown that the normal cdf value for all observations is \~0.80.

The Rosenblatt transformation takes each realised P/L through the relevant parameterised normal cdf function to give us the cdf value.

Under the null hypothesis that the model is adequate, the Rosenblatt transformed data are predicted to be distributed as standard uniform, U(0,1), but as shown below, all data in the sample are at 0.80.

| Day | P/L | Forecast Mean | Forecast STD | Normal cdf |
|---|---|---|---|---|
| 1 | 4065 | 3250 | 967 | 0.800333432 |
| 2 | 4297 | 2925 | 1629 | 0.800171647 |
| 3 | 2981 | 2275 | 838 | 0.800240923 |
| 4 | 3505 | 2958 | 650 | 0.799976826 |
| 5 | 2977 | 1922 | 1252 | 0.800288382 |

(ii) Since all the P/L data are mapped to one point under the transformation, it appears that there is a problem with the model that needs to be further investigated. The application of the Rosenblatt transformation allows us to apply distribution-equality tests to assess model adequacy. Under the null hypothesis that the model is adequate, we would expect the lowest 10% of transformed observations to fall in the region between 0 and 0.10, the next lowest 10% of observations to fall between 0.10 and 0.20, and so on.

> [!note] Editor's note
> The SOA's table uses forecast means of 2,925 and 2,958 for T+1 and T+3, but the question gives 5,665 and 4,051. With the question's figures those two values are 0.20, so the five are 0.80, 0.20, 0.80, 0.20 and 0.80. Only two values occur, so the conclusion that the model needs investigating still holds.

### Examiner Report

To receive full credit, candidates are expected to explain the Rosenblatt transformation and correctly apply the Rosenblatt transformation and determine the normal cdf is 0.8 for all observations. Very few candidates were able to relate this question to valid transformations. Candidates had difficulty with this question.
