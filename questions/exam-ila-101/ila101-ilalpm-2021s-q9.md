---
id: "ila101-ilalpm-2021s-q9"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Internal Rate of Return"
learning_objective: "Introduction to Assets and Risk Management"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Internal+Rate+of+Return
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f5ef6a135257d763a2478b526945ba1fb3ca60e8f3d0ad26140024af4bb90b58
  sources:
    - "ILA101 Questions, Spring 2021 LPM Question 9, p.40-42, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Spring 2021 LPM Question 9, p.74-79, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2021s-q9.md
---

*Part (b) is no longer on this exam and left out.*

## Part a (4 points)

You have been assigned to manage a new portfolio backing a new product with initial capital of 1,400,000. You decide to invest half into equities and the other half into a single bond. The Linked Internal Rate of Return (LIRR) method is used to approximate the Time-Weighted Rate of Return (TWR) by using an annual Money-Weighted Rate of Return (MWR). You are given the following information about the portfolio:

- Equities do not pay dividends
- Bond 1 is a 4-year Corporate with 4% coupon issued on January 1, 2021 for 700,000 par value
- A 400,000 deposit is made into the portfolio on January 1, 2023 and is immediately invested into a 1-year Corporate newly-issued bond with a 5% coupon
- Coupons are paid semi-annually
- Proceeds of bond coupons and maturities are reinvested into equities
- End-of-Period Market Values (MV) of the portfolio:

| Period | MV |
|---|---|
| Q2 2021 | 889,000 |
| Q4 2021 | 912,450 |
| Q2 2022 | 926,450 |
| Q4 2022 | 951,773 |
| Q2 2023 | 1,400,950 |
| Q4 2023 | 1,455,045 |
| Q2 2024 | 1,484,146 |
| Q4 2024 | 1,537,353 |
| Q2 2025 | 1,552,726 |
| Q4 2025 | 1,568,254 |

Assess how well the 5-year approximation of TWR compares to the true TWR at the end of 2025. Justify your answer and show all work.

### Explanation

Step1. CFs = Semi-Coupon payment = Par Value \*Coupon Rate/2, projecting till maturity date. Partial credit was awarded for correct formula but incorrect projection period.

Bond 1: 14,000= 700,000\*4%/2, projection from Q2 2021 to Q4 2024

Bond 2: 10,000 = 400,000\*4%/2, projection from Q2 2023 to Q4 2024

Deposit: Deposit made at BOY, immediately invested into a Bond 2

| Q/Y | t | $\mathrm{CF}_{t}$ | Deposit | $\mathrm{MV}_{t}$ |
|---|---|---|---|---|
| Jan, 2021 | 0 | - | - | 1,400,000 |
| Q2 2021 | 0.5 | 14,000 | - | 889,000 |
| Q4 2021 | 1 | 14,000 | - | 912,450 |
| Q2 2022 | 1.5 | 14,000 | - | 926,450 |
| Q4 2022 | 2 | 14,000 | - | 951,773 |
| Q2 2023 | 2.5 | 24,000 | 400,000 | 1,400,950 |
| Q4 2023 | 3 | 24,000 | - | 1,455,045 |
| Q2 2024 | 3.5 | 14,000 | - | 1,484,146 |
| Q4 2024 | 4 | 14,000 | - | 1,537,353 |
| Q2 2025 | 4.5 | - | - | 1,552,726 |
| Q4 2025 | 5 | - | - | 1,568,254 |

**Step 2. MWR – Money Weighted Rate of Return**

LIRR Method: Chain-linking annual MWR is the approximation of TWR (as given in the question).

Additional credit was awarded for properly reflecting the deposit of 400,000.

Step 2.1 – Find MWR ® for each (annual) time period.

$\mathrm{MV}_{t}$ = ($\mathrm{MV}_{t-1}$ +$\mathrm{Deposit}_{t}$)\*(1+R)^2 + $\mathrm{CF}_{t-0.5}$(1+R)+ $\mathrm{CF}_{t}$

Where t increments semi-annually;

R = return for each semi-annual period

r = return for each annual time period = (1+R) ^2 -1

Here are calculation details for certain period as an example:

T=1 (Q4 2021): $R_{1}$ = -20.39% => r = (1-20.39%)^2, where

$\mathrm{MV}_{1}$ = 912,450= $\mathrm{MV}_{0}$ \*(1+$R_{1}$)^2 + $\mathrm{CF}_{0.5}$\*(1+$R_{1}$)+$\mathrm{CF}_{1}$

= (951,773+400,000) \*(1+$R_{1}$)^2 + 14,000 \*(1+$R_{1}$) + 14,000, solve for $R_{1}$

T=3 (Q4 2023): $R_{3}$ = 2.01% => r = (1+2.01%)^2, where

$\mathrm{MV}_{3}$ = 1,455,045= $\mathrm{MV}_{2}$ \*(1+$R_{3}$)^2 + $\mathrm{CF}_{2.5}$\*(1+$R_{3}$)+$\mathrm{CF}_{3}$

= (951,773+400,000) \*(1+$R_{3}$)^2 + 24,000 \*(1+$R_{3}$) + 24,000, solve for $R_{3}$

