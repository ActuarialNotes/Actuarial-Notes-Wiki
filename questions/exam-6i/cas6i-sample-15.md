---
id: "cas6i-sample-15"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/IFRS+17+Discount+Rates
  - Concepts/Fulfilment+Cash+Flows
points: 4.25
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c10c2a66e159a5ef10c45268029bf320a2d3f42359c91a4223982a0260fdeb73
  sources:
    - "CAS, Exam 6I Sample Exam workbook, question 15, https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx (sha256:ca8eb1161e57e57b3d0500c8f9d85448ee6fa182d662e44a2df376335bdde30b)"
    - "EY, Applying IFRS 17, p.134-138 of the PDF, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b)"
    - "CAS, IFRS Study Note, p.13-14, https://www.casact.org/sites/default/files/2021-09/6I_IFRS_Study_Note.pdf (sha256:d8104bec2eb382f390ee944aed28ac02da57dc24469628c4826379d0095e127d)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-15.md
---

The following information is available for a group of insurance contracts. All amounts are in thousands of dollars (\$000s).

| Maturity (years) | Government Zero Coupon Bonds | AAA Corporate Bonds | AA Corporate Bonds | AAA Credit Risk Adjustment | AA Credit Risk Adjustment | Illiquidity premium for fully illiquid cash flows | Illiquidity premium for fully liquid cash flows |
|---|---|---|---|---|---|---|---|
| 1 | 1.00% | 2.00% | 2.50% | 0.30% | 0.40% | 0.50% | 0.10% |
| 2 | 1.10% | 2.12% | 2.53% | 0.35% | 0.50% | 0.60% | 0.12% |
| 3 | 1.20% | 2.25% | 2.65% | 0.41% | 0.55% | 0.70% | 0.16% |
| 4 | 1.30% | 2.40% | 2.89% | 0.46% | 0.60% | 0.80% | 0.20% |
| 5 | 1.40% | 2.60% | 3.01% | 0.53% | 0.66% | 0.90% | 0.23% |

| Time (years) | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Fulfilment cash flows | 1,800 | 1,200 | 1,000 | 750 | 600 |

The following information is also available:

- The insurer has determined that government zero-coupon bonds represent the risk-free rate.
- A portfolio comprised equally of AAA corporate bonds and AA corporate bonds has been selected as the reference portfolio for the group of insurance contracts.
- There are significant exit costs in the case the contract is cancelled.
- It was determined that credit risk is the only factor to materially differ between the fulfilment cash flows and the reference portfolio.

## Part a (1.25 points)

Briefly describe the main characteristics of an IFRS 17 discount rate.

### Explanation

IFRS 17 Study Note

page 14

| 1 | It must reflect the time value of money and the liquidity characteristics of the insurance contracts. |
|---|---|
| 2 | It should be consistent with current market prices for instruments with similar cash flow characteristics (such as timing, currency, and liquidity). |
| 4 | It must exclude factors included in market prices that do not affect the insurance cash flows, like credit risk. |

## Part b (1.25 points)

Calculate the present value of the fulfilment cash flows using a top-down discount curve.

### Explanation

| Maturity | Reference | Credit Risk Adj. | Top-down |  |  |
|---|---|---|---|---|---|
| (years) | Portfolio |  | Discount |  |  |
|  |  |  | Curve |  |  |
| 1 | 2.25% | 0.35% | 1.90% |  |  |
| 2 | 2.33% | 0.43% | 1.90% |  |  |
| 3 | 2.45% | 0.48% | 1.97% |  |  |
| 4 | 2.65% | 0.53% | 2.12% |  |  |
| 5 | 2.80% | 0.60% | 2.21% |  |  |
| Time (years) | 1 | 2 | 3 | 4 | 5 |
| Fulfillment cash flows | 1,800.00 | 1,200.00 | 1,000.00 | 750.00 | 600.00 |
| Discount curve | 1.90% | 1.90% | 1.97% | 2.12% | 2.21% |
| PV | 1,766.44 | 1,155.67 | 943.15 | 689.77 | 537.88 |
| Total | 5,092.91 |  |  |  |  |

## Part c (1.25 points)

Calculate the present value of the fulfilment cash flows using a bottom-up discount curve.

### Explanation

| Maturity | Risk free | Illiquidity | Bottom-up |  |  |
|---|---|---|---|---|---|
| (years) |  | premium | Discount |  |  |
|  |  |  | Curve |  |  |
| 1 | 1.00% | 0.50% | 1.50% |  |  |
| 2 | 1.10% | 0.60% | 1.70% |  |  |
| 3 | 1.20% | 0.70% | 1.90% |  |  |
| 4 | 1.30% | 0.80% | 2.10% |  |  |
| 5 | 1.40% | 0.90% | 2.30% |  |  |
| Time (years) | 1 | 2 | 3 | 4 | 5 |
| Fulfillment cash flows | 1,800.00 | 1,200.00 | 1,000.00 | 750.00 | 600.00 |
| Discount curve | 1.50% | 1.70% | 1.90% | 2.10% | 2.30% |
| PV | 1,773.40 | 1,160.22 | 945.10 | 690.17 | 535.52 |
| Total | 5,104.41 |  |  |  |  |

## Part d (0.5 points)

In addition to credit risk and liquidity, identify 2 additional characteristics of the cash flows that should be considered in the selection of discount rate.

### Explanation

Any 2 of:

Currency

Market risk

Timing

Inflation

Other reasonable answers
