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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:3761bc29225b1869578b3f56d3b015f49d1e321a9c72f8df624bccc69f69e3c2
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 5, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on discount rates and cash flows, October 17, 2025 edition, p.12-15, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628504&fid=628505 (sha256:ba5d55e4e3429fa74681b03719336d5e186a812856f0445a5c4f8438fec5c4dc)"
    - "CAS, IFRS Study Note, p.13-14, https://www.casact.org/sites/default/files/2021-09/6I_IFRS_Study_Note.pdf (sha256:d8104bec2eb382f390ee944aed28ac02da57dc24469628c4826379d0095e127d)"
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
