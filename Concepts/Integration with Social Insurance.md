---
aliases:
  - Integration with Government Benefits
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e75ecc2a30bc52f75a4d7bde433698d1236564bca35998c244005a4037d9928e
  sources:
    - "Treas. Reg. 1.401(l)-3(b), sha256:811c0b03d1becea6801176632655ac1ca01a9bd73d07817ced78142c4e4f2940 — https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-26?chapter=I&subchapter=A&part=1&section=1.401(l)-3"
    - "Ontario Pension Benefits Act, R.S.O. 1990, c. P.8, s. 54, consolidation from November 30, 2026, sha256:5bb4264054d549d73f8050b322468ddd9ec756541ba4dcdad79bf0da08e2e282 — https://www.ontario.ca/laws/statute/90p08"
    - "Ontario Regulation 909 (General) under the Pension Benefits Act, s. 50, consolidation from July 1, 2026, sha256:7a6dd4efa9d80dc62434382b2f2f5114fff72fc9d8564e9db1ea949be4ff2652 — https://www.ontario.ca/laws/regulation/900909"
    - "SOA RET 101 November 2025 model solutions, Q3, sha256:e90363235374c66912ee24a1630759eaf8cb30df300cd507f74b68a25e56620b — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ret101-solutions.pdf"
    - "Exam RET 101 curated past exam solutions, RETDAC/U Spring 2022 Q13, Fall 2021 Q10, sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Integration with Social Insurance.md
---
**Integration with Social Insurance** is the design of a [[Retirement Plan|retirement plan]] so that its benefit, added to the government's [[Social Insurance|social insurance]] pension, replaces a similar share of pay for low and high earners. Social insurance covers pay only up to a ceiling, so it replaces a smaller share of a high earner's pay. An integrated plan makes up the difference by paying more on earnings above the ceiling, or by subtracting part of the government pension.

For a [[Defined Benefit Plan|defined benefit plan]] with two accrual rates, the annual pension is

> $$B = n\left[\alpha_1\,\min(S,\,L) + \alpha_2\,\max(S - L,\ 0)\right]$$

- $n$ is the years of credited service.
- $S$ is the pensionable salary.
- $L$ is the integration level, a pay threshold usually set near the social insurance earnings ceiling.
- $\alpha_1$ is the accrual rate on pay up to $L$.
- $\alpha_2$ is the higher accrual rate on pay above $L$.

> [!example]- What share of salary do the plan and government pension replace together for each member? {Example}
> A plan pays 1.3% a year on final average salary up to $\$60{,}000$ and 1.9% above it. The government pension replaces 25% of salary up to $\$60{,}000$ and nothing above. Two members retire after 30 years, one on $\$40{,}000$ and one on $\$120{,}000$. Compare with a plan paying a flat 1.6%.
>
> > [!answer]-
> > - The lower-paid member's plan pension is $30 \times 0.013 \times 40{,}000 = \$15{,}600$, or 39% of salary. The government pension adds 25%, for a total of 64%.
> > - The higher-paid member's plan pension is $30\,(0.013 \times 60{,}000 + 0.019 \times 60{,}000) = \$57{,}600$, or 48% of salary. The government pays $0.25 \times 60{,}000 = \$15{,}000$, or 12.5%, for a total of 60.5%.
> > - The flat 1.6% plan replaces 48% for both, so the totals are 73% and 60.5%.
> > - Integration narrows the gap between the two members from 12.5 points to 3.5, and costs less for the lower-paid member.

## Reasons to integrate

| For the sponsor | For members |
| :--- | :--- |
| It avoids paying twice for a benefit the sponsor already funds through social insurance contributions. | Total replacement is more even across pay levels. |
| It lowers the plan's cost. | Members move into retirement without a jump or a drop in income that depends on their pay level. |
| It avoids replacing more than 100% of pay for the low paid. | |

## Excess and offset formulas

The two-rate formula is the **excess** approach, also called step-rate. The **offset** approach starts from one rate on all pay and subtracts an amount for social insurance. With the offset stated as a share of covered pay for each year of service, the pension is

> $$B = n\left[\alpha\,S - \beta\,\min(S,\,L)\right]$$

- $\alpha$ is the gross accrual rate on all pay.
- $\beta$ is the offset rate.

