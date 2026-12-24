---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:f5a1fc36c855209e7e15b752afc31b9d30ac594a9bd6d6f73ef8e75ca8d03959
  sources:
    - "Justice Canada, Income Tax Act, 207.5(1)-(2), 207.6(2), 207.61, 207.7, 207.71, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Canada Revenue Agency, Retirement Compensation Arrangements, overview; general information, sha256:188bc71cadd78954e20ed7849bb0108205842fb74e36657155e88eb5729de857 — https://www.canada.ca/en/services/taxes/income-tax/trust-income-tax/retirement-compensation-arrangements-guide.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Retirement Compensation Arrangement.md
---

A **Retirement Compensation Arrangement** (RCA) is a plan outside the registered pension rules in which an employer pays a custodian to fund benefits for employees after they retire or leave. It is the main way to fund a [[Executive Retirement Plan|supplemental executive retirement plan]] in Canada, and it has no limit on contributions or benefits.

The price is a **refundable tax**. It is paid to the Canada Revenue Agency, earns no interest, and comes back as benefits are paid. The balance at the end of a year is

> $$R = 50\%\left(\text{contributions} + \text{net income and gains} - \text{distributions}\right)$$

with the sums taken from the start of the arrangement.

> [!example]- What refundable tax does this RCA pay in its first two years? {Example}
> An employer contributes $\$200{,}000$ at the start of year 1. The invested half earns 5% a year. In year 2 the RCA pays benefits of $\$60{,}000$ at the end of the year.
>
> > [!answer]-
> > - Half of the contribution, $\$100{,}000$, is remitted, and $\$100{,}000$ is invested.
> > - Year 1 income is $\$5{,}000$, so the refundable tax balance is $0.5(205{,}000) = \$102{,}500$. Another $\$2{,}500$ is paid.
> > - Year 2 income is $0.05(102{,}500) = \$5{,}125$. The balance is $0.5(200{,}000 + 10{,}125 - 60{,}000) = \$75{,}062.50$.
> > - The balance falls by $\$27{,}437.50$, which is refunded.

Because half of the money earns nothing, an RCA invested at $i$ grows at about $i/2$.

## Tax treatment

| Who | Treatment |
| :--- | :--- |
| Employer | Deducts its contributions in the year they are made |
| Employee | Taxed when benefits are received. Required contributions are deductible if they are no more than the employer's |
| RCA trust | Exempt from ordinary income tax. Pays the 50% refundable tax |

An arrangement isn't an RCA if it is one of the plans the Act treats separately, such as a registered pension plan, a DPSP, a [[Group RRSP|group RRSP]], an [[Employee Profit-Sharing Plan|employees profit-sharing plan]] or a salary deferral arrangement. A plan with nothing set aside isn't one either.

## Letters of credit

Many employers leave the benefit unfunded and have a bank stand behind it with a letter of credit held in a trust. Until 2023 the bank's yearly fee was a contribution, so an equal amount of refundable tax was due each year, with little chance of getting it back. Fees paid on or after March 28, 2023 to obtain or renew a letter of credit or surety bond under a qualifying arrangement are **excluded contributions**, with no refundable tax.

> [!example]- What did the change save this employer? {Example}
> A $\$5$ million letter of credit costs 1.2% a year.
>
> > [!answer]-
> > - The fee is $\$60{,}000$.
> > - Before the change the employer paid $\$120{,}000$ into the RCA, half for the fee and half for the tax.
> > - Now it pays $\$60{,}000$.

An employer can also apply for a refund of tax paid on such fees before that date, at 50% of the benefits it pays afterward.

## Other rules

- An employer that buys life insurance to fund the benefits is treated as contributing twice the premium, so the tax equals the premium.
- An RCA trust that acquires a prohibited investment, such as shares of a company in which the member has a large interest, pays a tax of 50% of its value.
- If the investments fall in value, the custodian can elect to be refunded on the basis of what is left, when the assets are cash, listed securities and similar items.

## Filing

The employer remits the refundable tax by the 15th of the month after a contribution. The custodian files form T3-RCA and pays any balance within 90 days after the end of the year. T4A-RCA slips report benefits to members.

> [!trap] Treating the refundable tax as the cost
> The tax comes back at $\$1$ for each $\$2$ paid out. The cost is the investment income lost while the government holds it.
