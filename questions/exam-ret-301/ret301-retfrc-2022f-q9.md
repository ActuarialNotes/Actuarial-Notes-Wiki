---
id: "ret301-retfrc-2022f-q9"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Going-Concern Valuation"
learning_objective: "Assumptions"
difficulty: medium
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Going-Concern+Valuation
  - Concepts/Actuarial+Assumptions
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:072e296846f7eae386bbb8e32dc548fa6e7de059efbef1c3318e2747eea1ab18
  sources:
    - "Exam RET 301 curated past exam questions, pp. 12-13, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 28-30, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2022f-q9.md
---

Company ABC sponsors a defined benefit pension plan registered in Ontario that is open to new participants.

You are given the following information:

- All equity funds are actively managed
- Investment expenses for the equity investment managers are 0.65% of the equity asset value.
- Investment expenses for similar passive equity investment managers are 0.50% of the equity asset value.
- Investment management fees for the fixed income investment managers are 0.30% of the fixed income asset value.

Company ABC decided to adjust the asset mix for the plan and is implementing the following asset mix change over the next few months:

| Equities | Current Mix | New Target Mix |
|---|---|---|
| Canadian | 12% | 4% |
| US | 14% | 7% |
| International | 9% | 9% |
| Fixed Income | | |
| Canadian Corporate Bonds | 15% | 19% |
| Canadian Government Bonds | 9% | 14% |
| US Corporate Bonds | 26% | 29% |
| International Corporate Bonds | 15% | 18% |

The diversification effect of each asset mix is as follows:

| | Current Mix | New Target Mix |
|---|---|---|
| Diversification Effect | 0.40% | 0.20% |

The long-term expected returns of the various asset classes are as follows:

| Equities | Total expected return if passively managed | Total expected return if actively managed |
|---|---|---|
| Canadian | 5.32% | 6.40% |
| US | 6.28% | 7.48% |
| International | 5.61% | 6.72% |
| Fixed Income | | |
| Canadian Corporate Bonds | 1.39% | n/a |
| Canadian Government Bonds | 0.96% | n/a |
| US Corporate Bonds | 1.68% | n/a |
| International Corporate Bonds | 1.34% | n/a |

## Part a (3 points)

Calculate the best-estimate going concern discount rate using the building block approach.

### Explanation

Both solutions below are appropriate:

Possible Solution 1: Assuming Passive Management with no extra expense from active management

| Risk-free rate | 0.96% |
|---|---|
| Risk premia | 2.28% |
| Value added returns from active management | 0.00% |
| Equity management expenses (passive) fees | -0.10% |
| Fixed-income management fees | -0.24% |
| Additional Fees due to active management | 0.00% |
| Diversification and rebalancing | 0.20% |
| Total | 3.10% |

Possible Solution 2: Assuming Active Management with extra expense from active management

| Risk-free rate | 0.96% |
|---|---|
| Risk premia | 2.28% |
| Value added returns from active management | 0.23% |
| Equity management expenses (active) fees | -0.10% |
| Fixed-income management fees | -0.24% |
| Additional Fees due to active management | -0.03% |
| Diversification and rebalancing | 0.20% |
| Total | 3.30% |

> [!note] Editor's note
> Both solutions count the risk-free rate twice. The question gives total expected returns, which already include it, and weighted by the new target mix they come to 2.28%. Adding 0.96% to that counts it again. The rates should be 2.28% - 0.10% - 0.24% + 0.20% = 2.14% in solution 1, and 2.34% in solution 2.

### Examiner Report

Commentary listed underneath question component.

Most candidates performed relatively well on this question. The majority of those who did not perform well did not reflect the expenses correctly.

## Part b (2 points)

Describe the consideration for using value added returns from active management when establishing a going concern discount rate.

### Explanation

The actuary will have to justify, with supporting data, that active return in excess of additional expenses can be consistently and reliably earned over the long term:

- Take into account both historical and future considerations. In order to avoid biases, the actuary would consider periods of both positive and negative incremental returns due to active management. Consider historic performance over different stages of the economic cycle.
- Detailed analysis of a particular manager's organization, people, and investment processes and an assessment of the extent to which past performance and expected future performance can be attributed to these factors.
- Consider the plan's governance processes for hiring, monitoring, and replacement of investment managers.
- Monitor value added at each future valuations and modify or remove the allowance for value added as appropriate.

### Examiner Report

Most candidates performed poorly on this question. The majority mentioned that additional returns would have to make up for the additional expenses but that was not sufficient to score points.

## Part c (2 points)

Describe the other available method for establishing a going concern discount rate and when it would be appropriate to use.

### Explanation

- The fixed-income approach reflects the yields on Government og Canada or high-quality bonds that reasonably matches the plan's projected cash flows or duration.
- Consider allowance for reinvestment and changes in interest rates if fixed-income instruments mature prior to benefit payments.
- Appropriate allowance for expenses should also be made.
- This approach works well for plan whose assets are invested in an immunized portfolio made up of fixed-income instruments that match projected cash flows.

### Examiner Report

Most candidates performed relatively well on this question. Majority of candidates were able to describe at a high level what the bond yield approach is.
