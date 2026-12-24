---
id: "ret301-retfrc-2022f-q3"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Solvency Valuation"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Solvency+Valuation
  - Concepts/Hypothetical+Wind-Up+Valuation
  - Concepts/Going-Concern+Valuation
  - Concepts/Funding+Rule
  - Concepts/Experience+Study
points: 35
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d5fa1e39a726d7ed634c0400dbe1709c12c9a22011515fbcb4e237e668a74d5c
  sources:
    - "Exam RET 301 curated past exam questions, pp. 32-37, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 60-68, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tab FRC-Fall22-Q3, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2022f-q3.md
---

Your client sponsors a contributory defined benefit pension plan registered in Ontario.

**Plan Provisions:**

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2022f-q3-1.png)

The following information is as at December 31, 2021:

**Actuarial Assumptions and Methods:**

Going concern assumptions:

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2022f-q3-2.png)

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2022f-q3-3.png)

**Amortization Schedules from previous valuation:**

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2022f-q3-4.png)

**Membership information:**

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2022f-q3-5.png)

**Asset Information:**

Market value of assets at December 31, 2021: \$1,287,780

There are no in-transit amounts as at December 31, 2021 or December 31, 2022.

**Annuity factors:**

[Provided in Excel]

You are asked to perform the actuarial valuation as at December 31, 2021.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx), tab *FRC-Fall22-Q3*.

## Part a (8 points)

Calculate the funded status of the plan on a going concern basis. (MORE LIKELY PART OF A RET 201 QUESTION)

### Explanation

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2022f-q3-6.png)

Member ID1: current age 43, service 12.00. Earnings in 2019, 2020 and 2021: 49,000, 50,000, 65,000

| | Age | Years to Decrement | Projected earnings | Projected pension | ERF | QxT | QxR | tPxV | Factor (indexed) | Factor (non-indexed) | AL (indexed) | AL (non-indexed) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Termination | 43 | 0 | 54,667 | 13,120 | 100% | 5% | 0% | 1.0000 | 5.3 | 4.4 | 3,498 | 2,893 |
| Termination | 44 | 1 | 60,758 | 14,582 | 100% | 5% | 0% | 0.9048 | 5.6 | 4.6 | 3,694 | 3,054 |
| EURA | 62 | 19 | 120,784 | 28,988 | 100% | 0% | 60% | 0.3571 | 16.9 | 13.7 | 104,981 | 85,103 |
| NRD | 65 | 22 | 133,916 | 32,140 | 100% | 0% | 100% | 0.1234 | 15.6 | 12.9 | 61,874 | 51,165 |
| Total | | | | | | | | | | | 174,047 | 142,216 |

Projected earnings calculation:

- 54,667=AVERAGE(49000,50000,65000)
- 60,758=AVERAGE(65000\*1.035^1,65000\*1.035^0,50000)
- 120,784=AVERAGE(65000\*1.035^19,65000\*1.035^(19- 1),65000\*1.035^(19-2))
- 133,916=AVERAGE(65000\*(1+0.035)^22,65000\*(1+0.035)^(22- 1),65000\*(1+0.035)^(22-2))

tPxV calculation:

- 0.9048=((1-0.05)\*(1-0))/(1+0.05)^1
- 0.3571= ((1-0.05)\*(1-0)\*(1-0.05)\*(1-0))/(1+0.05)^19
- 0.1234= ((1-0.05)\*(1-0)\*(1-0.05)\*(1-0)\*(1-0)\*(1-0.6))/(1+0.05)^22

Member ID2: current age 60, service 5.00. Earnings in 2019, 2020 and 2021: 78,000, 78,000, 83,000

| | Age | Years to retirement | Projected earnings | Projected pension | ERF | QxT | QxR | tPxV | Factor (indexed) | Factor (non-indexed) | AL (indexed) | AL (non-indexed) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Age 62 | 62 | 2 | 85,939 | 8,594 | 92% | 0% | 60% | 0.9070 | 16.9 | 13.7 | 72,960 | 59,145 |
| NRD | 65 | 5 | 95,282 | 9,528 | 100% | 0% | 100% | 0.3134 | 15.6 | 12.9 | 46,585 | 38,522 |
| Total | | | | | | | | | | | 119,546 | 97,668 |

Projected earnings calculation:

- 85,939=AVERAGE(83000\*1.035^2,83000\*1.035^(2-1),83000\*1.035^(2-2))
- 95,282=AVERAGE(83000\*1.035^5,83000\*1.035^(5-1),83000\*1.035^(5-2))

tPxV calculation:

