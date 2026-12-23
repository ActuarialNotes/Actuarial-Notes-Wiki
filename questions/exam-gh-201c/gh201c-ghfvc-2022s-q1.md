---
id: "gh201c-ghfvc-2022s-q1"
exam: "Exam GH-201C"
originally_exam: "Exam GHFVC"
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
  content_hash: sha256:36b2a5c129cee7e0c9cd92edab04bb9e3dc35f21ac074de5065eb437a0604fdb
  sources:
    - "SOA Exam GH 201-C curated past questions, GH FVC, Spring 2022, Q1, p. 21, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH FVC, Spring 2022, Q1, pp. 28-31, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tabs GH FVC Spring 22 #1, GH FVC Spring 22 #1 Data, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghfvc-2022s-q1.md
---

You are the consulting valuation actuary for Randolph Health Insurance (RHI).

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH FVC Spring 22 #1*, *GH FVC Spring 22 #1 Data*.

## Part a (1 point)

Describe the considerations regarding the quality of data to be used for reserving according to Actuarial Standard of Practice No. 23.

### Explanation

- Actuaries should use data that is appropriate to the work being performed.
- The data should be reviewed for general reasonableness and consistency, but the review does not need to be an audit.
- The actuary should disclose any reliance on others who reviewed the data.
- For claims reserves, the review and documentation should address the reconciliation of paid claims against the general ledger. Proper reserve estimates should include some attempt to account for all paid claims related to a line of business.

### Examiner Report

Commentary listed underneath question component.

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

Candidates did not perform well on this question. Many candidates listed general considerations for using the development method, and not specifically for setting the initial lag factor. Some candidates received partial credit for generally describing the twofold test.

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

Trend at 10% for 23.5 months

**Trended PMPM \$186.99**

- Step 6: Calculate reserves using the appropriate method for each month.
  - For months that are at least 30% complete, divide the claims paid to date by the completion factor to determine the incurred claims.
  - For months that are less than 30% complete, multiply the trended PMPM by the membership to determine the incurred claims.
  - Subtract the claims paid to date from the incurred claims to determine the IBNR.

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201c-ghfvc-2022s-q1-1.png)

### Examiner Report

For the months using the development method, most candidates received partial credit for setting up the reserve calculation correctly even if they did not calculate the smoothed six-month average lag factor or completion factors correctly. A common mistake was to use an earlier time period to calculate the six-month average factors, instead of the most recent months, or to set lag 11 at 1.0 instead of lag 12 when determining the completion factor.

For the month using the projection method, few candidates received full credit because most did not trend the PMPM correctly. Several candidates did not use the correct experience period to determine the PMPM or used the sum of the entire triangle instead of the ultimate value. However, most candidates received at least partial credit for calculating a PMPM and applying it correctly in the reserve calculation.

Candidates also received points for appropriately identifying which months should use the projection method instead of the development method based on their completion factors, even if those factors were not correct.