The two are the same formula when $\alpha_2 = \alpha$ and $\alpha_1 = \alpha - \beta$. An older form of offset subtracts part of the member's actual or estimated government pension $G$:

> $$B = \alpha\,n\,S - k\,\frac{n}{N}\,G$$

- $k$ is the share of the government pension offset, such as 50%.
- $N$ is the service at which the full offset applies.

The factor $n/N$, capped at 1, keeps a short-service member from losing a career's worth of government pension against a few years of plan pension.

| | Excess | Offset by the government pension |
| :--- | :--- | :--- |
| Advantages | It is simple to explain and administer. The plan never has to estimate a government pension. | It coordinates directly with what the member receives, so it can aim at an exact total. |
| Disadvantages | The match with social insurance is only approximate, and members see a lower rate on lower pay. | It needs an estimate of the government pension, which may be wrong, and members see their plan pension being taken away. |

> [!example]- What does the offset plan pay each member, and which excess plan is it the same as? {Example}
> A plan pays 1.9% of final average salary less 0.6% of salary up to $\$60{,}000$, for each year of service. Two members retire after 25 years, one on $\$45{,}000$ and one on $\$150{,}000$.
>
> > [!answer]-
> > - The first member's pension is $25\,(0.019 \times 45{,}000 - 0.006 \times 45{,}000) = \$14{,}625$, or 32.5% of salary.
> > - The second member's pension is $25\,(0.019 \times 150{,}000 - 0.006 \times 60{,}000) = \$62{,}250$, or 41.5%.
> > - The equivalent excess plan pays $1.9\% - 0.6\% = 1.3\%$ up to $\$60{,}000$ and 1.9% above.

## Integration in a defined contribution plan

A contribution formula can be integrated in the same two ways:

- **Direct:** a lower rate on pay up to $L$ and a higher rate above it, such as 4% and 8%.
- **Indirect:** contributions only on pay above $L$, such as 8% of the excess.

The indirect form leaves members paid less than $L$ with nothing from the plan. It suits a plan that tops up another one, or a sponsor that treats social insurance as enough at that pay level.

> [!example]- What is contributed for each member under the two designs? {Example}
> The threshold is $\$60{,}000$. The direct design contributes 4% of pay up to it and 8% above. The indirect design contributes 8% of pay above it. One member earns $\$45{,}000$ and another $\$90{,}000$.
>
> > [!answer]-
> > - Direct: $0.04 \times 45{,}000 = \$1{,}800$ for the first member, and $0.04 \times 60{,}000 + 0.08 \times 30{,}000 = \$4{,}800$ for the second.
> > - Indirect: nothing for the first member, and $0.08 \times 30{,}000 = \$2{,}400$ for the second.

## Difficulties

Full coordination is rarely exact, for these reasons:

1. The government pension reflects a whole career, while the plan covers service with one employer.
2. The two define covered pay differently, for example in the ceiling or in whether bonuses count.
3. Their normal retirement ages can differ, so a member may need a [[Ancillary Benefit#Bridge benefits|bridge benefit]] between them.
4. Governments change social insurance benefits, which moves the total the plan was designed to reach.
5. Government pensions are often indexed, while the plan's pension may not be, so the balance shifts during retirement.
6. A career average plan does not fit a single threshold well, because the ceiling moves each year while past accruals stay fixed.

## Legal limits

Tax and pension law restrict how far a plan may favour the higher paid. Under U.S. Treasury Regulation 1.401(l)-3, as read in December 2026, a defined benefit excess plan's rate above the integration level may exceed the rate below it by no more than the smaller of 0.75 percentage points a year and the lower rate itself, before the reductions required for some integration levels and retirement ages. A plan that pays nothing below the level therefore fails.

In Ontario, section 54 of the *Pension Benefits Act* caps the reduction a plan may make for payments under the [[Canada Pension Plan]] or the Quebec Pension Plan, at the government pension times the member's credited years, up to 35, over 35 (Regulation 909, section 50). A plan registered since 1988 may not reduce a pension for Old Age Security, unless it succeeds an older plan that did. The reduction may not grow because those payments rise after the member leaves.

> [!trap] Applying the higher rate to all pay
> The higher rate $\alpha_2$ applies only to pay above $L$. A member paid $\$150{,}000$ under the 1.3% and 1.9% formula accrues 1.66% of pay a year.
