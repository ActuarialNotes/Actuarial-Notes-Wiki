---
id: "ila201u-ilalfmu-2021f-q9"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Commissioners Reserve Valuation Method"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Commissioners+Reserve+Valuation+Method
  - Concepts/Principles-Based+Reserving
  - Concepts/Valuation
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0f9cd48ef2f2d64bb3cb6d4cb6ae2ff008983affac4fa0e434fe71a6ba0759a9
  sources:
    - "ILA201U Questions, Fall 2021 LFMU Question 9, p.139-141, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "ILA201U Solutions, Fall 2021 LFMU Question 9, p.212-214, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2021f-q9.md
---

You are given the following policies:

| Policy A | 20-year level premium term issued in 2015 |
|---|---|
| Policy B | Whole life with increasing death benefit issued in 2015 |
| Policy C | 10-pay level death benefit whole life issued in 2015 |
| Policy D | Level death benefit whole life issued in 2019 |
| Policy E | 20-year level premium term issued in 2020 |
| Policy F | UL with secondary guarantee issued in 2020 |
| Policy G | Level death benefit whole life issued in 2020 |
| Policy H | Whole life with increasing death benefit issued in 2020 |

*Part (a) is no longer on this exam and left out.*

## Part b (4 points)

You are given the following for policy C:

| 1000$A_{x:1}^{1}$ = | 1.21 |
|---|---|
| 1000$A_{x}$ = | 353.57 |
| 1000$A_{x+1}$ = | 365.14 |
| 1000$A_{x+5}$ = | 412.33 |
| 1000$A_{x+6}$ = | 424.62 |

| $\ddot{a}_{x}$ = | 19.29 |
|---|---|
| $\ddot{a}_{x:\overline{10}\vert}$ = | 8.52 |
| $\ddot{a}_{x:\overline{20}\vert}$ = | 14.20 |
| $\ddot{a}_{x+1:\overline{9}\vert}$ = | 7.79 |
| $\ddot{a}_{x+1:\overline{19}\vert}$ = | 13.67 |
| $\ddot{a}_{x+5:\overline{5}\vert}$ = | 4.64 |
| $\ddot{a}_{x+5:\overline{15}\vert}$ = | 11.46 |
| $\ddot{a}_{x+6:\overline{4}\vert}$ = | 3.78 |
| $\ddot{a}_{x+6:\overline{14}\vert}$ = | 10.87 |

Assume Policy C was issued on July 1 with death benefit of 250,000, its level premiums are paid annually, and there is no premium deficiency. Calculate the semi-continuous CRVM mean reserve as of 12/31/2020. Show your work.

### Explanation

There are multiple ways to solve this problem. Since it is a CRVM approach, we need to consider an Expense Allowance calculation as well as a Net Level Premium Calculation.

The Expense Allowance is the minimum of the level premium for the contract and a 20 pay whole life contract, after the first year.

EA (20 Pay) = A1:19/a1:19 = 365.14/7.79 = 46.87

EA (Policy: 10-pay) = A1:19/a1:10 = 356.14/13.67 = 26.71

COI (alpha) = A1 = 1.21

Minimum = EA 10 pay – alpha = 26.71-1.21=25.50

The EA is amortized over premiums. The amortization amount for the EA is solved for as

PE = EA/a10 = 25.50/8.52 = 2.99

The Net Level Premium for the Benefit (PB) is solved for as

PB = Ax/a10 = 353.57/8.52 = 41.50

The CRVM Reserve then is the Present Value of Benefits Less The Present Value of Benefit Premium Less the Unamortized Expense Allowance.

At time 5: A5 – PBxa5 – PExa5 = 412.33-41.50x4.64-2.99x4.64=205.89

At time 6: A4 – PBxa4 – PE xa4 = 424.62-41.50x3.78-2.99x4.64=256.44

The mean reserve is the average of the (terminal reserve at time 5 + benefit premium and EA amortization) and the terminal reserve at time 6. Mean Reserve = 50% x (V5 + PB + PE) + 50% x V6

= 0.5 x (205.89+41.50+2.99)+0.5 x 256.44 =253.41

For 250,000 we get 250 x 253.41 = 63,352.51

