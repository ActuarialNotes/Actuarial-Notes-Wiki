---
id: "ret201-retfrc-2023s-q3"
exam: "Exam RET-201"
originally_exam: "Exam RETFRC"
topic: "Going-Concern Valuation"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Going-Concern+Valuation
  - Concepts/Actuarial+Accrued+Liability
  - Concepts/Normal+Cost
  - Concepts/Projected+Unit+Credit+Method
points: 25
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4c4ff85262a749a33363ed6899204b04e6caf789f9209010601bf63a35f0caa0
  sources:
    - "Exam RET 201 curated past exam questions, pp. 15-18, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 32-38, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
    - "Exam RET 201 curated past exam workbook, tabs FRC-Spring23-Q3 and FRC-Spring23-Q3Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retfrc-2023s-q3.md
---

MNO Limited sponsors a non-contributory defined benefit pension plan registered in Ontario.

You are given:

**Plan Provisions**

| Normal retirement age (NRA) | Age 65 |
|---|---|
| Normal retirement benefit | 1.8% of final 3-year average earnings (FAE3) |
| Normal form of payment | Life only, payable monthly in advance |
| Early retirement reduction | With 10+ years of service, benefit is reduced 3% per year from age 60. Otherwise, benefit is reduced 6% per year from NRA |
| Termination benefit | Monthly pension deferred to NRA. Deferred members can start their pension as early as age 55, but on an actuarially equivalent basis |

For an actuarial valuation for funding purposes as at January 1, 2022, you are given:

**Actuarial Assumptions and Method**

Going Concern Assumptions

| Discount rate | 5.0% | (per year) |
|---|---|---|
| Provision for adverse deviation (PfAD) | 10.0% | |
| Salary increase rate | 3.0% | (per year) |
| Pre-retirement mortality | None | |
| Actuarial cost method | Projected unit credit, service prorate | |
| Retirement age | 100% at age 60 | |
| Termination rates | Age | Rate |
| | 45 | 10% |
| | 55 | 5% |

Solvency Assumptions

| Discount rate | 2.5% (per year) |
|---|---|
| Pre-retirement mortality | None |
| Windup expense assumption | \$100,000 |
| Retirement age | As per the Standards of Practice |

**Liability Information**

| ID | Status | Age | Going Concern Liability (\$) | Normal Cost (BOY) (\$) | Solvency Liability (\$) |
|---|---|---|---|---|---|
| 1 | Active | 39 | 134,000 | 13,000 | 141,000 |
| 2 | Active | 42 | 421,000 | 22,000 | 608,000 |
| 3 | Active | 54 | 487,000 | 29,000 | 643,000 |
| 4 | Deferred | 50 | 76,000 | 0 | 148,000 |
| 5 | Deferred | 60 | 310,000 | 0 | 465,000 |
| 6 | Retired | 75 | 470,000 | 0 | 581,000 |

**Asset Information**

| | |
|---|---|
| Market value of assets: | \$2,700,000 |
| Fixed income allocation: | 50% |

For an actuarial valuation for funding purposes as at January 1, 2023, you are given:

**Participant data as at January 1, 2023**

| ID | Status | Age | Accrued Monthly Benefit | Credited Service | Salary Current Year (CY) | Salary CY-1 | Salary CY-2 | Salary CY-3 | Salary CY-4 |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Active | 40 | n/a | 11.00 | 89,000 | 88,000 | 85,000 | 83,000 | 81,000 |
| 2 | Active | 43 | n/a | 20.00 | 150,000 | 137,000 | 133,000 | 129,000 | 125,000 |
| 3 | Retired | 55 | n/a | 18.00 | n/a | 122,000 | 118,000 | 115,000 | 112,000 |
| 4 | Deferred | 51 | 1,000 | n/a | n/a | n/a | n/a | n/a | n/a |
| 5 | Retired | 61 | 2,500 | n/a | n/a | n/a | n/a | n/a | n/a |
| 6 | Retired | 76 | 4,000 | n/a | n/a | n/a | n/a | n/a | n/a |

Assume that all membership movements occurred on December 31, 2022 and that the retired members elected a life only pension.

**Actuarial Assumptions and Methods**

| Going concern discount rate | 3.5% (per year) |
|---|---|
| Provision for adverse deviation (PfAD) | 7.0% |
| Solvency discount rate | 2.3% (per year) |

All other assumptions and methods are unchanged from the prior valuation.

**Asset Information**

| Market value of assets | \$2,600,000 |
|---|---|
| Fixed income allocation | 80% |

The minimum required contributions were made to the plan in 2022.

**Annuity Factors:**

