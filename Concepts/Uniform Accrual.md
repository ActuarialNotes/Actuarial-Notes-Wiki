---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:3ab30d1ff6430fc9d5687e23b093e3c9d7dc0fe237cf59b497f9b1e1cc132a56
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, s. 14.1, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Uniform Accrual.md
---

**Uniform Accrual** is a rule of pension law that a plan must let members earn their pensions gradually and evenly over their years of service. It stops a plan from giving most of the pension for the last few years, which would leave a member who quits early with very little.

Section 14.1 of Ontario's *Pension Benefits Act* states it this way: a pension plan must provide for the accrual of benefits "in a gradual and uniform manner". The same section says that the employer can't change the benefit formula or its contribution formula at its own discretion. The regulator can still register a plan that breaks the rule if the plan's circumstances justify it.

> [!example]- How much would a back-loaded formula cost a member who leaves early? {Example}
> Plan A gives 1.5% of final pay for each year of service. Plan B gives 0.5% for each of the first 20 years and 3.5% for each of the next 10. A member with pay of $\$80{,}000$ leaves after 15 years. Compare the pensions after 15 and 30 years.
>
> > [!answer]-
> > - After 30 years, Plan A gives $1.5\% \times 30 = 45\%$ of pay. Plan B gives $0.5\% \times 20 + 3.5\% \times 10 = 45\%$. The full career pensions are equal.
> > - After 15 years, Plan A gives $22.5\%$ of pay, or $\$18{,}000$ a year.
> > - Plan B gives $7.5\%$, or $\$6{,}000$ a year.
> > - Half of the career has earned one sixth of Plan B's pension, so Plan B is not uniform.

## What still counts as uniform

- A flat dollar amount for each year of service, and a fixed percentage of [[Retirement Benefit Formula|final average or career average pay]], are uniform.
- A formula that pays a lower rate on pay below the YMPE and a higher rate above it is uniform over time, because the same two rates apply every year. See [[Integration with Social Insurance]].
- A maximum number of years of service is allowed. Accrual stops, but the years that count are treated alike.
- An amendment may set a new rate for future service, as long as it applies evenly from then on.

## Effect on cost

Even accrual of the benefit doesn't make the cost even. The same 1.5% of pay is worth more to a member of 60 than to a member of 30, because it has fewer years to earn interest. Under [[Projected Unit Credit Method|unit credit]] funding, the [[Normal Cost|normal cost]] for one member rises with age even though the accrual is uniform.

> [!trap] Reading the rule as a limit on generosity
> The rule is about the pattern of accrual, not its size. The maximum rate comes from tax law, in the [[Registered Plan Limits|limits for registered plans]].
