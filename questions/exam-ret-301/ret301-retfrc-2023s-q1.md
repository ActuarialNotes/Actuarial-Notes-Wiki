---
id: "ret301-retfrc-2023s-q1"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Income Tax Act"
learning_objective: "Regulations: Evaluation and Application"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Income+Tax+Act
  - Concepts/Early+Retirement
  - Concepts/Employee+Contribution
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e03deb8a6ce5c9e5af82808d77e6c209e5523ec7fa2f2e8eaf156a00b661ee9b
  sources:
    - "Exam RET 301 curated past exam questions, pp. 79-80, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 118-121, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tab FRC-Spring23-Q1, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2023s-q1.md
---

You are the actuary for a contributory defined benefit pension plan registered in Ontario.

You are given:

**Pension Plan Provisions**

| Employee contributions | 7.5% of pensionable earnings up to 31 years of pensionable service, 0% after 31 years of pensionable service |
|---|---|
| Lifetime pension | 2.0% of best average earnings times the minimum of years of pensionable service and 31 years |
| Bridge pension (payable from retirement to age 65) | Flat benefit of \$2,000 per month |
| Best average earnings | Average of the three consecutive years' pensionable earnings in the past five years that has the highest value |
| Normal retirement age | Age 65 |
| Early retirement age | Age 55 |
| Earliest unreduced retirement date | 30 years of pensionable service |
| Early retirement reduction | 6% per year from age 65 on lifetime and bridge pension |

| Year | YMPE | ITA maximum pension limit | Maximum monthly OAS pension | Maximum monthly CPP |
|---|---|---|---|---|
| 2022 | \$64,900 | \$3,420.00 | \$642.25 | \$1,253.59 |
| 2021 | \$61,600 | | | |
| 2020 | \$58,700 | | | |
| 2019 | \$57,400 | | | |
| 2018 | \$55,900 | | | |
| 2017 | \$55,300 | | | |

You are given the following information about two plan members who retired on December 31, 2022:

| | Member A | Member B |
|---|---|---|
| Age at December 31, 2022 | 56 | 59 |
| Pensionable service at December 31, 2022 | 9 | 31 |
| Pensionable service at January 1, 2022 | 8 | 30.25 |
| Pensionable earnings in 2022 | \$300,000 | \$100,000 |
| Pensionable earnings in 2021 | \$320,000 | \$98,039 |
| Pensionable earnings in 2020 | \$313,725 | \$96,117 |
| Pensionable earnings in 2019 | \$307,574 | \$94,232 |
| Pensionable earnings in 2018 | \$301,543 | \$92,385 |
| Pensionable earnings in 2017 | \$295,631 | \$90,573 |
| Immediate annuity factor at retirement | 18.3 | 17.4 |
| Deferred to 65 annuity factor at retirement | 10.7 | 12.0 |

## Part a (4 points)

Calculate the lifetime and bridge pensions payable to both members.

### Explanation

**Member A**

**Best Average Earnings**

= maximum of the average of three consecutive years earnings in the past five years

= MAX (311241.67, 313766.33, 307614)

= \$313,766.33

**Uncapped Lifetime Pension**

= 2% of Best Average Earnings \* plan service \* max (Plan ERF, ITA ERF)

= 2% x \$313,766.33 \* 9 \* max (1-6%\*(65 – 56), 10.7/18.3)

= \$33,022.62

**Uncapped Bridge Pension at Retirement**

= \$2,000 \* 12 \* (1-6% \* (65-56))

= \$11,040.00

Maximum lifetime benefit = min (ITA dollar limit in the year of commencement, 2% \* three-year highest average indexed compensation) \* plan service \* ITA early retirement reduction

**Maximum lifetime benefit**

= min (\$3,420 , 2% \* \$313,766.33) \* 9 \* (1- 3% \* (60-56))

= \$3,420 \* 9 \* (1-3%\* 4)

= \$27,086.40

Maximum bridge benefit = 12 \* (Maximum CPP + Maximum OAS) \* min (1, plan service /10) \* early retirement reduction of 3% per year from age 60

**Maximum Bridge benefit**

= 12 \* (\$1,253.59 + \$642.25) \* min (1, 9 /10) \* (1-3%\*(60-56))

= \$18,018.06

Combined maximum lifetime and bridge benefit = ITA dollar limit in the year of commencement \* plan service + 25% \* AYMPE \* min (1, plan service /35)

AYMPE = three year average of YMPE

= Average (\$64900, \$61600, \$58700)

= \$61,733.33

**Combined Maximum limit**

= \$3,420 \* 9 + 25% \* \$61,733.33 \* min(1,9/35)

= \$34,748.57

