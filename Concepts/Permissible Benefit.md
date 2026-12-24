---
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:fedd0ce83d5beebf646b11f57bf118e2e501db790852224e1f0e8bed09d1f64c
  sources:
    - "Justice Canada, Income Tax Regulations, 8503(2)-(3), 8504, 8505(2)-(4), 8306(2), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "Canada Revenue Agency, Registered Plans Directorate technical manual, chapter 13 (section 8505), approval conditions, sha256:2aa18245276270fbc85c091c1dbaeb4f3ff097c6a1d99e1e6b981be50c2aae73 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/registered-plans-directorate-technical-manual-12.html"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Permissible Benefit.md
---

A **Permissible Benefit** is a benefit that a [[Registered Pension Plan|registered pension plan]] is allowed to provide under the Income Tax Regulations. A plan that provides anything else can lose its registration. A [[Defined Benefit Plan|defined benefit]] provision has a closed list of benefits, each with its own limits.

| Benefit | Main limits |
| :--- | :--- |
| Lifetime pension | Equal periodic payments. Yearly accrual of at most 2% of pay, and a [[Income Tax Act#Maximum pension at retirement\|maximum at retirement]] |
| Cost-of-living increases | The rise in the Consumer Price Index, or a fixed rate of up to 4% a year |
| Bridge | No later than the month after age 65. At most the maximum Canada Pension Plan and Old Age Security pensions, less for a start before 60 or service under 10 years |
| Guarantee period | 15 years, or 5 years if there is also a survivor pension |
| Survivor pension | $66\frac{2}{3}\%$ of the member's pension for one person, with no reduction in the member's pension |
| Commutation | A single payment that is worth no more than the benefits given up |

> [!example]- Which of these features need changing? {Example}
> A draft plan has a 1.8% accrual rate, indexing at 5% a year, a bridge to age 65, and a normal form with a 70% survivor pension and a 10-year guarantee.
>
> > [!answer]-
> > - The accrual rate and the end date of the bridge are within the limits.
> > - Fixed indexing can't be more than 4% a year.
> > - A survivor pension of 70% is above $66\frac{2}{3}\%$, and a guarantee given with a survivor pension can't be longer than 5 years.
> > - A richer form can be offered as an option if the member's own pension is reduced to pay for it.

## Early retirement

A lifetime pension that starts early must be reduced by at least 0.25% for each month before the earliest of the dates on which the member:

- turns 60
- has 30 years of eligibility service
- has age plus service of 80
- becomes totally and permanently disabled

For public safety occupations the first three are 55, 25 years and 75 points. The reduction is a minimum. Most plans reduce by more, and an [[Actuarial Equivalence|actuarially equivalent]] reduction is close to twice as large.

> [!example]- What is the smallest reduction the tax rules allow this member? {Example}
> A member retires at exactly 56 with 21 years of service.
>
> > [!answer]-
> > - Age 60 is 48 months away, and 30 years of service is 108 months away.
> > - Age plus service is 77. Both grow, so 80 points is 18 months away.
> > - The earliest date is 80 points, so the smallest reduction is $18(0.25\%) = 4.5\%$.

## Downsizing programs

An employer that is cutting its workforce can ask the Minister to approve a downsizing program. Under it a plan can give extra lifetime pension, with no early retirement reduction required, to members who leave at 55 or older and are not connected with the employer. The extra pension covers at most the lesser of seven years and the time to age 65. It must start within two years of approval, unless the Minister sets another date.

The Canada Revenue Agency's [technical manual](https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/registered-plans-directorate-technical-manual-12.html) lists what a program has to show:

- **Net reduction.** The workforce in the locality is expected to fall within two years by at least the greater of 50 employees and 10%. New hires are subtracted from the departures.
- **Broadly applicable.** No more than 35% of the employees who could leave are in the top quarter of the locality's earners.
- **Non-discriminatory.** For the same age and service, the extra benefits don't favour higher-paid employees or members of the pension plan.

## Member contributions

A member's contributions to a defined benefit provision in a year can't be more than the lesser of these:

- 9% of compensation
- $\$1{,}000$ plus 70% of the member's [[Pension Adjustment|pension credits]] under defined benefit provisions for the year

> [!example]- Can this plan require contributions of 9% of pay? {Example}
> A member earns $\$60{,}000$ and accrues 1.25% of pay for the year.
>
> > [!answer]-
> > - The pension credit is $9(750) - 600 = \$6{,}150$.
> > - The second limit is $1{,}000 + 0.70(6{,}150) = \$5{,}305$.
> > - It is below $9\%$ of pay, $\$5{,}400$, so the most the member can pay is $\$5{,}305$ unless the Minister waives the condition.

> [!trap] Mixing up maximums and minimums
> The tax rules set the most a plan may give. Vesting, a minimum survivor pension and the 50% cost rule are pension standards, which set the least.
