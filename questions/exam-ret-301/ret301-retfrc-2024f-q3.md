---
id: "ret301-retfrc-2024f-q3"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Hypothetical Wind-Up Valuation"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Hypothetical+Wind-Up+Valuation
  - Concepts/Solvency+Valuation
  - Concepts/Going-Concern+Valuation
  - Concepts/Funding+Rule
points: 22
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c6129fbac371784d2cc23d57a1350838417036e93d0a1b8c13e6dc7783fe2abe
  sources:
    - "Exam RET 301 curated past exam questions, pp. 51-55, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 81-83, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tabs FRC-Fall24-Q3, FRC-Fall24-Q3Ans, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2024f-q3.md
---

Your client sponsors a contributory defined benefit pension plan with Ontario members only.

**Plan Provisions:**

| Retirement benefit Member contribution requirements | 1.75% of final 3-year average earnings 6.5% of previous year earnings, contributed at the beginning of the year. Assume employee contribution balances would not generate any excess contribution. |
|---|---|
| Normal retirement age (NRA) | 65 |
| Earliest retirement age (ERA) | 55 |
| Unreduced early retirement age (UERA) | 62 with 20 or more years of service |
| Early retirement reduction | 20 or more years of service: benefit reduced by 5.0% per year from age 60; Less than 20 years of service: actuarial equivalent to NRA |
| Termination benefits | Deferred pension starting at age 65 Early commencement from age 55 on an actuarially equivalent basis |
| Form of payment | Life guaranteed for 5 years |
| Pre-retirement cost of living adjustment | None |
| Post-retirement cost of living adjustment | Pensions in payment are increased annually at 100% of inflation |

The following information is as at December 31, 2023:

**Actuarial Assumptions and Methods:**

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2024f-q3-1.png)

| Information for the calculation of the Provision for Adverse Deviation (PfAD) | |
|---|---|
| Plan type (closed) | 5.00% |
| Asset allocation component (non-fixed income percentage is 55%) | 6.00% |
| Benchmark discount rate (BDR) | 7.00% |

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2024f-q3-2.png)

**Membership information**

| Active members | ID1 | ID2 |
|---|---|---|
| Age | 43 | 60 |
| Earnings for 2021 | \$79,000 | \$92,000 |
| Earnings for 2022 | \$80,000 | \$92,000 |
| Earnings for 2023 | \$85,000 | \$98,000 |
| Years of service | 12.0 | 7.0 |
| Deferred members | ID3 | |
| Age | 61 | |
| Termination Type | Voluntary | |
| Age at termination | 35 | |
| Service at termination | 9 | |
| Annual deferred pension | \$21,000 | |

| Pensioners | ID4 |
|---|---|
| Age | 75 |
| Spouse's age | 73 |
| Retirement date | 1/1/2018 |
| January 1, 2024 annual pension | \$53,000 |
| Form of pension | J&S60% |

**Asset Information:**

Market value of assets at December 31, 2023: \$1,888,770

**Annuity factors:**

[Provided in Excel]

You are performing the actuarial valuation as at December 31, 2023.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx), tab *FRC-Fall24-Q3*.

## Part a (8 points)

Calculate the funded status of the plan on going concern, solvency, and hypothetical wind-up bases.

### Explanation

From the SOA's workbook, tab *FRC-Fall24-Q3Ans*:

| Going concern | |
|---|---|
| Actuarial value of assets | \$1,888,770 |
| Going concern liabilities: actives | \$348,351 |
| Going concern liabilities: deferred | \$262,607 |
| Going concern liabilities: pensioners | \$673,100 |
| Subtotal | \$1,284,058 |
| PfAD | \$117,974 |
| Total | \$1,402,031 |
| Funding excess (shortfall) | \$486,739 |

| | Solvency | Hypothetical wind-up |
|---|---|---|
| Assets | \$1,788,770 | \$1,788,770 |
| Liabilities: actives | \$257,921 | \$378,798 |
| Liabilities: deferred | \$249,900 | \$323,400 |
| Liabilities: pensioners | \$625,400 | \$826,800 |
| Liabilities: total | \$1,133,221 | \$1,528,998 |
| Excess (shortfall) | \$655,549 | \$259,772 |
| Solvency ratio / transfer ratio | 1.67 | 1.24 |

