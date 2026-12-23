---
id: "gh201u-ghfv-2022s-q1"
exam: "Exam GH-201U"
originally_exam: "Exam GHFV"
topic: "Completion Factor Method"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Completion+Factor+Method
  - Concepts/Data+Quality
  - Concepts/Claim+Reserve
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e15126b9a0a55ea5858d31085254bc2a7d6c96f2af61e9cbc81392e123ecd98a
  sources:
    - "Exam GH 201-U curated past exam questions, p. 20, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 23-25, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
    - "Exam GH 201-U curated past exam workbook, tab LO1 Q8, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
    - "SOA GH FVU Spring 2022 solutions, Q1, pp. 1-3, sha256:c0a5313ac4e2c40f6171c01e6cf2b122b6d6a4134a861f36dc57d61b98edb631 — https://www.soa.org/globalassets/assets/files/edu/2022/spring/solutions/edu-2022-spring-solutions-ghfvu.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghfv-2022s-q1.md
---

You are the consulting valuation actuary for Randolph Health Insurance (RHI).

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx), tab *LO1 Q8*.

## Part a (1 point)

Describe the considerations regarding the quality of data to be used for reserving according to Actuarial Standard of Practice No. 23.

### Explanation

From the SOA's own Spring 2022 solutions:

- Actuaries should use data that is appropriate to the work being performed.
- The data should be reviewed for general reasonableness and consistency, but the review does not need to be an audit.
- The actuary should disclose any reliance on others who reviewed the data.
- For claims reserves, the review and documentation should address the reconciliation of paid claims against the general ledger. Proper reserve estimates should include some attempt to account for all paid claims related to a line of business.

### Examiner Report

To receive full credit, candidates needed to make at least one statement describing data quality related to reserving. Credit was awarded for descriptions not identified in the list below. Most candidates described several considerations relating generally to data quality but nothing specific to reserving, and therefore only received partial credit. No credit was given for responses that only listed key terms.

## Part b (1 point)

Describe the considerations when setting initial lag factors for the age-to-age development method.

### Explanation

- In a simple model, pick the duration at which all claims are expected to be complete and set at 1.000 (fully complete). Divide age-to-age development backward to get completion factors.
- It is possible to set the last lag factor to something less than 1.000 if residual claims may still develop.
- Consider whether completion factors can be set greater than 1.000. This means that we expect to have a negative liability, and the expected runout will be recoveries.
- The test for setting completion factors greater than 1.000 is twofold:
  - Consider whether the pattern is consistent historically.
  - Consider whether there are any changes in business practices or provider contracts to suggest the pattern will continue going forward

### Examiner Report

Candidates did not perform well on this question. Many candidates listed general considerations for using the development method, and not specifically for setting the initial lag factor. Some candidates received partial credit for generally describing the twofold test

## Part c (6 points)

In the Excel file, you are provided with RHI's cumulative paid claims by incurred month from January 2019 through December 2021 and member count for each month.

The CEO has asked you to provide an IBNR estimate as of 12/31/2021 with the following information and assumptions:

- Use the smoothed age-to-age factors by applying the averaging technique using the most recent six months of claims data and assuming all claims complete after 12 months
- Use the projection method to replace the incurred claim estimates for months where the completion factors are less than 30%
- Trend rate is 10% per annum.
- Use the January 2019-December 2020 experience period to develop the PMPMs.

Calculate the IBNR estimate as of 12/31/2021. Show your work.

### Explanation

To calculate the IBNR, candidates had to perform the following steps:

- Step 1: Calculate the age-to-age development factors by dividing the adjacent cells in the claims triangle.

