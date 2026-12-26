---
id: "cp321-ghfva-2021f-q1"
exam: "Exam CP-321"
originally_exam: "Exam GHFVA"
topic: "Policy Value"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Policy+Value
  - Concepts/Reserve
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c6208d08551c50f2b46ef0dea89592225700a9276353b80153d58a554c3b42e7
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 92-92, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 143-144, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
    - "SOA, Course CP 321 curated questions workbook, tabs LO3 Q15 and LO3 A15, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghfva-2021f-q1.md
---

You are the actuary for an individual insurance company.

## Part a (1 point)

Identify and explain the four major categories of reserves.

### Explanation

Major categories of reserves:

1. Premium reserves – amounts set aside in financial statements to reflect premiums that have that have either (1) been received by the valuation date, but provide for insurance coverage after the valuation date, or (2) not yet been received on the valuation date, but which relate to coverage that was provided prior to the valuation date.

2. Claim reserves – amounts set aside to cover future payments for claims which have been incurred under the contract, but which have not yet been paid.

3. Policy reserves – amounts of money set aside to account for current funding of costs over the future lifetime of the policies. Account for any long term differences between the slope of the revenue and benefit streams. At times referred to as "contract reserves", "additional reserves", and "active life reserves".

4. Gross premium reserves / Premium deficiency reserves – used when the future revenue streams plus current reserves and liabilities for a given block are not sufficient to cover future costs; thus the company needs to set aside money to cover the shortfall.

### Examiner Report

Some candidates were able to recall all four. A small portion of the candidates confused categories of reserves with the different types of statements (statutory, GAAP, tax and embedded value based). Credit may be awarded for reasonable alternative answers.

## Part b (2 points)

You have been asked to review the pricing for individual policies sold on 1/1/21. There were 120 individual policies sold on 1/1/2021 on an issue age basis with the following characteristics:

- Premiums are paid annually at the beginning of the year.
- Claims are paid out at the end of the year.
- Lapses occur at the midpoint of each year.
- Claims in year 1 start at \$1,500 and increase annually at 8% thereafter.
- Each year there is an 80% chance that each person will persist except there is a 0% chance each person will persist to Year 5.
- Interest is 2.0% annually.

Calculate the total net level annual premium for the block. Show your work.

### Explanation

| End of year | Claims | Persistency | Discount | PV of claims | Premiums paid at the start of the next year |
|---|---|---|---|---|---|
| 0 | | 1.000 | 1.000 | | P |
| 1 | \$1,500.00 | 0.800 | 0.980 | \$1,176.47 | P |
| 2 | \$1,620.00 | 0.640 | 0.961 | \$996.54 | P |
| 3 | \$1,749.60 | 0.512 | 0.942 | \$844.13 | P |
| 4 | \$1,889.57 | 0.410 | 0.924 | \$715.03 |  |

- PV of claims = \$3,732.16
- PV of premiums = P × sumproduct of persistency and discount over years 0 to 3 = 2.88 P
- P = \$3,732.16 / 2.8819 = \$1,295.02 per policy

Total net level annual premium for the block = \$1,295.02 × 120 = **\$155,402.66**

The SOA's full working is in its [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO3 A15*.

### Examiner Report

Candidates can receive partial credit for this question. Most candidates can calculate persistency, discount rates and present value of claims correctly. Some candidates forgot to multiply the correct net level premium per policy by 120.

## Part c (2 points)

Calculate the total policy reserves for the block at the end of year 2 per policy still in force in year 2. Show your work.

### Explanation

| End of year | Premium | Claims | Persistency from year 2 | Discount to year 2 |
|---|---|---|---|---|
| 2 | \$1,295.02 | | 1.000 | 1.000 |
| 3 | \$1,295.02 | \$1,749.60 | 0.800 | 0.980 |
| 4 | | \$1,889.57 | 0.640 | 0.961 |

- PV of claims = \$2,534.60
- PV of premiums = \$2,310.73
- Reserve per policy still in force = \$2,534.60 - \$2,310.73 = **\$223.87**

Total for the block = \$223.87 × 120 = **\$26,864.83**. The SOA's workbook also gives the total on the 76.8 policies in force at the end of year 2, \$17,193.49.

The SOA's full working is in its [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO3 A15*.

### Examiner Report

Candidates can receive partial credit for this question. No credit was deducted if candidates did the calculation correctly using an incorrect answer from part b. Some candidates forgot to multiply the correct net level premium per policy by the number of policies. Multiplying by 120 policies or by the number of policies in force at year 2 were both acceptable for calculating the total policy reserve.
