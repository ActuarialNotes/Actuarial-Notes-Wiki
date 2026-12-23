---
id: "ila201u-ilalfmu-2023f-q2"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "GAAP"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/GAAP
  - Concepts/Reserve
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:94a63581e8e5b70062ee2d4204767c51c8b632614d30570f6768bb725fbc42c1
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 43-44, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 68-71, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2023f-q2.md
---

MSF Life sells a fixed indexed annuity without a fixed account and without any optional riders.

## Part a (1 point)

You are given:

| IR: Index return | 7% |
|---|---|
| PR: Participation rate | 110% |
| SR: Index spread | 2% |
| CR: Cap rate | 6% |
| FR: Floor rate | 1% |

Calculate the index credit for this crediting period.

### Explanation

Step 1: Multiply PR \* IR = 110% \* 7% = 7.7%

Step 2: Subtract SR = 7.7% - 2 % = 5.7%

Step 3: Cap at CR = Min (5.7%, 6.0%) = 5.7%

Step 4: Floor at FR = Max (5.7%, 1.0%) = 5.7%

Steps 3 and 4 can be in reverse order and still results in the correct answer.

### Examiner Report

This question tested the candidates' knowledge the index credit and GAAP reserve for fixed indexed annuity policies.

Candidates generally did well on this part of the questions and were able to calculate the index credit correctly.

## Part b (5 points)

You are given:

| Option budget | 3.0% |
|---|---|
| Guaranteed interest rate | 0.5% |
| Risk-free interest rate | 2.0% |
| Discount rate | 3.5% |

| Year | Index AV | Guaranteed Value | Mortality | Lapse | Persistency | Decremented Index AV | Decremented Guaranteed Value |
|---|---|---|---|---|---|---|---|
| 0 | 100,000 | 100,000 | | | 0.94050 | 100,000 | 100,000 |
| 1 | 103,060 | 100,500 | 1% | 5% | 0.88454 | 96,928 | 94,520 |
| 2 | 106,214 | 101,003 | 1% | 5% | 0.83191 | 93,950 | 89,341 |
| 3 | 109,464 | 101,508 | 1% | 5% | 0.78241 | 91,064 | 84,445 |
| 4 | 112,813 | 102,015 | 1% | 5% | 0.73586 | 88,266 | 79,818 |
| 5 | 116,265 | 102,525 | 1% | 5% | 0.69207 | 85,555 | 75,444 |
| 6 | 119,823 | 103,038 | 1% | 5% | 0.65090 | 82,927 | 71,310 |
| 7 | 123,490 | 103,553 | 1% | 5% | 0.61217 | 80,379 | 67,402 |
| 8 | 127,269 | 104,071 | 1% | 5% | 0.57574 | 77,910 | 63,709 |
| 9 | 131,163 | 104,591 | 1% | 5% | 0.00000 | 75,516 | 60,218 |
| 10 | 135,177 | 105,114 | 1% | 100% | | 0 | 0 |

Calculate the GAAP benefit reserve for this policy at the end of year 5. Show all work.

### Explanation

Following are the steps to calculate the GAAP reserve.

Step 1: Calculate Index AV Death Benefits (n) = Mortality \* Index AV at end of year (n).

Step 2: Calculate Index AV Surrender Benefits (n) = Lapse \* Index AV at end of year (n) \* (1 - Mortality).

Step 3: Calculate Guaranteed Value Death Benefits (n) = Mortality \* Guaranteed Value at end of year (n).

Step 4: Calculate Guaranteed Value Surrender Benefits (n) = Lapse \* Guaranteed Value at end of year (n) \* (1 - Mortality).

Step 5: Calculate Excess Benefits (n) = Index AV Death Benefits (n) + Index AV Surrender Benefits (n) - Guaranteed Value Death Benefits (n) - Guaranteed Value Surrender Benefits (n).

Step 6: Calculate VED (n) = NPV (Discount Rate, Future Excess Benefits).

Step 7: Host Cashflow (0) = Decremented Index AV (0) - VED (0),

Host Cashflow (n) = - Guaranteed Value Death Benefits (n) - Guaranteed Value Surrender Benefits (n)

Step 8: Host Contract Interest Rate = IRR (Host Cashflows)

Step 9: Value of Host Contract (0) = Host Cashflow (0),

Value of Host Contract (n) = Value of Host Contract (n-1) \* (1 + Host Contract Interest Rate) - Host Cashflow (n).

Step 10: GAAP Reserve (n) = Value of Host Contract (n) + VED (n)

Below is a table of all the values for each step with the final answer highlighted in yellow.

| Year | Step 1: Index Account Value Death Benefits | Step 2: Index Account Value Surrender Benefits | Step 3: Guaranteed Value Death Benefits | Step 4: Guaranteed Value Surrender Benefits | Step 5: Excess Benefits | Step 6: Value of Embedded Derivative | Step 7: Host Cash Flow | Step 8: Host Contract Interest Rate | Step 9: Value of Host Contract | Step 10: GAAP Reserve |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | | | | | | 27,377 | 72,623 | 10.59% | 72,623 | 100,000 |
| 1 | 1,031 | 5,101 | 1,005 | 4,975 | 152 | 28,183 | (5,980) | | 74,335 | 102,518 |
| 2 | 1,062 | 5,258 | 1,010 | 5,000 | 310 | 28,859 | (6,010) | | 76,198 | 105,057 |
| 3 | 1,095 | 5,418 | 1,015 | 5,025 | 473 | 29,396 | (6,040) | | 78,228 | 107,624 |
| 4 | 1,128 | 5,584 | 1,020 | 5,050 | 642 | 29,782 | (6,070) | | 80,443 | 110,225 |
| 5 | 1,163 | 5,755 | 1,025 | 5,075 | 818 | 30,007 | (6,100) | | 82,863 | 112,869 |
| 6 | 1,198 | 5,931 | 1,030 | 5,100 | 999 | 30,058 | (6,131) | | 85,508 | 115,566 |
| 7 | 1,235 | 6,113 | 1,036 | 5,126 | 1,186 | 29,924 | (6,161) | | 88,402 | 118,326 |
| 8 | 1,273 | 6,300 | 1,041 | 5,151 | 1,380 | 29,591 | (6,192) | | 91,573 | 121,164 |
| 9 | 1,312 | 6,493 | 1,046 | 5,177 | 1,581 | 29,046 | (6,223) | | 95,048 | 124,094 |
| 10 | 1,352 | 133,825 | 1,051 | 104,063 | 30,063 | - | (105,114) | | (0) | (0) |

### Examiner Report

Results were mixed among candidates who demonstrated their knowledge of the GAAP methodology, candidates who knew some of the steps of the methodology and candidates who did not demonstrate any knowledge of the methodology. While candidates generally did not calculate the index and guaranteed benefits in the same way as the example in the study note, partial credit was received if the subsequent reserve methodology and formulas were correct. Most candidates did not use the un-decremented AVs to calculate the index and guaranteed benefits. Many candidates were able to demonstrate some knowledge of the calculation of the VED, Host IRR and Host Value, and received partial credit for calculation errors such as using the wrong discount rate.
