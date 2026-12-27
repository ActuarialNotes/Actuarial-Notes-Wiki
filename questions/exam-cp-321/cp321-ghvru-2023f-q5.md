---
id: "cp321-ghvru-2023f-q5"
exam: "Exam CP-321"
originally_exam: "Exam GHVRU"
topic: "Retiree Group Benefits"
learning_objective: "Retiree Group Benefits"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Retiree+Group+Benefits
  - Concepts/Retiree+Health+Care
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:bbf31a82acaf18490816f97f2a8d9ee47f00d61ec65ca51343e6e9c0ec247a38
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 105-105, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 167-167, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
    - "SOA, Course CP 321 curated questions workbook, tabs LO6 Q5 and LO6 A5, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghvru-2023f-q5.md
---

You are given the following information for a postretirement benefit program:

| Plan Design | |
|---|---|
| Annual Benefit Amount | \$250 per year of post-age 40 service Maximum of 20 years |
| Benefit Duration | Last payable age is 75 |

| Assumptions | |
|---|---|
| Termination Rates | 4% per year, stops at full eligibility |
| Retirement Rates | 50% at 62; 100% at 65 |
| Mortality | None |
| Disability | None |
| Discount Rate | 4.5% per year |
| Service Cost | Calculated at the beginning of year |

Calculate the following for an employee, hired at age 35, and currently age 45. Show your work.

(i) (3 points) EPBO

(ii) (1 point) APBO

(iii) (1 point) Service Cost

(iv) (1 point) Interest Cost

### Explanation

**Benefit and decrements.** At full eligibility, age 60, the benefit is \$250 × 20 = \$5,000 a year. Terminations stop at age 60, after 15 years at 4%, so the probability of reaching full eligibility is 0.96^15 = 0.542086. Benefits are paid from retirement up to and including age 75, half of the employees retiring at 62 and the rest at 65.

| | Retire at 62 | Retire at 65 |
|---|---|---|
| Benefit payments | Ages 62 to 75 | Ages 65 to 75 |
| Discount factor at the first payment | 0.473176 | 0.414643 |
| Present value at age 45, with terminations | \$13,700.89 | \$10,016.66 |
| Probability | 0.5 | 0.5 |

**(i)** EPBO = 0.5 × \$13,700.89 + 0.5 × \$10,016.66 = **\$11,858.77**

**(ii)** Past service from age 40 is 5 years, of an attribution period of 20. APBO = \$11,858.77 × 5/20 = **\$2,964.69**

**(iii)** Service Cost = \$11,858.77 / 20 = **\$592.94**

**(iv)** Interest Cost = 4.5% × (\$2,964.69 + \$592.94) = **\$160.09**

The SOA's full working is in its [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO6 A5*.

### Examiner Report

Some candidates did not recognize that the benefit amount needs to be multiplied by the number of years of service beyond age 40. Another common issue was that termination stopped at age 60 that was commonly missed.
