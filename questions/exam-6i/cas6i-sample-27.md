---
id: "cas6i-sample-27"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Liability+for+Incurred+Claims
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
  - Concepts/Fulfilment+Cash+Flows
points: 0.75
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ebd7ba4b23eaa70194e889134ee4308ba58689a13b0a43c2b9da869beb119fb9
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-27.md
---

The following information is available for a group of insurance contracts as at December 31, 2023:

- The risk adjustment for non-financial risk for the Liability for Incurred Claims (LIC) is estimated at 5% of the present value of the best estimate of the unpaid claims and loss adjustment expenses.
- Claims payments are assumed to occur in the middle of each year.
- There are no cash flows other than the unpaid claims and loss adjustment expenses to consider in the LIC.

Best estimate of unpaid claims and loss adjustment expenses:

|  | Payment Year |  |  |
|---|---|---|---|
| Accident Year | 2024 | 2025 | 2026 |
| 2022 | 100 |  |  |
| 2023 | 105 | 90 |  |

|  | Time from valuation date (years) |  |  |
|---|---|---|---|
|  | 0.5 | 1.5 | 2.5 |
| Discount curve for all insurance contract liabilities | 1.00% | 1.50% | 2.00% |

Calculate the liability for incurred claims (LIC) as at December 31, 2023.

### Explanation

| LIC Cash Flows | 205 | 90 | 0 | \<- sum of accident years 2022 and 2023 |
|---|---|---|---|---|
| PV of LIC cash flows |  | \$291.99 | =205\*1.01^-0.5 + 90\*1.015^-1.5 |  |
| Risk adjustment on LIC |  | \$14.60 | =291.99\*5% |  |
| LIC |  | \$306.59 | \<- sum of PV cash flows and risk adjustment |  |
