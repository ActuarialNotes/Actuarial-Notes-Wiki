---
id: "cas6i-sample-30"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
  - Concepts/Liability+for+Incurred+Claims
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b08e28859546fd61c80645eac7055965a53458050a7881e56d78d1f55c19a420
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 4, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on the risk adjustment, June 2022, p.6, 24-26, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Risk_Adjustment_for_NonFinancial_Risk.pdf (sha256:aa87e24eae02972e88e769255682279dab70f020076df1fecc05e1823efd6ac8)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-30.md
---

An insurance company is preparing financial statements under IFRS 17 as at December 31, 2023.

The following information is available for a group of auto policies.

- The best estimate of the undiscounted unpaid claims and loss adjustment expenses is \$1,200,000.
- There are no cash flows other than the unpaid claims and loss adjustment expenses to consider in the LIC.
- Claims payments are assumed to occur in the middle of each year.
- The cost of capital method is used to calculate the risk adjustment for non-financial risk (risk adjustment).
- The company's cost of capital rate is 10%.

| Year | 2024 | 2025 | 2026 |
|---|---|---|---|
| Incremental payment pattern | 50% | 30% | 20% |
| Capital held to support the group | 450,000 | 270,000 | 160,000 |

Discount curve information

| Maturity (years) | 0.5 | 1.5 | 2.5 |
|---|---|---|---|
| Discount curve | 2.20% | 2.50% | 2.80% |

## Part a (0.75 points)

Describe the purpose of the IFRS 17 risk adjustment and briefly explain how the cost of capital method satisfies this objective.

### Explanation

CIA IFRS 2 pg. 6, 24

The IFRS 17 risk adjustment adjusts the present value of future cash flows to reflect the compensation the entity requires for bearing uncertainty about the amount and timing of cash flows. (0.25 for "compensation required", 0.25 for "uncertainty in cash flows")

The cost of capital is the amount of compensation that the entity requires (0.25) for holding risk capital, so it satisfies the objective of the risk adjustment.

## Part b (1.25 points)

Calculate the liability for incurred claims (LIC).

### Explanation

CIA IFRS 2 pg. 24-26

| Timing | 0.5 | 1.5 | 2.5 | Total |
|---|---|---|---|---|
| Undisc CFs | 600,000 | 360,000 | 240,000 | 1,200,000 |
| Disc CFs | 593,507 | 346,910 | 223,990 | 1,164,407 |

| Cost of Capital (CoC) | 45,000 | 27,000 | 16,000 | 88,000 |
|---|---|---|---|---|
| Disc CoC | 44,513 | 26,018 | 14,933 | 85,464 |

| PV CFs | 1,164,407 |
|---|---|
| Risk Adj | 85,464 |
| LIC | 1,249,871 |
