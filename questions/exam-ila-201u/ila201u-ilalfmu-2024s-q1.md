---
id: "ila201u-ilalfmu-2024s-q1"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "GAAP"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/GAAP
  - Concepts/Reserve
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:58055c986012f2e3e2aaf3f30b41e1d58d28ff36a259b98a9640485aa545179e
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 21-22, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 31-33, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U curated questions workbook, tab S24 Q1(b),(c) Question; S24 Q1 Solution, sha256:5b600f92bb1da4f2a623efc84c206be71759bd5c7c4ca14529f68bd2afb304c4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-excel.xlsx"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2024s-q1.md
---

XYZ Life sells a variable annuity (VA) with a guaranteed minimum death benefit (GMDB) rider and uses the non-option approach to value the market risk benefit (MRB) on the GMDB rider.

You are given:

- Valuation date is the end of year 2
- Two scenarios are adequate for the calculation of the MRB
- The annuity is assumed to surrender after the 10th year
- Fees are collected at the beginning of each year
- Projected account values and minimum death benefit values are at the end of the year, and all death benefits are paid at the end of the year
- Within the year, mortality is assumed to occur before other decrements are considered
- Persistency shown includes the effect of all decrements
- Data is given in the tables in the Excel spreadsheet

**Mortality and Interest Assumptions**

| Year | At issue: Mortality Rate | Persistency | Risk-Free Rate | Own Credit | At the end of year 2: Mortality Rate | Persistency | Risk-Free Rate | Own Credit |
|---|---|---|---|---|---|---|---|---|
| 1 | 1.00% | 98.0% | 4.00% | 0.75% |  | 100.0% |  |  |
| 2 | 1.10% | 96.0% | 4.00% | 0.75% |  | 100.0% |  |  |
| 3 | 1.20% | 93.9% | 4.00% | 0.75% | 1.20% | 97.8% | 4.50% | 1.00% |
| 4 | 1.35% | 91.7% | 4.00% | 0.75% | 1.35% | 95.5% | 4.50% | 1.00% |
| 5 | 1.50% | 89.4% | 4.00% | 0.75% | 1.50% | 93.1% | 4.50% | 1.00% |
| 6 | 1.65% | 87.0% | 4.00% | 0.75% | 1.65% | 90.6% | 4.50% | 1.00% |
| 7 | 1.80% | 84.6% | 4.00% | 0.75% | 1.80% | 88.1% | 4.50% | 1.00% |
| 8 | 2.00% | 82.1% | 4.00% | 0.75% | 2.00% | 85.5% | 4.50% | 1.00% |
| 9 | 2.20% | 79.5% | 4.00% | 0.75% | 2.20% | 82.8% | 4.50% | 1.00% |
| 10 | 2.40% | 0.0% | 4.00% | 0.75% | 2.40% | 0.0% | 4.50% | 1.00% |

**Projection at-issue, without decrements**

| Year | Scenario 1: Account Value | Guaranteed Minimum Death Benefit | Fees Collected | Scenario 2: Account Value | Guaranteed Minimum Death Benefit | Fees Collected |
|---|---|---|---|---|---|---|
| 1 | 101,000 | 100,000 | 500 | 99,000 | 100,000 | 500 |
| 2 | 105,000 | 104,000 | 505 | 95,000 | 104,000 | 495 |
| 3 | 100,000 | 108,000 | 525 | 102,000 | 108,000 | 475 |
| 4 | 110,000 | 112,000 | 500 | 105,000 | 112,000 | 510 |
| 5 | 120,000 | 116,000 | 550 | 111,000 | 116,000 | 525 |
| 6 | 119,000 | 120,000 | 600 | 125,000 | 120,000 | 555 |
| 7 | 130,000 | 124,000 | 595 | 130,000 | 124,000 | 625 |
| 8 | 140,000 | 128,000 | 650 | 127,000 | 128,000 | 650 |
| 9 | 135,000 | 132,000 | 700 | 120,000 | 132,000 | 635 |
| 10 | 130,000 | 136,000 | 675 | 121,000 | 136,000 | 600 |

**Projection at the end of year 2 (with actual experience included), without decrements**

