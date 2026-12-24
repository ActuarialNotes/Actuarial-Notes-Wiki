---
id: "cas6i-sample-54"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
  - Concepts/Cost+of+Capital
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9e149b48b5cad52ce530862d0288762fc9e49470fd6e5eadc963877be26c4f37
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 28, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on the risk adjustment, June 2022, p.6, 11, 24-26, 31, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Risk_Adjustment_for_NonFinancial_Risk.pdf (sha256:aa87e24eae02972e88e769255682279dab70f020076df1fecc05e1823efd6ac8)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-54.md
---

A federally regulated property and casualty insurance company writes two lines of business and is using the cost of capital method to determine the risk adjustment for non-financial risk.

The following information is available:

|  | Coverage | Liability/Surplus | Target ROE after-tax |
|---|---|---|---|
| Line of business A | Auto Liability | 1.5 | 18% |
| Line of business B | Auto Collision | 2.0 | 10% |

| Maturity (years) | 1 | 2 | 3 |
|---|---|---|---|
| Line of business A - Unpaid losses | 5,000,000 | 3,000,000 | 1,500,000 |
| Line of business B - Unpaid losses | 2,000,000 | 500,000 | 200,000 |
| Selected discount curve | 5.00% | 4.90% | 4.80% |

| - | 25% | of capital is held for market and operational risk |  |
|---|---|---|---|
| - | Future cash flows are paid at the end of the year |  |  |
| - | The tax rate is | 26% |  |
| - | The expected investment income on equity on a pre tax basis is |  | 2% |

## Part a (0.5 points)

Describe the purpose of the risk adjustment (RA).

### Explanation

| The RA reflects the compensation that the entity requires for bearing the uncertainty | 6C_CIA_Educational_Note_IFRS_17_Risk_Adjustment_for_NonFinancial_Risk.pdf |
|---|---|
| about the amount and timing of the cash flows that arises from non-financial risk | p.6 |

Gave 0.25 marks per keyword, up to 0.5 marks total:

bearing uncertainty

amount and timing of cashflows

non-financial risk

## Part b (1.5 points)

Calculate the RA for both lines of business using the cost of capital method.

### Explanation

Total Undiscounted Capital by LOB

| Maturity (years) | 1 | 2 | 3 |
|---|---|---|---|
| LOB A | 3,333,333 | 2,000,000 | 1,000,000 |
| LOB B | 1,000,000 | 250,000 | 100,000 |

Undiscounted Capital for non-financial risk by LOB

| Maturity (years) | 1 | 2 | 3 |
|---|---|---|---|
| LOB A | 2,500,000 | 1,500,000 | 750,000 |
| LOB B | 750,000 | 187,500 | 75,000 |

| CoC rate LOB A | 22.32% |
|---|---|
| CoC rate LOB B | 11.51% |

Undiscounted Cost of Capital

| Maturity (years) | 1 | 2 | 3 |
|---|---|---|---|
| LOB A | 558,108 | 334,865 | 167,432 |
| LOB B | 86,351 | 21,588 | 8,635 |

Discounted Cost of Capital

| Maturity (years) | 1 | 2 | 3 |
|---|---|---|---|
| LOB A | 531,532 | 304,312 | 145,464 |
| LOB B | 82,239 | 19,618 | 7,502 |

| Risk Adjustment A | 981,307 |
|---|---|
| Risk Adjustment B | 109,360 |

## Part c (0.5 points)

Briefly describe if the resulting RA for line of business A is appropriate based on its characterictics.

### Explanation

Any two answers worth 0.25 points each justifying a higher risk adjustment

p.6

LOB A merits a higher risk adjustment because:

- it is low frequency and high severity
- it is long tailed/longer duration
- it has a wide probability distribution
- less information is known about the current estimate and its trend

## Part d (0.5 points)

Briefly describe the disclosure requirements related to the RA and explain how this requirement can be met when using the cost of capital method.

### Explanation

IFRS 17.119 requires disclosure of the confidence level corresponding to the reported RA.: p.11

The actuary needs a secondary method to quantify the confidence level corresponding to the RA: p.31

to satisfy the disclosure requirement such as the quantile method.
