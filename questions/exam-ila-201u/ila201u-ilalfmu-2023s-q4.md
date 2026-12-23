---
id: "ila201u-ilalfmu-2023s-q4"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "GAAP"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/GAAP
  - Concepts/Reserve
  - Concepts/Term+Life+Insurance
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fab1549052c8d1dcdfa426db26837c6eef6ec0e55d3884bbea0782bf18c372cd
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 63-65, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 97-99, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U curated questions workbook, tab S23 Q4 Solution, sha256:5b600f92bb1da4f2a623efc84c206be71759bd5c7c4ca14529f68bd2afb304c4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-excel.xlsx"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2023s-q4.md
---

IKC Life plans to start issuing 10-year term, universal life, and payout products.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-excel.xlsx), tab *S23 Q4(b) i_ii*.

## Part a (4 points)

Critique the following statements with regards to IKC's GAAP reserve calculation:

A. IKC expects the GAAP reserve for the traditional block of business to be 0 at issue, similar to the statutory reserve under CRVM.

B. Since the net premium ratio is required to be capped at 100%, IKC doesn't need to perform loss recognition and profit followed by loss testing for the life block of business.

C. IKC considered both the spot yield curve and effective yield curve as the discount rate for the term and payout business and expects the effective yield to be always less than all rates on the spot curve.

D. For the payout business, the claim-related expense assumptions will be locked in since IKC expects the expense is less volatile. For the life block, IKC decides to update the expense assumption annually, the same frequency as other assumptions, e.g., mortality and lapse.

### Explanation

A. If the net premium ratio ("NPR") is less than 100%, the GAAP reserve at inception will be 0. If the NPR is over 100%, GAAP reserve at inception will not be 0, and equal to the excess of the present value of benefits and applicable expenses over the present value of gross premiums.

The time 0 CRVM reserve is 0, and the comment is correct.

B. Loss recognition and profits-followed-by-losses testing are not applicable for Term and non-par whole life. For universal life-type contracts and participating whole life contracts, both loss recognition and profits-followed-by-losses testing is required.

C. With premiums payable over multiple years and a normally (upward) sloped yield curve, it is possible for the effective yield to exceed even the long-term spot rates. This is because the negative cash outflows in the early years are discounted at a lower rate than the positive cash outflows in the later years, creating a leveraging effect when calculating the effective yield.

D. Lock or not lock expense assumption should be the company-wide decision. Should not vary by line of business.

### Examiner Report

This question tested the candidates' understanding of U.S. GAAP principles and methods.

Most candidates received partial credit for this part of the question. Statement B required an understanding of a requirement of both loss recognition and profits-followed-by-losses testing for universal life-type contract at the given situation.

## Part b (6 points)

For the 10-year level premium level death benefit term product, you are given:

- All policies are issued on 1/1/2022
- No lapses
- No cash value
- Initial face amount = 1,000,000
- Initial premium = 10,000
- No claim-related expenses

| Year | Spot rates as of 1/1/2022 | Spot rates as of 1//1/2023 | Mortality as of 1/1/2022 |
|---|---|---|---|
| 1 | 3% | | 0.10% |
| 2 | 3.20% | 3% | 1.00% |
| 3 | 3.30% | 3.20% | 1.2% |
| 4 | 3.40% | 3.40% | 1.32% |
| 5 | 3.50% | 3.60% | 1.45% |
| 6 | 3.60% | 3.80% | 1.60% |
| 7 | 3.70% | 4.00% | 1.76% |
| 8 | 3.80% | 4.20% | 1.93% |
| 9 | 3.90% | 4.40% | 2.13% |
| 10 | 4.00% | 4.60% | 2.34% |

Calculate the following as of 1/1/2023:

(i) GAAP reserve

(ii) Accumulated Other Comprehensive Income

Show all work.

### Explanation

Calculate in the spreadsheet in order:

- Locked in discount rate at time 0: (1+ locked in spot rate)^(-t).
- Locked in discount rate as of 1/1/2023: (1+locked-in spot rate)^(-(t-1)) - assuming the same t as in row 25.
- Current discount rate as of 1/1/2023: (1+current spot rate)^(-(t-1)) - assuming the same t as in row 25.
- px = prior period px \*(1-qx).
- projected face amount = initial face amount \* px.
- Premium = face amount \* premium per unit.
- Death benefit = end of prior period face amount \* qx.
- PV premium for NPR calculation.
- PV death benefit for NPR calculation.
- net premium ratio = min (1, pv death benefit/pv premium).
- Locked in PV premium and PV death benefit.
- Current PV premium and PV death benefit.
- Locked in and current GAAP reserve.
- AOCI.

More details are provided in the spreadsheet.

From the SOA's solutions workbook, tab *S23 Q4 Solution*:

| Duration | Locked-in discount at time 0 | Locked-in discount as of 1/1/2023 | Current discount as of 1/1/2023 | tpx | Face amount, end of period | Premium | Death benefit, end of period |
|---|---|---|---|---|---|---|---|
| 0 | 1.000000 |  |  | 1.00000 | 1,000,000 |  |  |
| 1 | 0.970874 | 1.000000 | 1.000000 | 0.99900 | 999,000 | 10,000.00 | 1,000.00 |
| 2 | 0.938946 | 0.968992 | 0.970874 | 0.98901 | 989,010 | 9,990.00 | 9,990.00 |
| 3 | 0.907192 | 0.937129 | 0.938946 | 0.97714 | 977,142 | 9,890.10 | 11,868.12 |
| 4 | 0.874818 | 0.904562 | 0.904562 | 0.96424 | 964,244 | 9,771.42 | 12,898.27 |
| 5 | 0.841973 | 0.871442 | 0.868082 | 0.95026 | 950,262 | 9,642.44 | 13,981.53 |
| 6 | 0.808801 | 0.837917 | 0.829876 | 0.93506 | 935,058 | 9,502.62 | 15,204.19 |
| 7 | 0.775441 | 0.804132 | 0.790315 | 0.91860 | 918,601 | 9,350.58 | 16,457.02 |
| 8 | 0.742030 | 0.770227 | 0.749766 | 0.90087 | 900,872 | 9,186.01 | 17,729.00 |
| 9 | 0.708696 | 0.736335 | 0.708592 | 0.88168 | 881,683 | 9,008.72 | 19,188.57 |
| 10 | 0.675564 | 0.702587 | 0.667137 | 0.86105 |  | 8,816.83 | 20,631.39 |

|  | Locked-in, time 0 | Locked-in, 1/1/2023 | Current, 1/1/2023 |
|---|---|---|---|
| PV premium | 81,905.33 | 74,386.36 | 73,759.74 |
| PV death benefit | 109,924.06 | 112,906.96 | 110,924.20 |
| Net premium ratio (capped at 1) | 1 |  |  |
| GAAP reserve |  | 38,520.61 | 37,164.46 |

(i) GAAP reserve: 37,164.46

(ii) AOCI = 38,520.61 – 37,164.46 = 1,356.14

### Examiner Report

Candidates generally did well on the time 0 NPR calculation. The most common errors were anything to do with calculating the locked in 1/1/2023 reserve: not realizing the need to re-calculate the reserve with 1/1/2023 rates; or shifting the mortality and survivorship when it was not required.