| Year | Scenario 1: Account Value | Guaranteed Minimum Death Benefit | Fees Collected | Scenario 2: Account Value | Guaranteed Minimum Death Benefit | Fees Collected |
|---|---|---|---|---|---|---|
| 1 | 95,000 | 100,000 | 500 | 95,000 | 100,000 | 500 |
| 2 | 100,000 | 104,000 | 475 | 100,000 | 104,000 | 475 |
| 3 | 101,000 | 108,000 | 500 | 99,000 | 108,000 | 500 |
| 4 | 105,000 | 112,000 | 505 | 95,000 | 112,000 | 495 |
| 5 | 100,000 | 116,000 | 525 | 102,000 | 116,000 | 475 |
| 6 | 110,000 | 120,000 | 500 | 105,000 | 120,000 | 510 |
| 7 | 120,000 | 124,000 | 550 | 111,000 | 124,000 | 525 |
| 8 | 119,000 | 128,000 | 600 | 125,000 | 128,000 | 555 |
| 9 | 130,000 | 132,000 | 595 | 130,000 | 132,000 | 625 |
| 10 | 140,000 | 136,000 | 650 | 127,000 | 136,000 | 650 |

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-excel.xlsx), tab *S24 Q1(b),(c) Question*.

## Part a (1 point)

Describe the test that XYZ Life needs to perform to determine the new VA product classification under US GAAP.

### Explanation

- Deferred annuities may be classified as either investment contracts or as universal life-type contracts. The key differentiator is the presence of significant mortality or morbidity risks.
- The determination of significance of mortality or morbidity risk shall be based on a comparison of the following amounts:
  - Excess payments. The present value of expected excess payments to be made under insurance benefit features—that is, insurance benefit amounts and related incremental claim adjustment expenses in excess of the account balances.
  - Revenue. The present value of all amounts expected to be assessed against the contract holder and the expected investment margin.
- Based on the applicable guidance, the insurer determines the significance of mortality or morbidity risk only on features and provisions exclusive of the option to annuitize.
- Typically, the insurer establishes an accounting policy where mortality or morbidity risk is determined to be significant if the ratio of excess payments to revenue, as defined above, exceeds a defined threshold.

### Examiner Report

This question tested the candidates' knowledge of U.S. GAAP valuation principles and methods, particularly around accounting classification of annuity contracts and the calculation of Market Risk Benefits (MRBs) that were introduced as part of the Long Duration Targeted Improvements (LDTI). Overall, candidates generally demonstrated an understanding of the concepts. It was more common for candidates to have challenges with part (a) than on parts (b) and (c).

Few candidates were able to demonstrate a full understanding of the product classification. A common error was focusing on the market risk component and describing the MRB, rather than the test for VA product classification and the insurance risks associated with it. The key concepts for candidates were describing how deferred annuities may be classified as either investment contracts or as universal life-type contracts and that the key differentiator between the two types was the presence of significant insurance risk. Candidates that performed well explained the determination ratio and threshold.

## Part b (5 points)

Calculate the GMDB Market Risk Benefit (MRB) liability at the valuation date. Show all work.

### Explanation

From the SOA's solutions workbook, tab *S24 Q1 Solution*:

**As of issue**

Discount rate including own credit risk (same at all dates) = 4.75%

Scenario 1:

| Year | Fees collected @ BOY | Death benefit paid @ EOY | Account value released at death | Excess benefit |
|---|---|---|---|---|
| 1 | 500.00 | 1,010.00 | 1,010.00 | 0.00 |
| 2 | 494.90 | 1,131.90 | 1,131.90 | 0.00 |
| 3 | 504.00 | 1,244.16 | 1,152.00 | 92.16 |
| 4 | 469.50 | 1,419.77 | 1,394.41 | 25.35 |
| 5 | 504.35 | 1,650.60 | 1,650.60 | 0.00 |
| 6 | 536.40 | 1,770.12 | 1,755.37 | 14.75 |
| 7 | 517.65 | 2,035.80 | 2,035.80 | 0.00 |
| 8 | 549.90 | 2,368.80 | 2,368.80 | 0.00 |
| 9 | 574.70 | 2,438.37 | 2,438.37 | 0.00 |
| 10 | 536.62 | 2,594.88 | 2,480.40 | 114.48 |

Scenario 2:

