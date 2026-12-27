---
id: "ila201u-ilalfmu-2023f-q6"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Commissioners Reserve Valuation Method"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Commissioners+Reserve+Valuation+Method
  - Concepts/Deferred+Annuity
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9d3a506d73388d9c410fb18cd8d15964a5551cffe6877515a20ab6576b8e5a1a
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 50-51, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 80-81, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U curated questions workbook, tab F23 Q6(b) Solution, sha256:5b600f92bb1da4f2a623efc84c206be71759bd5c7c4ca14529f68bd2afb304c4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-excel.xlsx"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2023f-q6.md
---

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-excel.xlsx), tab *F23 Q6(b)*.

## Part a (2 points)

Critique the following statements:

A. For a deferred annuity contract with the option to annuitize at the guarantee or current annuitization purchase rates, the basic CARVM reserve shall be no less than 80% of the amount used to purchase annuitization benefits at the time of valuation.

B. Structured settlements are not permitted to use substandard mortality when calculating statutory reserves.

C. A cash refund annuity would have a lower reserve at issue than an installment refund annuity.

### Explanation

A. This is false – the 80% needs to be upped to 93%

B. This is false – you can use substandard mortality for the valuation of settlement annuities.

C. This is false- installment refunds get more discounting than cash refund annuities resulting in a lower reserve

### Examiner Report

This question tested the candidates' understanding of U.S. Statutory valuation principles and methods.

Candidates generally did well on this part of the question.

## Part b (5 points)

You are given the following for a deferred annuity policy:

- Term: 10-year
- Contract is terminated after the initial term
- Guaranteed Interest Rate: 3%
- Issue date: July 1, 2020
- Valuation date: June 30, 2021
- Account value of 103,000 on June 30, 2021
- Policyholder will turn 46 on July 1, 2021
- Valuation interest rate is 3.25%
- All benefits are paid at the end of the period

| Year | Surrender Charge % |
|---|---|
| 1 | 9% |
| 2 | 8% |
| 3 | 7% |
| 4 | 6% |
| 5 | 5% |
| 6+ | 0% |

Calculate the CARVM reserve at the valuation date using the mortality table provided in Excel. Show all work.

The mortality table from the workbook:

| Attained age | Mortality (monthly) |
|---|---|
| 45 | 0.0009 |
| 46 | 0.0010 |
| 47 | 0.0012 |
| 48 | 0.0014 |
| 49 | 0.0016 |
| 50 | 0.0018 |
| 51 | 0.0020 |
| 52 | 0.0022 |
| 53 | 0.0024 |
| 54 | 0.0026 |
| 55 | 0.0028 |
| 56 | 0.0030 |
| 57 | 0.0032 |
| 58 | 0.0034 |
| 59 | 0.0036 |
| 60 | 0.0038 |

### Explanation

From the SOA's solutions workbook, tab *F23 Q6(b) Solution*:

| Date | Policy Year | Account Value | SC % | Cash Surrender Value | qx | tpx | Discount Rate | PV Death Benefit | PV Surrender Benefit | Integrated Benefit Stream |
|---|---|---|---|---|---|---|---|---|---|---|
| 2021-06-30 | 1 | 103,000 | 9% | 93,730 | 0 | 1 | 1 |  | 93,730 | 93,730 |
| 2022-06-30 | 2 | 106,090 | 8% | 97,603 | 0.0119 | 0.9881 | 0.9685 | 1,226 | 93,402 | 94,629 |
| 2023-06-30 | 3 | 109,273 | 7% | 101,624 | 0.0143 | 0.9739 | 0.9380 | 1,449 | 92,842 | 95,517 |
| 2024-06-30 | 4 | 112,551 | 6% | 105,798 | 0.0167 | 0.9577 | 0.9085 | 1,660 | 92,052 | 96,387 |
| 2025-06-30 | 5 | 115,927 | 5% | 110,131 | 0.0190 | 0.9395 | 0.8799 | 1,859 | 91,040 | 97,234 |
| 2026-06-30 | 6 | 119,405 | 0% | 119,405 | 0.0214 | 0.9194 | 0.8522 | 2,045 | 93,555 | 101,794 |
| 2027-06-30 | 7 | 122,987 | 0% | 122,987 | 0.0237 | 0.8976 | 0.8254 | 2,215 | 91,113 | 101,567 |
| 2028-06-30 | 8 | 126,677 | 0% | 126,677 | 0.0261 | 0.8741 | 0.7994 | 2,371 | 88,521 | 101,347 |
| 2029-06-30 | 9 | 130,477 | 0% | 130,477 | 0.0284 | 0.8493 | 0.7742 | 2,510 | 85,797 | 101,132 |
| 2030-06-30 | 10 | 134,392 | 0% | 134,392 | 0.0308 | 0.8232 | 0.7499 | 2,633 | 82,957 | 100,925 |

Reserve as of 6/30/2021: 101,794

### Examiner Report

Few candidates received full credit for this part of the question. Full credit was received if the calculation was done on an annual or monthly basis as long as the mortality was adjusted accordingly.
