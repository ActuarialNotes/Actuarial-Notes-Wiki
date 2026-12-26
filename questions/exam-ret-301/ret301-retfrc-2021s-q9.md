---
id: "ret301-retfrc-2021s-q9"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Solvency Valuation"
learning_objective: "Regulations: Plan Funding"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Solvency+Valuation
  - Concepts/Funding+Rule
points: 15
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:efc572572ef8007c1b127d24b471c87781760c6e0b796af7e19e2df32d3428f0
  sources:
    - "Exam RET 301 curated past exam questions, pp. 87-91, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 134-139, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tab FRC-Spring21-Q9, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2021s-q9.md
---

You are performing a funding valuation as at December 31, 2020 for a defined benefit pension plan registered in Ontario.

Calculate the one (1)-year Solvency Incremental Cost for the defined pension plan described below.

You are given:

**Plan Provisions**

| Normal retirement age | Age 65 |
|---|---|
| Normal retirement benefit | 1.5% times 3-year final average earnings (FAE3) times years of credited service |
| Normal form | Life only; Joint & 60% survivor for participants with a spouse on retirement, actuarially equivalent to Life only |
| Eligibility for early retirement | Age 55 |
| Early retirement benefit | Reduced by 4% per year from age 65 |
| Termination benefit | Deferred pension starting at age 65. Payable from age 55 on an actuarially equivalent basis |
| Portability | Participants may choose a lump-sum commuted value in lieu of an immediate or deferred pension at all ages |
| Cost-of-living adjustments | None |

**Solvency Valuation Assumptions**

| | |
|---|---|
| Interest rates: | |
| Lump-sum commuted values | 2.50% per year for 10 years; and 2.50% thereafter |
| Annuity Purchase | 2.50% per year |
| Mortality rates (post-retirement): | |
| Lump-sum commuted values | CPM2014 Mortality Table (Combined) with mortality improvements in accordance with CPM Improvement Scale B |
| Annuity purchase | CPM2014 Mortality Table (Combined) with mortality improvements in accordance with CPM Improvement Scale B |
| Mortality rates (pre-retirement): | |
| Lump-sum commuted values | None |
| Annuity purchase | None |
| Option Election | 100% of active participants assumed to elect a lump-sum commuted value |

**Going Concern Valuation Assumptions**

| | |
|---|---|
| Salary increases | 3.00% per year, inclusive of merit and promotion |
| Mortality rates (post-retirement) | CPM2014 Mortality Table (Combined) with mortality improvements in accordance with CPM Improvement Scale B |
| Mortality rates (pre-retirement) | None |
| Retirement Rates | Age 60: 15%; Age 62: 15%; Age 65: 100%; All other ages: 0% |
| Termination Rates | Age 35: 3%; Age 40: 2%; Age 45: 1%; All other ages: 0% |
| Timing of Decrements | Beginning of year |

**Projection assumptions required for Solvency Incremental Cost**

| New entrants | None |
|---|---|
| Option Election upon Termination or Retirement | 100% of active participants assumed to elect a lump-sum commuted value. The lump-sum commuted value is calculated using solvency valuation assumptions |
| All other assumptions | In accordance with Going Concern Valuation Assumptions. Assume inactive participants survive to the next valuation |

**Participant Data at December 31, 2020**

| Member ID | Status | Sex | Age | Earnings in 2020 | Earnings in 2019 | Earnings in 2018 | Monthly Pension | Credited Service |
|---|---|---|---|---|---|---|---|---|
| 12001 | Active | Male | 33 | \$65,000 | \$63,000 | \$62,500 | N/A | 10.0 |
| 12004 | Active | Male | 40 | \$72,000 | \$71,500 | \$70,400 | N/A | 16.0 |
| 14052 | Active | Male | 59 | \$82,500 | \$81,000 | \$80,000 | N/A | 20.0 |
| 30001 | Retired - life only | Male | 70 | N/A | N/A | N/A | \$2,000 | N/A |