- 0.9070=1/(1+0.05)^2
- 0.3134= (1-0-0.6)/(1+0.05)^5

| Deferred | Indexed AL: ID3 | Indexed AL: ID4 | Non-indexed AL: ID3 | Non-indexed AL: ID4 |
|---|---|---|---|---|
| Age | 58 | 35 | 58 | 35 |
| Lifetime pension | 25,000 | 10,000 | 25,000 | 10,000 |
| EURA | 65 | 65 | 65 | 65 |
| Lifetime factor | 15.60 | 15.60 | 12.90 | 12.90 |
| AL | 277,166 | 36,095 | 229,195 | 29,848 |

| Pensioner | Indexed AL: ID5 | Indexed AL: ID6 | Non-indexed AL: ID5 | Non-indexed AL: ID6 |
|---|---|---|---|---|
| Age | 72 | 68 | 72 | 68 |
| Spouse Age | 70 | n/a | 70.00 | n/a |
| Lifetime pension | 50,000 | 36,000 | 50,000 | 36,000 |
| Lifetime factor | 14.60 | 14.20 | 12.20 | 11.90 |
| AL | 730,000 | 511,200 | 610,000 | 428,400 |

| Determine PfAD | |
|---|---|
| 1) 5.0% for a closed plan | 5.00% |
| 2) Provision based on Combined Target Asset Allocation for Non-Fixed Income Assets | 7.00% |
| 3) BDR > GC DR | 0.00% |
| PfAD | 12.00% |

> [!note] Editor's note
> Member ID2's reduction at age 62 leaves out interest. The answer uses 15.6/16.9 = 92%. A pension from age 62 that is actuarially equivalent to one from age 65 is 15.6 / (16.9 × 1.05³) = 80% of it. The liability at age 62 is then \$63,026 (\$51,092 non-indexed), not \$72,960 (\$59,145), and the going concern shortfall is about \$733,850. Parts c, d and e carry the same reduction.

### Examiner Report

Candidates were asked to calculate the funded status of the plan on a going concern, solvency, and hypothetical wind-up basis, and calculate contributions and perform a gain and loss analysis. While candidates were able to successfully complete some portions of the question, candidates struggled with other portions. Minor calculation errors were tracked through and resulted in minimal deductions if the rest of the calculations were done correctly.

Most candidates were able to calculate the liabilities for the deferred pensioners and pensioners correctly, with candidates struggling with calculating the liability for the active members correctly. Some candidates did not calculate the PfAD with non-indexed liabilities.

## Part b (6 points)

Calculate the funded status of the plan on a solvency basis and on a hypothetical wind-up basis.

### Explanation

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2022f-q3-7.png)

Member ID1: current age 43, service 12.00. Earnings in 2019, 2020 and 2021: 49,000, 50,000, 65,000. 55 points at Valuation Date - Grow In. 20 years of service at age 51.

| Age | FAE3 | Reduction | Reduced accrued pension | Indexed LS Factor | Non-Indexed LS Factor | AL Indexed | AL Non-Indexed |
|---|---|---|---|---|---|---|---|
| 55 | 54,667 | 20% | 10,496 | 19.80 | 14.30 | 207,821 | 150,093 |
| 56 | 54,667 | 18% | 10,758 | 18.70 | 13.70 | 201,182 | 147,390 |
| 57 | 54,667 | 16% | 11,021 | 17.70 | 13.00 | 195,068 | 143,270 |
| 58 | 54,667 | 14% | 11,283 | 16.70 | 12.40 | 188,429 | 139,912 |
| 59 | 54,667 | 12% | 11,546 | 15.80 | 11.70 | 182,420 | 135,084 |
| 60 | 54,667 | 10% | 11,808 | 14.90 | 11.10 | 175,939 | 131,069 |
| 61 | 54,667 | 8% | 12,070 | 14.00 | 10.60 | 168,986 | 127,946 |
| 62 | 54,667 | 0% | 13,120 | 13.20 | 10.00 | 173,184 | 131,200 |
| 63 | 54,667 | 0% | 13,120 | 12.40 | 9.50 | 162,688 | 124,640 |
| 64 | 54,667 | 0% | 13,120 | 11.60 | 9.00 | 152,192 | 118,080 |
| 65 | 54,667 | 0% | 13,120 | 10.90 | 8.50 | 143,008 | 111,520 |

|  | AL Indexed | AL Non-Indexed |
|---|---|---|
| Optimal Value | 207,821 | 150,093 |
| Earliest Unreduced | 173,184 | 131,200 |
| Liability | 190,502 | 140,646 |

