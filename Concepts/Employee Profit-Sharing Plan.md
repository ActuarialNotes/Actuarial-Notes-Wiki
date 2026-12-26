---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:fdad8b9c0ff3b575f2d70dd4b004daabf645320db06b5f6bccc211c5770e14db
  sources:
    - "Justice Canada, Income Tax Act, 144(3), (5)-(7), 207.8, 8(1)(o.2), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Employee Profit-Sharing Plan.md
---

An **Employee Profit-Sharing Plan** (EPSP) is a trust through which an employer shares its profits with employees, who are taxed each year on what is allocated to them. The Income Tax Act calls it an *employees profit sharing plan*. It is a pay arrangement more than a retirement plan, since no tax is deferred.

Every year the trustee must allocate all of the employer's contributions, the trust's income and its capital gains and losses to the employees. The trust itself pays no tax. The amount added to an employee's income for the year is

> $$\text{Taxable amount} = \text{employer contribution allocated} + \text{trust income allocated}$$

Capital gains and Canadian dividends keep their own tax treatment in the employee's hands.

> [!example]- How is this employee taxed? {Example}
> In the year an employee is allocated $\$6{,}000$ of employer contributions and $\$400$ of interest. In the next year the trust pays her $\$6{,}400$.
>
> > [!answer]-
> > - She is taxed on $\$6{,}400$ in the first year, although she received nothing.
> > - The payment in the second year is not taxed, because it has been taxed already.

The employer deducts contributions made in its tax year or within 120 days after it.

## Compared with a DPSP

| | EPSP | [[Deferred Profit-Sharing Plan\|DPSP]] |
| :--- | :--- | :--- |
| Registered with the CRA | No | Yes |
| Tax on contributions | In the year allocated | When paid out |
| Tax on investment income | Each year | When paid out |
| Contribution limit | None, apart from the excess rule below | 18% of pay, or half the money purchase limit |
| [[Pension Adjustment\|Pension adjustment]] | None | Yes |
| Employee contributions | Allowed, not deductible | Not allowed |
| Owners and their relatives | Allowed | Not allowed |

An EPSP suits an employer that wants to pay profit-related bonuses, often invested in company shares, without limits tied to retirement saving.

## Tax on excess amounts

Owners once used these plans to move income to relatives. A special tax now applies to a **specified employee**, broadly a person who has at least 10% of a class of the employer's shares or doesn't deal at arm's length with the employer. The excess is

> $$A - 20\%\,B$$

- $A$ is the employer contributions allocated to the employee for the year.
- $B$ is the employee's employment income from that employer for the year, without the EPSP allocation.

The excess is taxed at the highest federal rate plus the top provincial rate, except that Québec's rate isn't added. It is then deducted from the employee's ordinary income, so it isn't taxed twice.

> [!example]- What excess does this owner's daughter have? {Example}
> She works part time for her father's company and is paid $\$30{,}000$. The company's EPSP contribution allocated to her is $\$25{,}000$.
>
> > [!answer]-
> > - 20% of her pay is $\$6{,}000$.
> > - The excess is $\$19{,}000$, taxed at the top combined rate.
> > - Moving income to her saves nothing on that part.

> [!trap] Expecting a deferral
> An EPSP allocation is taxed in the year it is made, even if it hasn't vested or been paid.
