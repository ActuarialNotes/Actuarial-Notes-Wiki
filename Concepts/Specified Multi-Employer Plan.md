---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:9599fb674c78d22d5b57c007a30e29a937e6cdeb8687016b33d18508d510dc00
  sources:
    - "Justice Canada, Income Tax Regulations, 8510(2)-(7), 8301(5), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "Canada Revenue Agency, Guide T4099, Registered Pension Plans, specified multi-employer plans, sha256:c96ad418b1d47f7331b076dbf3c298a156524f6838425dedd219a173719fa1db — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4099/registered-pension-plan-guide.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Specified Multi-Employer Plan.md
---

A **Specified Multi-Employer Plan** (SMEP) is a [[Multi-Employer Plan|multi-employer pension plan]] in which employers pay a negotiated amount and a board of trustees decides the benefits. The Income Tax Regulations measure its members' tax room by contributions, because no employer promises the benefits.

To qualify, a plan must meet all of these conditions, unless the Minister designates it:

- no more than 95% of its active members are expected to work for one employer or related group
- at least 15 employers contribute, or at least 10% of active members work for more than one participating employer
- employers take part under collective agreements, or agreements on much the same terms
- contributions follow a negotiated formula that doesn't change with the plan's financial experience, based on hours worked or a similar measure for each employee
- the trustees are not controlled by the employers, and they have the power to set the benefits

> [!example]- Is either of these plans a specified multi-employer plan? {Example}
> Plan A covers 22 unrelated construction employers, who pay $\$6$ an hour under a collective agreement to a board with a union majority that sets the benefits. Plan B covers 18 employers, who pay whatever the actuary says is needed for a fixed benefit.
>
> > [!answer]-
> > - Plan A has more than 15 employers, fixed hourly contributions and a board that isn't controlled by employers. If no employer has more than 95% of the members, it qualifies.
> > - Plan B's contributions change with its experience, so it is a multi-employer plan but not a specified one.

## Pension credits

A member's [[Pension Adjustment|pension credit]] is based on what goes in, not on nine times the benefit:

> $$PC = m + e + \frac{A}{B}\,(C - B)$$

- $m$ is the member's contributions for the year.
- $e$ is the employer contributions made for that member.
- $C$ is all employer contributions for the year, and $B$ the part that was made for particular members.
- $A$ is the part of $B$ made for this member.

Most plans are funded by the hour, so $C = B$ and the credit is $m + e$.

> [!example]- What pension credit does a tradesperson get in Plan A? {Example}
> The member works 1,650 hours in the year. The employers pay $\$6$ an hour and the member pays $\$1.50$ an hour.
>
> > [!answer]-
> > - Employer contributions are $6(1{,}650) = \$9{,}900$ and the member's are $\$2{,}475$.
> > - The credit is $\$12{,}375$, whatever benefit the trustees have set.

## How the other rules differ

| Rule | Single-employer defined benefit plan | Specified multi-employer plan |
| :--- | :--- | :--- |
| Yearly limit | Each member's PA | Total credits of all members, expected to be at most 18% of their total pay when contribution rates are set |
| Improvement to past service | Gives a [[Past Service Pension Adjustment\|PSPA]] | None |
| Leaving with a commuted value | May give a [[Pension Adjustment Reversal\|PAR]] | None, because the credits are treated as nil |
| Employer contributions | Must be recommended by an actuary and approved | Deemed eligible if made under the negotiated formula |

An ordinary multi-employer plan uses the usual defined benefit formula, with the $\$600$ offset shared by the time worked for each employer.

> [!trap] Thinking every multi-employer plan is specified
> The number of employers is only one condition. Fixed contributions and trustees with the power to set benefits matter as much.