**Annuity Factors**

| Age | # of years of deferral | Annuity Factor: December 31, 2020 | Annuity Factor: December 31, 2021 |
|---|---|---|---|
| 33 | 22 | 12.78 | 12.79 |
| 33 | 23 | 12.24 | 12.26 |
| 33 | 24 | 11.72 | 11.73 |
| 33 | 25 | 11.21 | 11.23 |
| 33 | 26 | 10.72 | 10.74 |
| 33 | 27 | 10.24 | 10.26 |
| 33 | 28 | 9.78 | 9.79 |
| 33 | 29 | 9.33 | 9.34 |
| 33 | 30 | 8.88 | 8.90 |
| 33 | 31 | 8.46 | 8.47 |
| 33 | 32 | 8.04 | 8.05 |
| 34 | 21 | 13.08 | 13.10 |
| 34 | 22 | 12.53 | 12.55 |
| 34 | 23 | 12.00 | 12.01 |
| 34 | 24 | 11.48 | 11.49 |
| 34 | 25 | 10.98 | 10.99 |
| 34 | 26 | 10.49 | 10.50 |
| 34 | 27 | 10.01 | 10.02 |
| 34 | 28 | 9.55 | 9.56 |
| 34 | 29 | 9.09 | 9.11 |
| 34 | 30 | 8.65 | 8.67 |
| 34 | 31 | 8.23 | 8.24 |
| 40 | 15 | 15.07 | 15.09 |
| 40 | 16 | 14.43 | 14.45 |
| 40 | 17 | 13.81 | 13.83 |
| 40 | 18 | 13.22 | 13.23 |
| 40 | 19 | 12.63 | 12.65 |
| 40 | 20 | 12.07 | 12.08 |
| 40 | 21 | 11.52 | 11.53 |
| 40 | 22 | 10.98 | 11.00 |
| 40 | 23 | 10.46 | 10.47 |
| 40 | 24 | 9.95 | 9.96 |
| 40 | 25 | 9.45 | 9.47 |
| 41 | 14 | 15.43 | 15.45 |
| 41 | 15 | 14.78 | 14.79 |

**Annuity Factors**

| Age | # of years of deferral | Annuity Factor: December 31, 2020 | Annuity Factor: December 31, 2021 |
|---|---|---|---|
| 41 | 16 | 14.14 | 14.16 |
| 41 | 17 | 13.53 | 13.55 |
| 41 | 18 | 12.93 | 12.95 |
| 41 | 19 | 12.35 | 12.37 |
| 41 | 20 | 11.79 | 11.80 |
| 41 | 21 | 11.24 | 11.26 |
| 41 | 22 | 10.70 | 10.72 |
| 41 | 23 | 10.18 | 10.20 |
| 41 | 24 | 9.66 | 9.68 |
| 59 | 0 | 19.67 | 19.70 |
| 59 | 1 | 18.78 | 18.81 |
| 59 | 2 | 17.92 | 17.95 |
| 59 | 3 | 17.07 | 17.10 |
| 59 | 4 | 16.25 | 16.28 |
| 59 | 5 | 15.45 | 15.48 |
| 59 | 6 | 14.67 | 14.70 |
| 60 | 0 | 19.22 | 19.25 |
| 60 | 1 | 18.33 | 18.37 |
| 60 | 2 | 17.47 | 17.50 |
| 60 | 3 | 16.63 | 16.66 |
| 60 | 4 | 15.81 | 15.84 |
| 60 | 5 | 15.01 | 15.04 |
| 70 | 0 | 14.22 | 14.26 |
| 71 | 0 | 13.68 | 13.72 |

### Explanation

**Member 12001**

Does not have 55 points and is therefore not grow-in eligible.

Liability at December 31, 2020:

Benefit at age 65 (normal retirement date) = 1.5% x FAE3 x credited service

= 1.5% x (65,000 + 63,000 + 62,500)/3 x 10 = 9,525

Liability = benefit x annuity factor (age 33, deferred 32 years)

