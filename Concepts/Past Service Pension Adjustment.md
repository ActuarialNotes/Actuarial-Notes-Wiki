---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:69a9cd08289cb978c899753e0dafc7012084dbfe3afb0e8cb759e307e89f3cf9
  sources:
    - "Justice Canada, Income Tax Regulations, 8303(2)-(3), (6), 8307(2)-(4), 8402(1), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "Canada Revenue Agency, Guide T4104, Past Service Pension Adjustment, certification formula, sha256:72383417c03712b402ae0ae156a7a1d00e6af1024b4caa31e8f4e1a426dfd92b — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4104/past-service-pension-adjustment-guide.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Past Service Pension Adjustment.md
---

A **Past Service Pension Adjustment** (PSPA) is the extra [[Pension Adjustment|pension adjustment]] a member would have had if past benefits just granted or improved had been in place all along. It covers only service after 1989, and it reduces the member's [[Registered Retirement Savings Plan|RRSP]] room.

> $$PSPA = \sum_{t}\left(PC_t^{\text{new}} - PC_t^{\text{old}}\right) - QT$$

- $PC_t^{\text{new}}$ is the pension credit for year $t$ with the improved benefit.
- $PC_t^{\text{old}}$ is the credit already reported for that year.
- $QT$ is the member's **qualifying transfers**, amounts moved directly from an RRSP or a defined contribution plan to pay for the benefit.

> [!example]- What PSPA does this improvement create? {Example}
> A plan raises its accrual rate from 1.4% to 1.7% of earnings for the last three years of service. A member earned $\$70{,}000$ in each year. No transfer is made.
>
> > [!answer]-
> > - The old credit for each year is $9(980) - 600 = \$8{,}220$.
> > - The new credit is $9(1{,}190) - 600 = \$10{,}110$.
> > - The PSPA is $3 \times 1{,}890 = \$5{,}670$. The $\$600$ offset cancels, because each year already had a credit.

If the member had no credit for the years, as in a buyback of service before joining, the whole new credit counts, and the offset is taken once a year.

## What gives a PSPA

| Event | PSPA? |
| :--- | :--- |
| Higher accrual rate for past service after 1989 | Yes |
| Purchase of a past period of service after 1989 | Yes |
| Improvement for service before 1990 | No |
| Better ancillary benefits, such as an unreduced early pension | No |
| Final average pay rising through salary increases | No, if the plan's formula is unchanged |

## Certification

The CRA must certify a PSPA before the plan provides the benefit. It certifies if

> $$PSPA \le 8{,}000 + A + B + C - D + R$$

- $A$ is unused RRSP room at the end of the year before.
- $B$ is the qualifying withdrawals the member makes from an RRSP for this purpose.
- $C$ is the year's earlier PSPA withdrawals.
- $D$ is the PSPAs already accumulated in the year.
- $R$ is any pension adjustment reversal for a termination in the year.

> [!example]- Can this buyback be certified, and what can the member do? {Example}
> A member buys two years of service with a PSPA of $\$24{,}000$. Unused RRSP room was $\$9{,}500$ at the end of last year. Nothing else has happened this year.
>
> > [!answer]-
> > - The limit is $8{,}000 + 9{,}500 = \$17{,}500$, so the PSPA fails by $\$6{,}500$.
> > - A qualifying transfer of $\$6{,}500$ from an RRSP to the plan lowers the PSPA to $\$17{,}500$.
> > - A qualifying withdrawal of $\$6{,}500$ from an RRSP raises the limit to $\$24{,}000$ instead. The withdrawal is taxed.
> > - After certification the member's RRSP room is negative by up to $\$8{,}000$, so the member can't contribute until new room makes it up.

## Exempt PSPAs

Certification is not needed for a general improvement that covers a broad group. The main conditions are that:

- more than nine active members get the improvement
- no more than 25% of them are specified active members, meaning connected or highly paid
- substantially all of the active members benefit

The administrator still reports an exempt PSPA on form T215 within 120 days. A PSPA that needs certification goes on form T1004.

> [!trap] Letting the PSPA wait a year
> A PA reduces RRSP room for the year after it is earned. A PSPA reduces room for the year in which it is certified or, if exempt, the year after the improvement.
