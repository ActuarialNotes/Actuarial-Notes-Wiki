---
id: "cas6i-sample-31"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/IFRS+17+Discount+Rates
  - Concepts/Liability+for+Incurred+Claims
points: 2
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:3761bc29225b1869578b3f56d3b015f49d1e321a9c72f8df624bccc69f69e3c2
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-31.md
---

An insurance company is preparing financial statements under IFRS 17 as at December 31, 2023.

The following information is available for a group of auto policies.

- The best estimate of the unpaid claims and loss adjustment expenses is \$600,000, paid out evenly over the following three years
- There are no cash flows other than the unpaid claims and loss adjustment expenses to consider in the LIC
- Claims and expense payments are assumed to occur in the middle of each year
- The risk adjustment for the LIC is estimated at 4% of the present value of the best estimate of the unpaid claims and expenses.

Discount curve information

| Maturity (Years) | 0.5 | 1.5 | 2.5 |
|---|---|---|---|
| Canadian government bonds yield to maturity | 1.50% | 1.80% | 1.90% |
| Reference portfolio yield to maturity | 2.20% | 2.50% | 2.80% |
| Reference portfolio credit and market premium over the characteristics of the insurance contracts | 0.30% | 0.30% | 0.50% |

## Part a (1.25 points)

Calculate the LIC for this group of policies as at December 31, 2023.

### Explanation

CIA Discount Rates pg. 12-13

| Time | 0.5 | 1.5 | 2.5 |  |
|---|---|---|---|---|
| Cash flows | 200,000 | 200,000 | 200,000 |  |
| Discount curve | 1.90% | 2.20% | 2.30% | \<- use top-down method with reference portfolio provided |
| PV cash flows | 198,126.65 | 193,576.95 | 188,947.40 |  |

| Total PV cash flows | 580,651.00 |
|---|---|
| Risk Adj % | 4% |
| Risk Adj | 23,226.04 |
| LIC | 603,877.04 |

## Part b (0.75 points)

Identify three characteristics of discount rates under IFRS 17.

### Explanation

CIA Discount Rates pg. 12

0.25 for any of the items below:

reflect the time value of money

reflect the characteristics of the cash flows

reflect the liquidity characteristics of the insurance contracts

be consistent with observable current market prices

reflect the timing of the cash flows

reflect the currency of the insurance contracts

exclude the effect of factors that influence market prices but do not affect the insurance contract cash flows