| Year | Fees collected @ BOY | Death benefit paid @ EOY | Account value released at death | Excess benefit |
|---|---|---|---|---|
| 1 | 500.00 | 1,000.00 | 990.00 | 10.00 |
| 2 | 485.10 | 1,121.12 | 1,024.10 | 97.02 |
| 3 | 456.00 | 1,244.16 | 1,175.04 | 69.12 |
| 4 | 478.89 | 1,419.77 | 1,331.03 | 88.74 |
| 5 | 481.43 | 1,595.58 | 1,526.81 | 68.78 |
| 6 | 496.17 | 1,843.88 | 1,843.88 | 0.00 |
| 7 | 543.75 | 2,035.80 | 2,035.80 | 0.00 |
| 8 | 549.90 | 2,165.76 | 2,148.84 | 16.92 |
| 9 | 521.34 | 2,384.18 | 2,167.44 | 216.74 |
| 10 | 477.00 | 2,594.88 | 2,308.68 | 286.20 |

| | Scenario 1 | Scenario 2 | Average |
|---|---|---|---|
| PV benefit | 184.38 | 620.70 | 402.54 |
| PV fee | 4,223.60 | 4,071.40 | 4,147.50 |

Attributed fee % = 402.54 / 4,147.50 = 9.7056%

**As of end of year 2**

Discount rate with updated own credit = 5.50%. Discount rate with original own credit = 5.25%.

Scenario 1:

| Year | Fees collected @ BOY | Death benefit paid @ EOY | Account value released at death | Excess benefit |
|---|---|---|---|---|
| 3 | 500.00 | 1,296.00 | 1,212.00 | 84.00 |
| 4 | 493.89 | 1,478.74 | 1,386.32 | 92.42 |
| 5 | 501.38 | 1,661.70 | 1,432.50 | 229.20 |
| 6 | 465.50 | 1,843.38 | 1,689.77 | 153.62 |
| 7 | 498.30 | 2,022.19 | 1,956.96 | 65.23 |
| 8 | 528.60 | 2,255.36 | 2,096.78 | 158.58 |
| 9 | 508.73 | 2,482.92 | 2,445.30 | 37.62 |
| 10 | 538.20 | 2,782.08 | 2,782.08 | 0.00 |

Scenario 2:

| Year | Fees collected @ BOY | Death benefit paid @ EOY | Account value released at death | Excess benefit |
|---|---|---|---|---|
| 3 | 500.00 | 1,296.00 | 1,188.00 | 108.00 |
| 4 | 484.11 | 1,478.74 | 1,254.29 | 224.45 |
| 5 | 453.62 | 1,661.70 | 1,461.15 | 200.55 |
| 6 | 474.81 | 1,843.38 | 1,612.96 | 230.42 |
| 7 | 475.65 | 2,022.19 | 1,810.19 | 212.00 |
| 8 | 488.95 | 2,255.36 | 2,202.50 | 52.86 |
| 9 | 534.38 | 2,482.92 | 2,445.30 | 37.62 |
| 10 | 538.20 | 2,702.59 | 2,523.74 | 178.85 |

| | Scenario 1 | Scenario 2 | Average |
|---|---|---|---|
| PV benefit, updated own credit | 672.63 | 1,003.77 | 838.20 |
| PV fee, updated own credit | 3,360.65 | 3,286.39 | 3,323.52 |
| PV benefit, locked-in own credit | 678.47 | 1,013.11 | 845.79 |
| PV fee, locked-in own credit | 3,386.88 | 3,312.18 | 3,349.53 |

MRB at the end of year 2 with updated own credit = 838.20 - 9.7056% x 3,323.52 = 515.63

### Examiner Report

Most candidates were able to demonstrate at least a partial understanding of this part of the question. Common mistakes include calculating a different survivorship than the given persistency (net of decrements), missing one or both of mortality and persistency for decremented excess benefit, not flooring excess benefits at zero, not discounting fees to the beginning of year, and not using the right discount rate in at issue and/or valuation date. Also, candidates often did not provide both calculations at issue to determine the attributed fee percentage and at the valuation date to determine the MRB.

## Part c (2 points)

Calculate the Accumulated Other Comprehensive Income (AOCI) at the valuation date. Show all work.

### Explanation

From the SOA's solutions workbook, tab *S24 Q1 Solution*:

| MRB at the end of year 2 | |
|---|---|
| With updated own credit (part b) | 515.63 |
| With locked-in own credit | 520.70 |
| AOCI | -5.07 |

### Examiner Report

In general, candidates did well on this part of the question in understanding that the AOCI was a comparison of MRB with respect to the change in own credit from issue to the valuation date. A common mistake was not using the right discount rate at valuation date keeping the risk-free portion the same but with at-issue own credit.
