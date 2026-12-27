---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:6ff5d1f5addd063b29d6d540439925d8748f363dd0a4fdf13d68a88f204b105f
  sources:
    - "IAS 19, paragraphs 8, 28 to 37, 57 to 66, 83, 103, 120 to 130 and 135 to 148, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/IAS 19.md
---

**IAS 19** is the international accounting standard on employee benefits, *Employee Benefits*. It sets how an employer measures, records and discloses pensions, retiree health plans and every other benefit it gives for service. For a [[Defined Benefit Plan|defined benefit plan]], the amount on the employer's balance sheet is

> $$\text{Net Liability} = \text{DBO} - A + E$$

- $\text{DBO}$ is the [[Defined Benefit Obligation|defined benefit obligation]], measured by the [[Projected Unit Credit Method|projected unit credit method]].
- $A$ is the [[Fair Value|fair value]] of the plan's assets.
- $E$ is the reduction in a surplus that the employer can't use, set by the [[IFRIC 14#The asset ceiling|asset ceiling]]. It is zero for a plan in deficit.

A negative result is an asset. The [[Discount Rate|discount rate]] is the market yield at the reporting date on high-quality corporate bonds of similar currency and term. Where a currency has no deep market in such bonds, government bond yields are used.

## Where each change goes

The net liability moves during the year for four reasons, and only two of them reach profit or loss:

| Change | Where it is reported |
| :--- | :--- |
| Service cost: current, [[Past Service Cost\|past]], and gains or losses on settlement | Profit or loss |
| Net interest: the discount rate times the net liability | Profit or loss |
| Remeasurements: [[Actuarial Gain and Loss\|actuarial gains and losses]], the asset return above or below net interest, and changes in the asset ceiling's effect | Other comprehensive income (OCI), never moved to profit later |
| Contributions paid by the employer | Cash. They don't affect profit |

> [!example]- What does this employer report in profit or loss and in OCI? {Example}
> Amounts are in $\$$ millions. The discount rate is 5%. Contributions and benefits are paid at the end of the year.
>
> | | DBO | Assets |
> | :--- | ---: | ---: |
> | Start of year | 240 | 210 |
> | Service cost | 9 | |
> | Contributions | | 14 |
> | Benefits paid | 12 | 12 |
> | End of year | 256 | 231 |
>
> > [!answer]-
> > - Net interest is $0.05(240 - 210) = 1.5$, so profit or loss bears $9 + 1.5 = 10.5$.
> > - The DBO was expected to be $240 + 9 + 12 - 12 = 249$. It is 256, so there is an actuarial loss of $7$.
> > - The assets were expected to be $210 + 10.5 + 14 - 12 = 222.5$. They are 231, a gain of $8.5$.
> > - OCI shows a net gain of $8.5 - 7 = 1.5$.
> > - The net liability goes from 30 to $30 + 10.5 - 1.5 - 14 = 25.0$, which is $256 - 231$.

## Other kinds of benefit

IAS 19 sorts [[Employee Future Benefit|employee benefits]] into four groups. The rules above are for post-employment benefits. In the other groups:

- **Short-term benefits**, such as wages, are recorded at the undiscounted amount as the employee works.
- **Other long-term benefits**, such as long-service leave, are measured like a pension, but remeasurements go to profit or loss.
- **[[Employment Termination Benefit|Termination benefits]]** are recorded when the employer is committed to them, not over service.

For a [[Defined Contribution Plan|defined contribution plan]], the expense is the contribution due for the year.

## Multi-employer and shared plans

An employer in a [[Multi-Employer Plan|multi-employer]] defined benefit plan records its share of the plan's obligation, assets and cost. If it can't get enough information to do that, it records only its contributions, as if the plan were defined contribution, and discloses why. An agreement that commits it to help fund a deficit is still a liability.

The label on the plan doesn't decide the treatment. Its terms do, including any obligation that goes beyond the formal terms. A [[Shared-Risk Pension Plan|shared-risk plan]] is defined contribution accounting only if the employer has no obligation to pay more when assets fall short.

## Disclosures

The notes have three aims, and each has its own content:

1. **Explain the plans and their risks.** The type of benefit, the funding rules, who governs the plan, unusual or concentrated risks, and any amendment, curtailment or settlement.
2. **Explain the amounts.** Opening-to-closing reconciliations of the obligation, the assets and the asset ceiling's effect. Assets split by class, and by whether they have a quoted price. The significant [[Actuarial Assumptions|actuarial assumptions]].
3. **Show the effect on future cash flows.** The sensitivity of the obligation to each significant assumption, any asset-liability matching strategy, the funding policy, next year's expected contributions, and the weighted average duration of the obligation.

> [!trap] Crediting assets with their expected return
> IAS 19 has no expected return on assets. Net interest applies the discount rate to the assets as well as the obligation, whatever the assets are invested in.
