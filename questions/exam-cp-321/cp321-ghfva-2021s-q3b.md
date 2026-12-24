---
id: "cp321-ghfva-2021s-q3b"
exam: "Exam CP-321"
originally_exam: "Exam GHFVA"
topic: "Claim Reserve"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Claim+Reserve
  - Concepts/Present+Value+of+Amounts+Not+Yet+Due
  - Concepts/Disability+Income+Insurance
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:489aa6696a0f908a87da764c534b45bec157df1f478dd42563558f6e562d2143
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 76-76, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 114-114, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
    - "SOA, Course CP 321 curated questions workbook, tabs LO3 Q4 and LO3 A4, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghfva-2021s-q3b.md
---

You are the reserving actuary for a startup insurer.

The startup insurer is about to make its first offer of short-term disability insurance to a company with two employees, as follows:

- 50-year-old with an annual salary of \$72,000
- 60-year-old with an annual salary of \$96,000

The benefit terms of this sale are as follows:

- 3-month elimination period
- 3-month benefit period
- Benefits are paid at the beginning of the month to disabled individuals.
- Benefit payments will be a fixed percentage of the disabled employee's monthly salary. The percentage will be the same for both employees.

The assumed annual interest rate is 4%.

Reserves are set using the following continuance table:

| Claim Duration (in months) | Number of Disabled Individuals: Age 50 at claim | Number of Disabled Individuals: Age 60 at claim |
|---|---|---|
| 0 | 1,000 | 1,000 |
| 1 | 950 | 980 |
| 2 | 900 | 960 |
| 3 | 850 | 940 |
| 4 | 800 | 920 |
| 5 | 750 | 900 |
| 6 | 700 | 880 |

Your manager has requested that the maximum possible tabular claim reserve for both employees at any point in time equal \$30,000.

## Part b (3 points)

Calculate the fixed percentage of salary that will be offered as a benefit based on your manager's request. Show your work.

### Explanation

The maximum reserve is at time 3, just before the first benefit payment.

|  | 50-year-old | 60-year-old | Total |
|---|---|---|---|
| Salary | \$72,000 | \$96,000 |  |
| Monthly benefit at 100% of salary | \$6,000 | \$8,000 |  |

**Coefficient calculation**

|  | Discount | Probability, 50-year-old | Probability, 60-year-old | 50-year-old | 60-year-old |
|---|---|---|---|---|---|
| t=3 | 1.000 | 1.000 | 1.000 | \$6,000 | \$8,000 |
| t=4 | 0.997 | 0.941 | 0.979 | \$5,629 | \$7,804 |
| t=5 | 0.993 | 0.882 | 0.957 | \$5,260 | \$7,610 |

V3 = \$16,888 + \$23,414 = \$40,302

Calculation example at t=5 for a 50-year-old: \$6,000 x 0.993 x 0.882 = \$5,260

Max reserve: \$30,000. Formula: \$30,000 / \$40,302 = 74.4%

**Final answer: 74.4%**

The SOA's full working is in its [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO3 A4*.

### Examiner Report

In general, this question was poorly answered. No candidate was able to achieve full marks on this question.

Part b) contained a mix of answers: either candidates understood the concept and got many points, or they did not and got very few points. Only a handful of candidates understood that maximum reserve would be at time 3, just at the beginning of LTD payments and after they have completed the elimination period.
