---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2c83b291271d64f38ef1b749099c0418f482ccaaf5e0288b12cd4cb01808c5dc
  sources:
    - "Income Tax Act (Canada), ss. 147.1, 147.2(2), 207.5, 207.7, consolidation current to November 12, 2026, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Income Tax Regulations (C.R.C., c. 945), ss. 8300-8301, 8500-8504, 8515-8517, consolidation current to November 12, 2026, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Income Tax Act.md
---

The **Income Tax Act** is the federal statute that decides how Canadian income, including pension saving, is taxed. For a [[Registered Pension Plan|registered pension plan]] it sets the conditions of registration, and it and the Income Tax Regulations cap the benefits and contributions that get tax shelter. The rules below are those in force on November 12, 2026.

| | Tax treatment in a registered plan |
|---|---|
| Employer contributions | Deductible if eligible and paid in the year or within 120 days after it |
| Member contributions | Deductible by the member |
| Investment income | Exempt from tax in the trust |
| Pension payments | Taxed as the member's income when paid |

The [[Canadian Pension Legislation|pension benefits standards acts]] set minimum rights for members. The Income Tax Act sets maximums. A plan must satisfy both.

## Annual limits

The limits work through two amounts:

- The **money purchase limit** is the most that can go into a [[Defined Contribution Plan|defined contribution]] provision for a member in a year. It is indexed to the average wage.
- The **defined benefit limit** is the greater of $\$1{,}722.22$ and one ninth of the money purchase limit. It caps the pension earned for a year of service.

The plan reports a pension adjustment (PA) for each member each year, the sum of the member's pension credits. A plan can lose its registration if a member's PA is more than the lesser of the money purchase limit and 18% of the year's compensation. The credit under a [[Defined Benefit Plan|defined benefit]] provision is

> $$PC = 9 \times BE - 600$$

- $BE$ is the member's benefit entitlement, the yearly pension earned in the year, no higher than the defined benefit limit for the service in the year.

Under a money purchase provision the credit is the contributions made for the member by both sides. The PA reduces the member's [[Registered Retirement Savings Plan|RRSP]] room for the next year.

> [!example]- What is the largest defined contribution amount for this member of a combined plan? {Example}
> A member's compensation is $\$160{,}000$. The plan provides a defined benefit of 1% of earnings and has a defined contribution provision. The money purchase limit is $\$33{,}810$ and the defined benefit limit $\$3{,}756.67$.
>
> > [!answer]-
> > - The PA cap is the lesser of $0.18(160{,}000) = \$28{,}800$ and $\$33{,}810$, so $\$28{,}800$.
> > - The benefit entitlement is $\$1{,}600$, and its credit is $9(1{,}600) - 600 = \$13{,}800$.
> > - Member and employer together can contribute $28{,}800 - 13{,}800 = \$15{,}000$.

Two other adjustments correct for past service:

- A **past service pension adjustment** (PSPA) arises when past benefits are granted or improved. The plan needs a certification before it provides most of them.
- A **pension adjustment reversal** (PAR) restores RRSP room when a member leaves with less than the PAs assumed.

## Maximum pension at retirement

The yearly lifetime pension, before any early retirement reduction, is at most

> $$P_{\max} = \min\left(2\% \times \bar{E},\ DBL\right) \times S$$

- $\bar{E}$ is the member's highest average compensation, indexed to the year the pension starts.
- $DBL$ is the defined benefit limit for that year.
- $S$ is years of pensionable service.

The Regulations apply this test to the member's service as a whole. For years after 1990 in which the member was connected with an employer in the plan, such as a major shareholder, they apply it year by year, to 2% of that year's indexed compensation.

**Early retirement.** The pension is reduced by at least 0.25% for each month it starts before the earliest of these dates:

- age 60
- 30 years of service
- age plus service of 80 points

Public safety occupations use 55, 25 and 75. No reduction is needed for a member who is totally and permanently disabled.

**Bridge benefit.** A [[Ancillary Benefit|bridge]] ends no later than the month after the member turns 65. It is at most the maximum Canada Pension Plan and Old Age Security pensions. That amount is reduced by 0.25% for each month before 60, and in proportion for service under 10 years.

