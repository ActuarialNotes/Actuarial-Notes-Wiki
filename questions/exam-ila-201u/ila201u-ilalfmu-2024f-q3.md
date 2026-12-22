---
id: "ila201u-ilalfmu-2024f-q3"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Commissioners Reserve Valuation Method"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: medium
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Commissioners+Reserve+Valuation+Method
  - Concepts/Deferred+Annuity
points: 8
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:9b9da6266620fe3380b91e66f37fb0207e695490a944229c6ccc191a920cfdc7
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2024f-q3.md
---

## Part a (4 points)

Critique each of the following statements for a fixed rate deferred annuity under CARVM:

A. Integrated benefit streams can only end in annuitization and full withdrawal.

B. Elective benefits should only assume 0% or 100% incidence rates.

C. The same valuation interest rate should be used for elective and non-elective benefits.

D. Regardless of either an issue year basis or a change-in-fund basis, the valuation interest rates will remain constant throughout the life of the contract.

### Explanation

A. False. Integrated benefit streams can end in full withdrawal, annuitization, and other elective benefits.

B. False. Elective benefits should assume all possible instance rates between 0% and 100% to determine greatest present value. However, AG XXXIII notes that the greatest present value typically occurs assuming an incidence rate of either 0% or 100%. Due to this and practical considerations, companies often only test at 0% and 100%.

C. False. Valuation rate for elective and non-elective benefits may (and are likely to) differ. Integrated benefit streams are required to be split into an elective portion and a non-elective portion in order to discount the benefit payments at the appropriate interest rate.

D. False. if using issue year basis, the interest rate is determined at issue of the contract and remains constant for life of contract. If using change in fund basis, the future benefits are discounted using different interest rates depending upon when the increase in the fund value occurred which generated the specific benefits.

### Examiner Report

The question tested the candidates' understanding of CARVM (Commissioners' Annuity Reserve Valuation Method) in the context of valuing fixed-rate deferred annuities.

Candidates generally did not do well on this part of the question. Many candidates incorrectly stated that the integrated benefit streams could include death benefits, which do not qualify as an elective benefit, other than withdrawal or annuitization. Additionally, several candidates incorrectly mentioned that dynamic valuation interest rates are used for the issue year basis.

## Part b (4 points)

Calculate the CARVM reserve at issue for a fixed rate deferred annuity with the following assumptions:

| Single premium | 100,000 |
|---|---|
| Current credited interest rate (all years) | 8% |
| Guaranteed credited interest rate (years 1-4) | 6% |
| Guaranteed credited interest rate (years 5+) | 3% |
| Valuation interest rate | 4.5% |

Surrender Charge:

| Year | % of Account Value |
|---|---|
| 1 | 7 |
| 2 | 6 |
| 3 | 5 |
| 4 | 4 |
| 5 | 3 |
| 6 | 2 |
| 7 | 1 |
| 8 | 0 |

There are no deaths, partial withdrawals, or annuitizations.

### Explanation

From the SOA's solutions workbook, tab *F24 Q3(b) Solution*:

Solution for  3(b)

| Premium | 100,000 |  |
|---|---|---|
| Current Credited interest rate (all years) | 8% | => not used |
| Guranteed Credited interest rate (years 1-4) | 6% |  |
| Guranteed Credited interest rate (years 5+) | 3% |  |

| Surrender Penalty: |  |
|---|---|
| First year | 7.00% |
| Second Year | 6.00% |
| Third Year | 5.00% |
| Fourth Year | 4.00% |
| Fifth Year | 3.00% |
| Sixth Year | 2.00% |
| Seventh Year | 1.00% |
| Eighth Year | 0.00% |

Statutory Interest Rate: 4.50%

Step 1 Determine Cash Surrender Value using Guaranteed Credited Rates and Surrender Charge Penalty

| Projection Year |  |
|---|---|
| 1 | 98,580 |
| 2 | 105,618 |
| 3 | 113,147 |
| 4 | 121,198 |
| 5 | 126,134 |
| 6 | 131,257 |
| 7 | 136,575 |
| 8 | 142,093 |

Step 2 Discount the Cash Surrender Value using the 4.5% statutory interest rate back ot the valuation date that will be assumed to be the issue date

|  | Present Value @ 4.5% |
|---|---|
| Contract Year |  |
| 1 | 94,334.93 |
| 2 | 96,717.93 |
| 3 | 99,149.91 |
| 4 | 101,631.78 |
| 5 | 101,216.42 |
| 6 | 100,792.04 |
| 7 | 100,358.99 |
| 8 | 99,917.61 |

Step 3: Take the maximum of the Present Value of Guaranteed CSV

101,631.78

### Examiner Report

Candidates generally performed well on this part of the question. A common mistake was using the current crediting rate of 8% for the projected CSV. Another common mistake was selecting the maximum of the guaranteed AV or the current AV.