Member ID2: current age 60, service 5. Earnings in 2019, 2020 and 2021: 78,000, 78,000, 83,000. 55 points at Valuation Date - Grow In. 20 years of service at age 75.

| Age | FAE3 | Reduction | Reduced accrued pension | Indexed LS Factor | Non-Indexed LS Factor | AL Indexed | AL Non-Indexed |
|---|---|---|---|---|---|---|---|
| 60 | 79,667 | 24% | 6,059 | 23.80 | 18.80 | 144,197 | 115,517 |
| 61 | 79,667 | 20% | 6,380 | 22.60 | 17.90 | 144,197 | 115,517 |
| 62 | 79,667 | 15% | 6,738 | 21.40 | 17.00 | 144,197 | 115,517 |
| 63 | 79,667 | 11% | 7,103 | 20.30 | 16.10 | 144,197 | 115,517 |
| 64 | 79,667 | 6% | 7,510 | 19.20 | 15.30 | 144,197 | 115,517 |
| 65 | 79,667 | 0% | 7,967 | 18.10 | 14.50 | 144,197 | 115,517 |

|  | AL Indexed | AL Non-Indexed |
|---|---|---|
| Optimal Value | 144,197 | 115,517 |
| Earliest Unreduced | 144,197 | 115,517 |
| Liability | 144,197 | 115,517 |

| Deferred | Wind-up AL: ID3 | Wind-up AL: ID4 | Solvency AL: ID3 | Solvency AL: ID4 |
|---|---|---|---|---|
| Age | 58 | 35 | 58 | 35 |
| Lifetime pension | 25,000 | 10,000 | 25,000 | 10,000 |
| Optimal Age = NRD = EURA | 65 | 65 | 65 | 65 |
| Reduction | 0% | 0% | 0% | 0% |
| Lifetime factor LS | 17.2 | 8.5 | 13.7 | 6.6 |
| AL | 430,000 | 85,000 | 342,500 | 66,000 |

| Pensioner | Wind-up AL: ID5 | Wind-up AL: ID6 | Solvency AL: ID5 | Solvency AL: ID6 |
|---|---|---|---|---|
| Age | 72 | 68 | 72 | 68 |
| Spouse Age | 70.00 | n/a | 70.00 | n/a |
| Lifetime pension | 50,000 | 36,000 | 50,000 | 36,000 |
| Lifetime factor AP | 19.1 | 18.70 | 15.4 | 15.00 |
| AL | 955,000 | 673,200 | 770,000 | 540,000 |

### Examiner Report

Candidates generally performed well in this question and were able to calculate the liabilities correctly for the inactive members. Some candidates did not calculate the active liabilities correctly for Member ID1, some common mistakes were using the wrong early retirement factor, using the wrong annuity factors, and not taking the average of their optimal value and earliest unreduced commuted value.

## Part c (6 points)

Calculate the minimum required and maximum permissible employer contributions for 2022 and the estimated minimum required employer contributions for 2023.

### Explanation

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2022f-q3-8.png)

Member ID1: current age 43, service 12.00

| | Age | Projected pension (NC) | NC (indexed) | NC (non-indexed) |
|---|---|---|---|---|
| Termination | 43 | 14,213 | 292 | 241 |
| Termination | 44 | 15,797 | 308 | 255 |
| EURA | 62 | 31,404 | 8,748 | 7,092 |
| NRD | 65 | 34,818 | 5,156 | 4,264 |
| Total | | | 14,504 | 11,851 |

Member ID2: current age 60, service 5.00

| | Age | Projected pension (NC) | NC (indexed) | NC (non-indexed) |
|---|---|---|---|---|
| Age 62 | 62 | 10,313 | 14,592 | 11,829 |
| NRD | 65 | 11,434 | 9,317 | 7,704 |
| Total | | | 23,909 | 19,534 |

| Part (c) - Minimum Required Contributions | 2022 | 2023 |
|---|---|---|
| Total Normal Cost | 38,413 | 40,334 |
| PfAD on Non-Indexed CSC | 3,766 | 3,954 |
| Total Current Service Cost | 42,179 | 44,288 |
| Employee Contributions | 7,400 | 7,659 |
| Employer Portion of Normal Cost | 34,779 | 36,629 |
| Explicit Expense Allowance | 50,000 | 50,000 |
| PfAD on explicit expense allowance | 6,000 | 6,000 |
| Total Expense Allowance | 56,000 | 56,000 |
| Total Employer Current Service Cost Contributions | 90,779 | 92,629 |

