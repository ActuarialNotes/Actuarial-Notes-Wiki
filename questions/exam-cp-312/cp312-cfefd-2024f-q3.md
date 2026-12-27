---
id: "cp312-cfefd-2024f-q3"
exam: "Exam CP-312"
originally_exam: "Exam CFEFD"
topic: "Model Validation"
learning_objective: "Other types of Models for Financial Business"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Model+Validation
  - Concepts/Market+Risk
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b68bc2f110ebea4b100d972684eb6098faa6ecf951c736bf3e1ac8230eae16ab
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 46–47, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 78–81, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
    - "SOA, CP 312 curated past exam workbook, tab CFEFD F24 Q3b, Q3c and their solution tabs, sha256:626ef294abd610819944d009b1a1307d96623ea0630f9b2523ff60d432760885 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-cfefd-2024f-q3.md
---

**Question 3 pertains to the Case Study.**

**Each question should be answered independently.**

[The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2024/fall/case-study/cfefd.pdf)

Darwin Life (Case study section 6) has suffered net losses in its Variable Annuity (VA) product in the second half of 2023 due to the major movements in equities and interest rates shown below.

| Actual macro environment | 3Q 2023 | 4Q 2023 |
|---|---|---|
| interest rates | up 75 bps | down 115 bps |
| equity markets | down 9% | up 16% |

The CRO, Aaliyah Jackson, has asked for an analysis of the risk models Darwin has been using.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx), tab *CFEFD F24 Q3b*, *CFEFD F24 Q3c*.

## Part a (2 points)

(i) Describe the two bases for statistical backtests that can be used to assess the adequacy of the risk models.

(ii) Identify an advantage, in addition to ease of application, and a disadvantage for each basis in part (i).

### Explanation

(i) Statistical backtests can be:

- Based on the frequency of exceedances
- Based on the distribution of exceedances or P/L

Statistical backtests based on frequency of exceedances focuses on the probability of the first exceedance happening in time T, or on the probability that the # of observed frequency of tail losses ties with the expected # in the model.

Statistical backtests based on distribution of exceedances or P/L focuses on the distribution of the observations making a good fit (based on tests of distribution of equality) with the assumed distribution of the exceedances or P/L of the model.

(ii) For statistical backtests based on frequency of exceedances:

- Advantages
  - Only need limited information both in terms of data volume and parameters
  - Useful when long runs of data are not available
  - Intuitive, easy to explain
- Disadvantages
  - Throws away information on temporal pattern of exceedances which would have allowed tests for iid (independently and identically distributed). This is important for applicability of tests.
  - Throws away information on size of exceedances, which could lead to accepting "bad" models because the frequency is low even though the forecasts of size of losses are very poor.
  - Does not provide context for model failure, such as abnormal situations (e.g., natural disaster or market crash)

For statistical backtests based on distribution of exceedances or P/L:

- Advantages
  - Allows comparison of P/L observations to forecasts that are parametric and/or change every day.
  - Allows the application of statistical tools to identify possible sources of model failure.
- Disadvantages
  - Need larger volume of data or leads to unreliable results
  - Need to apply a number of tests to ensure reliability of results even under plausible circumstances.
  - Often assumes normal distribution which does not capture fatter tails of financial risks

### Examiner Report

This question tests the candidate's ability to construct and interpret backtests, transformations, and their results. To perform well, candidates needed to not only know the various methods, but also their purpose and how to interpret their results. Candidates generally did poorly on this question.

There was a defect found in the graph to be interpreted in part c(iii). Individual results were reviewed. Candidates were given full credit for that part of the question so that no candidate was penalized for the issue on the exam. For purposes of training, sample answers are included below to assist in future exam study.

Many candidates were familiar with one basis for statistical backtests, but few were familiar with two. For full marks for part (ii), candidates only needed to name one advantage and disadvantage for each basis, but multiple correct answers are included below for reference.

## Part b (4 points)

To respond to the CRO, data on Profit and Loss (P/L) observations and statistics from the models are analyzed over the 2nd half of 2023, which had 125 trading days. The current risk models assume P/L is normally distributed. Data is provided in the Excel tab CFE FD F24 Q3b.

(i) Construct a backtesting chart based on the Excel data.

(ii) Interpret the results in the context of Darwin's VA hedging program.

### Explanation

(i) See solution in Excel.

(ii) There is a relatively large # of negative exceedances (10) as compared to 5 positive exceedances (double), and these negative exceedances are a lot greater in size than those of the positive exceedances. This could signify where (what market conditions) the model issues are.

There are also some sharp movements in the observations which could suggest changes in volatility in the market risks and/or convexity in the liability are not captured by the hedging program.

These likely point to inadequacy of Darwin hedging only Delta and half rho, which are not hedging the volatility of the market and capturing the convexity of the liability profile at the tails. This is made worse by the basis risk from many of Darwin's more popular funds that are likely moving faster than the market.

### Examiner Report

Some candidates did not know which components to include in the backtesting chart. Many candidates did not know how to interpret the results.

## Part c (5 points)

You are considering using the Rosenblatt and Berkowitz Transformations.

(i) Explain the Transformations, their purpose, and application.

(ii) Transform the data to populate the two charts provided in the Excel tab CFEFD F24 Q3c.

(iii) Interpret the results of the Transformations for Darwin Life.

### Explanation

(i) The Rosenblatt Transformation transforms the observed data into their forecast cumulative probability values. In doing so, it is essentially comparing the observed data to forecasts based on the risk model. It is used to check whether the forecast P/L distribution conforms to the distribution of actual observed values. This would then indicate whether the risk model distribution fits the observed data or the model needs to be changed.

Since Darwin's risk model assumes that P/L is normally distributed, the transformation is into normal cdf (cumulative distribution function) values. Under the assumption of normal distribution, these cdf values should be distributed as standard uniform.

The Berkowitz Transformation transforms the Rosenblatt Transformed data into standard normal. This allows the use of statistical tools, such as t-tests, variance analysis correlations, etc. to identify the source of model failure.

(ii) See solution in Excel.

(iii) The resulting Rosenblatt transformation chart does not show a uniform distribution and has a heavy preponderance in the lowest percentile. This would be consistent with a distribution that has much fatter tails than a normal distribution.

This could imply that Darwin's risk models need to reflect market conditions more in the tail that can happen more often (i.e., risk condition distribution itself should have fatter tails). Or, it could imply that the forecast P/L is not adequately capturing the effect on P/L of market conditions already reflected in the tails, i.e. that the hedging is inadequate.

Since the Rosenblatt transformation is already showing non-normality, the Berkowitz transformation becomes unnecessary for this iteration. If Darwin changes its model to reflect the fatter tails, and the resulting Rosenblatt transformation shows a uniform distribution, then this next transformation can be very useful.

The Berkowitz Transformation chart does support the finding under the Rosenblatt transformation of non-normality in the observations. It has a negative skew and a positive kurtosis, longer and heavier on the negative side.

### Examiner Report

For full marks on part (i), candidates needed to explain the purpose and application of the Rosenblatt and Berkowitz transformations as opposed to transformations in general. For part (ii), candidates generally performed well. For part (iii), candidates needed to recall that the Rosenblatt transformation should show a uniform distribution and the Berkowitz transformation should show a normal distribution, but, more importantly, be able to analyze what it means if they do not show a uniform/normal distribution and why.
