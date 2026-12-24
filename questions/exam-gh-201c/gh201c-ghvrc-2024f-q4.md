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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:392ae18b915b5b73d4bd414738921faebe0d9b21ee31fe58c9854475d0e57645
  sources:
    - "SOA Exam GH 201-C curated past questions, GH VRC, Fall 2024, Q4, pp. 80-81, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2024, Q4, pp. 151-155, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tabs GH VRC Fall 24 #4, GH VRC Fall 24 #4 DATA, GH VRC Fall 24 #4 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
    - "OSFI, Life Insurance Capital Adequacy Test 2025, sections 1.1, 1.2, 6.4 and 6.6, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf"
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

(i) Group Life including Waiver of Premium

Mortality risk applies to group life insurance

- Level risk ($\mathrm{RC}_{\mathrm{level}}$)
- Trend risk ($\mathrm{RC}_{\mathrm{trend}}$)
- Volatility risk ($\mathrm{RC}_{\mathrm{vol}}$)
- Catastrophe risk($\mathrm{RC}_{\mathrm{cat}}$)

$$RC_{mortality} = \sqrt{RC_{vol}^2 + RC_{cat}^2} + RC_{level} + RC_{trend}$$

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

(ii) Group Critical Illness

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

$$\frac{\text{Tier 1 Capital} + 70\%\text{ of Surplus Allowance} + 70\%\text{ of Eligible Deposits}}{\text{Base Solvency Buffer}}$$

Total Ratio:

- The Total Ratio focuses on policyholder and creditor protection.
- The formula used to calculate the Total Ratio is:

$$\frac{\text{Available Capital} + \text{Surplus Allowance} + \text{Eligible Deposits}}{\text{Base Solvency Buffer}}$$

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

All amounts in \$000s.

| Balance sheet | Amount |
|---|---|
| Common shares | 2,500 |
| Contributed surplus | 1,500 |
| Adjusted Retained earnings | 1,000 |
| Adjusted accumulated Other Comprehensive Income (AOCI) | 500 |
| Goodwill and other intangible assets | 300 |
| Net defined benefit pension plan assets | 1,000 |
| Cash Surrender Value (CSV) Deficiencies | 300 |
| Policy-by-policy negative reserves | 800 |
| Tier 2 Capital Instruments | 4,000 |
| Claim Fluctuation Reserves (CFR) | 200 |
| Excess deposits from unregistered reinsurance | 800 |
| Surplus Allowance | 950 |

| Risk components | Amount |
|---|---|
| Credit risk | 1,500 |
| Market risk | 2,500 |
| Insurance risk | 4,000 |
| Segregated funds guarantee | 200 |
| Operational risk | 500 |
| Participating & Adjustable Credit | 100 |
| Diversification benefit | 300 |
| Scalar | 1.01 |

### Explanation

| Item | Calculation (\$000s) | Result |
|---|---|---|
| Gross Tier 1 Capital | 2,500 + 1,500 + 1,000 + 500 | 5,500 |
| Tier 1 deductions | 300 + 1,000 + 300 + 70% x 800 | 2,160 |
| Net Tier 1 Capital | 5,500 - 2,160 | 3,340 |
| Tier 2 before the limit | 4,000 + 70% x 800 | 4,560 |
| Net Tier 2 Capital | limited to 100% of Net Tier 1 | 3,340 |
| Eligible Deposits | 200 + 800 | 1,000 |
| Available Capital | 3,340 + 3,340 | 6,680 |
| Base Solvency Buffer | (1,500 + 2,500 + 4,000 + 200 + 500 - 100 - 300) x 1.01 | 8,383 |
| **Total Ratio** | (6,680 + 950 + 1,000) / 8,383 | **102.95%** |
| **Core Ratio** | (3,340 + 70% x 950 + 70% x 1,000) / 8,383 | **56.13%** |

The SOA's full working is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH VRC Fall 24 #4 SOLUTION*.

### Examiner Report

Successful candidates were able to calculate all of the components from the data given to ultimately calculate the Total Ratio and Core Ratio. If candidates made errors, they were carried throughout the calculation and not penalized more than once.

Common challenges encountered were:

- Application of the reduction % to the Policy-by-policy negative reserves in the Tier 1 and Tier 2 capital deduction.
- Application of the rules that do not allow Tier 2 capital to exceed 100% of Tier 1 capital.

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
