---
id: "cp312-cfefd-2023s-q5"
exam: "Exam CP-312"
originally_exam: "Exam CFEFD"
topic: "Model Efficiency"
learning_objective: "Cash Flow Models for Long-Term Insurance Business"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Model+Efficiency
  - Concepts/Model+Validation
points: 10
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:414ca4862f287c4cb50f1f29918e84bb27fcaa8fae8e6db95f1b4e8072029a27
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-cfefd-2023s-q5.md
---

You are an actuary working in the ERM department of a large insurance carrier, and you plan to develop a stochastic model to calculate the solvency capital requirements for the company for a term life insurance product.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx), tab *S2023 LAM Q5 (c) Question*, *CFEFD S23 Q5d*, *CFEFD S23 Q5e*.

*Part (f) is left out: we didn't find it in this exam's learning outcomes.*

## Part a (1 point)

Describe one advantage and one disadvantage of stochastic models.

### Explanation

Advantage: Stochastic models are detailed and thorough.

Disadvantage: Stochastic models are relatively slow. The number of scenarios that can be run in one valuation exercise are limited by computational power.

### Examiner Report

This question was looking to test a general understanding of proxy models and their behaviors when compared to heavy models. Candidates generally had a good understanding of the purpose of proxy models, but struggled to demonstrate an understanding of the application, specifically with regard to scenario accuracy as it pertains to solvency capital requirements.

## Part b (2 points)

You have determined a proxy model will be used for the calculations. Management prefers a proxy model where the individual risk components (e.g., interest rate, mortality, lapse, and credit spread) can be optimized. The following proxy formulas are being considered for the model:

- Replicating Portfolios
- Replicating Polynomial
- Commutation Functions

(i) Compare and contrast the three proxy formulas across the following:

I. Formula structure

| | |
|---|---|
| II. | Regression versus interpolation |
| III. | Optimization |

(ii) Recommend a proxy formula that will satisfy management's preference. Justify your recommendation.

5. Spring 2023 Continued

### Explanation

| | |
|---|---|
| II. | Regression versus interpolation |
| III. | Optimization |

(ii)

(i) Replicating Polynomials:

- Determining Formula Structure: Choice and number of nomials
- Regression, Interpolation or Both: Both Possible
- Optimized Components, Whole, or Both: Both Possible

Replicating Portfolios:

- Determining Formula Structure: Choice of assets
- Regression, Interpolation or Both: Regression
- Optimized Components, Whole, or Both: Optimized Whole

Commutation Functions:

- Determining Formula Structure: Choice and number of commutators
- Regression, Interpolation or Both: Both Possible
- Optimized Components, Whole, or Both: Optimized Whole

(ii) Replicating Polynomial proxy formula is recommended. This is the only proxy formula being considered that can be optimized at the component level, which is management's preference. Replicating Portfolios and Commutation Functions can only be optimized at the whole formula level.

## Part c (2 points)

Your manager, the head of ERM, says, "A proxy model mimics the key behaviors in the heavy model, so we can rely on all the results of your proxy model at the scenario level going forward."

Critique your manager's statement.

### Explanation

A good proxy model does mimic the key behaviors of a heavy model, but the loss in complexity is accompanied by a loss in the ability to reproduce some of the other behaviors, as a proxy model is a less complex version of a heavy model. Key behaviors may just be related to the models purpose (e.g., capturing a certain portion of the distribution of results, such as the tail or expected value).

Not all proxy models are accurate at the scenario level, but are still useful in capital management in creating a proxy full distribution from which percentile results can be drawn. A model does not need to be accurate at the scenario level for it to provide an accurate description of the capital distribution/accurate assessment of required capital.

### Examiner Report

Candidates generally performed fairly on this question. Most candidates recognized that a good proxy model does in fact mimic the key behaviors of a heavy model, but are not necessarily accurate at the scenario level. Candidates who received full points on this question recognized that the purpose of the proxy model is to calculate solvency capital requirements, which relies on accuracy at the left tail, and scenario accuracy is not a requirement in this calculation.

## Part d (1.5 points)

1,000 calibration scenarios have been run in the selected proxy model, with the output provided in the Excel spreadsheet, CFEFD s23 Q5d. The results of the heavy model for the same 1,000 scenarios are also provided in the Excel spreadsheet.

(i) Calculate the 1-in-200 VaR of the calibration scenarios. Show your work.

(ii) Calculate the 95th Percentile Error of the proxy model. Show your work.

### Explanation

(i) The 1-in-200 VaR is the calibration model result of the 5th scenario of the 1,000 scenarios, ranked from smallest to largest. The 5th smallest result is - 42MM.

(ii) The 95th Percentile Error of the proxy model is the ratio of (1) the difference between the VaR(95) for the proxy model vs the calibration model, and (2) the absolute value of the VaR(95) of the calibration model.

VaR(95) Scenario = 1000 \* (1 - 95%) = 50th scenario

VaR(95) Calibration = 50th scenario of heavy model results ranked from smallest to largest, or -4.4727MM

VaR(95) Proxy = 50th scenario of proxy model results ranked from smallest to largest, or -4.4754MM

Difference = -4.4754M – -4.4727MM = -0.0027MM

95th Percentile Error = -0.0027MM / absolute value of -4.4727MM = - 0.06%

## Part e (3.5 points)

Assess the appropriateness of the fit of the proxy model.

5. Spring 2023 Continued

### Explanation

The purpose of the proxy model is to calculate the solvency capital requirements, so the fit of the proxy model should be examined at the left tail when determining the appropriateness of the fit of the proxy model.

The right tail is not a good fit. The proxy model produces an error of over 20% in the upper 10% of the results. However, the right tail is not a consideration for the solvency capital calculation, and this does not mean the proxy model is not a good fit.

At the 99.5th percentile, the proxy model produces an error of only 0.04%, which is quite small, so it is a good fit for the purpose of mimicking a solvency capital model.

| Calibration in \$MM | Proxy In \$MM | Error in \$MM | Error as a % | Scenario Selected | Percentile |
|---|---|---|---|---|---|
| VaR(99.5) | | 0.04% | 5 | | 99.5% |
| (42.007) | (41.990) | 0.017 | | | |
| VaR(10) | | 26.95% | 900 | | 10.0% |
| 52.342 | 66.447 | 14.105 | | | |

### Examiner Report

Candidates generally performed poorly on this question. Candidates who did well recognized that the proxy model was intended to determine solvency capital requirements, which is a left-tail calculation, specifically at the VaR(99.5) level, however any reasonable quantitative justification was given full points. Candidates who did well on this question also recognized that a proxy model must be ranked before comparing to the heavy model when determining appropriateness of the fit of the proxy model, as a proxy model will not mimic the heavy model on a scenario level. There was no single right answer required to attain full points.
