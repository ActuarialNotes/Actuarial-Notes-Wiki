---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:00c3cc4c6d1b79aeb410eb67db47278270710f0bd9758c24e928674f0b2e9283
  sources:
    - "26 U.S.C. 411(d)(6), 2024 edition, sha256:14c2f12cffca6485d619fec2437e1af39af740376344fe6c63b5e66fd79cba99 — https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapD-partI-subpartB-sec411.htm"
    - "Treas. Reg. 1.411(d)-3(g)(6), sha256:b38c283ee3036b00fac8ff75e654e55b2b1ae3e5299fa3904e7827c20c828b79 — https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-26?chapter=I&subchapter=A&part=1&section=1.411(d)-3"
    - "Ontario Pension Benefits Act, R.S.O. 1990, c. P.8, s. 40, consolidation from November 30, 2026, sha256:5bb4264054d549d73f8050b322468ddd9ec756541ba4dcdad79bf0da08e2e282 — https://www.ontario.ca/laws/statute/90p08"
    - "Exam RET 101 curated past exam solutions, RETDAC/U Fall 2020 Q6, sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Subsidized Benefit.md
---

A **Subsidized Benefit** is a form or timing of a pension whose value is greater than the value of the member's [[Accrued Benefit|accrued pension]] in its normal form from the normal retirement age. The difference is the subsidy. The [[Plan Sponsor|plan sponsor]], or the plan's other members, pay for it, and only members who choose the subsidized form or date receive it.

For an offered benefit starting at age $y$, the subsidy is

> $$\text{Subsidy} = B_{\text{off}}\,\ddot{a}_{\text{off}} - B\;{}_{NRA-y}E_y\,\ddot{a}_{NRA}$$

- $B_{\text{off}}$ is the annual pension offered.
- $\ddot{a}_{\text{off}}$ is the annuity factor at age $y$ for the form offered.
- $B$ is the accrued pension payable for the member's life from the normal retirement age $NRA$.
- ${}_{NRA-y}E_y$ is the [[Pure Endowment|pure endowment]] factor from age $y$ to $NRA$.

When the two values are equal the benefit is [[Actuarial Equivalence|actuarially equivalent]] and there is no subsidy. U.S. tax regulations use the same comparison and call the excess a *retirement-type subsidy*.

> [!example]- What is the survivor pension worth to a married member who retires at 65? {Example}
> A plan pays married members a pension that continues at 60% to a surviving spouse, with no reduction for the extra cover. A member and spouse are both 65 and the accrued pension is $\$30{,}000$ a year. On the Standard Ultimate Life Table at 5%, $\ddot{a}_{65} = 13.5498$ and $\ddot{a}_{65:65} = 11.6831$.
>
> > [!answer]-
> > - The spouse's 60% pension starts at the member's death, so its factor is $0.60\,(13.5498 - 11.6831) = 1.1200$.
> > - The subsidy is $30{,}000 \times 1.1200 = \$33{,}601$.
> > - The single life pension is worth $30{,}000 \times 13.5498 = \$406{,}494$, so the married member's benefit is worth 8.3% more than a single member's.
> > - An actuarially equivalent pension would be $30{,}000 \times 13.5498/(13.5498 + 1.1200) = \$27{,}710$ a year.

## Where subsidies arise

| Feature | How it is subsidized |
| :--- | :--- |
| [[Early Retirement#Benefit subsidy|Early retirement]] | The plan reduces the pension by less than the actuarially equivalent amount, or not at all once an age and service condition is met. |
| Survivor pension | The joint and survivor form is paid with no reduction, or with a reduction that is too small. |
| [[Optional Form of Payment#Subsidy and sponsor risk|Optional forms]] | Fixed conversion factors have become more generous than current interest rates and mortality support. |
| Early retirement incentive | Extra years of age or service are credited for those who leave during a window. |
| [[Hybrid Plan#Cash balance plan|Cash balance plan]] | The account is credited with a rate above market rates. |

## Vested and non-vested subsidies

A subsidy is **vested** when the member has met every condition for it and would keep it on leaving today. It is **non-vested** while it still depends on staying in service to an age or service milestone.

- A vested subsidy is part of what the member has earned. It is valued as in the formula above.
- A non-vested subsidy is worth its amount at the milestone, discounted for interest and for the chance that the member leaves or dies first.

A non-vested subsidy grows sharply in value as the milestone gets close, which gives a member a strong reason to stay until then and to leave soon after.

> [!example]- What is this non-vested subsidy worth today? {Example}
> A member aged 57 will be able to retire on an unreduced pension at 60, a right worth $\$40{,}000$ at that age. The plan gives it only to members who are still employed at 60, and the probability that this member will be is 0.75. The interest rate is 5%.
>
> > [!answer]-
> > - The value today is $40{,}000 \times 0.75 / 1.05^3 = \$25{,}915$.
> > - If the member leaves at 57 the subsidy is lost and is worth nothing.

The distinction also matters when a plan is changed. In the U.S., section 411(d)(6) of the Internal Revenue Code, as it stood in December 2026, stops an amendment from removing a retirement-type subsidy on benefits earned before the change, for a member who meets the old conditions before or after the amendment. In Ontario, section 40 of the *Pension Benefits Act* counts an [[Ancillary Benefit|ancillary benefit]] as part of the member's pension once the member has met all the eligibility requirements for it.

## Subsidies in an early retirement offer

An **age credit** treats a member as older than they are, which removes or shrinks the early retirement reduction. A **service credit** adds years to the [[Retirement Benefit Formula|benefit formula]]. A sponsor can compare them by their value to the member.

> [!example]- Which is worth more to this member, a four-year age credit or a four-year service credit? {Example}
> A member aged 58 has 24 years of service and a final average salary of $\$80{,}000$. The plan pays 1.75% per year of service from 62, with an actuarially equivalent reduction for earlier retirement. On the Standard Ultimate Life Table at 5%, $\ddot{a}_{58} = 15.3901$, $\ddot{a}_{62} = 14.3861$ and ${}_4E_{58} = 0.81208$.
>
> > [!answer]-
> > - The accrued pension is $0.0175 \times 24 \times 80{,}000 = \$33{,}600$ from 62.
> > - The equivalent factor at 58 is $0.81208 \times 14.3861/15.3901 = 0.75910$, for a pension of $\$25{,}506$ now.
> > - The age credit treats the member as 62, so the full $\$33{,}600$ is paid now. The gain is $(33{,}600 - 25{,}506) \times 15.3901 = \$124{,}567$.
> > - The service credit adds $0.0175 \times 4 \times 80{,}000 = \$5{,}600$ to the accrued pension, or $\$4{,}251$ after the reduction. The gain is $4{,}251 \times 15.3901 = \$65{,}423$.
> > - The age credit is worth, and costs the plan, about 1.9 times as much.

## Reasons for and against

| | For | Against |
| :--- | :--- | :--- |
| Sponsor | It moves employees toward retiring when the business wants, and eases reductions in staff. | It costs money, and that cost depends on how many members use it. Skilled people may leave. |
| Members | It makes early retirement or cover for a spouse affordable. | Those who cannot use it get nothing from it. A single member receives less total value than a married one with the same service. |

Because members choose, a subsidy is an [[Embedded Option#Embedded options in pension plans|embedded option]] held against the plan. Its cost is only as good as the assumption about how many will take it.

> [!trap] Taking the reduced pension as a sign of no subsidy
> A pension that is reduced for early payment can still be subsidized. Compare the values: the benefit is subsidized whenever the reduction is smaller than the actuarially equivalent one.
