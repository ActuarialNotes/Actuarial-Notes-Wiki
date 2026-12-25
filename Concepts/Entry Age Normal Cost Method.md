---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:dd6d96c657732bed762ef7d00c906bc4dc216bdfeb1859b63c1bf4c073606ad2
  sources:
    - "Winklevoss, Pension Mathematics with Numerical Illustrations, 2nd ed. (Pension Research Council), ch. 10, p. 145, sha256:74fba6d0b52a402134af346bf0d254c1ecdecbb8cbe20a8f29ee77e7f7e6c10e — https://pensionresearchcouncil.wharton.upenn.edu/wp-content/uploads/2015/09/0-8122-3196-1-10.pdf"
    - "SOA, Exam RET 201 curated past exam solutions, p. 9, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Entry Age Normal Cost Method.md
---

The **Entry Age Normal Cost Method** (EAN) is an [[Actuarial Cost Method|actuarial cost method]] that funds each member's projected pension with a level cost from the age at which the member joined the plan to the age at which the pension starts. The level cost is either a fixed percentage of pay or a fixed dollar amount. As a percentage of pay, it is

> $$k = \frac{PVFB_e}{PVFS_e}$$

- $PVFB_e$ is the present value, at the entry age $e$, of the member's projected benefits.
- $PVFS_e$ is the present value, at age $e$, of the member's future pay.

The [[Normal Cost|normal cost]] in any year is $k$ times that year's pay. For the level dollar version, replace $PVFS_e$ by the value at entry of an annuity of 1 a year paid while the member is in service.

> [!example]- What is this member's normal cost under EAN, as a dollar amount? {Example}
> A plan pays $\$60$ a month for each year of service, from age 65. A member joined at 40 and is now 50. The plan values an annuity of 1 a month from 65 at $\ddot{a}_{65}^{(12)} = 12.5$ a year. The interest rate is 5%, the probability that a member aged 40 is still in service at 65 is 0.60, and the value at 40 of 1 a year paid while in service to 65 is 12.0.
>
> > [!answer]-
> > - The projected pension is $60 \times 12 \times 25 = \$18{,}000$ a year.
> > - At age 40 it is worth $18{,}000(12.5)(0.60)(1.05)^{-25} = \$39{,}865.87$.
> > - The normal cost is $39{,}865.87/12.0 = \$3{,}322.16$ a year.
> > - It is the same at 50 as at 40, because the benefit doesn't depend on pay and the cost is level by design.

## Accrued liability

The accrued liability at age $x$ is what the past normal costs should have grown to. It is easier to find by looking forward, as the value of the benefits less the value of the normal costs still to come, which is

> $$AL_x = PVFB_x - k\,PVFS_x$$

- $PVFB_x$ and $PVFS_x$ are the present values at the member's age today.

> [!example]- What are this plan's EAN normal cost and accrued liability, from its aggregate figures? {Example}
> New members join at 25. For one of them, the future benefits are worth $\$90{,}000$ and future pay is worth $\$900{,}000$. For the whole plan, the pensions in payment are worth $\$40$ million, the active members' projected benefits are worth $\$110$ million, and their future pay is worth $\$650$ million. This year's payroll is $\$70$ million, and members contribute 4% of pay.
>
> > [!answer]-
> > - The normal cost is $90{,}000/900{,}000 = 10\%$ of pay, or $\$7.0$ million this year.
> > - Members pay 4%, so the employer pays 6%, or $\$4.2$ million.
> > - All benefits together are worth $40 + 110 = \$150$ million.
> > - The accrued liability is $150 - 0.10(650) = \$85$ million.

## Comparison with projected unit credit

| | EAN | [[Projected Unit Credit Method\|Projected unit credit]] |
|:--|:--|:--|
| What is level | The cost of each member's whole career | The benefit earned each year |
| Normal cost of a young member | Higher | Lower |
| Normal cost of an older member | Lower | Higher |
| Accrued liability before retirement | Larger | Smaller |
| Cost of a group whose average age rises | Steady as a share of pay | Rises |

EAN puts money in the fund sooner. Members' benefits are better secured if the plan stops early, and the sponsor's contributions are easier to budget. The price is a larger contribution in the early years.

> [!trap] Spreading today's liability instead of the liability at entry
> The normal cost uses the values at the entry age, not at today's age. Dividing today's $PVFB_x$ by today's $PVFS_x$ charges the member's past service to future years, which is the [[Aggregate Cost Method|aggregate method]] without its assets.
