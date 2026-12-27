---
id: "gi201-giadv-2020f-q2"
exam: "Exam GI-201"
originally_exam: "Exam GIADV"
topic: "Underwriting Profit"
learning_objective: "Financial Economics"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Underwriting+Profit
  - Concepts/Financial+Economics
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2e4e94e7ed1262747d4f059f20623064a0e887a9258ae3685d49fe203c30ef9a
  sources:
    - "SOA GI 201 curated questions, October 7, 2026, GIADV, 2020f, Q2, p. 43, sha256:ca11d2cf229ed4fb18b45a69f2e565374f02b6ef4290c2c5ea6863c4243f9254 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-201-questions.pdf"
    - "SOA GI 201 curated solutions, GIADV, 2020f, Q2, pp. 71-72, sha256:7fb890ecb893518499afbbbebc9906413df9e812704f416680b03f37fb07944f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-201/gi201-giadv-2020f-q2.md
---

You are using the Capital Asset Pricing Model (CAPM) to determine an underwriting profit margin.

You are given the following information about an insurer's homeowners line of business:

- The risk-free rate is 2%.
- The expected return on the market portfolio is 10%.
- The liability beta is –0.2.
- The ratio of premium to owner's equity is 2 to 1.
- The tax rate on underwriting income is 30%.

The homeowners line of business has three distinct payment pattern groups:

| Group | Percentage of the Insurer's Business | Average Time Between Receipt of Premium and Payment of Losses and Expenses |
|---|---|---|
| 1 | 40% | 0.9 years |
| 2 | 35% | 1.2 years |
| 3 | 25% | 1.5 years |

The investment portfolio backing the homeowners line of business has the following characteristics:

| Asset | Percentage of Total Assets | Tax Rate |
|---|---|---|
| Tax exempt bonds | 20% | 0% |
| Corporate dividend income stocks | 30% | 10% |
| Taxable bonds | 50% | 30% |

Responses for all parts of this question are to be provided in the Excel spreadsheet.

## Part a (0.5 points)

Calculate the funds generating coefficient estimate, k.

### Explanation

Calculated as the sum of the "Percentage of the Insurer's Business for each Group" times the "Average Time Between Receipt of Premium and Payment of Losses and Expenses" for each Group.

40% × 0.9 + 35% × 1.2 + 25% × 1.5 = 1.155

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

## Part b (0.5 points)

Calculate the underwriting beta.

### Explanation

Calculated as k, from part (a), times the liability beta times -1.

1.155 × -0.2 × -1 = 0.231

## Part c (1.5 points)

Calculate the underwriting profit margin ignoring taxes.

### Explanation

The underwriting profit margin (UPM) is calculated as k, from part (a), times the risk-free rate times -1 plus the underwriting beta ($\beta _{u}$), from part (b), times the difference between the expected return on the market portfolio (E($R_{m}$))and the risk-free rate ($R_{f}$).

UPM = (1.155 × 2% × -1) + (0.231 × (10% – 2%)) = -0.46%

## Part d (1.5 points)

Calculate the underwriting profit margin using the version of CAPM that accounts for taxes.

### Explanation

First one needs to calculate the tax rate on investment income, TA, which is the sum of the Percentage of Total Assets for each asset type times the tax rate for each asset type.

Let T = tax rate on underwriting income and S/P = equity to premium ratio.

Then the underwriting profit margin UPM =

-k × $R_{f}$ × (1 - TA)/(1 - T) + $\beta _{u}$ × [E($R_{m}$) - $R_{f}$] + (S/P) × $R_{f}$ × TA/(1 - T).

TA = 20% × 0% + 30% × 10% + 50% × 30% = 18%

UPM = -1.155 × 2% × (1 - 0.18) / (1 - 0.3) + 0.231 × (10% – 2%) + (1/2) × 2% × 0.18 / (1 - 0.3)

UPM = -0.60%
