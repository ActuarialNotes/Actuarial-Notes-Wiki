---
id: "ret301-retfrc-2020f-q11"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Income Tax Act"
learning_objective: "Regulations: Evaluation and Application"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Income+Tax+Act
  - Concepts/Plan+Termination
  - Concepts/Registered+Retirement+Savings+Plan
  - Concepts/Registered+Pension+Plan
points: 12
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6ca17a42eaf908e648f4d82fee2247edba4a3d64dfa3bdc88f7df84180457193
  sources:
    - "Exam RET 301 curated past exam questions, pp. 65-66, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 96-99, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tab FRC-Fall20-Q11, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
    - "Income Tax Act (Canada), s. 147(5.1), consolidation current to November 12, 2026, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2020f-q11.md
---

You are the actuary for a defined benefit pension plan that is being wound up effective September 30, 2020.

You are given:

| Member | Member's Age at September 30, 2020 | 2020 Earnings up to September 30 | 2020 Service to September 30 | Accrued Pension as of December 31, 2019 |
|---|---|---|---|---|
| A | 66.4 | \$104,000 | 0.75 years | \$72,405 |
| B | 62.8 | \$128,000 | 0.75 years | \$59,455 |

| Year | Income Tax Act Defined Benefit Limit | Year's Maximum Pensionable Earnings (YMPE) |
|---|---|---|
| 2020 | \$3,092.22 | \$58,700 |
| 2021 | \$3,170.00 | \$60,100 |

The Plan provides a career average earnings benefit of 1.5% of earnings up to the YMPE and 2% of earnings above the YMPE for each year of service.

Members continue to accrue benefits beyond the normal retirement age of 65.

The Income Tax Regulations maximum transfer value factors are as follows:

| Attained Age | Factor |
|---|---|
| 62 | 12.0 |
| 63 | 12.2 |
| 64 | 12.4 |
| 65 | 12.4 |
| 66 | 12.0 |
| 67 | 11.7 |

## Part a (2 points)

Calculate the 2020 Pension Adjustment for each member.

Show all work.

### Explanation

General Formula = (9 x benefit entitlement) - \$600

Benefit Entitlement = Accrued Pension as plan is a career average earnings

Must annualize earnings:

$S_{2020}^{A}$ = \$104,000 /0.75 = \$138,667

$S_{2020}^{B}$ = \$128,000 /0.75 = \$170,667

$\mathrm{AP}_{2020}^{A}$ = 0.75x Min[\$3,092.22; 0.015 x \$58,700 + 0.02 x (\$138,667-\$58,700)]

= 0.75x Min[\$3,092.22; \$2,479.84] = \$1,859.88

$\mathrm{AP}_{2020}^{B}$ = 0.75 x Min [\$3,092.22; 0.015 x \$58,700 + 0.02 x (\$170,667 - \$58,700)]

= 0.75 x Min [\$3,092.22 ; \$3,119.84] = \$2,319.17

$\mathrm{PA}_{2020}^{A}$ = (9 x \$1,859.88) - \$600 = \$16,139

$\mathrm{PA}_{2020}^{B}$ = (9 x \$2,319.17) - \$600 = \$20,272

No need to verify against prorated Pension Adjustment limit since Accrued pension was limited to the prorated maximum defined benefit limit.

### Examiner Report

A well-prepared candidate will be able to determine Pension Adjustments, maximum transfer values, available RRSP room and maximum contributions to the different types of registered plans.

Quite a few candidates performed well calculating pension adjustments. However, a number of candidates neglected to annualize the earnings and/or prorate the service in the calculation, while some others did not apply the maximum pension limit.

## Part b (2 points)

Calculate the maximum transfer value for each member as at September 30, 2020.

Show all work.

### Explanation

1. Calculate the accrued pension (AP) in 2020

From a) above

$\mathrm{AP}_{2020}^{A}$ = \$1,859.88

$\mathrm{AP}_{2020}^{B}$ = \$2,319.17

2. Calculate the total accrued pension as of September 30, 2020

$\mathrm{AP}_{\mathrm{Tot}}^{A}$ = \$1,859.88 + \$72,405 = \$74,264.88

$\mathrm{AP}_{\mathrm{Tot}}^{B}$ = \$2,319.17 + \$59,455 = \$61,774.17

3. Calculate transfer factor

$\mathrm{Factor}^{A}$ = 12.0 ; Since based on individual's attained age

$\mathrm{Factor}^{B}$ = 12.0 x 0.20+12.2 x 0.80= 12.16 ; Interpolated based on exact age

4. Calculate maximum transfer value

$\mathrm{MTV}^{A}$ = 12.0 x \$74,264.88 = \$891,178.56

$\mathrm{MTV}^{B}$ = 12.16 x \$61,774.17 = \$751,173.85

### Examiner Report

Candidates generally knew how to calculate the maximum transfer value, but most had some difficulty identifying the correct factor to be applied.

## Part c (4 points)

