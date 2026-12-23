---
aliases: ["Control Cycle"]
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a84e58e56ebc3b813dd0ee925993ef010d699c60a4545815f7864f398cbb5366
  sources:
    - "SOA, FAP module objectives (2020), pp. 23-25 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11)"
    - "SOA, FAP introduction and objectives, pp. 7, 12 — https://www.soa.org/globalassets/assets/files/edu/2023/fap-intro-objectives.pdf (sha256 6f3f0072d6591e64044f885ffe6a670b62ff4f1b1749b4e85e22ef3eef5422a7)"
    - "IAA, Stress Testing and Scenario Analysis (2013), p. 21 (falling rates and guarantees) — https://actuaries.org/app/uploads/2025/04/StressTestingPaper.pdf (sha256 3444752f60c5d8086490b13e9754b47dba51ae84dff8fb99eecf873309935d4c)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Actuarial Control Cycle.md
---

An **Actuarial Control Cycle** is a framework for solving actuarial problems in three stages, in which the results of the solution are monitored and feed back into a new statement of the problem. The actuary manages the cycle to reach the best available solution and to keep it suited to conditions as they change.

The three stages are:

1. **Define the problem**: what risk is being managed, for whom, and within what constraints.
2. **Design the solution**: the product, price, reserve, investment strategy or model that addresses the problem.
3. **Monitor the results**: actual experience is compared with what was expected, and the differences are explained ([[Monitoring Results|monitoring results]]).

The third stage leads back to the first or the second. A deviation caused by a wrong assumption calls for a revised design, and one caused by a change in the environment may mean that the problem itself has changed.

> [!example]- How does the control cycle apply to an insurer selling a deferred annuity with a guaranteed interest rate? {Example}
> - **Define the problem**: the insurer promises a rate for years ahead, so it faces the risk that maturing assets are reinvested at lower rates.
> - **Design the solution**: it prices the guarantee, invests in assets whose cash flows match the expected benefits, and sets limits on the mismatch.
> - **Monitor the results**: each quarter it compares lapses, investment yield and the asset-liability mismatch with the pricing assumptions.
> - **Feedback**: rates have risen and lapses are twice the assumption. The problem now includes assets sold at a loss to pay surrenders, so the insurer restates it and revises the investment strategy and surrender charges.

## External forces

External forces are factors outside the actuary's sphere of influence. They fall in five categories:

- Cultural and social values.
- Demographics.
- Government.
- The economy and business, such as a fall in interest rates that makes old guarantees costly.
- The physical environment.

An external force can create a new problem, constrain the solutions available, change a problem being worked on, or make an existing solution unsuitable. A solution that was right when designed therefore still needs monitoring.

## The model control cycle

A model control cycle applies the framework to the choice and use of a [[Model Selection|model]]. The problem is defined, a model is matched to the problem, and the solution is designed with it. [[Model Validation]] and [[Model Governance]] cover the checks on the model itself.

> [!idea] The idea
> Actuarial solutions rest on assumptions about the future, so the work includes checking those assumptions against what happens and acting on the difference.