| Maximum Contribution Calculations | |
|---|---|
| Normal Cost (ER Portion) | 90,779 |
| Wind-up Deficit | 1,290,119 |
| Total | 1,380,898 |

| Discount rates | |
|---|---|
| Going concern | 5.00% |
| Solvency | 2.57% |

| Excess/(shortfall) | |
|---|---|
| Going Concern | (744,753) |
| Solvency | (786,883) |
| Reduced Solvency | (490,684) |

**Existing Special Payments Schedule (from previous valuation schedule)**

| Type | Start | End | Monthly Amount | Remaining Months | GC PV | Solvency PV (5 years) |
|---|---|---|---|---|---|---|
| GC One | 1/1/2021 | 12/31/2021 | 5,500 | - | | |
| GC Two | 1/1/2022 | 1/1/2032 | 750 | 120 | \$71,074 | \$42,222 |
| Solvency One | 1/1/2018 | 12/31/2022 | 1,000 | 12 | | \$11,837 |
| Solvency Two | 1/1/2022 | 12/31/2026 | 2,000 | 60 | | \$112,593 |
| Total | | | | | \$71,074 | \$166,652 |

**New Special Payment Schedule - Option 1**

| Type | Start | End | Monthly Amount | Remaining Months | GC PV | Solvency PV (6 years) |
|---|---|---|---|---|---|---|
| GC existing | 1/1/2022 | 12/31/2022 | 750 | 12 | \$8,766 | \$8,878 |
| GC (new) | 1/1/2023 | 12/31/2032 | 8,155 | 120 | \$736,013 | \$447,615 |
| Subtotal | | | | | \$744,779 | \$456,492 |
| Solvency One | 1/1/2018 | 12/31/2022 | - | 12 | | \$0 |
| Solvency Two | 1/1/2022 | 6/30/2023 | 2,000 | 18 | | \$35,287 |
| Total | | | | | | \$491,780 |

| Special payment Requirement - Option 1 | 2022 | 2023 |
|---|---|---|
| Going Concern | 9,000 | 97,860 |
| Solvency | 24,000 | 12,000 |
| Total | 33,000 | 109,860 |

**New Special Payment Schedule - Option 2**

| Type | Start | End | Monthly Amount | Remaining Months | GC PV | Solvency PV (5 years) |
|---|---|---|---|---|---|---|
| GC existing | 1/1/2022 | 12/31/2022 | 750 | 12 | \$8,766 | \$8,878 |
| GC (new) | 1/1/2023 | 12/31/2032 | 8,155 | 120 | \$736,013 | \$362,569 |
| Subtotal | | | | | \$744,779 | \$371,446 |
| Solvency One | 1/1/2018 | 7/31/2022 | 1,000 | 7 | | \$6,941 |
| Solvency Two | 1/1/2022 | 12/31/2026 | 2,000 | 60 | | \$112,593 |
| Total | | | | | | \$490,981 |

| Special payment Requirement - Option 2 | 2022 | 2023 |
|---|---|---|
| Going Concern | 9,000 | 97,860 |
| Solvency | 31,000 | 24,000 |
| Total | 40,000 | 121,860 |

### Examiner Report

Many candidates did not net the employee contributions from the employer current service cost contributions or failed to include the expense allowance with PfAD. Some candidates did not calculate the normal cost correctly or did not apply the PfAD calculation to their non-indexed normal cost calculation.

## Part d (4 points)

The next valuation date is December 31, 2022 based on the information provided below:

| Member ID | Status at December 31, 2022 |
|---|---|
| ID1 | Terminated June 30, 2022, Lump Sum Payout of \$215,000 on December 31, 2022 |
| ID2 | Active |
| ID3 | Deferred |
| ID4 | Deferred |
| ID5 | Pensioner deceased March 2022. Spouse received spousal pension effective April 1, 2022 |
| ID6 | Pensioner deceased June 2022. |

| Other Data Experience | ID2 |
|---|---|
| Earnings for 2022: | 87,150 |
| CPI for 2022: | 6.10% |

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2022f-q3-9.png)

**Asset information (in \$)**

| | |
|---|---|
| December 31, 2021 market value: | 1,287,780 |
| Company Current Service Cost, Expense Allowance and PfAD | 100,000 |
| Company special payments | 50,000 |
| Member contributions | 6,200 |
| Pension paid | (53,000) |
| Lump sums paid | (215,000) |
| Administration expenses | (24,000) |
| Investment expenses | (12,000) |
| Investment income | 75,000 |
| Realized and unrealized gains (losses) | (300,000) |
| December 31, 2022 market value: | 914,980 |

You are performing the valuation at December 31, 2022.

