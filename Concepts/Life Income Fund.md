---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:9bc1d18b1e663fece6fd39194095ef5dc3020b865906534a133542953911bbb5
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Life Income Fund.md
---

A **Life Income Fund** (LIF) is a [[Registered Retirement Income Fund]] that holds [[Locking-In|locked-in]] pension money and limits how much its owner can withdraw each year. The minimum is the RRIF minimum. The maximum is meant to make the money last to about age 90. In Ontario, the maximum for a year is the greater of the previous year's investment earnings and

> $$W = \frac{C}{F}$$

- $C$ is the value of the fund at the start of the fiscal year.
- $F$ is the value of $\$1$ a year, paid at the start of each year until the end of the year in which the owner turns 90.

Schedule 1.1 of Ontario's Regulation 909 sets the interest rate for $F$. For the first 15 years it is the greater of 6% and the yield on long-term federal bonds in the previous November. After that it is 6%.

> [!example]- What are the least and the most this owner can withdraw? {Example}
> An owner turns 70 during the year and has a LIF of $\$300{,}000$ on January 1, when he is still 69. The fund earned $\$14{,}000$ last year, and long-term bonds yield 3.5%.
>
> > [!answer]-
> > - The payments run from this year to the year he turns 90, which is 21 payments. The rate is 6%, because it is greater than 3.5%.
> > - The annuity-due is $F = \ddot{a}_{\overline{21}|} = 12.4699$.
> > - The formula gives $300{,}000/12.4699 = \$24{,}058$. This is more than last year's earnings, so it is the maximum.
> > - The minimum uses his age on January 1: $300{,}000/(90 - 69) = \$14{,}286$.

## Starting and stopping

- Payments can't start before the earliest age at which the pension plan would have paid a pension.
- They must start by the end of the fund's second fiscal year.
- The owner can use the fund to buy a life annuity at any time.
- An owner who moves money into a newer Ontario LIF can take out up to half of it once, or move that half to an RRSP or RRIF.

At high ages the annuity factor becomes small and the maximum rises toward the whole balance. If the minimum is ever greater than the maximum, the minimum must be paid.

## Differences among jurisdictions

Each jurisdiction has its own locked-in accounts, with different names, rates and unlocking rules. The rules follow the pension, not the owner. An owner who earned a pension in Ontario and lives in British Columbia still has an Ontario LIF.

> [!trap] Using bond yields when they are below 6%
> The 6% floor raises the maximum. With a 3.5% rate, the annuity factor would be larger and the owner would be allowed less.
