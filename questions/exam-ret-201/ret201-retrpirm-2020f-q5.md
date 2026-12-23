---
id: "ret201-retrpirm-2020f-q5"
exam: "Exam RET-201"
originally_exam: "Exam RETRPIRM"
topic: "Asset-Liability Management"
learning_objective: "Retirement Plan Investment and Risk Management"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Asset-Liability+Management
  - Concepts/Investment+Strategy
  - Concepts/Duration
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7888ff1630f7102ade475c0ef7553f91cc17a8e01e0b9a6dc6480d3d9326c33b
  sources:
    - "Exam RET 201 curated past exam questions, p. 109, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 186-188, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retrpirm-2020f-q5.md
---

You are the actuary for XYZ Company which sponsors a frozen defined benefit pension plan.

You are given:

| Assets | \$100 million |
|---|---|
| Liabilities | \$125 million |
| Asset Mix | 60% Equity / 40% Bonds |
| Bond duration | 7.7 Years |
| Interest Rate Hedge Ratio | 16.43% |

## Part a (2 points)

Calculate the impact on the funded ratio of a 20 basis point reduction in both the fixed income yields and the liability discount rate.

Show all work.

### Explanation

Given:

Current funded ratio = 100/125 = 80% 20 bp drop by EOP (end of period)

EOP equity = 60, assumed to be unchanged, since not otherwise indicated

(1) EOP bonds = 40 \* [1 + (7.7/100)\*(20/100)] = 40.62

(1) EOP assets = 60 + 40.62 = 100.62

EOP Liabilities = 125 \* [1 + (liability duration/100)].

To find liability duration, we rearrange the formula for interest rate hedge ratio (the proportion of change in liabilities, due to a change in interest rates, that are covered by a change in assets):

(2) Liability duration = FI allocation \* FI duration \* funded ratio / interest rate hedge ratio

(1) Liability duration = 40% \* 7.7 \* 80% / 0.1643 = 15

(1) EOP Liabilities = 125 \* [1 + 0.15\*(20/100)] = 128.75

(2) EOP Funded ratio = 100.62 / 128.75 = 78.15%

### Examiner Report

Part (a) was testing how a candidate can apply their understating of the duration of the fixed income and discount rate and how it affects the assets/liabilities of a pension plan.

Part (b) was testing a candidate's knowledge of different strategies that a plan's sponsor may use to reduce volatility of the funded ratio without reducing the expected return on the assets.

Most candidates did well on this question. The concept that caused some difficulty was on how to use the interest hedge ratio to calculate the duration of the liabilities.

## Part b (3 points)

The plan sponsor would like to reduce the volatility of the funded ratio without reducing the expected return of the investment strategy.

Describe potential changes to the investment strategy that achieve the plan sponsor's objective.

### Explanation

Possible changes to the investment strategy include:

I. Add duration to assets:

- Increase duration of bonds without changing allocation
  - Assuming longer duration bonds have equal or greater expected return
- Leverage the fixed income (one option is to use derivative overlay strategies) to reduce interest rate risk while maintaining or increasing allocation to equities

II. Diversify growth allocation

- A mix of alternative asset classes could reduce the market risk of the portfolio without reducing expected return
  - For example, a combination of a high return / high risk asset class (e.g. private equity) with a low return / low risk asset class (e.g. certain hedge funds)

III. Buy-in annuities for retirees

- Purchasing a buy-in annuity for all or a portion of retirees using all or a portion of the bond allocation reduces the volatility of the funded status because the risk of both interest rate and mortality experience is shifted to the insurer.
- If the insurer can invest at a higher yield than the current bond allocation, the total return of the portfolio may remain unchanged, even after reflecting the premium charged by the insurer

### Examiner Report

A full credit was given to candidates who named two distinct solutions and described how each strategy achieves the plan sponsor's objective. Many candidates failed to provide more than one distinct strategy which resulted in a partial credit. The answer below provides three such strategies; we note that any two strategies would be accepted for full credit.