**Working: liabilities by member**

| Member | GC AL, indexed | GC AL, non-indexed | Normal cost, indexed | Normal cost, non-indexed | Wind-up (indexed) | Solvency (non-indexed) |
|---|---|---|---|---|---|---|
| ID1 | \$194,681 | \$157,754 | \$16,223 | \$13,146 | \$208,376 | \$127,801 |
| ID2 | \$153,670 | \$126,374 | \$21,953 | \$18,053 | \$170,422 | \$130,120 |
| ID3 | \$262,607 | \$215,959 | | | \$323,400 | \$249,900 |
| ID4 | \$673,100 | \$572,400 | | | \$826,800 | \$625,400 |
| Total | \$1,284,058 | \$1,072,487 | \$38,176 | \$31,200 | \$1,528,998 | \$1,133,221 |

| PfAD component | |
|---|---|
| 1 | 5.00% |
| 2 | 6.00% |
| 3 | 0.00% |
| PfAD | 11.00% |

**Member ID1, going concern**

| Age | Accrued benefit | Decrement | Survival (l_x) | Annuity factor at the pension start, indexed | Annuity factor, non-indexed | AL, indexed | AL, non-indexed |
|---|---|---|---|---|---|---|---|
| 43 | \$17,080 | Termination 5% | 1.0000 | deferred to 65 | deferred to 65 | \$4,437 | \$3,649 |
| 44 | \$17,708 | Termination 5% | 0.9500 | deferred to 65 | deferred to 65 | \$4,371 | \$3,594 |
| 62 | \$33,169 | Retirement 65% | 0.9025 | 16.3 | 13.1 | \$125,513 | \$100,872 |
| 65 | \$36,775 | Retirement 100% | 0.3159 | 15.2 | 12.5 | \$60,360 | \$49,638 |
| Total | | | | | | \$194,681 | \$157,754 |
| Normal cost | | | | | | \$16,223 | \$13,146 |

**Member ID2, going concern**

| Age | Accrued benefit | Decrement | Survival (l_x) | AL, indexed | AL, non-indexed |
|---|---|---|---|---|---|
| 62 | \$12,430 | Retirement 65%, actuarially equivalent (AE) to 65 | 1.0000 | \$96,224 | \$79,132 |
| 65 | \$13,781 | Retirement 100% | 0.3500 | \$57,446 | \$47,242 |
| Total | | | | \$153,670 | \$126,374 |
| Normal cost | | | | \$21,953 | \$18,053 |

**Members ID3 and ID4**

| Member | Age | Benefit | GC factor, indexed | GC factor, non-indexed | Deferred to 65 | Wind-up factor, indexed | Solvency factor, non-indexed |
|---|---|---|---|---|---|---|---|
| ID3 | 61 | \$21,000 | 15.2 | 12.5 | 0.8227 | 15.4 | 11.9 |
| ID4 | 75 | \$53,000 | 12.7 | 10.8 | | 15.6 | 11.8 |

**Member ID1, solvency and hypothetical wind-up** (grow-in: yes, 55 points; 20 years of service at age 51)

| Age | ERF | Reduced benefit | Factor, indexed | Factor, non-indexed | AL, indexed | AL, non-indexed |
|---|---|---|---|---|---|---|
| 55 | 75% | \$12,810 | 15.3 | 10.0 | \$195,993 | \$128,100 |
| 56 | 80% | \$13,664 | 14.7 | 9.4 | \$200,861 | \$128,442 |
| 57 | 85% | \$14,518 | 14.0 | 8.9 | \$203,252 | \$129,210 |
| 58 | 90% | \$15,372 | 13.4 | 8.4 | \$205,985 | \$129,125 |
| 59 | 95% | \$16,226 | 12.8 | 7.9 | \$207,693 | \$128,185 |
| 60 | 100% | \$17,080 | 12.2 | 7.4 | \$208,376 | \$126,392 |
| 61 | 100% | \$17,080 | 11.6 | 7.0 | \$198,128 | \$119,560 |
| 62 | 100% | \$17,080 | 11.0 | 6.6 | \$187,880 | \$112,728 |
| 63 | 100% | \$17,080 | 10.5 | 6.2 | \$179,340 | \$105,896 |
| 64 | 100% | \$17,080 | 10.0 | 5.8 | \$170,800 | \$99,064 |
| 65 | 100% | \$17,080 | 9.5 | 5.5 | \$162,260 | \$93,940 |

