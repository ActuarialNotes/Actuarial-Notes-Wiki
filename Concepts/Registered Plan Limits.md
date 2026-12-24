---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:4aef60280761b15f25ea7162dbef98c5f2eb23cc8509fef4dfe0f19c41d253a4
  sources:
    - "Justice Canada, Income Tax Regulations, 8301(6), 8504(1)-(6), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "Justice Canada, Income Tax Act, 146(1), 147(5.1), 147.1(8)-(9), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Canada Revenue Agency, MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE (December 1, 2026), table of limits, sha256:54c470f7c3bacd648baea3c25dd51dbcea69f142daf94393934ca02014ae56c3 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Registered Plan Limits.md
---

**Registered Plan Limits** are the most that can be contributed to, or earned in, tax-assisted retirement plans in Canada for a person in a year. They all come from one number, the **money purchase limit**, which rises with the average wage.

| Limit | How it is set | 2025 | 2026 |
| :--- | :--- | ---: | ---: |
| Money purchase (MP) | Indexed to the average wage | $\$33{,}810$ | $\$35{,}390$ |
| Defined benefit (DB), a year of service | One ninth of the MP limit | $\$3{,}756.67$ | $\$3{,}932.22$ |
| [[Registered Retirement Savings Plan\|RRSP]] dollar limit | The year before's MP limit | $\$32{,}490$ | $\$33{,}810$ |
| [[Deferred Profit-Sharing Plan\|DPSP]] | Half of the MP limit | $\$16{,}905$ | $\$17{,}695$ |
| [[Tax-Free Savings Account\|TFSA]] | Indexed to prices, to the nearest $\$500$ | $\$7{,}000$ | $\$7{,}000$ |

The factor of nine treats $\$9$ of contributions as worth $\$1$ a year of lifetime pension. It puts members of different plans on the same footing:

> $$DB\ \text{limit} = \frac{MP\ \text{limit}}{9}$$

> [!example]- At what earnings does each 2026 limit start to bind? {Example}
> The money purchase and RRSP limits allow 18% of pay up to a dollar maximum. A defined benefit provision allows 2% of pay a year up to the DB limit. Use the 2026 limits in the table.
>
> > [!answer]-
> > - Money purchase: $35{,}390 / 0.18 = \$196{,}611$.
> > - Defined benefit: $3{,}932.22 / 0.02 = \$196{,}611$. This is the same, because $9 \times 2\% = 18\%$.
> > - RRSP: $33{,}810 / 0.18 = \$187{,}833$ of 2025 earned income.

## Limits for a member

A member's total credits from every plan of an employer in a year are tested together. The [[Pension Adjustment|pension adjustment]] can't be more than the lesser of the money purchase limit and 18% of the year's compensation. RRSP room is then what is left:

> $$\text{RRSP room earned} = \min(18\%\ \text{of prior year earned income},\ \text{RRSP limit}) - \text{prior year PA}$$

> [!example]- How much RRSP room does each of these members earn for 2026? {Example}
> Both earned $\$110{,}000$ in 2025. One is in a [[Defined Contribution Plan|defined contribution]] plan with total contributions of 10% of pay. The other is in a [[Defined Benefit Plan|defined benefit]] plan that accrues 1.5% of pay a year.
>
> > [!answer]-
> > - 18% of $\$110{,}000$ is $\$19{,}800$, less than the 2026 dollar limit of $\$33{,}810$.
> > - Defined contribution: the PA is $\$11{,}000$, so room is $\$8{,}800$.
> > - Defined benefit: the PA is $9(1{,}650) - 600 = \$14{,}250$, so room is $\$5{,}550$.

## Limits for a defined benefit plan

The Regulations limit the pension as well as the yearly accrual:

- The accrual rate is at most 2% of pay a year.
- The lifetime pension at retirement is at most the lesser of 2% of the highest average indexed compensation and the DB limit, times years of service.
- A bridge benefit has its own limit, and so do the lifetime pension and bridge together. The formulas are on [[Income Tax Act#Maximum pension at retirement|the Income Tax Act page]].

## Limits by type of plan

| Plan | What is limited |
| :--- | :--- |
| Defined benefit | The pension earned, not the contributions |
| Defined contribution | Total employer and member contributions |
| Combination or hybrid | The sum of both credits |
| DPSP | Employer contributions, at half of the MP limit |
| [[Specified Multi-Employer Plan]] | Total contributions, at 18% of total pay |
| [[Group RRSP]] | Each member's own RRSP room |

> [!trap] Using the wrong year
> The RRSP limit for a year equals the money purchase limit of the year before. A PA for 2025 reduces RRSP room for 2026.