[Provided in the Excel worksheet]

Going concern annuity factors (from the SOA's workbook):

| Discount rate | Age 55 | Age 60 | Age 61 | Age 65 | Age 76 |
|---|---|---|---|---|---|
| 3.5% | 18.9 | 17.2 | 16.9 | 15.3 | 10.5 |
| 5.0% | 15.7 | 14.5 | 14.3 | 13.2 | 9.5 |

Solvency annuity factors at 2.3%, for active members aged 40 and 43, by age when the pension starts:

| Starting age | Member aged 40 | Member aged 43 |
|---|---|---|
| 55 | 16.4 | 17.5 |
| 56 | 15.8 | 16.8 |
| 57 | 15.1 | 16.1 |
| 58 | 14.5 | 15.5 |
| 59 | 13.9 | 14.8 |
| 60 | 13.3 | 14.2 |
| 61 | 12.7 | 13.5 |
| 62 | 12.1 | 12.9 |
| 63 | 11.6 | 12.3 |
| 64 | 11.0 | 11.8 |
| 65 | 10.5 | 11.2 |

Solvency annuity factors at 2.3%, other members:

| Member | Factor |
|---|---|
| 4, aged 51, pension starting at 65 | 13.3 |
| 3, aged 55 | 22.7 |
| 5, aged 61 | 19.9 |
| 6, aged 76 | 11.8 |

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx), tab *FRC-Spring23-Q3*.

*Parts (a), (e), (f) are no longer on this exam and left out.*

## Part b (9 points)

(WOULD BE DIFFERENT ON RET 201 TO EXCLUDE CANADA-SPECIFIC MATERIAL) Calculate the total normal cost, going concern liability, and the unfunded actuarial liability as at January 1, 2023.

### Explanation

**Going concern funding target**

| Going concern liabilities: |  |
|---|---|
| Active members | 992,862 |
| Deferred pensioners | 113,425 |
| Pensioners | 1,505,252 |
| Subtotal | 2,611,539 |
| PfAD | 182,808 |
| Total | 2,794,346 |

|  | Without PfAD | With PfAD |
|---|---|---|
| Funding excess (shortfall) | -11,539 | -194,346 |
| Normal cost | 59,535 | 63,702 |

Active members (DR=3.5%):

Member 1

| x | Svc(x) | y | r | Svc(y) | v^(r-x) | qy | (y-x)px | FAE(y) | B(y) | f(x) | B(x) | annuity(r) | AL(x) | NC(x) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 40 | 11 | 45 | 65 | 16 | 0.4231 | 0.10 | 1.00 | 97,281 | 28,017 | 0.6875 | 19,262 | 15.3 | 12,470 | 1,134 |
| 40 | 11 | 55 | 65 | 26 | 0.4231 | 0.05 | 0.90 | 130,738 | 61,185 | 0.4231 | 25,886 | 15.3 | 7,542 | 686 |
| 40 | 11 | 60 | 60 | 31 | 0.5026 | 1.00 | 0.86 | 151,561 | 84,571 | 0.3548 | 30,009 | 17.2 | 221,789 | 20,163 |
| | | | | | | | | | | | | | 241,800 | 21,982 |

Member 2

| x | Svc(x) | y | r | Svc(y) | v^(r-x) | qy | (y-x)px | FAE(y) | B(y) | f(x) | B(x) | annuity(r) | AL(x) | NC(x) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 43 | 20 | 45 | 65 | 22 | 0.4692 | 0.10 | 1.00 | 147,167 | 58,278 | 0.9091 | 52,980 | 15.3 | 38,029 | 1,901 |
| 43 | 20 | 55 | 65 | 32 | 0.4692 | 0.05 | 0.90 | 201,646 | 116,148 | 0.6250 | 72,593 | 15.3 | 23,448 | 1,172 |
| 43 | 20 | 60 | 60 | 37 | 0.5572 | 1.00 | 0.86 | 233,763 | 155,686 | 0.5405 | 84,155 | 17.2 | 689,584 | 34,479 |
| | | | | | | | | | | | | | 751,061 | 37,553 |

FAE(y) = Salary Current Year \* [1.03^(y-x-1) +1.03^(y-x-2) +1.03^(y-x-3)]/3

f(x) = Svc(x) / Svc(y)

B(x) = B(y) \* f(x)

AL(x) = v^(r-x) \* qy \* (y-x)px \* B(x) \* annuity(r)

NC(x) = AL(x) / Svc(x)

PfAD = 7%

Inactive members (DR=3.5%):

