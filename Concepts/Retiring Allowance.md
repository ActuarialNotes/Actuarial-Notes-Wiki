---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:20ef8092bb438134458a555184a4baf96751afe9d8333d778b2d1cad53dc499f
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Retiring Allowance.md
---

A **Retiring Allowance** is an amount an employee receives on or after retirement in recognition of long service, or for the loss of a job. Severance and damages for wrongful dismissal are common examples. It is taxed as income, but part of it can move to a registered plan if the employee worked there before 1996.

| Counts as a retiring allowance | Does not count |
| :--- | :--- |
| Severance for loss of employment | A pension or lump sum from a pension plan |
| Payment for unused sick leave on leaving | Payment for unused vacation |
| Damages for wrongful dismissal | Wages in lieu of termination notice |
| A payment for long service on retirement | An amount received because an employee died |

The most that can be transferred to an [[Registered Retirement Savings Plan|RRSP]] or a pension plan without using RRSP room is

> $$2{,}000\,N_{96} + 1{,}500\,\left(N_{89} - V\right)$$

- $N_{96}$ is the number of calendar years before 1996 in which the person worked for the employer or a related one. A part year counts as a year.
- $N_{89}$ is the number of those years before 1989.
- $V$ is the number of years before 1989 for which the person has vested employer contributions in a pension plan or [[Deferred Profit-Sharing Plan|DPSP]].

> [!example]- How much of this allowance can be transferred? {Example}
> An employee hired in October 1987 is let go in 2026 with a retiring allowance of $\$70{,}000$. The employee joined the pension plan in 1990, with no credit for earlier service.
>
> > [!answer]-
> > - Years before 1996 are 1987 to 1995, so $N_{96} = 9$.
> > - Years before 1989 are 1987 and 1988, with no vested contributions, so $N_{89} - V = 2$.
> > - The limit is $2{,}000(9) + 1{,}500(2) = \$21{,}000$.
> > - The other $\$49{,}000$ is taxed this year, unless the employee has RRSP room and contributes some of it.

## Tax when paid

- The employer withholds income tax on what it pays in cash at the lump-sum rates. No tax is withheld on the eligible part if it goes directly to the RRSP or pension plan.
- Canada Pension Plan contributions and Employment Insurance premiums are not deducted.
- The T4 slip shows the eligible part in box 66 and the rest in box 67.
- An employee who takes the cash can still put the eligible part into an RRSP within 60 days after the end of the year and deduct it.

The eligible part never expires, but fewer people qualify each year. Someone hired in 1996 or later has none.

> [!trap] Thinking the eligible part is tax free
> The transfer defers tax. The amount is income, offset by a deduction, and it is taxed when it comes out of the RRSP or pension plan.
