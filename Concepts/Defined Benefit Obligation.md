---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:d96a0e5d41b2e0c16f74ef38b4c4912f1b30eb9a3d8b6f418c86c321ab6fc7af
  sources:
    - "IAS 19, paragraphs 8, 67 to 72, 75 to 91, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
    - "FASB, Statement No. 87, paragraph 17, sha256:35bde2a2b7adcf57dce79808360293746155e03c0a748bacfe360a901b56dc1d — https://storage.fasb.org/fas87.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Defined Benefit Obligation.md
---

A **Defined Benefit Obligation** (DBO) is the present value, before deducting any plan assets, of the future payments needed to settle the benefits employees have earned to date. It is the liability side of [[Pension Accounting|pension accounting]] under [[IAS 19]]. For one member of a final salary plan it is

> $$\text{DBO} = \alpha\, s\, \hat{S}\; p\; v^{\,n}\; \ddot{a}_r$$

- $\alpha$ is the plan's accrual rate, and $s$ is service to the valuation date.
- $\hat{S}$ is the pay the pension will be based on, projected to retirement.
- $p$ is the probability that the member stays until retirement at age $r$, which is $n$ years away.
- $v = 1/(1+i)$, with $i$ the [[Discount Rate|discount rate]].
- $\ddot{a}_r$ is the value at retirement of a pension of 1 a year.

Benefits payable on leaving early or on death are valued the same way and added.

> [!example]- What is the DBO for this member, and how much of it comes from future raises? {Example}
> A member aged 45 has 15 years of service and earns $\$80{,}000$. The plan pays 1.5% of final salary for each year of service from age 65. Pay grows 3% a year, the discount rate is 5%, and $\ddot{a}_{65} = 14$. Ignore leaving or dying before 65.
>
> > [!answer]-
> > - Projected pay is $80{,}000(1.03)^{20} = \$144{,}489$.
> > - The pension earned to date on that pay is $0.015 \times 15 \times 144{,}489 = \$32{,}510$ a year.
> > - The DBO is $32{,}510 \times 14/1.05^{20} = \$171{,}537$.
> > - On today's pay the pension is $\$18{,}000$ and its value is $\$94{,}976$.
> > - Future raises account for $\$76{,}561$, or 45% of the DBO.

## What counts

- **Service to date only.** Benefits for future service aren't in the DBO, but future raises on past service are.
- **Unvested benefits.** They are included. The chance that a member leaves before [[Vesting|vesting]] lowers the amount. It doesn't remove the obligation.
- **Best estimates.** The [[Actuarial Assumptions|assumptions]] are unbiased, with no margin. The employer chooses them, and the actuary advises.
- **Early or late service.** [[Benefit Attribution]] decides how much of the total benefit belongs to service so far.

Under U.S. rules the same quantity is the [[ASC 715#Three measures of a pension obligation|projected benefit obligation]].

## How it moves

Over a year the DBO changes by

> $$\text{DBO}_1 = \text{DBO}_0 + SC + I - B + PSC + L$$

- $SC$ is the current service cost.
- $I$ is interest on the obligation.
- $B$ is benefits paid.
- $PSC$ is [[Past Service Cost|past service cost]] from an amendment or curtailment.
- $L$ is the actuarial loss, negative for a gain. It is what is left after the other items.

A settlement would take out the obligation settled.

## Sensitivity to the discount rate

A small change $\Delta i$ in the discount rate changes the DBO by about

> $$\Delta\text{DBO} \approx -D \times \Delta i \times \text{DBO}$$

- $D$ is the obligation's [[Modified Duration|modified duration]].

> [!example]- How does the 45-year-old's DBO change if the discount rate falls from 5% to 4.5%? {Example}
> The member's DBO is $\$171{,}537$ at 5%. The payment stream is worth 14 per $\$1$ of pension at age 65. Keep that factor at 14, so only the 20 years to retirement are affected.
>
> > [!answer]-
> > - The modified duration for the 20 years is $20/1.05 = 19.05$.
> > - The estimate is $19.05 \times 0.005 = 9.5\%$, or $\$16{,}337$.
> > - Recalculated in full, the DBO is $32{,}510 \times 14/1.045^{20} = \$188{,}721$, an increase of $\$17{,}183$ or $10.0\%$.
> > - The estimate is low because of [[Convexity|convexity]]. A lower rate would also raise $\ddot{a}_{65}$, so the true increase is larger still.

> [!trap] Using today's pay for a final salary plan
> The DBO of a final salary plan uses pay projected to retirement. Current pay gives a smaller figure, which is close to what would be owed if the plan stopped today.
