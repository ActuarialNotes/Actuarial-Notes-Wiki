---
id: "gh201c-ghvrc-2024f-q4"
exam: "Exam GH-201C"
originally_exam: "Exam GHVRC"
topic: "Key Financial Measures"
learning_objective: "Financial Statements"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Key+Financial+Measures
  - Concepts/Regulatory+Capital
points: 12
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:fdf81aeb707491e669a8e892db419442ea160dd544934c82b797c3418b7f31df
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghvrc-2024f-q4.md
---

As the valuation actuary at XYZ Life Insurance Company, a federally regulated entity providing individual and group life and health insurance products throughout Canada, you are responsible for overseeing the annual filing process for the Life Insurance Capital Adequacy Test (LICAT).

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH VRC Fall 24 #4*, *GH VRC Fall 24 #4 DATA*.

## Part a (1 point)

List the risk components that are considered in the determination of XYZ's capital requirements in accordance with the LICAT framework.

### Explanation

- Credit Risk
- Market Risk
- Insurance Risk
- Operational Risk
- Segregated Fund Guarantee

### Examiner Report

Commentary listed underneath question component.

Full credit was given to candidates that provided at least 4 of the risks identified below. The description of each risk was not required to get full credit.

## Part b (4 points)

Explain how to determine the required capital for the different insurance risk components involved with each of the following products:

(i) Group Life, including Waiver of Premium

(ii) Group Critical Illness

### Explanation

(i)

Mortality risk applies to group life insurance

- Level risk ($\mathrm{RC}_{\mathrm{level}}$)
- Trend risk ($\mathrm{RC}_{\mathrm{trend}}$)
- Volatility risk ($\mathrm{RC}_{\mathrm{vol}}$)
- Catastrophe risk($\mathrm{RC}_{\mathrm{cat}}$)

The insurer should partition its policies into sets with similar products and characteristics and then determine if each individual set is life supported or death supported. Level and trend risk components must be combined for this calculation.

Morbidity risk does apply to Waiver premiums

- Level risk
  - Incidence rate: +25% for active WP
  - Termination rate: -30% for disabled WP
- Trend risk does apply as it provides benefits to disabled lives
  - If a Best Estimate Assumption for morbidity improvement is not used, the risk charge for trend risk is zero.
  - The shock for trend risk is a permanent 100% decrease in the Best Estimate Assumption for morbidity improvement. The shocked cash flows for trend risk are calculated using Best Estimate Cash Flows and an annual morbidity improvement rate assumption of 0%.
  - The morbidity trend risk component is the difference between the present value of the shocked cash flows and the present value of the Best Estimate Cash Flows.
- Volatility risk
  - +25% for group active WP
- Catastrophe risk
  - +25% on incidence rates for group active WP

Expense Risk

- The combined shock is a permanent shock on the Best Estimate Assumptions for expenses including inflation. The shock is an increase of 20% in the first year followed by a permanent increase of 10% in all subsequent policy years. Expense shocks are applied to maintenance expenses. Premium taxes and investment income tax are excluded.
- Required capital for expense risk is the difference between the present value of the shocked cash flows and the present value of Best Estimate Cash Flows.

(ii)

Morbidity Risk

- Level Risk
  - Incidence rate: +35% of CI
  - Termination rate: does not apply for CI
- Volatility Risk: +50% for group CI
- Catastrophe risk: +5% on incidence rates for group CI

Expense Risk

- The combined shock is a permanent shock on the Best Estimate Assumptions for expenses including inflation. The shock is an increase of 20% in the first year followed by a permanent increase of 10% in all subsequent policy years. Expense shocks are applied to maintenance expenses. Premium taxes and investment income tax are excluded.
- Required capital for expense risk is the difference between the present value of the shocked cash flows and the present value of Best Estimate Cash Flows.

### Examiner Report

A successful candidate was able to identify the risks associated with the benefits. Credit was not given for risks that did not apply. Many candidates shared all of the same list of risks twice even if they applied or not indicating that they were not sure which ones applied to each benefit listed.

## Part c (2 points)

(i) Contrast the following:

- Minimum Ratio
- Supervisory Target Ratio

(ii) State the minimum threshold for each of the ratios mentioned in part (i).

(iii) Define the following:

- Total Ratio
- Core Ratio

### Explanation

(i) Minimum Ratio

- Minimum level necessary to cover the risks specified in the LICAT guidelines.

Supervisory target ratio

- Minimum level necessary to cover the risks specified in the guidelines and provide a cushion for other risks.

(ii) Minimum Ratio

- Total = 90%
- Core = 55%

Supervisory target ratio

- Total = 100%
- Core = 70%

(iii) Core Ratio

- The Core Ratio focuses on financial strength.
- The formula used to calculate the Core Ratio is:

Total Ratio:

- The Total Ratio focuses on policyholder and creditor protection.
- The formula used to calculate the Total Ratio is:

### Examiner Report

Almost all candidates were successful in this part of the question and those that did not scored well tended to mix up the Minimum ratio and Supervisory target ratio.

## Part d (3 points)

In the Excel spreadsheet, you are provided with the following financial information for XYZ:

- Balance Sheet
- Risk Components
- Scalar

Calculate the following:

(i) Total Ratio

(ii) Core Ratio

State any assumptions and show your work.

### Explanation

- Application of the reduction % to the Policy-by-policy negative reserves in the Tier 1 and Tier 2 capital deduction.
- Application of the rules that do not allow Tier 2 capital to exceed 100% of Tier 1 capital.

The model solution for this part is in the Excel spreadsheet.

### Examiner Report

Successful candidates were able to calculate all of the components from the data given to ultimately calculate the Total Ratio and Core Ratio. If candidates made errors, they were carried throughout the calculation and not penalized more than once.

Common challenges encountered were:

## Part e (1 point)

Assess the implications of XYZ's capital ratios calculated in (d).

### Explanation

- OSFI has established a Supervisory Target Total Ratio of 100% and a Supervisory Target Core Ratio of 70%.
- The Total Ratio (103%) exceeds the Target Total Ratio of 100% which is viewed as strong, and no action would be required.
- Insurers are required, at minimum, to maintain a Total Ratio of 90% and a Core Ratio of 55%
- Core ratio (56%) is below supervisory target (70%) but above a minimum requirement (55%). Company will be subject to increased supervision.

### Examiner Report

Successful candidates were able to assess their answers from Part D. A candidate was given credit if their assessment of the result from Part D was accurate even if the result from Part D was incorrect.

## Part f (1 point)

Recommend two actions that could be implemented by XYZ to improve their capital ratios calculated in (d). Justify your answer.

### Explanation

- Obtain more capital
- Cede more business (obtain more reinsurance)
- Accept moving the ceded reinsurance to a registered reinsurer (the question assumes eligible deposits) to provide full capital relief

### Examiner Report

Successful candidates were able to recommend two actions based on their answers from Part D. A candidate was given credit if the actions recommended aligned with their result from Part D even if the result from Part D was incorrect. Other answers, other than those provided below, were accepted.
