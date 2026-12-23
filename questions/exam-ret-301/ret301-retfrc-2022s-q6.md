---
id: "ret301-retfrc-2022s-q6"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Going-Concern Valuation"
learning_objective: "Assumptions"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Going-Concern+Valuation
  - Concepts/Actuarial+Assumptions
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e68c0ff89c5a7c66af44b3b6dead8ec78553deb744f4e3725d794aa9fb938f33
  sources:
    - "Exam RET 301 curated past exam questions, pp. 6-7, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 13-14, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2022s-q6.md
---

ABC Company sponsors a defined benefit pension plan registered in Ontario. Currently the plan consists of mostly active members with a small number of retirees. You are setting the going concern discount rate assumption for the actuarial valuation as at January 1, 2022.

The plan's target asset mix as stipulated in its Statement of Investment Policies and Procedures is as follows:

| Asset class | Target asset allocation |
|---|---|
| Cash equivalents | 5% |
| Universe bonds | 40% |
| Canadian equities | 30% |
| Global equities | 25% |

The portfolio will be rebalanced regularly so that the asset mix will be maintained within a reasonable range of the target asset mix.

The expected return on long-term government of Canada bonds at the valuation date is 2.2%, and the estimated risk premia per year for each asset class (on a geometric basis) over three different time horizons are as follows:

| Asset class | 5-year risk premium | 10-year risk premium | 20-year risk premium |
|---|---|---|---|
| Cash equivalents | -0.8% | -0.9% | -1.0% |
| Universe bonds | 0.2% | 0.4% | 0.3% |
| Canadian equities | 4.3% | 4.5% | 4.1% |
| Global equities | 7.5% | 8.0% | 8.5% |

You are also given:

- The plan employs an active management strategy for equities.
- The total investment management fees are expected to be 0.60%, out of which 0.25% are for passive investment management only.
- In the past three years, the active investment manager has outperformed benchmark indices by approximately 0.5% (net of the additional investment management fees associated with active management).
- The average rate of non-investment related administrative expenses over the last three years is 0.8%.

Recommend the going concern discount rate, net of all expenses. Justify your recommendation.

### Explanation

Use the building block approach to determine the discount rate based on expected future investment returns.

As this is not a very mature plan, a time frame of 20 years is appropriate. The risk premium for Global Equities is capped at 5% since 8.5% is likely excessive.

Using the asset allocation and the 20-year risk premia given, the weighted average risk premium is calculated to be:

(5% \* -1.0% + 40% \* 0.3% + 30% \* 4.1% + 25% \* 5.0%) = 2.55% (or 3.425% if the full risk premium of 8.5% is used for global equities)

Add weighted risk premium to the expected return on long-term government of Canada bonds, the estimated return of the plan's portfolio is 2.2% + 2.55% = 4.75% (or 2.2% + 3.425% = 5.625%)

For this target asset mix, it is appropriate to add 0.4% per annum for the benefits of the diversification effect to get to 5.15% (or 6.025%; anything between 0.3% and 0.5% is reasonable)

Investment expense and active management: the outperformance in the past three years alone is not sufficient to support any assumption regarding future added value returns from active investment management in excess of the associated additional investment management fees. Therefore, should assume no more than 0.35% (0.60% - 0.25%) of additional returns for active management.

Since the additional return and the associated fees for active management offset each other, essentially, we just need to deduct an allowance of 0.25% (reflecting only passive investment management costs) from the discount rate to get to 4.9% (or 5.775%).

Estimating the administrative expenses based on the average rate over the last three years, deduct another 0.8% to get to 4.1% (or 4.975%; some candidates noted using an explicit expense allowance in the normal cost which was also acceptable).

Therefore, recommend a discount rate of 4.1% (or 5.0%)

Note that this best estimate assumption may need to be modified to incorporate margins for adverse deviations to the extent, if any, required by law or by the terms of an appropriate engagement.

### Examiner Report

Most candidates performed well on this question, using the building block approach to recommend a discount rate assumption. The candidates who received maximum points provided explanations for how the various components were developed and applied a cap to the risk premium on global equities as it was high. Successful candidates also noted how the best estimate may need to incorporate a margin.
