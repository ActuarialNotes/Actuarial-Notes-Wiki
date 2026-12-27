---
id: "ret201-retrpirm-2024s-q3"
exam: "Exam RET-201"
originally_exam: "Exam RETRPIRM"
topic: "Investment Strategy"
learning_objective: "Retirement Plan Investment and Risk Management"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Investment+Strategy
  - Concepts/Asset-Liability+Management
  - Concepts/Asset+Allocation
  - Concepts/Plan+Termination
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7e2897867a404c27a2c21a5faf7cd284be054ea92fe77faf0b4a91e777dcd4b1
  sources:
    - "Exam RET 201 curated past exam questions, p. 116, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 206-209, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retrpirm-2024s-q3.md
---

You are the actuary for Company ABC's defined benefit pension plan. Company ABC recently made the decision to terminate the plan within 5 years. The primary objective of Company ABC is to minimize the cost of plan termination by ensuring that the plan is fully funded before termination occurs.

You are given:

| Plan type | Closed and frozen |
|---|---|
| Funded status | 86% |
| Asset allocation | 60% equity / 40% bonds |
| Bond duration | 7.2 years |
| Liability duration | 9.8 years |

## Part a (2 points)

Describe the benefits of implementing a glide path liability-driven investment (LDI) strategy.

### Explanation

- Objective decision framework: formal investment policy decision that is a function of a predefined set of circumstances that are both logical and tangible.
- Reduces point-in-time risk: De-risking occurs incrementally based on pre-established triggers, effectively mitigating the risk of mistiming or second-guessing a decision. Locking-in gains as they occur. Don't need to sacrifice too much return because de-risking is done gradually (reasonable compromise between lost upside and undesirable downside).
- Avoids inaction: Formal commitment to de-risk, backed by a systematic process that will ensure it actually happens, helps staying away from ambiguity (e.g. sponsor wants to de-risk when more favorable circumstances arise – circumstances that are often vaguely defined, and ultimately never occur).
- Manages regret risk: Removes emotions from the equation and avoids being distracted by short-term noise, constant reminder of long-term risk management goals.
- Ease of customization: Each solution can be tailored to the circumstances and objectives of the plan sponsor, taking into consideration plan's maturity, status, funded position, risk tolerance, ... Examples of parameters that can be customized: end state, trigger points, triggers distance and monitoring frequency.
- Interest rate risk mitigation: Risk must be addressed regardless of current interest rate levels to preserve long-term sustainability of a DB pension plan. Closes gap between asset and liabilities duration. If interest rates go down, pension plans can represent significant cost to the sponsor, etc.

### Examiner Report

Commentary listed underneath question component.

Candidates were expected to list and describe each benefit.

## Part b (5 points)

Recommend one of the following LDI strategies considering Company ABC's primary objective.

Justify your recommendation.

| | Option 1 | Option 2 |
|---|---|---|
| Initial asset allocation | No immediate change | 35% Equity / 65% Bonds |
| Triggers | Interest rate level (long term bond index) increases by 0.50% | Funded status improves by 2% |
| Monitoring frequency | Quarterly | Monthly |
| % of equity replaced with bonds when a trigger is reached | 15% | 5% |
| Duration of bonds added to the portfolio | 14.9 years | 7.2 years |
| End state objective | Hedge ratio = 100% | Funded status = 100% |

### Explanation

| | Option 1 | Option 2 |
|---|---|---|
| Initial asset allocation | No immediate change | 35% Equity / 65% Bonds |
| Triggers | Interest rate level (long term bond index) increases by 0.50% | Funded status improves by 2% |
| Monitoring frequency | Quarterly | Monthly |
| % of equity replaced with bonds when a trigger is reached | 15% | 5% |
| Duration of bonds added to the portfolio | 14.9 years | 7.2 years |
| End state objective | Hedge ratio = 100% | Funded status = 100% |

**Sample answer for Option 1:**

- Initial asset allocation
  - No immediate restructuring = avoid massive allocation shift that can be done at an inopportune time
- Triggers:
  - Triggers are easy to understand and simple to monitor (no need to perform any calculations)
  - Interest rate increases means that the funded status would improve as well (which is the Company ABC's main objective): the current hedge ratio is 25%, meaning that when the liabilities decrease by \$100, the asset will only decrease by \$25
  - Hedge ratio = 86% x 40% x 7.2 / 9.8 = 25%
  - This type of glide-path would therefore lock-in improvements in funded status by purchasing bonds and increasing the hedge ratio only when the sponsor feels comfortable extending duration
  - Note: The distance between triggers (0.50%) might be too big and could result in inertia (i.e. never being able to reach the next trigger if interest rates don't increase enough) so would probably be better to have an increment of 0.25%
- Starting Point of the Asset Allocation:
  - The risk-seeking asset allocation could help improve the funded status of the plan if stock market performs well
- Monitoring Frequency:
  - Potential reduction of costs associated with the strategy (fewer trades, therefore lower transaction costs, lower costs associated with monitoring)
  - Note: Monitoring frequency is a bit low, which could lead to missed opportunities to capture gains
- Duration of Bonds Added to the Portfolio
  - The bonds currently held in the portfolio have a shorter duration than the plan's liabilities, so the bonds that will be added to replace equity will help achieve a better asset-liability match (increase the hedge ratio) more quickly which is suitable giving the short investment horizon (5 years)
- End State Objective:
  - Increasing the hedge ratio means that we are reducing risk and thus the funded status volatility before termination occurs
  - The plan sponsor wants to terminate the plan in 5 years, so a hedge ratio of 100% would protect the funded status from unexpected interest rate swings right before termination

**Sample answer for Option 2:**

- Starting Point of the Asset Allocation:
  - Immediate restructuring of the plan's asset allocation would help to partially lock in the plan's financial position (funded status = 86%)
  - The interest rate hedge ratio is low (25%) so if the interest rates decrease, the plan's financial position will be significantly affected if the plan assets are not immediately reallocated
  - Hedge ratio after the immediate restructuring = 41% (86% x 7.2 x 65% /9.8)
  - The risk-seeking asset could create a large deficit if the stock market does not perform well, and the investment horizon is short (5 years) so it's best to protect the current assets
  - But this option still leaves enough exposure to equity (35% in risk-seeking assets) to close the funded status gap
- Triggers:
  - Consistent with the end-state objective and Company ABC's main objective to increase the funded status and to stay fully funded until termination occurs
  - The distance between triggers is reasonable (2%): the triggers can be realistically reached
  - Sponsor has a certain control over the triggers (can make special contributions to increase the funded status)
- Monitoring Frequency:
  - Not too low and not too high, would result in a reasonable number of trades without missing good opportunities to capture gains
  - Reduce timing risk as we will move towards bonds more gradually than with Option 1
- Duration of Bonds Added to the Portfolio
  - At the end of the glide-path, assuming that the duration of the liability will remain the same, the hedge ratio will be 73% which would protect the funded status from unexpected interest rate swings right before termination
  - That said, since the plan is closed and frozen, the duration of liability will likely decrease over time
- End State Objective:
  - Consistent with Company ABC's primary objective which is to become fully funded and reduce cost at termination

### Examiner Report

Candidates were expected to pick an option and describe how it meets Company ABC's objectives. Full credit was available for both options. Candidates were not required to perform calculations, but could, to help them justify their recommendation. Partial credit was awarded when a candidate did not make a clear recommendation.
