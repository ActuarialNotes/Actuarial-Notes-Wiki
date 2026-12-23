---
id: "ila101-ilalpm-2021s-q4"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Internal Rate of Return"
learning_objective: "Individual Life and Annuity Product Design and Pricing"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Internal+Rate+of+Return
  - Concepts/Profit+Testing
  - Concepts/Underwriting
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ed957e2e397fe8c9ca7fc7c94ee4bdb8b1d12483f461201b474e15316972f578
  sources:
    - "ILA101 Questions, Spring 2021 LPM Question 4, p.30-33, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Spring 2021 LPM Question 4, p.53-58, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2021s-q4.md
---

JXR wants to deploy a new underwriting program that requires no fluids with the following objectives:

- Reduce new business underwriting expenses by 10 per application,
- Improve the ratio of policies sold to applications submitted due to increased underwriting efficiency and reduced burden on applicants.

You are given the following information about the program:

- Available for all new life insurance applications for a 5-year non-renewable term product.
- There is a maximum issue age and a maximum face amount.
- Uses traditional (e.g., prescription drug history) and non-traditional (e.g., credit history and/or public records) information.

Program Assumptions

| Expense Assumptions (current) | Cost |
|---|---|
| Acquisition Expense per App | 40 |
| Acquisition Expense per premium | 30% |
| Maintenance Expense per premium | 5% |

| Sales Assumptions (in units) | Current UW | New UW |
|---|---|---|
| Applications | 2 | 1.5 |
| Issued Policies | 1 | 1 |

| Additional Assumptions | Rate |
|---|---|
| Discount Rate | 3% |
| Tax Rate | 25% |
| Average Premium per policy | 26 |

Assume:

- No option and guarantee costs
- No required capital friction charge
- No non-hedgeable risk charge in all years

Current Income Statement (per policy)

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Premium Income (BOY) | 26.00 | 25.86 | 25.62 | 25.27 | 24.83 |
| Investment Income (EOY) | -2.49 | 2.20 | 0.69 | 0.49 | 0.23 |
| Claims (EOY) | 0.12 | 0.14 | 0.22 | 0.26 | 0.29 |
| Expenses (BOY) | 109.10 | 1.29 | 1.27 | 1.26 | 1.23 |
| Increase in Reserves (EOY) | 48.73 | -1.43 | -7.64 | -15.76 | -23.90 |
| Pre Tax Net Income | -134.44 | 28.06 | 32.45 | 40.01 | 47.44 |
| Tax on Income | -33.61 | 7.02 | 8.11 | 10.00 | 11.86 |
| Net Income | -100.83 | 21.05 | 24.34 | 30.01 | 35.58 |

Income Statement with New Program (per policy)

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Premium Income (BOY) | 26.00 | 25.86 | 25.62 | 25.27 | 24.83 |
| Investment Income (EOY) | -1.29 | 2.20 | 0.69 | 0.49 | 0.23 |
| Claims (EOY) | 0.17 | 0.19 | 0.30 | 0.35 | 0.40 |
| Expenses (BOY) | W | 1.29 | 1.27 | 1.26 | 1.23 |
| Increase in Reserves (EOY) | 48.73 | -1.43 | -7.64 | -15.76 | -23.90 |
| Pre Tax Net Income | X | 28.01 | 32.37 | 39.91 | 47.33 |
| Tax on Income | Y | 7.00 | 8.09 | 9.98 | 11.83 |
| Net Income | Z | 21.01 | 24.28 | 29.94 | 35.49 |

Note: EOY = End of Year; BOY = Beginning of Year

*Parts (b), (c) are no longer on this exam and left out.*

## Part a (6 points)

(i) (2 points) Calculate net income in year 1. Show all work.

(ii) (1 point) Calculate the internal rate of return. Show all work.

(iii) (1 point) Calculate the value of new business. Show all work.

(iv) (2 points) Recommend whether JXR should proceed with the new underwriting program if it will cost 1 million to implement. Justify your answer.

### Explanation

(i) Expense = Acquisition expense per App × Applications per policy + (Acquisition Expense per premium + Maintenance Expense per per premium) × average Premium per policy = (40 – 10) × 1.5 + (30% +5%) × 26 = 54.1

Pretax Net Income = Premium + investment income - claims - expenses - increases in reserve = 26 + (–1.29) – 0.17 – 54.1 – 48.73 = –78.29

Tax on Income = Pretax Net Income × tax rate = –78.29 × 25% = –19.57

Net Income = Pretax Net Income – Tax on Income = –78.29 – (–19.57) = –58.72

(ii) IRR definition is "a single interest rate that discounts all policy cash flows back to the issue date of the policy, such that the sum of discounted cash flows equals zero". Those cash flows include income, taxes, required capital, and interest on required capital

Using the IRR() formula to solve r, which can also be verified by checking the NPV at the IRR = 0

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Net Income | –58.72 | 21.01 | 24.28 | 29.94 | 35.49 |
| Discount Rate | $(1+r)$ | $(1+r)^{2}$ | $(1+r)^{3}$ | $(1+r)^{4}$ | $(1+r)^{5}$ |

The proposed program's IRR is 28.01%

(iii) Value of new business (VNB) Formula

VNB = Present value of future profits after tax - time value of financial options and guarantees - frictional costs of required capital - cost of non-hedgeable risk

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Net Income (new) | -58.72 | 21.01 | 24.28 | 29.94 | 35.49 |
| Discount Rate | $(1+3\%)$ | $(1+3\%)^{2}$ | $(1+3\%)^{3}$ | $(1+3\%)^{4}$ | $(1+3\%)^{5}$ |

New VNB = NPV @ 3% = 42.23

(iv) The after-tax cost of the program will be 1 million × (1 - tax rate) = 750,000.

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Net Income (current) | –100.83 | 21.05 | 24.34 | 30.01 | 35.35 |
| Discount Rate | $(1+3\%)$ | $(1+3\%)^{2}$ | $(1+3\%)^{3}$ | $(1+3\%)^{4}$ | $(1+3\%)^{5}$ |

Original VNB = NPV @ 3% = 1.57

New VNB = 42.23 (from (iii))

Change in VNB = new VNB – old VNB = 42.23 – 1.57 = 40.66

If amortized over one year, the VNB per policy increase of 40.66 means that \$750,000 ÷ 40.66 = 18,446 policies must be sold to break even on the incremental cost.

If the company can sell more than 18,446 policies, then JXR should proceed with the new underwriting program.

### Examiner Report

Commentary listed underneath question component.

This question requires candidates to apply the common profit metrics (IRR, Value of New Business) and evaluate those metrics in a numerical insurance product example. Most candidates did well in the first 3 parts. In part (iv), very few candidates identified that an after-tax incremental cost should be used, and some candidates used the before/after net income instead of value of new business when deciding the break-even point.

The solution below is based on using 40 as current expense assumption. However, using 109.10 in the current income statement to back solve for the new expense is considered equally valid approach, candidates that did this approach also received full credit. Candidates that got an incorrect value for part (i) were still given full credit for the part (ii), (iii), (iv) as long as the methodology in parts (ii), (iii), and (iv) was correct
