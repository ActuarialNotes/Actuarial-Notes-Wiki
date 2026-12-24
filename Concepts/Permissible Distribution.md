---
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:beb402e9b93096a6ff0a5fa815a6f78315c246b09b55cede75ac4871cc0dc40f
  sources:
    - "Justice Canada, Income Tax Regulations, 8502(d), 8503(20), 8517(1), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "Justice Canada, Income Tax Act, 147.3(1)-(4), (7), (10), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Permissible Distribution.md
---

A **Permissible Distribution** is a payment that the Income Tax Regulations let a [[Registered Pension Plan|registered pension plan]] make out of its funds. Any other payment makes the plan's registration revocable.

The main ones are:

- benefits paid under the plan as registered
- direct transfers to other registered plans
- a return of contributions to avoid losing registration, with reasonable interest
- a return of member contributions when an amendment also lowers their future contributions
- a payment of surplus under a defined benefit provision

> [!example]- Which of these payments can the plan make? {Example}
> The administrator is asked to (i) lend a member $\$20{,}000$ against her pension, (ii) return $\$3{,}000$ that a member contributed above the [[Pension Adjustment|pension adjustment]] limit, and (iii) pay the employer part of the surplus.
>
> > [!answer]-
> > - (i) No. A loan is not on the list, and a member's rights can't be used as security.
> > - (ii) Yes, if it is paid to avoid revocation. The amount is taxable when received.
> > - (iii) The tax rules allow it. Pension standards law and the plan's terms may not, so [[Surplus Ownership|surplus ownership]] has to be settled first.

## Direct transfers

A transfer that follows the rules is not taxed. The amount must be a single sum that goes directly from one plan to the other.

| From | To | Limit |
| :--- | :--- | :--- |
| Defined contribution account | RRSP, RRIF or another plan's defined contribution account | None |
| Defined contribution account | Defined benefit provision of another plan, to pay for the member's benefits there | None |
| Defined benefit, member leaving | RRSP, RRIF or a defined contribution account | The **maximum transfer value** |
| Defined benefit | Defined benefit provision of another plan, for the same members | None in general, but not to an [[Individual Pension Plan\|individual pension plan]] for service with an unrelated former employer |
| Either, on marriage breakdown | The spouse's RRSP, RRIF or pension plan | None |
| Either, on the member's death | The surviving spouse's RRSP, RRIF or pension plan | None |

Surplus can't be part of a transfer to an RRSP or RRIF.

## The maximum transfer value

> $$MTV = P \times F$$

- $P$ is the yearly lifetime pension given up, without bridge benefits.
- $F$ is the prescribed factor for the member's age.

| Age | Under 50 | 50 | 55 | 60 | 65 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| $F$ | 9.0 | 9.4 | 10.4 | 11.5 | 12.4 |

> [!example]- How much of this commuted value is taxed? {Example}
> A member aged exactly 55 gives up a lifetime pension of $\$24{,}000$ a year. The [[Commuted Value|commuted value]] is $\$335{,}000$. She has $\$15{,}000$ of unused RRSP room.
>
> > [!answer]-
> > - The most that can be transferred is $24{,}000(10.4) = \$249{,}600$.
> > - The other $\$85{,}400$ is paid in cash and taxed.
> > - She can contribute $\$15{,}000$ of it to an RRSP and deduct it, so $\$70{,}400$ is left to be taxed.

The factors don't move with interest rates, but commuted values do. When rates fall, more of a commuted value is above the limit and taxed.

If an amount above the limit is sent to an RRSP anyway, the excess is treated as paid to the member and then contributed. It is income, and it can also be an RRSP overcontribution.

> [!trap] Applying the limit to a defined contribution account
> The maximum transfer value applies when a defined benefit is commuted. The whole of a defined contribution account can move tax free.