| | Status | x | r | benefit | v^(r-x) | annuity | AL(x) |
|---|---|---|---|---|---|---|---|
| Member 4 | Deferred | 51 | 65 | 12,000 | 0.6178 | 15.3 | 113,425 |
| Member 3 | Retired | 55 | 55 | 32,589 | 1.0000 | 18.9 | 615,932 |
| Member 5 | Retired | 61 | 61 | 22,800 | 1.0000 | 16.9 | 385,320 |
| Member 6 | Retired | 76 | 76 | 48,000 | 1.0000 | 10.5 | 504,000 |
| | | | | | | | 1,505,252 |

Member 3 benefit = 1.8%\*18\*(122,000 + 118,000 + 115,000)/3\*[1–3%\*(60-55)]

Member 5 benefit = 2,500\*12\*[1–6%\*(65-61)]

### Examiner Report

Candidates were asked to perform full going concern and solvency valuations including determination of gains and losses, solvency incremental cost and minimum contributions. While candidates were able to successfully complete some portions of the question, candidates struggled with other portions. Minor calculation errors were tracked through and resulted in minimal deductions if the rest of the calculations were done correctly.

Candidates generally performed well on this part of the question. Most candidates were able to calculate the liabilities for the deferred and pensioners correctly but fewer candidates correctly calculated the liabilities for active members. Some common mistakes were miscalculating final average earnings, using the wrong early retirement reductions, or wrong factors.

## Part c (10 points)

(WOULD BE DIFFERENT ON RET 201 TO EXCLUDE CANADA-SPECIFIC MATERIAL) Calculate the gains and losses on a going concern basis by source for 2022, excluding PfAD.

### Explanation

| | |
|---|---|
| Funding excess (shortfall) at January 1, 2022, excluding PfAD | 802,000 |
| Sources | |
| Interest on funding excess (shortfall) before PfAD | 40,100 |
| PfAD contributions with interest | 6,720 |
| Investment return | -259,720 |
| Salary | -26,605 |
| Retirement | 29,613 |
| Mortality | -11,700 |
| Miscellaneous | -203 |
| Impact of changes in assumptions | -591,744 |
| Funding excess (shortfall) at January 1, 2023, excluding PfAD | -11,539 |

Active members (DR=5%):

Member 1

| x | Svc(x) | y | r | Svc(y) | v^(r-x) | qy | (y-x)px | FAE(y) | B(y) | f(x) | B(x) | annuity(r) | AL(x) | NC(x) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 40 | 11 | 45 | 65 | 16 | 0.2953 | 0.10 | 1.00 | 97,281 | 28,017 | 0.6875 | 19,262 | 13.2 | 7,508 | 683 |
| 40 | 11 | 55 | 65 | 26 | 0.2953 | 0.05 | 0.90 | 130,738 | 61,185 | 0.4231 | 25,886 | 13.2 | 4,541 | 413 |
| 40 | 11 | 60 | 60 | 31 | 0.3769 | 1.00 | 0.86 | 151,561 | 84,571 | 0.3548 | 30,009 | 14.5 | 140,217 | 12,747 |
| | | | | | | | | | | | | | 152,266 | 13,842 |

Member 2

| x | Svc(x) | y | r | Svc(y) | v^(r-x) | qy | (y-x)px | FAE(y) | B(y) | f(x) | B(x) | annuity(r) | AL(x) | NC(x) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 43 | 20 | 45 | 65 | 22 | 0.3418 | 0.10 | 1.00 | 147,167 | 58,278 | 0.9091 | 52,980 | 13.2 | 23,907 | 1,195 |
| 43 | 20 | 55 | 65 | 32 | 0.3418 | 0.05 | 0.90 | 201,646 | 116,148 | 0.6250 | 72,593 | 13.2 | 14,741 | 737 |
| 43 | 20 | 60 | 60 | 37 | 0.4363 | 1.00 | 0.86 | 233,763 | 155,686 | 0.5405 | 84,155 | 14.5 | 455,192 | 22,760 |
| | | | | | | | | | | | | | 493,839 | 24,692 |

Inactive members (DR=5%):

| | Status | x | r | benefit | v^(r-x) | annuity | AL(x) |
|---|---|---|---|---|---|---|---|
| Member 4 | Deferred | 51 | 65 | 12,000 | 0.5051 | 13.2 | 80,003 |
| Member 3 | Retired | 55 | 55 | 32,589 | 1.0000 | 15.7 | 511,647 |
| Member 5 | Retired | 61 | 61 | 22,800 | 1.0000 | 14.3 | 326,040 |
| Member 6 | Retired | 76 | 76 | 48,000 | 1.0000 | 9.5 | 456,000 |
| | | | | | | | 1,293,687 |

