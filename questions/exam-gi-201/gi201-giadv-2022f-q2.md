---
id: "gi201-giadv-2022f-q2"
exam: "Exam GI-201"
originally_exam: "Exam GIADV"
topic: "Underwriting Profit"
learning_objective: "Financial Economics"
difficulty: medium
type: multi-part
year: 2022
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
  content_hash: sha256:59c58955029c5b7846f02d0317b9548ef980a3b396f92cbd2ad7411c8dccdfb7
  sources:
    - "SOA GI 201 curated questions, October 7, 2026, GIADV, 2022f, Q2, p. 47, sha256:ca11d2cf229ed4fb18b45a69f2e565374f02b6ef4290c2c5ea6863c4243f9254 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-201-questions.pdf"
    - "SOA GI 201 curated solutions, GIADV, 2022f, Q2, p. 78, sha256:7fb890ecb893518499afbbbebc9906413df9e812704f416680b03f37fb07944f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-201/gi201-giadv-2022f-q2.md
---

You are determining the underwriting profit margin (UPM) using the Capital Asset Pricing Model (CAPM).

You are given the following assumptions about an insurer's line of business:

- The risk-free rate is 2%.
- The expected return on the market portfolio is 8%.
- The underwriting beta is 0.2.
- The tax rate on underwriting income is 25%.
- The ratio of premium to owner's equity is 2 to 1.

The line of business has three distinct payment pattern groups:

| Group | Percentage of the Insurer's Business | Average Time Between Receipt of Premium and Payment of Losses and Expenses |
|---|---|---|
| 1 | 50% | 0.8 years |
| 2 | 30% | 1.1 years |
| 3 | 20% | 1.5 years |

The investment portfolio backing the line of business has the following characteristics:

| Asset | Percentage of Total Assets | Tax Rate |
|---|---|---|
| Tax exempt bonds | 15% | 0% |
| Corporate dividend income stocks | 35% | 10% |
| Taxable bonds | 50% | 25% |

## Part a (1 point)

Describe two methods for obtaining the underwriting beta.

### Explanation

Method 1: Perform a regression of historical underwriting returns against the returns of the market portfolio.

Method 2: Determine the liability beta and then multiply it by -k, where k is the funds generating coefficient.

### Examiner Report

This question required the candidate to respond in Excel for parts (b), (c) and (d). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The solution in this file for parts (b), (c) and (d) is for explanatory purposes only.

## Part b (0.5 points)

Calculate the funds generating coefficient estimate, k.

### Explanation

The estimate of k is the sum, over the payment pattern groups, of the product of the percentage of business in the group times the average time between receipt of premium and payment of losses and expenses. k = 1.03.

## Part c (1 point)

Calculate the UPM ignoring taxes.

### Explanation

UPM = -k × risk-free rate + UW beta × (expected return on the market portfolio – risk-free rate) = -0.86%

## Part d (1.5 points)

Calculate the UPM accounting for taxes.

### Explanation

Average tax rate on investment income (TA) equals 16% which is the sum, over the asset types, percentage of assets in the asset type times the tax rate for the asset type.

UPM = -k × risk-free rate × (1 - TA) / (1 - tax rate on underwriting income) + underwriting beta × (expected return on the market portfolio - risk-free rate) + (1 / ratio of premium to owner's equity) × risk-free rate × TA / (1 - tax rate on underwriting income) = -0.89%.
