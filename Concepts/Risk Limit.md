---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:96b9e713cdeaf7ac65a314a14cb1a11b5b3e58b428f5d5dc4662cf7f4724bc37
  sources:
    - "Financial Stability Board, Principles for an Effective Risk Appetite Framework (2013), pp.2-7, sha256:618d59232ee9734ffad3a414e2873997f1fcc6b6b6b58f57ecb8b7e90e0443d5 — https://www.fsb.org/uploads/r_131118.pdf"
    - "IAA, Note on Enterprise Risk Management for Capital and Solvency Purposes (2009), pp.33-34, sha256:df5d8adc95bf28ef134f5356304d72cf90a5822d1462b269e1d1722d63127e20 — https://actuaries.org/app/uploads/2025/04/Note_on_ERM.pdf"
    - "SOA CFE 101 curated past exam solutions, pp.45 and 151-155, sha256:48546a0b7e15397bbf5ba4fb3ff75ca216438fe489e42b285ae2b386311a6ff1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-101-solutions.pdf"
    - "SOA CFE 101 curated past exam questions, pp.84-85, sha256:5ff3e1a3ff8ded290cea66d3ce7ac5f32250324792d4752596db6f109432c92c — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-101-questions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Risk Limit.md
---

A **Risk Limit** is a measurable ceiling on a risk that a business line, portfolio or decision maker may take. Limits divide the insurer's risk tolerance among the people who take risks each day.

They sit at the end of a chain that starts with the board:

1. The [[Risk Appetite|risk appetite]] says which risks the insurer will take, and why.
2. The **risk tolerance** puts a number on the whole insurer, such as "lose no more than 15% of capital in a 1-in-200-year event".
3. Risk limits turn that number into rules that one manager can check.

The share of a limit already in use is its utilization, which is

> $$\text{Utilization} = \frac{\text{Current exposure}}{\text{Limit}}$$

> [!example]- How much more can this manager invest in issuer X? {Example}
> A bond portfolio is worth $\$800$ million, and its size will not change. Two limits apply. At most 2% may be in any one issuer, and at most 5% may be below investment grade. The manager holds $\$10$ million of issuer X, which is below investment grade, and $\$37$ million of bonds below investment grade in total.
>
> > [!answer]-
> > - The issuer limit is $0.02(800) = \$16$ million. Its utilization is $10/16 = 62.5\%$, and $\$6$ million is left.
> > - The quality limit is $0.05(800) = \$40$ million. Its utilization is $37/40 = 92.5\%$, and $\$3$ million is left.
> > - The manager can buy $\$3$ million more, unless another bond below investment grade is sold first.
> > - Every limit has to hold at once, so the smallest remaining room decides.

## Examples of limits

| Risk | A possible limit |
| --- | --- |
| Mortality | No more than $\$10$ million retained on one life |
| Credit | No more than 5% of bonds below investment grade |
| Interest rate | Dollar duration mismatch no more than 10% of assets |
| Reinsurance counterparty | No more than 25% ceded to one reinsurer, and none rated below A- |
| Currency | Unhedged mismatch no more than $\$10$ million per currency |
| Operational | Voluntary staff turnover no more than 8% a year |

## Hard and soft limits

- A **hard limit** must not be passed. A breach needs action, either at once or within a stated **cure period**.
- A **soft limit** is an early warning set inside the hard one. Passing it starts a discussion before the hard limit is reached.

> [!example]- What should happen to each of these three limits? {Example}
> | Measure | Soft limit | Hard limit | Now | Last quarter |
> | --- | ---: | ---: | ---: | ---: |
> | Bonds below investment grade | 4.0% | 5.0% | 3.0% | 3.0% |
> | Staff turnover | 7.0% | 8.0% | 7.8% | 6.9% |
> | Largest reinsurer's share | 20.0% | 25.0% | 26.0% | 28.0% |
>
> - Bonds: inside both limits, with no action needed.
> - Turnover: past the soft limit and rising. The owner explains the cause and the plan now, before the hard limit is reached.
> - Reinsurer's share: past the hard limit. It is improving, but it is still a breach. It is reported to the level the framework names, with a plan and a date to return inside the limit.

## Setting good limits

A useful limit is:

- linked to the tolerance, so that staying inside every limit keeps the insurer inside its tolerance
- specific, measurable, and reported often enough for the risk
- within the control of the person it applies to
- sensitive to the actual portfolio, including its concentrations
- based on the insurer's own capacity, and not only on regulatory minimums or what competitors do

Too few limits leave gaps. Too many cost more to monitor than they prevent, and hide the ones that matter. [[Stress Testing|Stress tests]] show whether limits that look safe one at a time would still hold together in a bad year.

Risks partly offset each other, so the sum of stand-alone limits can exceed the total tolerance. Where that is relied on, the [[Risk Diversification|diversification]] assumed should be stated and tested.

## When a limit is breached

1. Report the breach to the level the framework names.
2. Find out whether the exposure grew or the measure changed, for example because market values fell.
3. Choose a response: reduce the exposure, hedge or reinsure it, or allow a cure period.
4. Record who approved the choice, and check that the position returned inside the limit.
5. Ask whether the limit still fits the risk appetite, as a separate decision made afterwards.

> [!trap] Treating a limit as a target
> A limit marks the most that is acceptable, not the amount to aim for. A unit at 100% of every limit has no room for a market move to push it over. Unused room is not a failure to perform.
