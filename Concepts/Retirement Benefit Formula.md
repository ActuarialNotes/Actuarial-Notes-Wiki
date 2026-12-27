---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:20b508e8e4a9b37c02686102d82bf5321631e6cb4ce834afd58ba01e79a60972
  sources:
    - "Exam RET 101 curated past exam solutions, RETDAC/U Fall 2020 Q12, Spring 2023 Q1, Fall 2023 Q1 and Q6, sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf"
    - "SOA RET 101 March 2026 model solutions, Q5, sha256:8c81cfcf5e69d2e634aa675b85798ee3a843c5711a5be1471bd9e11100467c73 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ret101-solutions.pdf"
    - "SOA RET 101 July 2026 model solutions, Q1, sha256:653809476530743fc2c586120d9fb4748f9ab5fce85428eaa74e707a8da0a58e — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-ret101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Retirement Benefit Formula.md
---

A **Retirement Benefit Formula** is the rule in a [[Defined Benefit Plan|defined benefit plan]] that turns a member's service, and usually their pay, into the pension payable at the normal retirement age. In a [[Defined Contribution Plan|defined contribution plan]] its counterpart is the contribution formula, which fixes what goes into the account and leaves the pension open.

Most formulas credit a slice of pension for each year of service. With pay in the formula, the annual pension is

> $$B = \alpha\,n\,S^{\text{pen}}$$

- $\alpha$ is the accrual rate, such as 1.5% or 2%.
- $n$ is the years of credited service, up to any maximum the plan sets.
- $S^{\text{pen}}$ is the pensionable salary, averaged over the period the plan defines.

The pension [[Accrued Benefit|accrued]] before retirement uses the same formula with the service and average salary to date.

> [!example]- What annual pension does this member retire with? {Example}
> A plan pays 1.5% of the average of the last three years' salary for each year of service. A member retires after 28 years, with salaries of $\$78{,}000$, $\$80{,}000$ and $\$82{,}000$ in the last three.
>
> > [!answer]-
> > - The final average salary is $(78{,}000 + 80{,}000 + 82{,}000)/3 = \$80{,}000$.
> > - The pension is $0.015 \times 28 \times 80{,}000 = \$33{,}600$ a year.
> > - That is 42% of the final average salary, or $\alpha n$.

## Types of formula

| Formula | Annual pension | Example |
| :--- | :--- | :--- |
| Flat dollar | A dollar amount for each year of service | $\$65$ a month for each year of service |
| Flat percentage | A share of pay that does not depend on service | 45% of the final three-year average |
| Career average | $\alpha$ times the pay earned in every year of membership | 1.5% of each year's pay |
| Final average | $\alpha$ times service times the average pay over the last few years | 2% of the final three-year average for each year, up to 30 years |

A final average formula may use the *highest* consecutive years in place of the last ones, which protects a member whose pay falls near retirement. A formula can also apply a lower rate to pay below a threshold and a higher rate above it, to allow for [[Integration with Social Insurance|social insurance]].

## Effect of salary growth

A final average formula applies the member's last salaries to all past service, so the plan carries the pay increases up to retirement. A career average formula carries only the pay of each year, so early years count at early salaries unless the plan revalues them. The [[Replacement Ratio#Replacement ratio in a defined benefit plan|replacement ratio]] falls as salary growth rises under a career average formula, and changes much less under a final average one.

For salaries $S_1, S_2, \dots, S_n$, the career average pension is

> $$B = \alpha \sum_{t=1}^{n} S_t$$

A flat dollar formula ignores pay entirely. It must be amended, often through bargaining, to keep up with wages.

> [!example]- What does each formula pay this member after 30 years? {Example}
> A member starts at $\$50{,}000$ a year, gets a 3% raise at the end of each year and retires after 30 years. Compare 1.5% of career average pay, 1.5% of the final three-year average and $\$65$ a month, each for every year of service.
>
> > [!answer]-
> > - The salary in the last year is $50{,}000(1.03)^{29} = \$117{,}828$.
> > - Career pay adds up to $50{,}000\,(1.03^{30} - 1)/0.03 = \$2{,}378{,}771$, so the career average formula pays $0.015 \times 2{,}378{,}771 = \$35{,}682$, or 30.3% of the last salary.
> > - The final three-year average is $\$114{,}430$, so the final average formula pays $0.015 \times 30 \times 114{,}430 = \$51{,}493$, or 43.7%.
> > - The flat dollar formula pays $65 \times 12 \times 30 = \$23{,}400$, or 19.9%.

## Who gains from each formula

| Formula | Members | Sponsor |
| :--- | :--- | :--- |
| Flat dollar | Every member with the same service gets the same pension, a larger share of pay for the low paid. | The cost does not depend on future pay, but it rises whenever the dollar amount is raised. |
| Career average | A pay cut late in a career does little harm. Inflation before retirement does more. | The cost is easier to predict, since past accruals do not move with pay. |
| Final average | The pension keeps up with pay to retirement. Long-service members with rising pay gain most. | The plan bears salary risk on all past service. |

## Service and pay definitions

The same accrual rate can give very different pensions, depending on how the plan counts service and pay:

- **Credited service** may need a minimum number of hours in the year, may allow partial years, and may stop at a maximum.
- **Pensionable pay** may leave out bonuses and overtime.
- **The averaging period** may cover the last years or the highest years.

These rules matter most to a member who cuts back their hours before retiring. Lower pay enters the final average, and part-time years may earn no credit at all.

> [!example]- What happens to this member's pension if they work half-time for their last two years? {Example}
> A plan pays 2% of the final three-year average salary for each year of service and gives no credit for a part-time year. A member earning $\$80{,}000$ has 25 years of service and moves to half-time at half pay for two years before retiring. Compare this with a plan that uses the full-time equivalent salary and credits partial years.
>
> > [!answer]-
> > - Retiring now, the member would get $0.02 \times 25 \times 80{,}000 = \$40{,}000$ a year.
> > - After two half-time years, the final average is $(80{,}000 + 40{,}000 + 40{,}000)/3 = \$53{,}333$ and service is still 25 years.
> > - The pension falls to $0.02 \times 25 \times 53{,}333 = \$26{,}667$, a third lower, although the member worked longer.
> > - With annualized pay and partial credit, the average stays at $\$80{,}000$ and service rises by $2 \times 0.5$ to 26 years.
> > - The pension becomes $0.02 \times 26 \times 80{,}000 = \$41{,}600$.

## Contribution formulas

A defined contribution plan's formula may set a flat share of pay, a share that rises with age or service, or a [[Savings Plan|match]] on what the employee contributes. A higher rate above a pay threshold integrates the plan with social insurance. The sponsor's cost for the year is known once pay is known, and the retirement income depends on [[Defined Contribution Plan|the account's returns]].

> [!trap] Applying today's salary to a career average formula
> $\alpha n S$ with the last salary is right only for a final salary plan. Under a career average formula each year's accrual uses that year's pay, and the example's member would be overstated by almost half.
