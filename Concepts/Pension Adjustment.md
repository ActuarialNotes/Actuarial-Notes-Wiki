---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:9ca9b87b21bc7be94f1ed0847dd2028f9c4289842db1da847546d034d62b0a72
  sources:
    - "Justice Canada, Income Tax Regulations, 8301(1), (4)-(6), (10), 8300(1), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "Canada Revenue Agency, MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE (December 1, 2026), table of limits, sha256:54c470f7c3bacd648baea3c25dd51dbcea69f142daf94393934ca02014ae56c3 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pension Adjustment.md
---

A **Pension Adjustment** (PA) is the measure of the retirement saving a member received in a year from an employer's registered plans. It is subtracted from the member's [[Registered Retirement Savings Plan|RRSP]] room for the next year.

A PA is the sum of the member's **pension credits** for the year. A [[Defined Benefit Plan|defined benefit]] provision gives a credit of

> $$PC = 9 \times BE - 600$$

- $BE$ is the **benefit entitlement**, the yearly lifetime pension earned in the year, capped at the defined benefit limit.
- A negative result counts as zero.

> [!example]- What PA does this member's integrated plan produce? {Example}
> A plan pays 1.3% of earnings up to the year's maximum pensionable earnings (YMPE) and 2% above. A member earned $\$95{,}000$ in 2025, when the YMPE was $\$71{,}300$ and the defined benefit limit was $\$3{,}756.67$.
>
> > [!answer]-
> > - The benefit entitlement is $0.013(71{,}300) + 0.02(23{,}700) = \$1{,}400.90$, below the limit.
> > - The credit is $9(1{,}400.90) - 600 = \$12{,}008.10$.
> > - It reduces RRSP room for 2026.

## Other provisions

| Provision | Pension credit |
| :--- | :--- |
| [[Defined Contribution Plan\|Defined contribution]] | Employer and member contributions for the year, plus forfeitures and surplus allocated to the member |
| [[Deferred Profit-Sharing Plan\|DPSP]] | Employer contributions and forfeitures allocated |
| [[Specified Multi-Employer Plan]] | Member contributions and the employer contributions made for the member |
| [[Group RRSP]] or TFSA | None. Contributions use the member's own room |

What a defined benefit PA leaves out matters too. It ignores the member's own contributions and the value of ancillary benefits such as bridges, indexing after retirement and unreduced early retirement. Two members with the same accrual rate have the same PA, whatever their ages.

## The limit on a PA

A plan can lose its registration if a member's PA with an employer is more than the lesser of these:

- the money purchase limit for the year
- 18% of the member's compensation from the employer

> [!example]- How much more can go into this member's defined contribution account? {Example}
> A member earned $\$88{,}000$ in 2026 and accrued 1% of earnings in a defined benefit provision. The same plan has a defined contribution provision. The 2026 money purchase limit is $\$35{,}390$.
>
> > [!answer]-
> > - The PA limit is $\min(0.18 \times 88{,}000,\ 35{,}390) = \$15{,}840$.
> > - The defined benefit credit is $9(880) - 600 = \$7{,}320$.
> > - The room left is $15{,}840 - 7{,}320 = \$8{,}520$ for employer and member contributions together.

## Reporting

The employer reports the PA in box 52 of the member's T4 slip by the last day of February. A member who changes employers in the year gets a PA from each. The defined benefit credit is worked out separately for each employer, so the $\$600$ offset can apply more than once.

A PA is never restated for a later change to the plan. An improvement to past benefits is reported as a [[Past Service Pension Adjustment|past service pension adjustment]]. A termination for less than the PAs reported gives a [[Pension Adjustment Reversal|pension adjustment reversal]].

> [!trap] Adding member contributions to a defined benefit PA
> Member contributions to a defined benefit provision do not change the PA. They count only in a defined contribution provision or a specified multi-employer plan.