**Lifetime Pension Payable**

= min (Uncapped Lifetime Pension, Maximum lifetime benefit)

= min (\$33,022.62 , \$27,086.40)

**= \$27,086.40**

**Bridge Pension Payable**

= min (uncapped Bridge Pension, Maximum bridge benefit, Combined Maximum Limit – maximum lifetime pension payable)

= min (\$11,040, \$18,018.06, \$34,748.57 - \$27,086.40)

= min (\$11,040, \$18,018.06, \$7,662.17)

**= \$7,662.17**

**Member B**

**Best Average Earnings**

= maximum of the average of three consecutive years earnings in the past five years

= MAX (98052, 96129.33, 94244.67)

= \$98,052.00

**Uncapped Lifetime Pension**

= 2% of Best Average Earnings \* plan service \* max (Plan ERF, ITA ERF)

= 2% x \$98,052 \* 31 \* max (1,1)

= \$60,792.24

**Uncapped Bridge Pension at Retirement**

= \$2,000 \* 12

= \$24,000

Maximum lifetime benefit = min (ITA dollar limit in the year of commencement, 2% \* three-year highest average indexed compensation ) \* plan service \* ITA early retirement reduction

**Maximum lifetime benefit**

= min (\$3,420 , 2% \* \$98,052) \* 31 \* 1

= \$1,961.04 \* 31 \* 1

= \$60,792.24

Maximum bridge benefit = 12 \* (Maximum CPP + Maximum OAS) \* min (1, plan service /10) \* early retirement reduction of 3% per year from age 60

**Maximum Bridge benefit**

= 12 \* (\$1,253.59 + \$642.25) \* min (1, 31 /10) \* (1-3%\*(60-59))

= \$22,750.08 \* 1 \* 0.97

= \$22,067.58

Combined maximum lifetime and bridge benefit = ITA dollar limit in the year of commencement \* plan service + 25% \* AYMPE \* min (1, plan service /35)

AYMPE = three year average of YMPE

= Average (\$64900, \$61600, \$58700)

= \$61,733.33

**Combined Maximum limit**

= \$3,420 \* 31 + 25% \* \$61,733.33 \* min(1,31/35)

= \$119,689.52

**Lifetime Pension Payable**

= min (Uncapped Lifetime Pension, Maximum lifetime benefit)

= min (\$60,792.24 , \$60,792.24)

**= \$60,792.24**

**Bridge Pension Payable**

= min (uncapped Bridge Pension, Maximum bridge benefit, Combined Maximum Limit – maximum lifetime pension payable)

= min (\$24,000, \$22,067.58, \$119,689.52 - \$60,792.24)

= min (\$24,000, \$22,067.58, \$58,897.28)

**= \$22,067.58**

### Examiner Report

The question was trying to test candidate's knowledge of various ITA rules including determining maximum pension, bridge and combined limits, Pension Adjustments (PAs) and maximum contribution limits. Overall candidates did well on parts a and b and struggled with part c.

Candidates did well on this part overall however many lost marks for failing to appropriately apply some of the plan provisions. The combined limit was not done well by most candidates. Candidates commonly forgot to ensure the plan reduction was not more than actuarial equivalence and to also test if the 2% of BAE lifetime maximum limit applies. Candidates were given part marks for correctly applying the limits even if the limits had a calculation error.

## Part b (1 point)

Calculate the 2022 Pension Adjustments for both members.

### Explanation

2022 DB accrual = min (Plan DB benefit accrual in 2022, ITA dollar limit x Service accrual in 2022)

Member A 2022 DB accrual = min (2% x 1.0000 x \$300,000, \$3,420 x 1.0000) = \$3,420

PA formula = (9 x 2022 DB accrual) – 600 = 9 x 3,420 – 600 = \$30,180.00

Member B 2022 DB accrual = min (2% x 0.75 x \$100,000, \$3,420 x 0.75) = \$1,500

PA formula = (9 x 2022 DB accrual) – 600 = 9 x 1,500 – 600 = \$12,900

### Examiner Report

Candidates did very well on this part of the question overall

## Part c (1 point)

Calculate the 2022 employee contributions for Member A.

### Explanation

Plan Employee Contributions = 7.5% x \$300,000 = \$22,500

ITA Max formula

= min (9% of 2022 earnings, \$1000 + 70% of PA credit)

= min (9% x \$300,000, \$1000 + 70% x 30,180 [(2022 PA for member A from (b)])

= min (\$27,000 , \$22,126) = \$22,126

**Maximum allowable employee contributions = \$22,126**

### Examiner Report

All candidates were able to correctly calculate the employee required contributions however majority of candidates did not apply the ITA limit on the contributions correctly or at all