| | Wind-up | Solvency |
|---|---|---|
| Optimal value | \$208,376 | \$129,210 |
| Earliest unreduced (age 60) | \$208,376 | \$126,392 |
| Liability | \$208,376 | \$127,801 |

Used age 60 based on reduction formula. For candidates using age 62 based on plan provision, marks will not be deducted as a result.

**Member ID2, solvency and hypothetical wind-up**

Member has less than 20 years of service, only eligible for early retirement deferred to 65 benefit or pension benefit will be reduced based on actuarial equivalent factor and hence, CV will be the same at all ages.

| Age | Service | Accrued benefit | Annuity, indexed | Annuity, non-indexed | CV, indexed | CV, non-indexed |
|---|---|---|---|---|---|---|
| 60 | 7 | \$11,515 | 19.0 | 15.5 | \$170,422 | \$130,120 |
| 61 | 8 | \$11,515 | 18.1 | 14.6 | \$170,422 | \$130,120 |
| 62 | 9 | \$11,515 | 17.2 | 13.7 | \$170,422 | \$130,120 |
| 63 | 10 | \$11,515 | 16.4 | 12.9 | \$170,422 | \$130,120 |
| 64 | 11 | \$11,515 | 15.6 | 12.1 | \$170,422 | \$130,120 |
| 65 | 12 | \$11,515 | 14.8 | 11.3 | \$170,422 | \$130,120 |

Best age = EURD (since only eligible to deferred to 65).

### Examiner Report

This question was designed to test the candidate's knowledge of valuation of liabilities on different bases and the funding requirements in Ontario. See comments on each part below for further details.

Most candidates performed well on this part with some common errors:

- Member ID2 is not eligible to receive early retirement subsidy from the plan due to member's service.
- Calculated actuarial reduction and/or the present value factor incorrectly
- Missed to calculate non-indexed liabilities
- PfAD should be calculated based on non-indexed liabilities
- Solvency and transfer ratios were calculated using wrong assets (termination expense should not be included).

## Part b (4 points)

Calculate the available actuarial surplus and minimum required and maximum permissible employer contributions for 2024.

### Explanation

From the SOA's workbook, tab *FRC-Fall24-Q3Ans*:

| 2024 | |
|---|---|
| Actuarial excess (going concern) | \$486,739 |
| Assets in excess of 105% of wind-up liabilities | \$283,322 |
| **Available actuarial surplus** (lesser of the above) | **\$283,322** |
| Current service cost (CSC) contributions | \$38,176 |
| CSC PfAD | \$3,432 |
| Explicit expenses | \$50,000 |
| PfAD (expenses) | \$5,500 |
| Total CSC (with expenses) | \$97,108 |
| Employee contribution (6.5%) | \$11,895 |
| Employer contribution | \$85,213 |
| Use of surplus | \$97,108 |
| Remaining available surplus | \$186,214 |
| **Minimum required employer contributions** | **\$0** |
| Going concern funded ratio | 134.7% |
| Going concern ratio > 125%? | Y |
| **Maximum permissible contributions** | **\$0** |

### Examiner Report

Many candidates did not well understand the definition of available actuarial surplus. Common errors include:

- The available surplus is determined based on the minimum of going concern excess and assets in excess of 105% of windup liabilities (not on solvency liabilities).
- Many candidates did not get that the maximum is determined based on assets in excess of 125% of going concern liabilities.
- Candidates must show all work to get full points.