= 9,525 x 8.04 = 76,550

Liability at December 31, 2021:

Assumed to remain active.

Benefit at age 65 (normal retirement date) = 1.5% x FAE3 x credited service

= 1.5% x (65,000\*1.03 + 65,000 + 63,000)/3 x 11 = 10,722

Liability = benefit x annuity factor (age 34, deferred 31 years)

= 10,722 x 8.24 = 88,326

**Member 12004**

Has 55 points and is therefore grow-in eligible.

Liability at December 31, 2020:

FAE3 = (72,000 + 71,500 + 70,400)/3 = 71,300

Grow-in calculation

| Decrement Age | ERF | FAE3 | Credited Service | Benefit | Annuity Factor (age 55, deferred to decrement age) | Liability |
|---|---|---|---|---|---|---|
| 55 | 0.6 | 71,300 | 16.0 | 10,267.20 | 15.07 | 154,721.89 |
| 56 | 0.64 | 71,300 | 16.0 | 10,951.68 | 14.43 | 158,062.36 |
| 57 | 0.68 | 71,300 | 16.0 | 11,636.16 | 13.81 | 160,750.58 |
| 58 | 0.72 | 71,300 | 16.0 | 12,320.64 | 13.22 | 162,817.44 |
| 59 | 0.76 | 71,300 | 16.0 | 13,005.12 | 12.63 | 164,289.87 |
| 60 | 0.8 | 71,300 | 16.0 | 13,689.60 | 12.07 | 165,190.41 |
| 61 | 0.84 | 71,300 | 16.0 | 14,374.08 | 11.52 | 165,537.80 |
| 62 | 0.88 | 71,300 | 16.0 | 15,058.56 | 10.98 | 165,350.43 |
| 63 | 0.92 | 71,300 | 16.0 | 15,743.04 | 10.46 | 164,646.43 |
| 64 | 0.96 | 71,300 | 16.0 | 16,427.52 | 9.95 | 163,451.09 |
| 65 | 1 | 71,300 | 16.0 | 17,112.00 | 9.45 | 161,789.57 |

Liability = 50% of maximum liability + 50% of liability at age 65

= 50% x 165,538 + 50% x 161,790 = 163,664

Liability at December 31, 2021:

There is a 2% probability of termination.

Expected termination benefit = age 65 liability x 2% = 161,799 x 2% = 3,236 (if assumed involuntary and solvency liability of 163,664 used, this would also be acceptable)

FAE3 = (72,000\*1.03 + 72,000 + 71,500)/3 = 72,553

Grow-in calculation

| Decrement Age | ERF | FAE3 | Credited Service | Benefit | Annuity Factor (age 55, deferred to decrement age) | Liability |
|---|---|---|---|---|---|---|
| 55 | 0.6 | 72,553 | 17.0 | 11,100.66 | 15.45 | 171,463.79 |
| 56 | 0.64 | 72,553 | 17.0 | 11,840.70 | 14.79 | 175,165.71 |
| 57 | 0.68 | 72,553 | 17.0 | 12,580.75 | 14.16 | 178,144.82 |
| 58 | 0.72 | 72,553 | 17.0 | 13,320.79 | 13.55 | 180,435.32 |
| 59 | 0.76 | 72,553 | 17.0 | 14,060.84 | 12.95 | 182,067.08 |
| 60 | 0.8 | 72,553 | 17.0 | 14,800.88 | 12.37 | 183,065.07 |
| 61 | 0.84 | 72,553 | 17.0 | 15,540.92 | 11.80 | 183,450.05 |
| 62 | 0.88 | 72,553 | 17.0 | 16,280.97 | 11.26 | 183,242.41 |
| 63 | 0.92 | 72,553 | 17.0 | 17,021.01 | 10.72 | 182,462.22 |
| 64 | 0.96 | 72,553 | 17.0 | 17,761.06 | 10.20 | 181,137.54 |
| 65 | 1 | 72,553 | 17.0 | 18,501.10 | 9.68 | 179,090.65 |

