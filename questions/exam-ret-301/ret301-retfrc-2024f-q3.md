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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b28fd670141db3f739242a1ecf110d17ae6d1e7a211adacfdf3c9e6fbabe2141
  sources: []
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

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx), tab *FRC-Fall24-Q3Ans*.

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

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx), tab *FRC-Fall24-Q3Ans*.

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

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx), tab *FRC-Fall24-Q3Ans*.

### Examiner Report

Many candidates performed relatively well on this part. Common errors include:

- Candidates did not calculate the roll forward of non-indexed liabilities for the PfAD calculation.
- The blended discount rate for wind-up liability calculations was not calculated properly or many candidates did not calculate the blended rate.
- Some candidates did not factor in the incremental cost in the wind-up liability roll forward calculation.

## Part e (3 points)

Calculate the minimum required and maximum permissible employer contributions for 2025 assuming you are not filing a complete actuarial valuation as at December 31, 2024.

### Explanation

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx), tab *FRC-Fall24-Q3Ans*.

### Examiner Report

Same as (b)
