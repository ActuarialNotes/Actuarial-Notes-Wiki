---
id: "ila101-ilalpm-2022f-q1"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Premium Persistency"
learning_objective: "Assumption Development and Experience Studies"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Premium+Persistency
  - Concepts/Profit+Testing
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:650e79417f2cd6ea71a041b3f9d7028cd3e003be933d229bae19398493234ede
  sources:
    - "ILA101 Questions, Fall 2022 LPM Question 1, p.83-85, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Fall 2022 LPM Question 1, p.153-159, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2022f-q1.md
---

*Part (a) is no longer on this exam and left out.*

## Part b (1 point)

Describe two considerations when determining premium persistency assumptions for a flexible premium Universal Life (UL) product.

### Explanation

1) The policyholder has flexibility on their premium payments. This means that they can choose to make payments more frequently than required. They also may choose to pay more, and in some cases, less than the original amount.

2) Some flexible premium Universal Life products contain minimum premiums, which may persist for one or more years. Due to these minimum premiums, the cash flows in these early years become more predictable for the actuary to predict.

### Examiner Report

Commentary listed underneath question component.

This question tested the candidates' knowledge of the impact that some components have on the premium persistency assumption.

Many candidates were able identify and explain two considerations.

Some candidates provided responses that recommended methodologies to conduct the experience study, such as using stochastic study methodologies. These responses were not given credit as this question is meant to test the candidate's knowledge on product feature impacts.

## Part c (3 points)

You are given the following three options for premium persistency assumptions for a new UL product with a No Lapse Guarantee rider:

- 100% premium persistency at all durations
- Premium persistency factors vary by duration
- Dynamic premium persistency assumptions that vary with the interest rate

(i) (2 points) Discuss advantages and disadvantages of the three structures for premium persistency assumptions above.

(ii) (1 point) Recommend one of the three options. Justify your answer.

### Explanation

(i)

100% premium persistency at all durations

An advantage of this method is its simplicity. It is an easy assumption to model and explain. A disadvantage is that it will likely be inaccurate and does not account for things that can vary policyholder behavior. It is very unlikely that 100% premium persistency will hold so this assumption will be wrong the majority of the time.

Premium persistency factors vary by duration

This assumption is likely to be more accurate than the first option of assuming 100% premium persistency across all durations. Premium persistency does tend to vary with duration, so building this assumption could limit asset liability mismatch. A disadvantage of this method is that only one variable is used. Many other variables, which can impact the accuracy of the assumption (policyholder age) is not used to set the assumption.

Dynamic premium persistency assumptions that vary with the interest rate

An advantage of this methodology is that many variables have an impact on determining premium persistency, such as premiums or interest rates. The company will develop assumptions that have a higher likelihood of being accurate. Disadvantage is the complexity of modeling and setting the assumption, especially on a new rider with little to no actual experience data.

(ii) I recommend using a dynamic premium persistency assumption. Because of the flexibility and complexity of the UL product, assumption setting can be very difficult and should be performed using stochastic scenarios. Setting the premium persistency assumption to vary dynamically based on the market environment and other variables will give us the best chance at setting the assumption appropriately. Dynamic assumptions should be used in cases when the assumption is expected to vary greatly and can have a large impact on the product profitability, and premium persistency falls in that category for Universal Life.

### Examiner Report

(i) In this question candidates are asked to demonstrate knowledge of assumption setting for Universal Life (UL) products. Full credit is awarded for explaining an advantage and disadvantage for each option. Candidates generally answered this question well and received full credit. Some candidates did not describe both an advantage and disadvantage for each of the three assumptions and received partial credit.

(ii) Candidates are asked to decide with premium persistency assumption to use to price the product and support their decision. Full credit is awarded for selecting one of the three assumptions and providing a reason to support the decision. Note that any of the three premium persistency assumptions could be chosen – the model solution below is an example. Candidates generally performed well on this question.

## Part d (4 points)

You are given the following information for a UL product:

Policies sold: 13,000

Discount Interest Rate: 3%

Average first year premium per policy: 4,000