Calculate the funded status of the plan on a going concern basis. (MORE LIKELY PART OF A RET 201 QUESTION)

### Explanation

| | |
|---|---|
| Asset Value | 914,980 |
| **Going concern funding target** | |
| Going concern liabilities: active members | 149,336 |
| Going concern liabilities: deferred pensioners | 317,362 |
| Going concern liabilities: pensioners | 390,000 |
| Subtotal | 856,698 |
| PfAD | 86,418 |
| Total | 943,116 |
| Funding excess (shortfall) | (28,136) |

Member ID2: current age 61, service 6. Earnings in 2020, 2021 and 2022: 78,000, 83,000, 87,150

| | Age | Years to retirement | Projected earnings | Projected pension | ERF | QxT | QxR | tPxV | Factor (indexed) | Factor (non-indexed) | AL (indexed) | AL (non-indexed) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Age 62 | 62 | 1 | 86,856 | 10,423 | 93% | 0% | 60% | 0.9506 | 16.5 | 13.5 | 90,951 | 74,415 |
| NRD | 65 | 4 | 97,371 | 11,684 | 100% | 0% | 100% | 0.3266 | 15.3 | 12.7 | 58,385 | 48,463 |
| Total | | | | | | | | | | | 149,336 | 122,878 |

Projected earnings calculation:

- 86,856=AVERAGE(83000,87150,87150\*(1+0.0375))
- 97,371=AVERAGE(87150\*(1+0.0375)^2,87150\*(1+0.0375)^3,87150\*(1+0.0375)^4)

tPxV calculation:

- 0.9506= 1/(1+0.052)^1
- 0.3266= (1-0-0.6)/(1+0.052)^4

| Deferred | Indexed AL: ID3 | Indexed AL: ID4 | Indexed AL = Non Indexed: ID3 | Indexed AL = Non Indexed: ID4 |
|---|---|---|---|---|
| Age | 59 | 36 | 59 | 36 |
| Lifetime pension | 25,000 | 10,000 | 25,000 | 10,000 |
| EURA | 65 | 65 | 65 | 65 |
| Lifetime factor | 15.30 | 15.30 | 12.70 | 12.70 |
| AL | 282,187 | 35,175 | 234,234 | 29,198 |

| Pensioner | Indexed AL: ID5 (Spousal) | Indexed AL: ID6 | Non-indexed AL: ID5 (Spousal) | Non-indexed AL: ID6 |
|---|---|---|---|---|
| Age | 71 | | 71 | |
| Spouse Age | | | | |
| Lifetime pension | 31,200 | | 31,200 | |
| Lifetime factor | 12.5 | | 10.7 | |
| AL | 390,000 | 0 | 333,840 | 0 |

| Determine PfAD | |
|---|---|
| 1) 5.0% for a closed plan | 5.00% |
| 2) Provision based on Combined Target Asset Allocation for Non-Fixed Income Assets | 7.00% |
| 3) BDR > GC DR | 0.00% |
| PfAD | 12.00% |

### Examiner Report

Candidates calculated the funded status using the same methodology as part (a), generally making the same mistakes. Some candidates did not reflect the new information provided as at December 31, 2022.

## Part e (11 points)

Calculate the sources of gain/(loss) of the going concern funded status from December 31, 2021 to December 31, 2022. (MORE LIKELY PART OF A RET 201 QUESTION)

### Explanation

| | |
|---|---|
| Funding excess (shortfall) at December 31, 2021 | (744,753) |
| PfAD at December 31, 2021 | 184,479 |
| Funding excess (shortfall) before PfAD | (560,274) |
| Interest on the excess/deficit | (28,014) |
| Special Payments to fund the deficit with interest | 51,235 |
| PfAD contributions with interest | 10,007 |
| **Net experience gains (losses)** | |
| Investment return | (291,049) |
| Contributions in excess of accrual | 7,247 |
| Salary | (1,754) |
| Indexation | (7,620) |
| Mortality | 860,331 |
| Termination | (17,021) |
| Expense experience | 14,346 |
| Miscellaneous | 5,339 |
| Total experience gains (losses) | 569,819 |
| **Assumption Changes** | |
| Discount Rate | 16,022 |
| Salary Scale | (514) |
| Total assumption change gains (losses) | 15,509 |
| Funding excess (shortfall) at December 31, 2022 before PfAD | 58,282 |
| PfAD at December 31, 2022 | 86,418 |
| Funding excess (shortfall) at December 31, 2022 | (28,136) |

### Examiner Report

Some candidates did not attempt this question and other candidates generally did not perform well.
