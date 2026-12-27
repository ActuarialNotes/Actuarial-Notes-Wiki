---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5ff388bb34381956668cc6301f74cf4c759923965e2de1b74560d7c05a128261
  sources:
    - "Financial Stability Board, Principles for an Effective Risk Appetite Framework (2013), pp.2-3, sha256:618d59232ee9734ffad3a414e2873997f1fcc6b6b6b58f57ecb8b7e90e0443d5 — https://www.fsb.org/uploads/r_131118.pdf"
    - "IAA, Note on Enterprise Risk Management for Capital and Solvency Purposes (2009), pp.5 and 40-41, sha256:df5d8adc95bf28ef134f5356304d72cf90a5822d1462b269e1d1722d63127e20 — https://actuaries.org/app/uploads/2025/04/Note_on_ERM.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Risk Profile.md
---

A **Risk Profile** is an assessment, at one point in time, of the risks an insurer is exposed to. It is built up within each risk category and across all of them, and compared with the insurer's [[Risk Limit|limits]] and tolerance.

It answers a different question from the terms around it:

| Term | Question |
| --- | --- |
| Risk capacity | How much risk could we survive? |
| [[Risk Appetite]] | How much risk do we want to take? |
| Risk profile | How much risk are we taking now? |

A sound insurer keeps its profile inside its appetite, and its appetite inside its capacity.

> [!example]- Is this insurer's profile inside its tolerance? {Example}
> The insurer has $\$1{,}000$ million of capital. Its tolerance is to lose no more than 15% of it in a 1-in-200-year event. Its 1-in-200 losses, one risk at a time, are $\$90$ million for market risk, $\$80$ million for insurance risk and $\$40$ million for operational risk. Every pair of risks has a correlation of 25%.
>
> > [!answer]-
> > - The tolerance is $0.15(1{,}000) = \$150$ million.
> > - Added together, the three losses are $\$210$ million, which would break it.
> > - With the correlations, the total is $\sqrt{90^2 + 80^2 + 40^2 + 2(0.25)(90 \times 80 + 90 \times 40 + 80 \times 40)} = \sqrt{23{,}100} = \$152$ million.
> > - The profile is slightly outside the tolerance, even after [[Risk Diversification|diversification]].
> > - If market risk were cut to $\$85$ million, the total would be $\sqrt{21{,}925} = \$148$ million, inside the tolerance.

## Inherent and residual risk

Each risk is often rated twice:

- **Inherent risk** is the risk before any controls.
- **Residual risk** is what remains after the controls in place.

The gap shows how much the insurer relies on its controls. A risk with high inherent and low residual ratings is safe only while its controls work, so those controls should be tested first.

> [!example]- What does each of these ratings suggest? {Example}
> | Risk | Inherent | Controls | Residual |
> | --- | --- | --- | --- |
> | Catastrophe | High | Strong | Low |
> | Data breach | High | Weak | High |
> | Office supplies theft | Low | Strong | Low |
>
> - Catastrophe: the result depends on the reinsurance. Test that it would respond, and that the reinsurers would pay.
> - Data breach: this needs action. Name an owner, a date and the control to add.
> - Office supplies: the risk may be over-controlled. The money spent on it could be used elsewhere.

## What a profile records

For each risk, a profile usually lists:

1. a description, with its causes and consequences;
2. its category and owner;
3. the inherent rating;
4. the controls, and how effective they are;
5. the residual rating;
6. the action planned, with a date.

Business units assess their own risks and sign them off. The [[Risk Management Function|risk function]] checks that ratings are consistent, combines them, and reports the most important ones, often as a "top ten".

## Keeping it current

A profile changes when the business, the market or the controls change. Three kinds of evidence keep it up to date:

| Looks at | Evidence |
| --- | --- |
| The future | Risk assessments, [[Scenario Analysis]] and the [[Emerging Risk]] review |
| The present | Each [[Key Risk Indicator]], and limit reports |
| The past | Losses and incidents |

A plan changes the profile too. Before an acquisition or a new product, the insurer should draw the profile it expects afterwards and compare it with its appetite. The **desired risk profile** is the mix of risks the insurer wants to hold. The gap between it and today's profile guides what to buy, sell, hedge or reinsure.

> [!trap] Listing risks without combining them
> A list of ratings, each acceptable alone, does not show the total. Risks can share a cause, as when a storm brings claims, a reinsurer's default and an office closure at once. The profile must also be assessed across categories.
