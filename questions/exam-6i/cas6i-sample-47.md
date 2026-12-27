---
id: "cas6i-sample-47"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Premium+Allocation+Approach
points: 2.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4f0dc3a6a2d29bbac598430498ef9a3ae06a34bc7a58c8a8b6e5daddb537c070
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 21, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on PAA eligibility, June 2022, p.19-22, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_Assessing_Eligibility_for_the_Premium_Allocation_Approach.pdf (sha256:9be65b3ac37f848e62a4a5df1359e2dfc4a33f0452ac43d226b0777cb1aa3f33)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-47.md
---

After establishing the level of aggregation for IFRS 17 implementation, an actuary proceeded to examine groups of contracts that are eligible to use the Premium Allocation Approach (PAA).

Background

i. An entity has annual insurance revenue of \$500 million.

ii. For contracts issued in year 1, those in Portfolio A are divided into two groups, one of which (A-2) consistent of contracts that are onerous at initial recognition.

iii. There are no onerous contracts in Portfolios B or C.

iv. For each of the resulting four groups, an estimate of the Liability for Remaining Coverage (LRC) has been derived based on each of the PAA and the general measurement approach (GMA).

| Portfolio & Group | Contract Coverage Period (months) | Annual Revenue | PAA LRC Estimate | GMA LRC Estimate | LRC Difference | Expected Loss Ratio |
|---|---|---|---|---|---|---|
| A-1 | 12 | 250,000 | 100,000 | 102,500 | 2,500 | 40% |
| A-2 | 12 | 2,000 | 200 | 200 | 0 | 80% |
| B | 12 and 24 | 90,000 | 27,000 | 26,100 | 900 | 60% |
| C | 24 | 158,000 | 63,200 | 47,400 | 15,800 | 30% |

All amounts are in thousands of dollars (\$000s).

Thresholds

The actuary had identified three thresholds to assess PAA eligibility for each group.

Threshold 1: Coverage period of each contract in the group is ≤ 12 months per IFRS 17.53(b)

Threshold 2: Annual insurance revenue for the group is ≤ 1% of the insurance company's aggregate annual premium

Threshold 3: The absolute dollar difference between the LRC estimates using GMA and PAA is ≤ the group's share of an aggregate threshold of \$25 million.

## Part a (0.5 points)

The allocation of the group's share of the aggregate amount of \$25 million is calculated on the basis of annual revenue times the estimated expected loss ratio. Allocate the aggregate amount to each group respectively.

### Explanation

Assessing Eligibility for the Premium Allocation Approach Under IFRS 17 for Property & Casualty and Life & Health Insurance Contracts pg 20

|  |  | 0.25 | 0.25 |
|---|---|---|---|
| Portfolio & Group | Expected Loss Ratio | Basis for Allocation (\$000s) | Allocation to Each Group (\$000s) |
| A-1 | 40% | 100,000 | 12,315 |
| A-2 | 80% | 1,600 | 197 |
| B | 60% | 54,000 | 6,650 |
| C | 30% | 47,400 | 5,837 |
|  |  | 203,000 | 25,000 |

## Part b (2 points)

Determine the PAA eligibility for each group and briefly describe the rationale behind the decision.

### Explanation

Assessing Eligibility for the Premium Allocation Approach Under IFRS 17 for Property & Casualty and Life & Health Insurance Contracts pg 20

| Portfolio & Group |  | Eligibility |  | Rationale |
|---|---|---|---|---|
| A-1 | 0.25 | Yes | 0.25 | No policies longer than 12 months; a GMA estimate is not required. |
| A-2 | 0.25 | Yes | 0.25 | No policies longer than 12 months; a GMA estimate is required in order to determine the loss component required for an onerous group. |
| B | 0.25 | Yes | 0.25 | The absolute difference between LRC estimates of PAA and GMA is less than the group's share of the aggregate threshold of \$25 million |
| C | 0.25 | No | 0.25 | The absolute difference between LRC estimates of PAA and GMA is larger than the group's share of the aggregate threshold of \$25 million |
