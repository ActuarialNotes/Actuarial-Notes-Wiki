---
id: "ila201i-ilalfmc-2020f-q4"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "Policyholder Taxation"
learning_objective: "Advanced Product Management"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Policyholder+Taxation
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:534752988eeb78365db919f3282b7253c9fb02b6b1dc51f22f30a7e006327cdb
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 8–9, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 12–15, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs F20 Q4(b) Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2020f-q4.md
---

## Part a (2 points)

Describe how the introduction of the new tax exemption rules in 2017 impacted the level of tax-exempt accumulation within a life insurance policy.

### Explanation

Changes in exempt testing rules:

- The "endowment date" has increased from age 85 (or 10-year duration) to age 90 (or 15-year duration). This delays the time until the accumulating fund reaches the ultimate tax-exempt room, meaning a decrease in tax exempt accumulation room in later durations.
- The pay period of the endowment of the accumulating fund has moved from 20 years to 8 years. The exempt test policy accumulating fund will increase faster under the 8-pay period model, meaning there will be greater tax-exempt room in the early durations of the policy.
- The interest rate of the accumulating fund of an exempt test policy has changed from 4% to 3.5%. This delay in accumulation due to lower interest rate will decrease the amount of tax-exempt accumulation in later durations.

### Examiner Report

This question tested the candidates' knowledge of taxation rules before and after 2017. Candidates generally did well on this question. To receive full credit candidates had to demonstrate an understanding of the impacts and application of the change in tax rules.

While candidates generally demonstrated knowledge on the changes in taxation rules pre/post 2017, they did not elaborate on the impacts they had on the accumulated fund.

## Part b (5 points)

You are given the following information for a UL policy issued at age 40:

Level Face Amount = 100,000

| Policy Year | Beginning of Year Projected Account Value at Issue |
|---|---|
| 1 | 0 |
| 2 | 4,445 |
| 3 | 6,000 |
| 4 | 7,815 |
| 5 | 9,490 |
| 6+ | 0 |

You are given the following actuarial present value functions, where $A_{x:n}$ is the present value of a life insurance policy which endows at attained age x+n:

$A_{x:n}$ = x/150 + n/1000, for when the annual interest rate is 3.5%

$A_{x:n}$ = x/200 + n/400, for when the annual interest rate is 4.0%

Determine the tax-exempt status at issue of the above policy:

(i) issued in 2015

(ii) issued in 2020

Show all work, including writing out relevant formulas used in any calculations.

### Explanation

(i)

| Discount Rate | Endowment Age | Duration | Discount rate |
|---|---|---|---|
| 100,000\* A60:25 | 60 | 25 | 4.00% |

End of Pay Period 36,250

| End of Policy Year | Policy AF | ETP AF | Tax exempt test |
|---|---|---|---|
| 1 | 4,445 | 1,813 | No |
| 2 | 6,000 | 3,625 | No |
| 3 | 7,815 | 5,438 | No |
| 4 | 9,490 | 7,250 | No |
| 5 | - | 9,063 | Yes |
| ... | | | |

Tax exempt if Policy AF &lt; ETP AF

(ii)

| Discount Rate | Endowment Age | Duration | Discount rate |
|---|---|---|---|
| 100,000\* A48:42 | 48 | 42 | 3.50% |

End of Pay Period 36,200

| End of Policy Year | Policy AF | ETP AF | Tax exempt test |
|---|---|---|---|
| 1 | 4,445 | 4,525 | Yes |
| 2 | 6,000 | 9,050 | Yes |
| 3 | 7,815 | 13,575 | Yes |
| 4 | 9,490 | 18,100 | Yes |
| 5 | - | 22,625 | Yes |
| ... | | | |

Tax exempt if Policy AF &lt; ETP AF

### Examiner Report

Candidates generally did well on this part of the question.
