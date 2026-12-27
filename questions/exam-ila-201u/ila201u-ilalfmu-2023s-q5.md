---
id: "ila201u-ilalfmu-2023s-q5"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Commissioners Reserve Valuation Method"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Commissioners+Reserve+Valuation+Method
  - Concepts/Deferred+Annuity
  - Concepts/Nonforfeiture+Benefit
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fe96e696aa3fbea4eb5a3da13229fcfae452b48faa359a825c44df396758ca83
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 66-68, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 100-102, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U curated questions workbook, tab S23 Q5 Solution, sha256:5b600f92bb1da4f2a623efc84c206be71759bd5c7c4ca14529f68bd2afb304c4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-excel.xlsx"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2023s-q5.md
---

## Part a (5 points)

You are given the following for a fixed deferred annuity contract:

| Item | Value |
|---|---|
| Issue date | 6/30/2018 |
| Valuation date | 6/30/2020 |
| Issue age | 50 |
| Gender | Male |
| Guaranteed interest credited rate | 2.5% |
| Fund value on valuation date | 115,000 |
| Valuation interest rate for death benefits | 5.0% |
| Valuation interest rate for withdrawal benefits | 4.0% |
| Death benefit | Fund value (paid at end of contract year) |

Valuation mortality:

| Age | 2012 IAM Male Age Nearest Birthday (1000qx) | Projection Scale G2 Male, Age Nearest Birthday |
|---|---|---|
| 50 | 2.285 | 1.0% |
| 51 | 2.557 | 1.1% |
| 52 | 2.828 | 1.1% |
| 53 | 3.088 | 1.2% |
| 54 | 3.345 | 1.2% |
| 55 | 3.616 | 1.3% |
| 56 | 3.922 | 1.3% |
| 57 | 4.272 | 1.4% |
| 58 | 4.681 | 1.4% |
| 59 | 5.146 | 1.5% |

Full surrender during the guarantee period is allowed, but incurs a surrender charge according to the following surrender charge schedule:

| Year | Surrender Charge % |
|---|---|
| 1 | 5% |
| 2 | 4% |
| 3 | 3% |
| 4 | 2% |
| 5 | 1% |
| 6 | 0% |
| 7 | 0% |

Calculate the present value of the integrated benefit stream with no partial withdrawals that ends in a full withdrawal at the end of the fifth contract year as of the valuation date.

### Explanation

From the SOA's solutions workbook, tab *S23 Q5 Solution*:

| Contract Year | Date | Fund Value | Cash Surrender Value | Mortality Rate (t-1) | BOY Survival Rate | Death Benefit (non-elective) | Full Withdrawal Benefit (elective) | Death Benefit Discount Factor | Withdrawal Benefit Discount Factor | Discounted Death Benefit | Discounted Full Withdrawal Benefit |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 2020-06-30 | \$115,000.00 | \$110,400.00 |  | 100.000% |  |  | 1.0000 | 1.0000 |  |  |
| 3 | 2021-06-30 | \$117,875.00 | \$114,338.75 | 0.259% | 99.741% | \$305.12 |  | 0.9524 | 0.9615 | \$290.59 |  |
| 4 | 2022-06-30 | \$120,821.87 | \$118,405.44 | 0.277% | 99.465% | \$333.82 |  | 0.9070 | 0.9246 | \$302.78 |  |
| 5 | 2023-06-30 | \$123,842.42 | \$122,604.00 | 0.296% | 99.170% | \$365.18 | \$121,586.37 | 0.8638 | 0.8890 | \$315.45 | \$108,089.84 |
| Total |  |  |  |  |  |  |  |  |  | \$908.83 | \$108,089.84 |

Final answer: \$908.83 + \$108,089.84 = \$108,998.67

### Examiner Report

This question tested the candidates' knowledge of US Statutory valuation principles.

Candidates generally did well on this part of the questions. Key components of successful calculations were the projected fund values, cash surrender values, mortality rates, death benefits, withdrawal benefits, discounted benefits, and the sum of both the death benefits and withdrawal benefits as the integrated benefit stream.

Some areas where candidates struggled were:

- Timing of the calculations (e.g., 5 years from the valuation date versus 5 years from the contract inception date)
- Application of mortality improvement (either did not reflect it or had the wrong number of years)
- Properly reflecting the impact of persistency (tpx).

## Part b (5 points)

Critique the following statements.

A. If the contract holder dies during the accumulation phase of a deferred annuity, the standard non-forfeiture law requires that the contract must pay the full fund value, waiving surrender charges.

B. The appointed actuary must certify quarterly that the insurer complies with the "Hedged as Required" criteria for any CARVM reserves calculated for an indexed deferred annuity product.

C. If an annuity contract contains a two-tiered interest credit feature, the CARVM reserve should be calculated with all benefits calculated based on the higher rate tier as that will result in the greater present value.

D. An elective partial withdrawal benefit has a historical utilization rate of 5%. Therefore, it is reasonable to use the 5% for the CARVM calculation.

E. When determining the valuation interest rates for different benefits on the same contract, the "plan type" is the only parameter that could cause the benefits to have different valuation interest rates.

### Explanation

A: False, contract must pay a benefit equal to or greater than the minimum nonforfeiture value, which may be less.

B: False, this is only true if the reserves are calculated using the Type 1 EDIM method. Type 2 methods do not have this same requirement.

C: False, The funds for the two tiers should each be calculated separately, and each benefit stream should be based on the specific fund that applies to that benefit.

D: False, all possible utilization rates should be considered. It may be possible to show that the utilization rate should be either 0% or 100% can be shown to calculate the greatest present value.

E: False, the interest guarantee period should also be determined at the benefit level.

### Examiner Report

In general, candidates did well on this part of the question. Successful candidates did more than just state whether the statement was true/false, correct/incorrect, etc., and provided rationale for their decision.