## Part c (3 points)

Describe the regulatory requirements and process for determining the minimum required and maximum permissible funding requirements in 2025.

### Explanation

Since the plan has an available actuarial surplus in 2024, in order to determine if the plan continues to have excess surplus and whether contributions are permitted in 2025, the plan is required to file an actuarial cost certificate.

Such actuarial cost certificate is determined based on extrapolation of liabilities from the last filed valuation using the applicable assumptions in effect at the date of determination and asset information as of the date of determination.

The actuarial cost certificate must be filed with the regulator (FSRA) within 90 days of the plan's fiscal year end.

### Examiner Report

The question asked about the process for determining the minimum and maximum funding requirement. However, many candidates misinterpreted the question and described the thresholds rather than the process in determining the minimum and maximum funding requirement.

## Part d (4 points)

You are given the following information as at December 31, 2024:

**Asset information:**

| December 31, 2024 market value | \$1,700,000 |
|---|---|
| Pensions paid during 2024 | \$50,000 |

**Assumption and liability information:**

| Hypothetical wind up incremental cost | \$50,000 |
|---|---|
| Assumptions | No change from the prior valuation |

Calculate the extrapolated going concern and hypothetical wind-up funded positions as at December 31, 2024.

### Explanation

From the SOA's workbook, tab *FRC-Fall24-Q3Ans*:

| Going concern | |
|---|---|
| Actuarial value of assets | \$1,700,000 |
| Estimated going concern liabilities | \$1,458,934 |
| Estimated funding excess (shortfall) | \$241,066 |

| Hypothetical wind-up | |
|---|---|
| Hypothetical wind-up assets | \$1,600,000 |
| Estimated hypothetical wind-up liabilities | \$1,599,768 |
| Estimated hypothetical wind-up excess (shortfall) | \$232 |
| Transfer ratio | 106.3% |

**Working**

AL (rollforward) = (AL + NC) × (1 + DR) - PBEN × (1 + DR/2)

Going concern discount rate: 5.00%. Wind-up discount rate: 4.55%, calculated using non-indexed rates.

| December 31, 2024 | GC, indexed | GC, non-indexed | Wind-up (indexed) |
|---|---|---|---|
| AL (rollforward) | \$1,337,096 | \$1,107,621 | \$1,599,768 |
| PfAD | | \$121,838 | |
| Total AL | \$1,458,934 | | |
| Assets | \$1,700,000 | | |
| Funding excess (shortfall) | \$241,066 | | |
| Funded ratio | 116.5% | | 106.3% |

### Examiner Report

Many candidates performed relatively well on this part. Common errors include:

- Candidates did not calculate the roll forward of non-indexed liabilities for the PfAD calculation.
- The blended discount rate for wind-up liability calculations was not calculated properly or many candidates did not calculate the blended rate.
- Some candidates did not factor in the incremental cost in the wind-up liability roll forward calculation.

## Part e (3 points)

Calculate the minimum required and maximum permissible employer contributions for 2025 assuming you are not filing a complete actuarial valuation as at December 31, 2024.

### Explanation

From the SOA's workbook, tab *FRC-Fall24-Q3Ans*:

| 2025 | |
|---|---|
| Actuarial excess (going concern) | \$241,066 |
| Assets in excess of 105% of wind-up liabilities | \$20,243 |
| **Available actuarial surplus** (lesser of the above) | **\$20,243** |
| Current service cost (CSC) contributions | \$40,085 |
| CSC PfAD | \$3,604 |
| Explicit expenses | \$50,000 |
| PfAD (expenses) | \$5,500 |
| Total CSC (with expenses) | \$99,189 |
| Employee contribution (6.5%) | \$12,311 |
| Employer contribution | \$86,877 |
| Use of surplus | \$20,243 |
| Remaining available surplus | \$20,243 |
| **Minimum required employer contributions** | **\$66,634** |
| Going concern funded ratio | 116.5% |
| Going concern ratio > 125%? | N |
| **Maximum permissible contributions** | **\$86,877** |

### Examiner Report

Same as (b)
