---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:cbfc4f33b5fcfb23c3a15af02fa7ff334c1165140d1b2b78fa323927f3d1eb6e
  sources:
    - "IAS 19, paragraphs 70 to 74 and 157, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
    - "FASB, Statement No. 87, paragraphs 40 and 42, sha256:35bde2a2b7adcf57dce79808360293746155e03c0a748bacfe360a901b56dc1d — https://storage.fasb.org/fas87.pdf"
    - "FASB, Statement No. 106, paragraphs 43 and 44, sha256:4e576edbb3a614c54eab666d5db1cb272a89b7b6cfbb6e54e0233a2646aff1b0 — https://storage.fasb.org/fas106.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Benefit Attribution.md
---

**Benefit Attribution** is the assignment of a member's total benefit to the years of service that earn it. It decides how much of the benefit is already in the [[Defined Benefit Obligation|defined benefit obligation]] and how much is still to be charged as service cost. If the plan's formula is used, the share earned by the end of year $s$ is

> $$\text{Attributed Share} = \frac{B(s)}{B(S)}$$

- $B(s)$ is the benefit the formula gives for service to date.
- $B(S)$ is the benefit at the date when more service adds nothing material.

## When the straight line replaces the formula

Under [[IAS 19]] an employer follows the plan's formula. There is one exception. If later years earn a *materially higher* level of benefit than earlier years, the benefit is spread evenly instead, so the share is

> $$\text{Attributed Share} = \frac{s - s_0}{S - s_0}$$

- $s_0$ is the service at which service first leads to benefits, whether or not they are [[Vesting|vested]].
- $S$ is the service after which more service adds no material benefit, apart from raises in pay.

Raises in pay don't trigger the exception. They are already in the projected benefit.

> [!example]- How much of this member's pension is attributed to the first 10 years of service? {Example}
> A plan pays 1% of final salary for each of the first 10 years of service and 2.5% for each of the next 20. No service counts after 30 years. The member has 10 years and is expected to stay for 30.
>
> > [!answer]-
> > - The total pension is $10(1\%) + 20(2.5\%) = 60\%$ of final salary.
> > - The later rate is 2.5 times the earlier one, so the straight line applies.
> > - Each year is attributed $60\%/30 = 2\%$ of final salary.
> > - The first 10 years are attributed $10(2\%) = 20\%$ of final salary, a third of the pension. The formula alone would give only 10%.

> [!example]- How is this retiree health promise attributed under IAS 19? {Example}
> An employee joins at 35. The plan pays retiree health costs from age 60 to anyone who has at least 15 years of service on reaching 60. Extra service beyond 15 years adds nothing.
>
> > [!answer]-
> > - The 15 years from age 45 to 60 are enough on their own. Service from 35 to 45 changes neither the amount nor when it is paid, so age 45 is when service first leads to the benefit.
> > - The benefit is attributed to the 15 years from 45 to 60, so each year bears $1/15$.
> > - At 50 the obligation includes $5/15$ of the expected value of the benefit.
> > - At 40 it includes nothing.

## U.S. rules

- **Pensions (FASB Statement 87).** The plan's formula is used. If it gives a disproportionate share of the benefit to later years, the benefit builds up in proportion to service, up to the date it is first fully vested.
- **Other postretirement benefits (Statement 106).** An equal amount goes to each year from the hire date to the **full eligibility date**, when the employee has done everything needed to receive the full benefit. If the formula credits only service from a later date, attribution starts then. In the retiree health example, the U.S. rule could attribute the benefit from the hire date at 35, over 25 years.

## Benefits that don't depend on service

A disability benefit that is the same whatever the employee's service isn't attributed at all. Its cost is recorded when the disability happens.

> [!trap] Waiting for vesting to start the attribution
> A benefit is attributed from the first service that leads to it, even if the member would get nothing by leaving today. The chance of leaving before vesting reduces the probability in the calculation. It doesn't delay the start.
