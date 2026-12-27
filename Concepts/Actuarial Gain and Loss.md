---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:a664bb0964f1bfa7c730a2333ea3c8b23813f1d8c6aef8a56e5fcb1dd993b4ee
  sources:
    - "SOA, Exam RET 201 curated past exam solutions, pp. 47-48, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
    - "CIA, Standards of Practice (revised April 1, 2026), 3260.23, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Actuarial Gain and Loss.md
---

An **Actuarial Gain and Loss** is the difference between a pension plan's expected and actual [[Actuarial Accrued Liability|unfunded liability]] at the end of a period, which arises because experience differed from the assumptions. It is a gain when the plan is better off than expected and a loss when it is worse off. For one year, the gain is

> $$G = (UAL_0 + NC)(1+i) - C(1+i_C) - UAL_1$$

- $UAL_0$ and $UAL_1$ are the unfunded liabilities at the start and end of the year, on the same assumptions.
- $NC$ is the normal cost due at the start of the year.
- $i$ is the valuation interest rate.
- $C$ is the contribution paid.
- $i_C$ is the valuation interest on $C$ from the day it was paid to the end of the year.

> [!example]- Did this plan have a gain or a loss for the year? {Example}
> A plan starts the year with liabilities of $\$50.0$ million and assets of $\$44.0$ million. The normal cost at the start of the year is $\$2.0$ million, the valuation rate is 5.5% and the plan pays $\$3.0$ million in the middle of the year. At the end of the year the liabilities are $\$53.6$ million and the assets are $\$48.9$ million.
>
> > [!answer]-
> > - The unfunded liability at the start is $50.0 - 44.0 = \$6.0$ million.
> > - With no surprises it would have grown to $(6.0 + 2.0)(1.055) - 3.0(1.055)^{0.5} = \$5.359$ million.
> > - The actual unfunded liability is $53.6 - 48.9 = \$4.7$ million.
> > - The plan had a gain of $\$0.659$ million.

## Gain and loss by source

A [[Going-Concern Valuation|going-concern valuation]] report splits the total among the causes, so that the sponsor can see which assumptions are being missed.

| Source | Gain when | Loss when |
|:--|:--|:--|
| Investment | The fund earns more than the valuation rate. | It earns less. |
| Pay | Pay rises less than assumed. | It rises more. |
| Mortality of pensioners | More pensioners die than assumed. | Fewer die. |
| Retirement | Fewer members take a [[Subsidized Benefit\|subsidized]] early pension. | More take one. |
| Termination | Members who leave take less than the liability held for them. | They take more. |
| Inflation | Indexed pensions rise less than assumed. | They rise more. |

The investment gain is the actual return less the expected return:

> $$G_{\text{inv}} = I - \left[i\,F_0 + \sum_j CF_j\left((1+i)^{1-t_j} - 1\right)\right]$$

- $I$ is the investment income for the year, after expenses.
- $F_0$ is the assets at the start of the year.
- $CF_j$ is a cash flow into the fund at time $t_j$ in the year, negative for a payment out.

> [!example]- What is the investment gain or loss? {Example}
> A fund starts the year at $\$80$ million. Contributions of $\$5$ million arrive and pensions of $\$4$ million are paid, both in the middle of the year. The fund ends the year at $\$83.6$ million. The valuation rate is 5%.
>
> > [!answer]-
> > - The income is $83.6 - 80 - 5 + 4 = \$2.6$ million.
> > - The expected income is $0.05(80) + (5 - 4)(1.05^{0.5} - 1) = \$4.025$ million.
> > - The plan has an investment loss of $\$1.425$ million.

## What is not a gain or loss

A change in the assumptions, a change in the cost method and a [[Plan Amendment|plan amendment]] also move the unfunded liability. They are decisions, not experience, so each is measured on its own line. Reports use the words more broadly: paragraph 3260.23 of the CIA's Standards of Practice counts the effect of a change in method, assumptions or plan provisions among the gains and losses a report describes and quantifies.

## What happens to it

Under [[Projected Unit Credit Method|unit credit]] or [[Entry Age Normal Cost Method|entry age normal]] funding, a loss adds to the unfunded liability and is paid off with special payments, while a gain reduces it. Under the [[Aggregate Cost Method|aggregate method]] both go straight into the future normal cost.

> [!trap] Treating contributions above the minimum as a gain
> An extra contribution reduces the unfunded liability, but it isn't a gain. The formula takes $C$ out before it measures the difference.