> [!note] Editor's note
> The labels on the two allowances are swapped. The 46.87 is the 10-pay figure ($365.14 / 7.79$) and the 26.71 is the 20-pay figure ($365.14 / 13.67$, printed as 356.14). In the line for time 6, the last factor should be 3.78, not 4.64. The 256.44 and the final reserve are right.

### Examiner Report

This question tested the candidates' knowledge of U.S. Statutory valuation principles and methods.

This part of the question required the calculation of reserves according to a specific valuation approach, namely CRVM. A common error was excluding the expense allowance amortization. Candidates generally calculated the 20-yr comparison and final mean reserve correctly. This calculation has several components and knowing which actuarial value to reference demonstrates knowledge of the reserve method. Candidates received partial credit in situations where numbers were calculated incorrectly but were appropriately set up the reserve elements.

## Part c (5 points)

You are given the following for the policies subject to PBR:

Amounts in Millions:

| Plan | Accumulation UL | UL w Lifetime Secondary Guarantee | Agency Term | Direct Response Term | Whole Life |
|---|---|---|---|---|---|
| Asset Segment Backing Liabilities | Segment # 1 | Segment # 2 | Segment # 1 | Segment # 2 | Segment # 1 |
| PV Premium | 15 | 19 | 44 | 26 | 44 |
| PV Expenses | 3 | 6 | 14 | 6 | 12 |
| PV Benefits | 6 | 16 | 49 | 14 | 35 |
| PV Commissions | 0 | 2 | 3 | 0 | 6 |
| PV Federal Income Taxes | 8 | 3 | 4 | 3 | 10 |
| Stochastic Reserve - CTE 70 | 2 | 8 | 3 | 1 | 5 |
| Stochastic Reserve - CTE 90 | 4 | 11 | 5 | 2 | 7 |
| Net Premium Reserve | 6 | 7 | 17 | 3 | 11 |

Assume the company passes the stochastic exclusion test for applicable plans except for UL with lifetime secondary guarantee.

(i) (3 points) Calculate the minimum PBR reserve permitted under the aggregation rules of VM-20.

(ii) (2 points) Calculate the amount of reserve savings realized via aggregation.

### Explanation

Part (i)

DR = PV Benefits + PV Expenses + PV Commissions – PV Premiums

- Term: (49+14) + (14+6)+(3+0) – (44+26) =16
- ULSG: 16 + 6+2 – 19 =5
- Other: 6+35 + (3+12) + (0+6) –(15+44) = 3

VM-20 = MAX(NPR, DR, SR) OR NPR + MAX(0, MAX(DR,SR)-NPR)

SR is applicable only for ULSG that fail SET.

Use CTE 70

Groups: Term, UL with Secondary Guarantees, Other

| GROUP | TERM | ULSG | Other |
|---|---|---|---|
| DR | 16 | 5 | 3 |
| SR | | 8 | |
| NPR | 20 | 7 | 17 |
| MAX | 20 | 8 | 17 |
| TOTAL | | | 45 |

Part (ii)

To quantify the benefit of aggregation, we need to take the difference between a VM-20 calculated for each product and the answer from Part i.

| Plan | Accumulation UL | UL w Lifetime Secondary Guarantee | Agency Term | Direct Response Term | Whole Life |
|---|---|---|---|---|---|
| DR | -6 | 5 | 22 | -6 | 9 |
| SR | | 8 | | | |
| NPR | 6 | 7 | 17 | 3 | 11 |
| VM20 Rsv | 6 | 8 | 22 | 3 | 11 |
| TOTAL | | | | | 50 |

**50 – 45 = 5**

### Examiner Report

Under VM-20 the required groupings for aggregation are Term, UL with Secondary Guarantees and Other. Candidates had to differentiate the UL product types. The Asset Segments listed in the problem were mistakenly used in many answers as the aggregation level. This part of the question also required candidates to know which cash flows are included in the Deterministic Reserve calculations, and how to apply the maximums within a group before totaling the answer. Most candidates correctly used the Stochastic Reserve only for ULSG and using CTE70. Partial credit was received for correct DR and VM-20 reserves, even if incorrect groupings were used.