At DR=5%

| G/L by individual | Expected | Actual | (G)/L | |
|---|---|---|---|---|
| Member 1 | 154,350 | 152,266 | (2,084) | salary |
| Member 2 | 465,150 | 493,839 | 28,689 | salary |
| Member 3 | 541,800 | 511,647 | (30,153) | retirement |
| Member 4 | 79,800 | 80,003 | 203 | miscellaneous |
| Member 5 | 325,500 | 326,040 | 540 | retirement |
| Member 6 | 444,300 | 456,000 | 11,700 | mortality |
| Total | 2,010,900 | 2,019,795 | 8,895 | |

| | Liabilities | Assets | Gain / (Loss) |
|---|---|---|---|
| 1/1/2022 | 1,898,000 | 2,700,000 | 802,000 |
| NC | 67,200 | 73,920 | 6,720 |
| BP | (48,000) | (48,000) | - |
| Interest | 93,700 | 133,800 | 40,100 |
| Salary | 26,605 | | (26,605) |
| Mortality | 11,700 | | (11,700) |
| Retirement | (29,613) | | 29,613 |
| Assumption | 591,744 | | (591,744) |
| Return | | (259,720) | (259,720) |
| Misc | 203 | | (203) |
| 1/1/2023 | 2,611,539 | 2,600,000 | (11,539) |

### Examiner Report

Candidates generally did not complete or performed poorly on this part of the question.

## Part d (6 points)

Calculate the solvency funded position as at January 1, 2023.

### Explanation

|  |  |
|---|---|
| Net assets | 2,500,000 |
| Present value of accrued benefits for: |  |
| Active members | 873,464 |
| Deferred pensioners | 159,600 |
| Pensioners | 1,759,890 |
| Total solvency liability | 2,792,954 |
| Solvency excess (shortfall) | -292,954 |

Active members (DR=2.3%):

If 55 points, eligible to grow into early retirement subsidies

Member 1 = 40 + 11 = 51 therefore not eligible for grow-in

Member 2 = 43 + 20 = 63 therefore eligible for grow-in

| Member 1 | | | | Member 2 | | | |
|---|---|---|---|---|---|---|---|
| Benefit | 16,896 | | | Benefit | 47,880 | | |
| Points | 51 | | | Points | 63 | | |
| Grow in? | FALSE | | | Grow in? | TRUE | | |
| SVC? | TRUE | | | SVC? | TRUE | | |
| EURD | 65 | | | EURD | 60 | | |
| Age | ERF | Factor | CV | Age | ERF | Factor | CV |
| 55 | 0.40 | 16.40 | 110,838 | 55 | 0.85 | 17.50 | 712,215 |
| 56 | 0.46 | 15.80 | 122,800 | 56 | 0.88 | 16.80 | 707,858 |
| 57 | 0.52 | 15.10 | 132,667 | 57 | 0.91 | 16.10 | 701,490 |
| 58 | 0.58 | 14.50 | 142,095 | 58 | 0.94 | 15.50 | 697,612 |
| 59 | 0.64 | 13.90 | 150,307 | 59 | 0.97 | 14.80 | 687,365 |
| 60 | 0.70 | 13.30 | 157,302 | 60 | 1.00 | 14.20 | 679,896 |
| 61 | 0.76 | 12.70 | 163,080 | 61 | 1.00 | 13.50 | 646,380 |
| 62 | 0.82 | 12.10 | 167,642 | 62 | 1.00 | 12.90 | 617,652 |
| 63 | 0.88 | 11.60 | 172,474 | 63 | 1.00 | 12.30 | 588,924 |
| 64 | 0.94 | 11.00 | 174,705 | 64 | 1.00 | 11.80 | 564,984 |
| 65 | 1.00 | 10.50 | 177,408 | 65 | 1.00 | 11.20 | 536,256 |
| | | Max CV | 177,408 | | | Max CV | 712,215 |
| | | EURD CV | 177,408 | | | EURD CV | 679,896 |
| | | Solv AL | 177,408 | | | Solv AL | 696,056 |

Inactive members (DR=2.3%):

| | Status | benefit | annuity | AL(x) |
|---|---|---|---|---|
| Member 4 | Deferred | 12,000 | 13.3 | 159,600 |
| Member 3 | Retired | 32,589 | 22.7 | 739,770 |
| Member 5 | Retired | 22,800 | 19.9 | 453,720 |
| Member 6 | Retired | 48,000 | 11.8 | 566,400 |
| | | | | 1,759,890 |

### Examiner Report

Candidates generally performed well on this part of the question. Most deductions were on the active liabilities where there was incorrect application of grow-in.
