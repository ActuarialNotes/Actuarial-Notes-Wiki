---
id: "ret301-retfrc-2023f-q6"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Solvency Valuation"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Solvency+Valuation
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:21bdca1ea02e028c08f5dcd6359f223e0f7e75236f3b579e76426a745e8b34fb
  sources:
    - "Exam RET 301 curated past exam questions, pp. 41-42, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 70-74, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tab FRC-Fall23-Q6, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2023f-q6.md
---

You are the actuary for a company that sponsors a defined benefit pension plan registered in Ontario.

You are given the following information as at January 1, 2023.

**Valuation data:**

| Member | Age (years) | Service (years) | Earnings: 2020 | Earnings: 2021 | Earnings: 2022 |
|---|---|---|---|---|---|
| A | 49 | 5 | 70,000 | 73,000 | 75,000 |
| B | 60 | 30 | 90,000 | 95,000 | 98,000 |

**Pension plan provisions:**

| | |
|---|---|
| Normal retirement benefit: | 2% of final 3-year average earnings multiplied by service |
| Normal form of pension: | Life only |
| Normal retirement age: | Age 65 |
| Earliest retirement age: | Age 55 |
| Early retirement reduction: | 4% per year prior to age 60 |
| Termination benefit: | Deferred pension payable at age 65. Early commencement of pension subject to an actuarial equivalent reduction. |

**Solvency assumptions:**

| | |
|---|---|
| Discount rate – annuity purchase: | 4% per year |
| Discount rate – lump sum payment: | 5% per year for 10 years, 5% per year thereafter |
| Percentage of members electing a commuted value: | 100% of members under age 55, 0% otherwise |
| Retirement age: | In accordance with the Standards of Practice |
| Pre-retirement decrements: | None |

**Going concern assumptions and methods:**

| | |
|---|---|
| Discount rate: | 6% per year |
| Salary increase: | 3% per year |
| Retirement age: | Age 65 |
| Termination decrement: | None |
| Other pre-retirement decrements: | None |
| Actuarial cost method: | Projected Unit Credit |

**Solvency annuity factors**

[provided in the Excel Worksheet]

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx), tab *FRC-Fall23-Q6*.

## Part a (6 points)

Calculate the 2023 solvency incremental cost (SIC).

### Explanation

**Member A (Age 49, Service 5)**

**Time 0 (January 1, 2023) Calculations**

Points = Age + Service

| Age | 49 |
|---|---|
| Service | 5 |
| Points | 54 |

No grow-in as less than 55 points

Actuarially reduced from age 65 (assume Member A retires at age 65)

FAE3 (2020-2022) = (\$70,000 + \$73,000 + \$75,000) / 3 = \$72,667

Accrued Pension = 2% x \$72,667 x 5 = \$7,267

Solvency Liability at Time 0 (January 1, 2023)

= Accrued Pension x Annuity Factor (age 49 deferred for 16 years, at 5%)

= \$7,267 x 5.78 = \$42,001

**Time 1 (January 1, 2024) Calculations**

Points = Age + Service

| Age | 50 |
|---|---|
| Service | 6 |
| Points | 56 |

Grow-in to Early Retirement Subsidies because > 55 points

FAE3 (2021-2023) = (\$73,000 + \$75,000 + (\$75,000 x 1.03)) / 3 = \$75,083

Accrued Pension = 2% x \$75,083 x 6 = \$9,010

Optimal retirement age test required (ages 55-65)

Maximum Value = Age 55 = \$87,001

Unreduced Age = Age 60 = \$78,117

\$87,001\*.5 + \$78,117 \*.5 = \$82,559

| Age | Deferral | Ret Age | A. Reduction (4%/yr from 60) | B. Factor (5%) | C. Accrued Pension | Solvency Liability [(1-A) x C x B] |
|---|---|---|---|---|---|---|
| 50 | 5 | 55 | 20% | 12.07 | 9,010 | 87,001 |
| 50 | 6 | 56 | 16% | 11.32 | 9,010 | 85,674 |
| 50 | 7 | 57 | 12% | 10.60 | 9,010 | 84,045 |
| 50 | 8 | 58 | 8% | 9.92 | 9,010 | 82,229 |
| 50 | 9 | 59 | 4% | 9.23 | 9,010 | 79,836 |
| 50 | 10 | 60 | 0% | 8.67 | 9,010 | 78,117 |
| 50 | 11 | 61 | 0% | 8.09 | 9,010 | 72,891 |
| 50 | 12 | 62 | 0% | 7.54 | 9,010 | 67,935 |
| 50 | 13 | 63 | 0% | 7.02 | 9,010 | 63,250 |
| 50 | 14 | 64 | 0% | 6.53 | 9,010 | 58,835 |
| 50 | 15 | 65 | 0% | 6.06 | 9,010 | 54,601 |

Discount Liability at Time 1 (January 1, 2024) back by 5%

= \$82,559 / 1.05 = \$78,627

Solvency Incremental Cost at Time 0 (January 1, 2023)

= \$78,627 – \$42,001 = \$36,626

**Member B (Age 60, Service 30)**

**Time 0 (January 1, 2023) Calculations**

Points = Age + Service

| Age | 60 |
|---|---|
| Service | 30 |
| Points | 90 |

Grow-in to Early Retirement Subsidies because > 55 points

Accrued Pension = 2% x FAE3 x Credited Service

= 2% x ((\$90,000 + \$95,000 + \$98,000) / 3) x 30 = \$56,600

Optimal retirement age test required (ages 60-65)

