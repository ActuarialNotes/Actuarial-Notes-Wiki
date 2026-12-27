---
id: "cp321-ghdp-2024s-q2ab"
exam: "Exam CP-321"
originally_exam: "Exam GHDP"
topic: "Actuarial Assumptions"
learning_objective: "Manual Rates"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Actuarial+Assumptions
  - Concepts/Lapse
  - Concepts/Credibility
  - Concepts/Critical+Illness+Insurance
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:40551aa4771bf18925ca0ad352a07c305c4c86cc90854293b0fa03ad115e0137
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 5-6, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 5-5, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
    - "SOA, Course CP 321 curated questions workbook, tabs LO1 Q2 and LO1 A2, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghdp-2024s-q2ab.md
---

You are an actuary working on critical illness products.

You are given the rate manual for a critical illness policy issued to a 40-year-old:

- Annual Discount Factor: 4%

**10-year Critical Illness Rating Manual**

| Age | Claim Costs per 1,000 | Lapse Rate |
|---|---|---|
| 40 | 3.6869 | 30.0% |
| 41 | 4.1144 | 20.0% |
| 42 | 4.6027 | 10.0% |
| 43 | 5.1402 | 10.0% |
| 44 | 5.6784 | 10.0% |
| 45 | 6.2865 | 10.0% |
| 46 | 6.9788 | 10.0% |
| 47 | 7.7689 | 10.0% |
| 48 | 8.7133 | 10.0% |
| 49 | 9.7366 | 10.0% |
| 50 | 10.9319 | 10.0% |

## Part a (4 points)

(i) Calculate the lifetime present value of claim costs. Show your work.

(ii) Create a sensitivity test for the lapse rate.

(iii) Explain the relationship between the lapse rate and the cost of providing coverage.

(iv) Describe considerations when setting lapse rate assumptions for policies sold at the employees' worksite.

### Explanation

**(i)**

Assume that claims are incurred at the end of the period and lapse takes place before the claims are incurred.

| Duration | Lapse | Continuance | Interest | Cost |
|---|---|---|---|---|
| 1 | 30% | 0.7000 | 0.9615 | 3.6869 |
| 2 | 20% | 0.5600 | 0.9246 | 4.1144 |
| 3 | 10% | 0.5040 | 0.8890 | 4.6027 |
| 4 | 10% | 0.4536 | 0.8548 | 5.1402 |
| 5 | 10% | 0.4082 | 0.8219 | 5.6784 |
| 6 | 10% | 0.3674 | 0.7903 | 6.2865 |
| 7 | 10% | 0.3307 | 0.7599 | 6.9788 |
| 8 | 10% | 0.2976 | 0.7307 | 7.7689 |
| 9 | 10% | 0.2678 | 0.7026 | 8.7133 |
| 10 | 10% | 0.2411 | 0.6756 | 9.7366 |
| 11 | 10% | 0.2170 | 0.6496 | 10.9319 |

Present value = sum of continuance × interest × cost = **20.607** per 1,000.

**(ii)**

Every lapse rate is moved by 2 percentage points and the present value is recalculated:

| Change to lapse | Present value of claim costs |
|---|---|
| +2% | 18.067 |
| None | 20.607 |
| -2% | 23.548 |

**(iii)**

- When more members lapse than were expected, costs decrease
- When fewer members lapse than were expected, costs increase

**(iv)**

The lapse rates of worksite-sold policies can be quite different than their individually sold counterparts. Worksite policy premiums are typically paid through payroll deduction. As a result, employees who terminate employment will lose the established mechanism for paying their policy premiums. To retain the coverage, the employee would need to set up a new method of payment, functionally forcing the employee to reevaluate the need for coverage and revalidate the initial purchase. As these policies are typically issue age rated, the longer the insured has the policy, the more expensive a replacement issue age policy would be at a new employer. As a result of this dynamic, there is some additional turbulence in the lapse rates due to employee turnover.

The SOA's full working is in its [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO1 A2*.

### Examiner Report

For part (i), credit was awarded if candidates discounted from the middle of the year or if lapse was assumed at the end of the year rather than the beginning of the year as the solution assumes. The same commentary holds for part ii. Candidates performed well on part iii. For part iv, some candidates discussed setting lapse rate assumptions in general versus critical illness lapse assumptions for policies sold at a worksite.

## Part b (1 point)

Your client has a group policy that will be renewed next year.

You are given:

- Group Credibility: 35%
- Actual to Expected Loss Ratio: 130%

Calculate the rate increase based on historical experience. State your assumptions. Show your work.

### Explanation

Percent of inforce rate = 35% × 130% + (1 - 35%) × 100% = 1.105

Rate increase = **10.5%**

This assumes the part without credibility runs as expected.

The SOA's full working is in its [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO1 A2*.

### Examiner Report

Some candidates stated an assumed target loss ratio and received credit for calculating the rate increase in this manner.
