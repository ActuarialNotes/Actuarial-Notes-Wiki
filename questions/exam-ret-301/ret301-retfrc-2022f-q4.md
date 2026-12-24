---
id: "ret301-retfrc-2022f-q4"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Income Tax Act"
learning_objective: "Regulations: Evaluation and Application"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Income+Tax+Act
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:edd517cf62fc49313c64486e11f3dcac7757d82cef2b389308aefdb5816b35a4
  sources:
    - "Exam RET 301 curated past exam questions, pp. 73-75, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 112-113, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tab FRC-Fall22-Q4, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2022f-q4.md
---

You are given:

**Plan Provisions:**

| | |
|---|---|
| Normal Retirement Benefit: | 0.8% of 3-year Final Average Earnings (FAE3) below 3- year Average YMPE (AYMPE) plus 1.4% of FAE3 in excess of AYMPE multiplied by years of credited service up to a maximum of 35 years |
| Normal Retirement Age: | Age 65 |
| Postponed retirement: | No service accrual. Pension is increased actuarially |
| Credited service accrual: | Prorated based on completed months |

You are given the following member information as at December 31, 2021:

| Member | Age at 12/31/2021 | Credited Service Earned in 2021 | Credited Service at 12/31/2021 | Pensionable Earnings in 2021 |
|---|---|---|---|---|
| 1 | 28 | 1 | 1 | 70,000 |
| 2 | 58 | 1 | 35 | 280,000 |
| 3 | 41 | 1 | 10 | 130,000 |
| 4 | 59 | 1 | 9 | 75,000 |
| 5 | 65 | 1 | 23 | 92,000 |
| 6 | 36 | 1 | 4 | 115,000 |

You are also given the following information for the year 2022:

| Member | Pensionable Earnings in 2022 (not annualized) | Status |
|---|---|---|
| 1 | 35,000 | Terminated on July 1, 2022 and elected a lump sum payment of \$6,500 |
| 2 | 288,500 | Worked full year |
| 3 | 66,000 | Terminated on July 1, 2022 and elected a deferred pension |
| 4 | 68,750 | Deceased December 1, 2022 |
| 5 | 93,000 | Worked full year |
| 6 | 87,000 | Terminated on October 1, 2022 and transferred pension entitlement to Plan B under a Reciprocal Transfer Agreement (RTA). Plan B is less generous than Plan A. Under Plan A, the total pension credits equal \$48,000. For the same years of service under Plan B, the total pension credits equal \$42,000. The commuted value of the benefits under Plan A is \$40,500 and the commuted value of the benefits under Plan B is \$35,080; based on the RTA, \$35,080 will be transferred to Plan B, and the excess commuted value of \$5,420 will be paid to the employee. |

Additional information:

| Year | YMPE | Income Tax Act Maximum Defined Benefit Pension Limit |
|---|---|---|
| 2021 | 61,600 | 3,245.56 |
| 2022 | 64,900 | 3,420.00 |

## Part a (1 point)

Calculate the 2021 Pension Adjustments for all members.

### Explanation

- To calculate the benefit entitlement: 0.8%\*MIN(salary, \$61,600) +1.4%\*MAX(0, salary-\$61,600). Note that the maximum benefit cannot exceed \$3,245.56.
- To calculate PA: benefit entitlement \* 9 - \$600

| EE | Benefit entitlement 2021 | 2021 PA |
|---|---|---|
| #1 | 610.40 | \$4,894 |
| #2 | 3,245.56 | \$28,610 |
| #3 | 1,450.40 | \$12,454 |
| #4 | 680.40 | \$5,524 |
| #5 | 918.40 | \$7,666 |
| #6 | 1,240.40 | \$10,564 |

### Examiner Report

Commentary listed underneath question component.

Most candidates were able to score full marks on this part.

## Part b (3 points)

Calculate the 2022 Pension Adjustments for all members.

### Explanation

| EE | Service | Annualized earnings | Benefit entitlement | PA |
|---|---|---|---|---|
| #1 | 0.5 | \$70,000 | 295.30 | \$2,058 |
| #3 | 0.5 | \$132,000 | 729.30 | \$5,964 |
| #6 | 0.75 | \$116,000 | 925.95 | \$7,734 |

| EE | Reasons why no PA needs to be reported |
|---|---|
| #2 | reached service cap of 35 years - no service accrual, no PA |
| #4 | died - no need to report PA for year of death |
| #5 | over 65 - no service accrual (actuarial increase only), no PA |

### Examiner Report

Some candidates did not annualize the earnings properly before calculating the PA and only received partial points. Many candidates failed to recognize that there would be no PA for #5 since there's only an actuarial increase but no service accrual after 65.

## Part c (2 points)

Calculate the Pension Adjustment Reversals for 2022.

### Explanation

PAR = A + B - C - D

| | |
|---|---|
| A | Sum of PAs reported |
| B | sum of PSPAs reported |
| C | Specified Distribution |
| D | PA transfer amount by employer B |

Employee #1: A = 4,894 + 2,058 = 6,952, C = 6,500, PAR = 6,952 - 6,500 = 452

Employee #6: A = 48,000, C = 5,420, D = 42,000, PAR = 48,000 – 5,420 – 42,000 = 580

### Examiner Report

Some candidates left this part of the question blank. Points were awarded for those who demonstrated knowledge of the formula for a PAR. Many candidates might be unfamiliar with reciprocal transfer agreements and were not able to identify a Specified Distribution correctly.