| | Month Lag | | | | | | | | | | | | |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Incurred Month | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| June-20 | 23.51 | 1.46 | 1.05 | 1.02 | 1.01 | 1.01 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 |
| July-20 | 30.27 | 1.29 | 1.08 | 1.08 | 1.02 | 1.01 | 1.00 | 1.00 | 1.01 | 1.00 | 1.00 | 1.00 | 1.00 |
| August-20 | 9.28 | 1.40 | 1.06 | 1.03 | 1.01 | 1.01 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 |
| September-20 | 47.12 | 1.13 | 1.04 | 1.02 | 1.01 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 |
| October-20 | 5.75 | 1.44 | 1.12 | 1.03 | 1.01 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 |
| November-20 | 22.29 | 1.30 | 1.03 | 1.01 | 1.01 | 1.01 | 1.01 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 |
| December-20 | 14.91 | 1.21 | 1.04 | 1.05 | 1.01 | 1.04 | 1.00 | 1.00 | 1.01 | 1.01 | 1.00 | 1.00 | |
| January-21 | 10.90 | 1.50 | 1.07 | 1.05 | 1.03 | 1.00 | 1.01 | 1.01 | 1.01 | 1.00 | 1.00 | | |
| February-21 | 15.82 | 1.57 | 1.09 | 1.02 | 1.02 | 1.00 | 1.01 | 1.00 | 1.00 | 1.00 | | | |
| March-21 | 9.23 | 1.48 | 1.03 | 1.01 | 1.03 | 1.01 | 1.00 | 1.00 | 1.00 | | | | |
| April-21 | 20.73 | 1.28 | 1.03 | 1.06 | 1.01 | 1.00 | 1.01 | 1.00 | | | | | |
| May-21 | 17.03 | 1.20 | 1.07 | 1.02 | 1.01 | 1.01 | 1.00 | | | | | | |
| June-21 | 16.51 | 1.59 | 1.03 | 1.01 | 1.00 | 1.00 | | | | | | | |
| July-21 | 23.11 | 1.25 | 1.11 | 1.02 | 1.01 | | | | | | | | |
| August-21 | 14.52 | 1.37 | 1.04 | 1.08 | | | | | | | | | |
| September-21 | 11.23 | 1.14 | 1.07 | | | | | | | | | | |
| October-21 | 4.83 | 1.69 | | | | | | | | | | | |
| November-21 | 21.94 | | | | | | | | | | | | |
| December-21 | | | | | | | | | | | | | |

- Step 2: Calculate the smoothed age-to-age factors by averaging the most recent 6 months of data.
- Step 3: Calculate the completion factors (CF). Since the problem states that all claims are complete after 12 months, set the CF for lag month 12 at 1.00. Then calculate the lag month 11 CF by dividing the lag month 12 CF by month 11 lag factor.
- Step 4: Identify months with &lt;30% completion, which need to use the projection method to estimate reserves.

| Lag Month | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Lag Factor (6 Mo Avg) | 15.356 | 1.374 | 1.057 | 1.031 | 1.014 | 1.005 | 1.005 | 1.003 | 1.002 | 1.003 | 1.001 | 1.001 | 1.000 |
| Completion Factor | 4.2% | 64.5% | 88.7% | 93.8% | 96.7% | 98.1% | 98.6% | 99.1% | 99.4% | 99.6% | 99.9% | 99.9% | 100.0% |
| Projection Method Required? | Yes | No | No | No | No | No | No | No | No | No | No | No | No |

- Step 5: Calculate the trended PMPM to use for the projection method. Start by using 1/2019-12/2020 experience to calculate a PMPM. Then trend the PMPM for 23.5 months (trending mid-point of experience period to mid-point of reserve estimate month; i.e., 1/1/2020 to 12/15/2021).

| 2019-2020 Claims | \$42,872,648 |
|---|---|
| 2019-2020 Members | 276,327 |
| PMPM | \$155.15 |
| Trend at 10% for 23.5 months | |
| **Trended PMPM** | **\$186.99** |

- Step 6: Calculate reserves using the appropriate method for each month.
  - For months that are at least 30% complete, divide the claims paid to date by the completion factor to determine the incurred claims.
  - For months that are less than 30% complete, multiply the trended PMPM by the membership to determine the incurred claims.
  - Subtract the claims paid to date from the incurred claims to determine the IBNR.

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201u-ghfv-2022s-q1-1.png)

### Examiner Report

For the months using the development method, most candidates received partial credit for setting up the reserve calculation correctly even if they did not calculate the smoothed six-month average lag factor or completion factors correctly. A common mistake was to use an earlier time period to calculate the six-month average factors, instead of the most recent months, or to set lag 11 at 1.0 instead of lag 12 when determining the completion factor.

For the month using the projection method, few candidates received full credit because most did not trend the PMPM correctly. Several candidates did not use the correct experience period to determine the PMPM or used the sum of the entire triangle instead of the ultimate value. However, most candidates received at least partial credit for calculating a PMPM and applying it correctly in the reserve calculation.

Candidates also received points for appropriately identifying which months should use the projection method instead of the development method based on their completion factors, even if those factors were not correct
