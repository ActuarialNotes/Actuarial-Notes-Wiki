---
id: "ret301-retfrc-2020f-q7"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Going-Concern Valuation"
learning_objective: "Assumptions"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Going-Concern+Valuation
  - Concepts/Actuarial+Assumptions
  - Concepts/Asset+Allocation
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6adc90b8b8d6711ef9748f2734e4fe274a13be617f80a4028557761d575b67d9
  sources:
    - "Exam RET 301 curated past exam questions, p. 3, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 3-5, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2020f-q7.md
---

ABC Company sponsors a single-employer defined benefit pension plan registered in Ontario. You are setting the going concern discount rate assumption for the actuarial valuation as at January 1, 2021.

You are given:

The plan is 80% funded on a solvency basis as at January 1, 2021.

The investment strategy of the plan includes a target asset allocation that changes over time depending on the solvency funded status of the plan, in accordance with the following table:

| Solvency funded ratio | Target Asset Allocation Equity | Fixed Income |
|---|---|---|
| 75% | 60% | 40% |
| 80% | 50% | 50% |
| 85% | 40% | 60% |
| 90% | 30% | 70% |
| 95% | 20% | 80% |
| 100% | 10% | 90% |

## Part a (6 points)

Describe the considerations in setting the best estimate going concern discount rate for the January 1, 2021 actuarial valuation.

### Explanation

Going concern discount rate should be a best estimate assumption modified to incorporate margins for adverse deviations, to the extent, if any, required by law

Two approaches to setting the best estimate assumption going concern discount rate:

1. Based on expected future investment returns on the assets of the pension plan

One accepted methodology for establishing a best estimate discount rate that reflects expected future investment returns is a building block approach:

- Determine best estimate long-term return for each asset class;
- Combine best estimate long term returns for each asset class reflecting the plan's asset allocation under the investment policy (with consideration for effect of diversification);
- Consider inclusion of an allowance for additional return from active management, where appropriate; and
- Make appropriate provision for expenses.

The discount rate should be based on a best estimate of the expected future investment return on the plan's assets over a relevant time frame. Typically, this will be a long-term horizon such as 20–30 years but a shorter-term perspective may be needed for very mature plans.

Since this pension plan employs a glide-path investment strategy, the actuary would make a judgement to reflect the anticipated timing and effect of the asset mix changes on the expected future investment returns on the plan's assets. In this case, the actuary must make an assumption for how the solvency funded position is expected to evolve by taking into account:

- Expected returns of each asset class
- Expected growth in liabilities
- Regulatory funding requirements
- Plan's funding policy

The going concern discount rate is then set reflecting that the asset mix is gradually shifted to the end-point of the glide path over X number of years.

2. Based on the yields of investment grade debt securities, considering the expected future benefit payments of the pension plan

The plan's current target asset mix and glide-path are irrelevant under this approach.

The yields of investment grade debt securities would reasonably match the projected benefit cash flows or have a duration comparable to that of the projected benefit cash flows. Take into account appropriate allowance for future plan expenses that are expected to be paid from the pension fund.

### Examiner Report

This question was intended to test candidates' knowledge of the approach for setting going concern discount rates for funding valuations, but in the context of a pension plan sponsor that has adopted a glide-path for the investment policy. There are two approaches to setting the best estimate assumption going concern discount rate: based on expected future investment returns on the assets of the pension plan or based on yields of investment grade debt securities. Most candidates sufficiently described the first approach and the "building block" methodology, but were expected to provide more information on how the investment policy (and glide path) should be incorporated. As for the yield curve approach, the majority of candidates failed to mention this as an option and therefore did not receive full marks. Candidates were expected to present this approach as an option and comment that the investment policy (and glide path) would be irrelevant.

## Part b (2 points)

ABC Company has committed to fully funding the solvency deficit over 5 years.

Describe the impact of this funding strategy on the going concern discount rate.

### Explanation

If the discount rate is based on the yields of investment grade debt securities, considering the expected future benefit payments of the pension plan, then the funding policy has no impact on the going concern discount rate.

Under the approach of using expected investment returns on the assets of the pension plan to determine the going concern discount rate, the incorporation of the glide path must also consider the funding policy. In years 1-4, the expected return on assets will decrease gradually, reducing the discount rate. The expected return from year 5 should be based on the allocation of the ultimate step in the glide-path (90% fixed income).
