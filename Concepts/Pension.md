---
aliases:
  - pension
  - pensions
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:de96088255f5692b8594a6b4a8eeefbb059548a97f00b7d933e17b0c7ed4e83b
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pension.md
---

A **Pension** is a pension benefit that is in payment. A pension benefit is the monthly, annual or other periodic amount that a member of a [[Pension Plan|pension plan]] is or will become entitled to during their lifetime, or that another person, such as a spouse, becomes entitled to on the member's death.

Ontario's Pension Benefits Act, part of Canada's [[Canadian Pension Legislation|pension legislation]], sorts a pension benefit by how the plan determines it:

1. **[[Defined Benefit Plan|Defined benefit]].** Any pension benefit that is not a defined contribution benefit or a target benefit. It is usually set by a formula in the plan.
2. **[[Defined Contribution Plan|Defined contribution]].** A pension benefit determined by the contributions paid by or for the member and the interest on them, on an individual account basis.
3. **[[Target Benefit Plan|Target benefit]].** A pension benefit from a [[Multi-Employer Plan|multi-employer plan]], where each employer's contributions are limited to a fixed amount and the benefit is determined in part by the value of the pension fund's assets, not on an individual account basis.

A [[Hybrid Plan|hybrid plan]] combines features of the defined benefit and defined contribution designs.

> [!example]- What kind of pension benefit is this? {Example}
> A member's pension is whatever the member's own account, built from the member's and the employer's contributions and the interest on them, can buy at retirement.
>
> > [!answer]-
> > - The benefit is determined by the contributions and the interest on them.
> > - It is tracked in the member's own account, so it is on an individual account basis.
> > - It is a defined contribution benefit.

## Immediate and deferred pensions

A pension benefit is immediate if it is to start within one year after the member becomes entitled to it. Any other pension benefit is deferred.

A joint and survivor pension is an immediate pension that continues at least until the later of the death of the member and the death of the member's survivor.

> [!example]- Is this pension immediate or deferred? {Example}
> A member aged 45 leaves their employer and is entitled to a pension starting at the plan's normal retirement age of 65.
>
> > [!answer]-
> > - The pension starts 20 years after the member becomes entitled to it.
> > - That is more than one year, so it is a deferred pension.

## Valuing a pension

A pension paid for the rest of a person's life is a [[Life Annuity|life annuity]]. The value at age $x$ of a pension of $B$ a year, paid monthly in advance for life, is

> $$B\,\ddot{a}^{(12)}_{x}$$

- $\ddot{a}^{(12)}_{x}$ is the value at age $x$ of an annuity of 1 a year, paid monthly in advance for life.

The longer the person lives, the more the pension pays in total, so its cost is exposed to [[Longevity Risk|longevity risk]].

> [!example]- What is the value at 65 of a pension of $\$20{,}000$ a year, paid monthly in advance, when $\ddot{a}^{(12)}_{65} = 13.0870$? {Example}
> - The value is $20{,}000 \times 13.0870$.
> - The pension is worth $\$261{,}740$ at 65.