Liability = (50% of maximum liability + 50% of liability at age 65) x probability of remaining active

= (50% x 183,450 + 50% x 179,091) x (1-2%) = 177,645

**Member 14052**

Has 55 points and is therefore grow-in eligible.

Liability at December 31, 2020:

FAE3 = (82,500 + 81,000 + 80,000)/3 = 81,167

Grow-in calculation

| Decrement Age | ERF | FAE3 | Credited Service | Benefit | Annuity Factor (age 59, deferred to decrement age) | Liability |
|---|---|---|---|---|---|---|
| 59 | 0.76 | 81,167 | 20.0 | 18,506.00 | 19.67 | 364,070.89 |
| 60 | 0.8 | 81,167 | 20.0 | 19,480.00 | 18.78 | 365,894.62 |
| 61 | 0.84 | 81,167 | 20.0 | 20,454.00 | 17.92 | 366,477.71 |
| 62 | 0.88 | 81,167 | 20.0 | 21,428.00 | 17.07 | 365,857.68 |
| 63 | 0.92 | 81,167 | 20.0 | 22,402.00 | 16.25 | 364,072.75 |
| 64 | 0.96 | 81,167 | 20.0 | 23,376.00 | 15.45 | 361,180.32 |
| 65 | 1 | 81,167 | 20.0 | 24,350.00 | 14.67 | 357,238.19 |

Liability = 50% of maximum liability + 50% of liability at age 65

= 50% x 366,478 + 50% x 357,238 = 361,858

Liability at December 31, 2021:

Assumed to remain active.

FAE3 = (82,500\*1.03 + 82,500 + 81,000)/3 = 82,825

Grow-in calculation

| Decrement Age | ERF | FAE3 | Credited Service | Benefit | Annuity Factor (age 59, deferred to decrement age) | Liability |
|---|---|---|---|---|---|---|
| 60 | 0.8 | 82,825 | 21.0 | 20,871.90 | 19.25 | 401,839.78 |
| 61 | 0.84 | 82,825 | 21.0 | 21,915.50 | 18.37 | 402,480.15 |
| 62 | 0.88 | 82,825 | 21.0 | 22,959.09 | 17.50 | 401,799.20 |
| 63 | 0.92 | 82,825 | 21.0 | 24,002.69 | 16.66 | 399,838.93 |
| 64 | 0.96 | 82,825 | 21.0 | 25,046.28 | 15.84 | 396,662.35 |
| 65 | 1 | 82,825 | 21.0 | 26,089.88 | 15.04 | 392,332.95 |

Liability = (50% of maximum liability + 50% of liability at age 65)

= (50% x 402,480 + 50% x 392,333) = 397,407

**Member 30001**

Liability at December 31, 2020:

Liability = annual pension x annuity factor (age 70, immediate)

= 2,000 x 12 x 14.22 = 341,367

Liability at December 31, 2021:

Assumed to remain retired, payment of 24,000 made during 2021.

Liability = annual pension x annuity factor (age 71, immediate)

= 2,000 x 12 x 13.72 = 329,279

**Solvency Incremental Cost**

Liability at December 31, 2020

= 341,367 + 361,858 + 163,664 + 76,550

**= 943,439**

Liability at December 31, 2021

= 329,279 + 397,407 + 177,645 + 88,326

**= 992,657**

Solvency Incremental Cost

= Present value of 2021 Liability + present value of benefit payments – 2020 liability

= 992,657/(1 + 0.025) + (24,000 + 3,236)/(1 + 0.025/2) – 943,439

= 51,906

(also correct if assumption is all benefit payments are paid at beginning of year)

### Examiner Report

Most candidates were able to obtain some partial points on this question, with several capturing most components of the solution. The most common errors were not recognizing which plan members were eligible for grow-in, incorrect application of the termination decrement (or no application at all) and benefit payments for the following year liability calculation/solvency incremental cost.
