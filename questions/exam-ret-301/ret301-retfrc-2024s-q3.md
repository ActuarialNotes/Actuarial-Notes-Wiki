---
id: "ret301-retfrc-2024s-q3"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Going-Concern Valuation"
learning_objective: "Assumptions"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Going-Concern+Valuation
  - Concepts/Actuarial+Assumptions
  - Concepts/Funding+Rule
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:cc700d8d8424d1e99b0329ddb2f4d5e01fa17ffcc91a861e50ac3948e2625dab
  sources:
    - "Exam RET 301 curated past exam questions, pp. 16-18, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 35-37, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tab FRC-Spring24-Q3, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2024s-q3.md
---

Company ABC sponsors a defined benefit pension plan registered in Ontario that is closed to new participants. You are setting the going concern discount rate assumption for the actuarial valuation as at December 31, 2023.

The plan's target asset mix as stipulated in its Statement of Investment Policies and Procedures (SIPP) is as follows:

| Asset class | Target asset allocation |
|---|---|
| Long-term bonds | 40% |
| Canadian equities | 25% |
| Global equities | 25% |
| Real estate | 10% |

You are given the following information:

- The total investment management fees are expected to be 0.5%, of which 0.2% are for passive investment management only
- The non-investment related administrative expenses are expected to be 0.4%
- Long-term expected inflation of 2.2% per year
- Long-term expected real returns of the various asset classes are as follows:

| Asset class | Long-term expected real return |
|---|---|
| Long-term bonds | 2.5% |
| Canadian equities | 4.8% |
| Global equities | 5.0% |
| Real estate | 4.5% |

- 75% of the target allocation to long-term bonds meets the minimum credit rating per Ontario regulations
- Duration of the going concern liabilities is 15

**Non-fixed income component of the Provision for Adverse Deviations (PfAD):**

| % of non-fixed income assets | Closed plans | Open plans |
|---|---|---|
| 0% | 0% | 0% |
| 20% | 2% | 1% |
| 40% | 4% | 2% |
| 50% | 5% | 3% |
| 60% | 7% | 4% |
| 70% | 11% | 6% |
| 80% | 15% | 8% |
| 100% | 23% | 12% |

- Benchmark Yield of Government of Canada Long-Term Bonds (V39056) at December 31, 2023 is 3.0%

## Part a (3 points)

Calculate the best estimate going concern discount rate using the building block approach.

### Explanation

Nominal rate = real rate + inflation rate

Assumed investment return (real)

= 40% x 2.5% + 25% x 4.8% + 25% x 5.0% + 10% x 4.5%

= 3.9%

| Long-term expected inflation | 2.20% |
|---|---|
| Assumed investment return (real) | 3.90% |
| Additional returns for active management | 0.30% |
| Active investment management expenses | -0.30% |
| Passive investment management expenses | -0.20% |
| Non-investment management expenses | -0.40% |
| Net discount rate | 5.50% |

### Examiner Report

This question first asked candidates to determine a going concern discount rate and then introduced a de-risking glide-path investment strategy. Candidates who did well understood how the strategy could impact the determination of a going concern discount rate and that it would not impact the determination of the PfAD for the current valuation.

Most candidates properly adjusted the discount rate for expenses, however many candidates incorrectly added the weighted average real return to the long-term bond yield, rather than the long term expected inflation. It was also acceptable to increase the discount rate for a reasonable effect of diversification and rebalancing.

## Part b (3 points)

Company ABC is considering a de-risking glide-path investment strategy whereby the asset mix will be gradually shifted from equities into bonds, dependent on the solvency funded status of the plan. The final trigger in the de-risking glide-path is scheduled to occur when the plan is 100% funded on a solvency basis, at which point the asset mix of the plan would become:

| Asset class | End state target asset allocation |
|---|---|
| Long-term bonds | 80.0% |
| Canadian equities | 2.5% |
| Global equities | 2.5% |
| Real estate | 15.0% |

Describe the considerations for establishing a going concern discount rate for the next valuation if the de-risking glide-path investment strategy is adopted by Company ABC.

### Explanation

The actuary should give consideration to the implications of any investment policy with an asset mix that is expected to evolve over time, such as a glide-path, on the expected future investment returns on the plan's assets.

Future changes to the investment policy after the valuation date due to the glide-path investment strategy are not required, but still permitted to be reflected in expected investment return assumption.

If the actuary chooses to reflect the glide-path, they could determine the expected timing of changes in asset mix taking into account all relevant factors including the glide-path triggers, expected asset return, expected solvency liability growth, regulatory funding requirements, and the plan's funding policy.

Alternatively, regardless of the glide-path, the actuary may use a discount rate based on the yields of investment grade debt securities which would reasonably match projected benefit cash flows, with an appropriately low level of risk.

### Examiner Report

Candidates who did not perform as well provided general considerations for going concern discount rate determination, not specific considerations relating to a de-risking glide-path investment strategy.

## Part c (3 points)

Determine the PfAD applicable for a valuation at December 31, 2023 assuming Company ABC adopted the de-risking glide-path investment strategy and that the current target asset allocation in the SIPP has not changed.

### Explanation

A = 5% since the plan is closed

Fixed income assets

= Fixed income component + 50% x alternative investment component

= 75% x 40% + 50% x (25% x 40% + 10%) since only 75% meets the minimum credit rating in the regulations

= 40%

B = 7% based on 60% allocation to non-fixed income for a closed plan

Benchmark discount rate

= 0.5% + long term bond yield + 5% x allocation to non-fixed income + 1.5% x allocation to fixed income

= 0.5% + 3% + 5% x 60% + 1.5% x 40%

= 7.1%

C = 0% since the gross discount rate of 6.1% (net of active management expenses

only) from part (a) is less than the BDR = 7.1%

PfAD = A + B + C = 5% + 7% + 0% = 12%

### Examiner Report

Generally this part of the question was done well except that many candidates did not reflect that only 75% of the allocation to long-term bonds met the minimum credit rating.
