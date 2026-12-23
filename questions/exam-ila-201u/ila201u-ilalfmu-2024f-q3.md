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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1ae55eaf6c66a3ad23428d5414ffc07a46afeda28f341030737ad493eafbe6a7
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 13-14, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 19-21, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U curated questions workbook, tab F24 Q3(b) Question; F24 Q3(b) Solution, sha256:5b600f92bb1da4f2a623efc84c206be71759bd5c7c4ca14529f68bd2afb304c4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-excel.xlsx"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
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

| Projection Year | Cash Surrender Value |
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

| Contract Year | Present Value @ 4.5% |
|---|---|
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
