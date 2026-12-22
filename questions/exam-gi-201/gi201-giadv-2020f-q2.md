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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:37a44d78882f8fee3e4c394a39a1e1d278894c3284101fbbabcdfbc3c16da051
  sources: []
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

UPM = -1.155 × 2% × (1 - 0.18) / (1 - 0.3) + 0.231 × (10% – 2%) +

(1/2) × 2% × 0.18 / (1 - 0.3)

UPM = -0.60%