| Q/Y | t | CFs | Deposit | $\mathrm{MV}_{t}$ | $R_{t}$ (semi-annual) | $r_{t}$ (annual) |
|---|---|---|---|---|---|---|
| Jan, 2021 | 0 | - | - | 1,400,000 | - | - |
| Q2 2021 | 0.5 | 14,000 | - | 889,000 | | |
| Q4 2021 | 1 | 14,000 | - | 912,450 | -20.39% | 0.6338 |
| Q2 2022 | 1.5 | 14,000 | - | 926,450 | | |
| Q4 2022 | 2 | 14,000 | - | 951,773 | 0.61% | 1.0123 |
| Q2 2023 | 2.5 | 24,000 | 400,000 | 1,400,950 | | |
| Q4 2023 | 3 | 24,000 | - | 1,455,045 | 2.01% | 1.0405 |
| Q2 2024 | 3.5 | 14,000 | - | 1,484,146 | | |
| Q4 2024 | 4 | 14,000 | - | 1,537,353 | 1.84% | 1.0371 |
| Q2 2025 | 4.5 | - | - | 1,552,726 | | |
| Q4 2025 | 5 | - | - | 1,568,254 | 1.00% | 1.0201 |

**Step 2.2 – Chain link annual returns ($r_{t}$): MWR = Product of $r_{t}$ -1**

= 0.6338)\*1.0123\*!.0405\*1.0371\*1.0201-1 = -29.37%

**Step 3. True TWR – Time Weighted Rate of Return**

Additional credit was awarded for properly reflecting the deposit at time 2.5

Step 3.1 – determine the return at each period $R_{t}$ = ($\mathrm{MV}_{t}$- $\mathrm{CF}_{t}$)/($\mathrm{MV}_{t-0.5}$ + $\mathrm{Deposit}_{t-0.5}$) -1, where t increments semi-annually

t=0.5, $\mathrm{TWR}_{0.5}$= (889,000-14,000)/1,400,000-1 = -27.50%

t= 2.5, $\mathrm{TWR}_{2.5}$ = (1,400,950-24,000)/(951,773+400,000)-1 = 1.86%

| Q/Y | t | CFs | Deposit | $\mathrm{MV}_{t}$ | $R_{t}$ (semi-annual) |
|---|---|---|---|---|---|
| Jan, 2021 | 0 | - | - | 1,400,000 | - |
| Q2 2021 | 0.5 | 14,000 | - | 889,000 | -37.50% |
| Q4 2021 | 1 | 14,000 | - | 912,450 | 1.06% |
| Q2 2022 | 1.5 | 14,000 | - | 926,450 | 0.00% |
| Q4 2022 | 2 | 14,000 | - | 951,773 | 1.22% |
| Q2 2023 | 2.5 | 24,000 | 400,000 | 1,400,950 | 1.86% |
| Q4 2023 | 3 | 24,000 | - | 1,455,045 | 2.15% |
| Q2 2024 | 3.5 | 14,000 | - | 1,484,146 | 1.04% |
| Q4 2024 | 4 | 14,000 | - | 1,537,353 | 2.64% |
| Q2 2025 | 4.5 | - | - | 1,552,726 | 1.00% |
| Q4 2025 | 5 | - | - | 1,568,254 | 1.00% |

**Step 3.2 – Chain link $R_{t}$ to get TWR: TWR = product of (1+$R_{t}$)-1**

=(1 -37.50%)\*(1+1,06%)\*(1+0,00%)\*(1+1.22%)\*(1+1.86%)\*(1+2.15%) \*(1+1.04%)\*(1+2.64%)\*(1+1.00%)\*(1+1.00%)-1 = -29.60%

**Step 4. Evaluating the 5-year approximation of TWR (MWR) to true TWR:**

Some candidates did not complete this step. Partial credit was awarded to candidates who made reasonable conclusions based on incorrect calculated numbers above.

MWR (-29.37%) is not a bad approximation to the true TWR (-29.26%). Annual frequency for MWR is a reasonable frequency and is a positive contributor to being a good approximation. However, the volatile swings in sub-period equity returns contributed to approximation differences.

> [!note] Editor's note
> The SOA's working has slips. Bond 2's coupon rate is 5%, as the question gives, not 4%, though its 10,000 is right. The first equation for $R_1$ repeats the third year's opening value and should start from 1,400,000. The return at time 0.5 is -37.50%, not -27.50%, and the TWR worked out in Step 3.2 is -29.60%, not -29.26%. The answer also counts each coupon as new money paid in, although the question says coupons are reinvested in the portfolio. If only the deposit is new money, both returns are the same: $\frac{1{,}568{,}254}{1{,}400{,}000} \times \frac{951{,}773}{1{,}351{,}773} - 1 = -21.1\%$.

### Examiner Report

Candidates did not perform well on this question. Part (a) of this question tested the candidates' knowledge of MWR and TWR. Many candidates struggled with the right formula for each metric. Others failed to assess either metric. Part (b) required the candidates to understand and compare features of MBS (Mortgage-Based Securities) and Term Life product. Most candidates listed two advantages but failed to justify their response.

Candidates did not do well on this part. Many used incorrect formulas for either MWR or TWR. Some candidate commonly mistook the timing of the deposit of \$400,000. No credit was given for incorrect timing. Some candidates failed to address appropriateness of the approximation