Maximum Value = Unreduced Age = Age 60 = \$912,392

| Age | Deferral | Ret Age | A. Reduction (4%/yr from 60) | B. Factor (4%) | C. Accrued Pension | Solvency Liability [(1-A) x C x B] |
|---|---|---|---|---|---|---|
| 60 | 0 | 60 | 0% | 16.12 | 56,600 | 912,392 |
| 60 | 1 | 61 | 0% | 15.14 | 56,600 | 856,924 |
| 60 | 2 | 62 | 0% | 14.20 | 56,600 | 803,720 |
| 60 | 3 | 63 | 0% | 13.30 | 56,600 | 752,780 |
| 60 | 4 | 64 | 0% | 12.45 | 56,600 | 704,670 |
| 60 | 5 | 65 | 0% | 11.63 | 56,600 | 658,258 |

**Time 1 (January 1, 2024) Calculations**

Optimal retirement age test required (ages 61-65)

Maximum Value = Unreduced Age = Age 61 = \$959,812

| Age | Deferral | Ret Age | A. Reduction (4%/yr from 60) | B. Factor (4%) | C. Accrued Pension | Solvency Liability [(1-A) x C x B] |
|---|---|---|---|---|---|---|
| 61 | 0 | 61 | 0% | 15.80 | 60,748 | 959,812 |
| 61 | 1 | 62 | 0% | 14.82 | 60,748 | 900,279 |
| 61 | 2 | 63 | 0% | 13.89 | 60,748 | 843,784 |
| 61 | 3 | 64 | 0% | 12.99 | 60,748 | 789,111 |
| 61 | 4 | 65 | 0% | 12.14 | 60,748 | 737,476 |

Solvency Incremental Cost at Time 0 (January 1, 2023)

= \$959,812 / 1.04 – \$912,392 = \$10,504

**Total SIC**

Total Solvency Incremental Cost at Time 0 (January 1, 2023) for Members A & B = \$36,626 + \$10,504 = \$47,130

### Examiner Report

This question tests the candidate's ability to calculate Solvency Incremental Cost (SIC) and to describe the considerations in setting the SIC projection assumptions.

Candidates in general performed better in part (a) than in part (b). For part (a), some candidates did not perform the Age/Service test and Optimal Retirement Age test to receive full points. Most candidates were not able to discount liabilities at different discount rates for the two members from Time 1 to Time 0. For part (b), most candidates did not come up with enough aspects and details to receive full points.

## Part b (4 points)

Describe the considerations in setting the SIC projection assumptions.

### Explanation

Benefit payments: The assumptions for the expected benefit payments in the first element and decrement probabilities, service accruals, and projected changes in benefits and/or pensionable earnings in the second element would be consistent with the assumptions used in the pension plan's going concern valuation between time 0 and time t, if such a valuation were to be conducted as of time 0. Alternatively, if the actuary considers such experience to be different from the longer term expected experience assumed for a going concern valuation, he/she may reflect expected experience between time 0 and time t.

Discount rate: The interest rate to be used to discount from time t to time 0 for both the first and second elements would be the interest rate used to determine the hypothetical wind-up or solvency liability at time 0. However, if this rate is a real interest rate (net of inflation), use of a corresponding nominal interest rate would be appropriate. Where there is more than one interest rate used for the hypothetical wind-up or solvency liability of a member at time 0 (e.g., because there are probabilities assigned to the method of settlement), the projected liability would be split into these same components and discounted to time 0 using the interest rate inherent in each component.

Decrementing: Active and inactive plan members as of time 0 and assumed new entrants over the period between time 0 and time t would generally be considered in calculating the incremental cost. For active members, projected hypothetical wind-up or solvency benefits at time t would reflect the value of a deferred or immediate pension to which a member is expected to be entitled based on the assumed probabilities of termination or retirement between time 0 and time t.

Assumptions used at time 0 and t: The assumptions used to calculate the projected liability at time t in the second element would generally be consistent with the assumptions for the hypothetical wind-up or solvency liability at time 0, assuming that interest rates remain at the levels applicable at time 0, that the select period is reset at time t for interest rate assumptions that are select and ultimate (e.g., at time t the select period would be reset to 10 years for interest rates established in accordance with the Standards of Practice for the calculation of commuted values), and that the Standards of Practice for the calculation of commuted values and the guidance for estimated annuity purchase costs in effect at time 0 remain in effect at time t.

Benefit improvements (scheduled increases): In certain circumstances, a non-zero incremental cost could be generated for inactive plan members. For example, an expected change between time 0 and time t in the benefits provided to inactive members that is not reflected in the liability at time 0 (e.g., a scheduled increase in the monthly pensions of retired members) would generally result in a non-zero incremental cost for the inactive plan members.

Benefit improvements (pending amendment): The incremental cost would include the effect of a pending amendment to the pension plan, consistent with paragraph 3210.19 of the Standards of Practice.

Approximations: Considering materiality and subsection 1510 of the Standards of Practice, approximations may be used, among others, in respect of

- if the method of settlement is expected to be different at time t than it was at time 0, the projected hypothetical wind-up or solvency liability for a member could be valued based on the settlement method at time 0, with discounting of the liability using the corresponding interest rate(s),

- if the solvency basis includes smoothing of interest rates, the projected solvency liability could be valued using the same smoothed interest rates applicable at time 0,

- decrements and/or assumed new entrants between time 0 and time t could be ignored, and

- the projected hypothetical wind-up or solvency liability at time t, discounted to time 0, could be calculated at time 0, but using the data expected at time t.
