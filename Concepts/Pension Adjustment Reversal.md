---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:eacc073359975743338c8c23ed4bedaf4e87a14aa3401bc36bbaacd63a248bb8
  sources:
    - "Justice Canada, Income Tax Regulations, 8304.1(5)-(6), 8402.01, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "Canada Revenue Agency, Guide RC4137, Pension Adjustment Reversal, sections 5 to 8, sha256:fc7e97732e85090741f9f6a4a4098d584fa9f44d8ec9b17e7a45200f21279194 — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4137/pension-adjustment-reversal-guide.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pension Adjustment Reversal.md
---

A **Pension Adjustment Reversal** (PAR) is an amount that restores [[Registered Retirement Savings Plan|RRSP]] room to a member who leaves a plan with less than the [[Pension Adjustment|pension adjustments]] reported while they were in it.

For a member who leaves a [[Defined Benefit Plan|defined benefit]] provision,

> $$PAR = A + B - C - D$$

- $A$ is the sum of the pension credits since 1990, each capped at the RRSP dollar limit for the following year.
- $B$ is the member's [[Past Service Pension Adjustment|past service pension adjustments]] under the provision, before qualifying transfers.
- $C$ is the amount paid out or transferred for service after 1989, not counting surplus.
- $D$ is the PA transfer amount, for credits that move to another defined benefit plan.

> [!example]- How much RRSP room does this member get back? {Example}
> A member leaves at 34 after five years. The pension credits were $\$9{,}000$, $\$9{,}400$, $\$9{,}800$, $\$10{,}100$ and $\$10{,}500$, all under the RRSP limits. A past improvement gave a PSPA of $\$2{,}000$. The plan transfers a [[Commuted Value|commuted value]] of $\$27{,}500$ to a locked-in RRSP.
>
> > [!answer]-
> > - The credits total $\$48{,}800$.
> > - The PAR is $48{,}800 + 2{,}000 - 27{,}500 = \$23{,}300$.
> > - The room is restored for the year of termination.

PARs are largest for young members. A PA counts every $\$1$ of pension as worth $\$9$, but a deferred pension at a young age is worth much less.

## When there is a PAR

All of these must hold:

- the member's right to benefits under the provision ends after 1996
- the reason is not the member's death
- no retirement benefits have been paid to the member under the provision

A member who leaves the pension in the plan keeps the benefit, so there is no PAR. A member who later takes the commuted value can have one then.

In a [[Defined Contribution Plan|defined contribution]] plan or a [[Deferred Profit-Sharing Plan|DPSP]] the PAR is the amount the member forfeits because employer contributions had not [[Vesting|vested]]. With immediate vesting there is none. A [[Specified Multi-Employer Plan|specified multi-employer plan]] gives no PAR, because its credits are treated as nil.

> [!example]- Which of these two leavers has a PAR? {Example}
> Both leave after 18 months. One is in a DPSP with $\$5{,}200$ of employer contributions that had not vested. The other is in a defined contribution pension plan with immediate vesting and takes the whole account.
>
> > [!answer]-
> > - The DPSP member forfeits contributions that were counted in PAs, so the PAR is $\$5{,}200$. Investment income that is forfeited does not count.
> > - The pension plan member forfeits nothing, so there is no PAR.

## Reporting

The administrator files form T10 for a PAR of $\$50$ or more, within 60 days after the end of the quarter in which the member left. For the fourth quarter the deadline is January 31. The member's room goes up by the full amount.

> [!trap] Taking the taxed cash out of the calculation
> The whole amount paid for service after 1989 counts in $C$, including the part above the transfer limit that was paid in cash.