| Duration | Beginning of Year Inforce Count | In Millions Death Benefit | Surrender Benefit | Expenses | Reserve | Investment Income | Premium Persistency Ratio |
|---|---|---|---|---|---|---|---|
| 1 | 13,000 | 6.5 | 6.1 | 0.58 | 85 | 0.8 | N/A |
| 2 | 12,545 | 7.1 | 7.8 | 0.54 | 72 | 1.2 | 85% |
| 3 | 12,106 | 8.4 | 11.2 | 0.23 | 61 | 1.0 | 95% |
| 4 | 11,622 | 9.2 | 8.7 | 0.22 | 49 | 0.8 | 98% |
| 5 | 11,100 | 7.2 | 9.1 | 0.21 | 38 | 0.7 | 100% |

Simplifying assumptions:

- All policies were sold on the same issue date.
- Benefits and expenses occur at end of year.
- Premium is paid annually at beginning of year.
- There is no reinsurance.

Calculate the following items. Show all work.

(i) (1 point) Total premium collected in years 1 through 5.

(ii) (2 points) Total cash flows in years 1 through 5.

(iii) (1 point) Present value of pre-tax solvency earnings.

### Explanation

(i) For t=1, Average Premium (t) = 4,000

For t=2 to t=5

Average Premium (t) = Average Premium (t-1) \* Premium Persistency (t)

For t=1 to t=5

Total Premium(t) = Average Premium (t) \* BOY Inforce (t)

| Duration | Premium Persistency Ratio | Average Premium | Total Premium (\$mm) |
|---|---|---|---|
| 1 | N/A | 4,000 | 52.0 |
| 2 | 85% | 3,400 | 42.7 |
| 3 | 95% | 3,230 | 39.1 |
| 4 | 98% | 3,165 | 36.8 |
| 5 | 100% | 3,165 | 35.1 |
| | | | 205.7 |

(ii) Product Cash Flow(t) = Premium(t) - Benefit(t) - Expense(t)

Benefit(t) = Death Benefit(t) + Surrender Benefit(t) + Dividend(t)

| Duration | Product Cash Flows (\$mm) |
|---|---|
| 1 | 38.8 |
| 2 | 27.2 |
| 3 | 19.3 |
| 4 | 18.7 |
| 5 | 18.6 |
| | 122.6 |

(iii) Pre Tax Solvency Earnings(t) = Product Cash Flow(t) + Investment Income(t) – Increase In Solvency Resereve (t)

In t=1, the reserve increases from 0 to 85. In all subsequent years, the reserve decreases.

Take Present Value at 3%

| Duration | Pre Tax Solvency Earnings (\$mm) | Present Value |
|---|---|---|
| 1 | (45.4) | (44.1) |
| 2 | 41.4 | 39.0 |
| 3 | 31.3 | 28.6 |
| 4 | 31.5 | 28.0 |
| 5 | 30.3 | 26.2 |
| | | 77.7 |

### Examiner Report

This question tested candidates' knowledge of premium persistency for Flexible Premium Universal Life products as well as profit measurement and analysis.

Most candidates showed an understanding of product cash flows and how to calculate pre-tax earnings for each policy year.

Many candidates did not accurately reflect the premium persistency assumption. They did not understand that premium persistency provided in the question was only for that duration, and a cumulative premium persistency must be used. Cumulative premium persistency is calculated by multiplying that duration's premium persistency by the prior year's cumulative premium persistency.

## Part e (1 point)

(i) Describe the differences between solvency earnings and pre-tax stockholder earnings.

(ii) Explain the benefits of calculating profits based on earnings reserves instead of solvency reserves

### Explanation

(i) Solvency earnings are done on a statutory reserve basis while stockholder earnings are based on a GAAP reserve basis. The GAAP basis uses the benefit reserves, as well as subtracting Deferred Acquisition Cost (DAC). Statutory reserves are typically more conservative.

(ii) One of the benefits of calculating profits based on earnings reserves is that it smooths the first-year acquisition costs through DAC amortization. This results in a smoother earnings pattern and generally no loss in the first year.

### Examiner Report

This question tested the candidates' knowledge of the difference between the various types or earnings.

Most candidates were able to articulate the differences.

Some candidates incorrectly indicated that one type of earnings calculation to be more accurate. Although the methodologies are used differently, it is inaccurate to say that one is more accurate than another.
