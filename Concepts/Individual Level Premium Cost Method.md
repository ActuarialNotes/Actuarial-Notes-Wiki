---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:f1054c970ae8cd0d7738c0f1640b3d110b25455af8eec6a2f599f790fd25cd38
  sources:
    - "Winklevoss, Pension Mathematics with Numerical Illustrations, 2nd ed. (Pension Research Council), ch. 10, p. 146, sha256:74fba6d0b52a402134af346bf0d254c1ecdecbb8cbe20a8f29ee77e7f7e6c10e — https://pensionresearchcouncil.wharton.upenn.edu/wp-content/uploads/2015/09/0-8122-3196-1-10.pdf"
    - "SOA, Exam RET 201 curated past exam solutions, p. 47, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Individual Level Premium Cost Method.md
---

The **Individual Level Premium Cost Method** is an [[Actuarial Cost Method|actuarial cost method]] that funds each member's projected pension with a level cost from the age at which the member first enters the valuation to the retirement age, the way an insurer charges a level premium. When the projected pension rises, the increase gets a level cost of its own, from the member's age at that time. For a level dollar cost, the [[Normal Cost|normal cost]] at age $x$ is

> $$NC_x = NC_{x-1} + \frac{\Delta PVFB_x}{\ddot{a}_{x:\overline{r-x}|}}$$

- $NC_{x-1}$ is last year's normal cost, which continues unchanged.
- $\Delta PVFB_x$ is the present value of the part of the projected benefit that was added this year.
- $\ddot{a}_{x:\overline{r-x}|}$ is the value of 1 a year, paid in advance while the member is in service, from age $x$ to the retirement age $r$.

In the member's first year, $NC_{x-1}$ is zero and $\Delta PVFB_x$ is the value of the whole projected benefit.

> [!example]- What is this member's normal cost before and after the raise? {Example}
> A plan's projected pension for a member aged 45 is $\$20{,}000$ a year from 65. Use $i = 5\%$, $\ddot{a}_{65} = 12.0$ and no decrements before 65. At 50, a raise lifts the projected pension to $\$24{,}000$.
>
> > [!answer]-
> > - At 45 the pension is worth $20{,}000(12.0)(1.05)^{-20} = \$90{,}453.48$.
> > - The annuity-due for 20 years is $13.08532$, so the normal cost is $\$6{,}912.59$ a year.
> > - At 50 the extra $\$4{,}000$ is worth $4{,}000(12.0)(1.05)^{-15} = \$23{,}088.82$.
> > - The annuity-due for 15 years is $10.89864$, so the raise adds $\$2{,}118.50$ a year.
> > - The normal cost from 50 is $\$9{,}031.10$. It rises by 31% for a pension that rises by 20%, because the raise has only 15 years to be paid for.

## Past service

The method starts from the member's age when the plan starts, not from the age of hire. A member who joins the plan at 45 with ten years of past service has the whole pension funded from 45 to 65, past service included. The plan begins with no accrued liability and no unfunded liability. Afterwards, the accrued liability is the value of the projected benefits less the value of the normal costs already set, which is

> $$AL_x = PVFB_x - NC_x\,\ddot{a}_{x:\overline{r-x}|}$$

The [[Entry Age Normal Cost Method|entry age normal method]] acts as if the normal cost had been paid since the age of hire, so it has an accrued liability for past service on the first day.

## When it suits a plan

| Advantage | Disadvantage |
|:--|:--|
| Each member's cost is separate and easy to explain. | An older member with past service is very expensive. |
| It matches a plan funded with individual insurance contracts. | Each raise adds a layer that must be tracked. |
| Benefits are fully funded at retirement if experience follows the assumptions. | A raise near retirement causes a jump in cost. |

A small plan with a few members can use it. A large plan usually prefers a method that spreads costs over the group.

> [!trap] Recalculating the whole cost after a raise
> Only the increase in the projected benefit is spread from the member's new age. The cost set at 45 stays as it was.