**Lifetime pension and bridge together.** The yearly total is at most

> $$DBL \times S + 25\% \times \bar{Y} \times \frac{S_1}{35} + 33.33\% \times \bar{Y}^{+} \times \frac{S_2}{35}$$

- $\bar{Y}$ is the average of the year's maximum pensionable earnings (YMPE) for the starting year and the two before it.
- $\bar{Y}^{+}$ is the average of the year's additional maximum pensionable earnings, over the starting year and up to four before it, counting only years after 2023.
- $S_2$ is service after 2023, and $S_1$ the rest, with 35 years counted at most in total.

Service before 2024 uses the 25% term alone, which is the form in the SOA's solutions for earlier years.

> [!example]- What lifetime pension and bridge can this member receive at 57? {Example}
> A member retires at the end of 2025 at exact age 57 with 12 years of service, 2 of them after 2023. Her highest average earnings are $\$210{,}000$. The plan pays 2% of average earnings for each year, unreduced, with a bridge of $\$12{,}000$ a year. The defined benefit limit is $\$3{,}756.67$. Take illustrative values of $\$26{,}000$ for the maximum public pensions, $\bar{Y} = \$68{,}800$ and $\bar{Y}^{+} = \$77{,}000$.
>
> > [!answer]-
> > - The plan formula gives $0.02(210{,}000)(12) = \$50{,}400$.
> > - Age 60 comes before 30 years of service and before 80 points, so the reduction is $36(0.25\%) = 9\%$.
> > - The largest lifetime pension is $3{,}756.67(12)(0.91) = \$41{,}022.84$.
> > - The largest bridge on its own is $26{,}000(0.91) = \$23{,}660$.
> > - The combined limit is $45{,}080.04 + 4{,}914.29 + 1{,}466.52 = \$51{,}460.85$.
> > - The bridge is therefore limited to $51{,}460.85 - 41{,}022.84 = \$10{,}438.01$.

**Forms of payment.** A guarantee period can run up to 15 years. With a survivor pension to a spouse, the most generous unreduced form is a joint and $66\frac{2}{3}$% survivor pension with a five-year guarantee.

## Transfers of commuted value

The part of a [[Commuted Value|commuted value]] that can move tax-free to a locked-in account is generally at most

> $$MTV = P \times F$$

- $P$ is the yearly lifetime pension given up.
- $F$ is the prescribed factor for the member's age: 9.0 under 50, 10.4 at 55 and 12.4 at 65.

Up to 65, factors between whole ages are interpolated. The bridge does not count in $P$. A member of 57 (factor 10.8) with a lifetime pension of $\$30{,}000$ and a commuted value of $\$480{,}000$ can transfer $30{,}000(10.8) = \$324{,}000$, and the other $\$156{,}000$ is taxable cash.

## Employer contributions

An employer's contribution to a defined benefit provision must be an **eligible contribution**. It needs an actuary's recommendation, approved by the Minister, based on a valuation dated no more than four years before the payment. The contribution can cover:

- the normal cost and any [[Going-Concern Valuation|going-concern]] unfunded liability
- the deficiency there would be if the plan were terminated at once, unless it is a designated plan
- an amount the pension standards law requires, unless it is a designated plan

An actuary can ignore surplus up to 25% of the actuarial liabilities. A plan with liabilities of $\$40$ million and assets of $\$52$ million has a surplus of $\$12$ million, and $\$10$ million of it can be ignored. The other $\$2$ million has to be used before the employer pays in again.

A designated plan is broadly one outside collective bargaining where more than half of the pension credits belong to people connected with the employer or paid more than 2.5 times the YMPE. Its contributions are also limited by a prescribed maximum funding valuation.

## Pensions above the limits

An employer can promise more than the Act allows, but only outside the registered plan. A [[Executive Retirement Plan|supplemental executive plan]] can be left unfunded or funded through a retirement compensation arrangement. Half of each contribution and of the arrangement's income goes to a refundable tax account that earns no interest, and it is refunded as benefits are paid.

> [!trap] Testing the bridge only on its own
> A bridge can be under its own limit and still take the total over the combined limit. Run all three tests.