You are given:

| Member | Available RRSP contribution room at the end of 2019 | RRSP contributions made in 2020 | 2020 Earnings from October 1 to December 31 |
|---|---|---|---|
| A | \$6,400 | \$2,000 | \$37,000 |
| B | \$8,600 | \$0 | \$46,000 |

Calculate the 2021 available RRSP contribution room for each member.

Show all work.

### Explanation

| | Member | A | B |
|---|---|---|---|
| 1 | RRSP Deduction Limit for 2020 | \$6,400 | \$8,600 |
| 2 | Minus: Allowable RRSP Contributions Deduction for 2020 (note 2) | \$2,000 | \$0 |
| 3 | Plus: 18% of 2020 Earned Income up to a Maximum of \$27,830 (note 3) | \$25,380 | \$27,830 |
| 4 | Minus: 2020 Pension Adjustment | \$16,139 | \$20,272 |
| 5 | Minus: 2020 Net Past Service Pension Adjustment | \$0 | \$0 |
| 6 | Plus: 2020 Pension Adjustment Reversal | \$0 | \$0 |
| 7 | 2021 RRSP Deduction Limit | \$13,641 | \$16,158 |

3: 2020 RRSP limit calculated to be 9 times the 2020 defined benefit limit

= 9 x \$3,092.22 = \$27,830

A: 2020 earnings = 37,000 + 104,000 = 141,000

=> Min (\$27,830 ; \$141,000 x 18%) = \$25,380

B: 2020 earnings = 46,000 + 128,000 = 174,000

=>Min (\$27,830 ; \$174,000 x 18%) = \$27,830

5: Assumed to be \$0

6: Assumed to be \$0 since members aged 62 and 66 PAR would normally be NIL.

Younger members would have been subject to a PAR. If Plan was underfunded and benefits were reduced, it would also have triggered a PAR.

7: 7 = 1 – 2 + 3 – 4 - 5 – 6

A: $\mathrm{RRSP}_{2021}^{A}$ = \$6,400 - \$2,000 + \$25,380 - \$16,139 - \$0 - \$0 = \$13,641

B: $\mathrm{RRSP}_{2021}^{B}$ = \$8,600 - \$0 + \$27,830 - \$20,272 - \$0 - \$0 = \$16,158

### Examiner Report

Candidates performed reasonably well in identifying the components of the calculation of available RRSP contribution room. The most common problems encountered were in applying the proper maximum to the earned income and using the correct PAs in the calculation.

## Part d (4 points)

You are given:

| Member | 2021 Earnings |
|---|---|
| A | \$144,000 |
| B | \$177,000 |

The Company is considering establishing a new capital accumulation plan for employees effective January 1, 2021.

Calculate the maximum of the combined employee and employer contributions in dollars that could be made in 2021 to:

(i) a Defined Contribution Registered Pension Plan (DCRPP)

(ii) a Group Registered Retirement Savings Plan (Group RRSP)

(iii) a Deferred Profit Sharing Plan (DPSP)

Show all work.

### Explanation

(i) Under a DC plan, contributions are limited to 18% of salary, subject to the ITA yearly Money Purchase Limit.

2021 Money Purchase Limit = \$3,170.00 x 9 = \$28,530

A: Min (\$28,530 ; 18% x 144,000) = \$25,920

B: Min (\$28,530 ; 18% x 177,000) = \$28,530

(ii) Contributions to a Group RRSP are limited by the previous year salary, pension adjustment and the ITA yearly Money Purchase Limit of the previous year. Since it's the first year and employees were previously part of a defined benefit plan, contributions would be limited in 2021. Contributions are voluntary under a Group RRSP so it is the employee's responsibility to ensure contributions don't exceed his RRSP room.

2021 RRSP Limit = \$3,092.22 x 9 = \$27,830

A: Min (\$27,830 ; \$13,641) = \$13,641

B: Min (\$27,830 ; \$16,158) = \$16,158

(iii) Under a DPSP plan, employee contributions are not allowed, so contributions are limited to 9% of salary, subject to half of the ITA yearly Money Purchase Limit.

2021 Money Purchase Limit = \$3,170.00 x 9 = \$28,530

2021 DPSP Limit = 1/2 x \$28,530 = \$14,265

A: Min (\$14,265 ; 9% x 144,000) = \$12,960

B: Min (\$14,265 ; 9% x 177,000) = \$14,265

> [!note] Editor's note
> In (iii), the 9% limit is wrong. The Income Tax Act, 147(5.1)(a), limits the contribution to the lesser of half the money purchase limit and 18% of pay. For Member A that is the lesser of \$14,265 and \$25,920, so the limit is \$14,265, not \$12,960. Member B's answer doesn't change.

### Examiner Report

Most candidates had difficulty calculating the maximum contributions that could be made to the different types of registered plans. Many candidates did not apply the correct Money Purchase limits and very few recognized that Group RRSP limits are based on the previous years' salary and limits.
