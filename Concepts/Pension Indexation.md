---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b96ade8024a0598288021de1908e518ff27d829afb36feeb4a181ff764b4030b
  sources:
    - "SOA RET 101 March 2026 model solutions, Q3, sha256:8c81cfcf5e69d2e634aa675b85798ee3a843c5711a5be1471bd9e11100467c73 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ret101-solutions.pdf"
    - "Exam RET 101 curated past exam solutions, RETDAC/U Fall 2023 Q9, sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pension Indexation.md
---

A **Pension Indexation** provision is a plan rule that raises pensions, usually once a year after they start, to offset some or all of the purchasing power lost to [[Inflation|inflation]]. In the U.S. each increase is called a cost-of-living adjustment (COLA). Indexation can also apply before retirement, to the pension a member has already earned.

A pension that starts at $B_0$ and is increased at each year end is

> $$B_t = B_{t-1}\,(1 + g_t)$$

- $B_t$ is the annual pension after $t$ increases.
- $g_t$ is the increase the plan's rule gives for year $t$.

For a rule that pays a share of inflation between a floor and a cap, the increase is

> $$g_t = \min\left(g_{\max},\ \max\left(g_{\min},\ p\,\text{CPI}_t\right)\right)$$

- $\text{CPI}_t$ is the change in the Consumer Price Index over the year.
- $p$ is the share of inflation covered, 100% for full indexation.
- $g_{\min}$ is the floor, commonly 0%.
- $g_{\max}$ is the cap, if the plan has one.

> [!example]- What is this pension after four years under each rule? {Example}
> A pension of $\$30{,}000$ a year is in payment, and inflation over the next four years is 3%, 6%, $-1\%$ and 2%. Compare full CPI, CPI capped at 3%, 50% of CPI and a fixed 2% a year. The three CPI rules have a floor of 0%.
>
> > [!answer]-
> > - Full CPI gives $30{,}000 \times 1.03 \times 1.06 \times 1 \times 1.02 = \$33{,}409$.
> > - The 3% cap binds in the second year, giving $30{,}000 \times 1.03 \times 1.03 \times 1 \times 1.02 = \$32{,}464$.
> > - Half of CPI gives $30{,}000 \times 1.015 \times 1.03 \times 1 \times 1.01 = \$31{,}677$.
> > - The fixed rate gives $30{,}000 \times 1.02^4 = \$32{,}473$, rising even in the year prices fell.
> > - Prices rose $1.03 \times 1.06 \times 0.99 \times 1.02 = 1.1025$ times, so only the full CPI pension, up 11.4%, kept pace.

Without indexation a level pension loses ground every year. At 2% inflation it buys 67% as much after 20 years, and at 3% it buys 55%.

## Types of indexation

| Type | Increase | Who bears inflation risk |
| :--- | :--- | :--- |
| Full CPI | The change in the index | The plan |
| Partial or capped | A share of CPI, or CPI up to a cap | Shared. The retiree loses most when inflation is high. |
| Fixed rate | The same percentage every year | The retiree bears inflation above the rate. The plan pays the increase even when prices don't rise. |
| Conditional | Paid only if the plan's return or funded status passes a test | Mostly the retiree |
| Ad hoc | Granted at the sponsor's discretion | The retiree |

Automatic indexation is common in public sector plans and much less common in private ones.

Seen as an [[Embedded Option|embedded option]], a 0% floor is a put on inflation that the retiree holds, and a cap is a call on inflation that the plan holds.

## Value of indexation

If the pension of $B$ increases at a constant rate $g$ and is discounted at $i$, its value at age $x$ is that of a level pension at a lower interest rate:

> $$B\,\ddot{a}_x\big|_{j}, \qquad 1 + j = \frac{1+i}{1+g}$$

- $\ddot{a}_x\big|_j$ is the [[Annuity Due|life annuity-due]] factor at the rate $j$.

The younger the retiree, the more indexation costs, because more increases are still to come. Rules with a floor or cap are worth more or less than the same rule valued at average inflation, since the limits bind only in some years. They are valued with a stochastic model or option formulas.

> [!example]- How much does 3% indexation add to the value of this pension? {Example}
> A member retires at 60 on $\$24{,}000$ a year, paid annually in advance, with 3% increases each year. On the Standard Ultimate Life Table, $\ddot{a}_{60} = 14.9041$ at 5%.
>
> > [!answer]-
> > - The equivalent rate is $j = 1.05/1.03 - 1 = 1.942\%$, at which the factor is $21.1545$.
> > - The level pension is worth $24{,}000 \times 14.9041 = \$357{,}698$.
> > - The indexed pension is worth $24{,}000 \times 21.1545 = \$507{,}708$.
> > - Indexation adds $\$150{,}010$, or 42%.

## Conditional indexation

A conditional rule pays increases only when the plan can afford them. Two tests are common:

- **Investment return.** The increase is the return above a hurdle rate, or CPI is paid only if the return passes the hurdle.
- **Funded status.** The increase is paid only while the plan's assets are at least a stated share of its liabilities. [[Target Benefit Plan#Base and ancillary benefits|Target benefit]] and [[Shared-Risk Pension Plan|shared-risk]] plans use this form.

A return test alone is a weak protection for the plan. A single good year can trigger a permanent increase in a plan that is badly underfunded, and high inflation can arrive in the same year. Adding a funded status test, raising the hurdle, or paying only part of CPI limits that cost. Increases already granted are usually kept, so the change is made for future increases or future service.

> [!example]- What does each rule pay this year? {Example}
> A plan is 75% funded. Its fund earned 9% and inflation was 7%. Rule A pays full CPI if the return is above 4%. Rule B pays 60% of CPI if the return is above 7% and the plan is at least 85% funded. The annual pensions total $\$50$ million.
>
> > [!answer]-
> > - Under Rule A the return of 9% passes the 4% hurdle, so pensions rise 7%. That adds $\$3.5$ million a year for the retirees' lives, in a plan with only 75% of the assets it needs.
> > - Under Rule B the return passes the hurdle but the funded status does not, so nothing is paid.
> > - Rule B protects the plan. The cost is that a pension buys 6.5% less than a year earlier, since $1/1.07 = 0.935$.

## Effects on each party

| Party | Automatic indexation | No indexation |
| :--- | :--- | :--- |
| Retirees | Their standard of living is protected, within any cap. | Their pension buys less each year, and most of all for those who live longest. |
| Sponsor | The cost is higher and moves with inflation. | The cost is fixed in dollars, but there may be pressure for ad hoc increases. |
| Taxpayers, in a public plan | They fund the cost of high inflation. | They bear less risk. |

Limiting who qualifies also controls the cost. A plan may start increases only at a set age, or only after some years of retirement, but retirees who don't yet qualify then lose the most purchasing power in a period of high inflation.

> [!trap] Valuing indexation by subtracting rates
> The equivalent rate is $(1+i)/(1+g) - 1$, which is slightly lower than $i - g$. With 5% interest and 3% increases it is 1.94%, and using 2% understates the value.
