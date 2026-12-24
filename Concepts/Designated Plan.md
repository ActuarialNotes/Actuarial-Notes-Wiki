---
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:1dff195a940852614bc02f0fd414c15be571ccb2524772d94b3f64073171caa5
  sources:
    - "Justice Canada, Income Tax Regulations, 8515(1)-(4), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "Canada Revenue Agency, MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE (December 1, 2026), table of limits, sha256:54c470f7c3bacd648baea3c25dd51dbcea69f142daf94393934ca02014ae56c3 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html"
    - "Canada Revenue Agency, Newsletter 21-1, Additional Conditions Applicable to Individual Pension Plans and Designated Plans, conditions 1 and 2, sha256:8ebfdbdeed518bfa010b339db20b7f7cf83df6900d71ef9f089a88ffee7cb807 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/newsletters-technical-manual/no-21-1.html"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Designated Plan.md
---

A **Designated Plan** is a defined benefit [[Registered Pension Plan|registered pension plan]] that mainly benefits a company's owners or its highest-paid people. Its contributions are limited by a [[Maximum Funding Valuation|maximum funding valuation]].

A plan is designated for a calendar year if it is not maintained under a collective agreement and

> $$\frac{\text{pension credits of specified individuals}}{\text{pension credits of all members}} > 50\%$$

The credits are the defined benefit [[Pension Adjustment|pension credits]] for the year. A [[Specified Individual|specified individual]] is someone connected with the employer, or paid more than 2.5 times the year's maximum pensionable earnings.

> [!example]- Is this plan designated in 2026? {Example}
> An owner is paid $\$190{,}000$ and three employees are paid $\$70{,}000$, $\$62{,}000$ and $\$55{,}000$. The plan pays 2% of earnings, and the defined benefit limit is $\$3{,}932.22$.
>
> > [!answer]-
> > - The owner's credit is $9(3{,}800) - 600 = \$33{,}600$.
> > - The others' are $\$12{,}000$, $\$10{,}560$ and $\$9{,}300$, a total of $\$31{,}860$.
> > - The owner's share is $33{,}600/65{,}460 = 51.3\%$, so the plan is designated.

## Staying in and getting out

- **The 60% allowance.** An existing plan that wasn't over 50% the year before becomes designated only if the share goes over 60%. A short-lived change in staff doesn't count.
- **Carry-over.** A designated plan stays designated the next year, whatever the share, unless the Minister waives the rule.
- **Deemed designation.** Since March 2021 the Canada Revenue Agency also counts money purchase credits for a plan that has given defined benefit past service to specified individuals. If the plan would be designated with defined benefit and money purchase credits counted together, the funding limits apply to it ([Newsletter 21-1](https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/newsletters-technical-manual/no-21-1.html)). This catches a plan that pays for past service with defined benefits and for current service with money purchase contributions.

> [!example]- What is the plan's status in each year? {Example}
> The share was 46% in 2023, 57% in 2024, 55% in 2025 and 44% in 2026. The plan began in 2015 and had never been designated.
>
> > [!answer]-
> > - 2024: over 50% but not 60%, and 2023 was under 50%, so it isn't designated.
> > - 2025: 55% is under 60%, but the 2024 share was over 50%, so the allowance isn't available. The plan is designated.
> > - 2026: it stays designated at 44%, unless the status is waived.

## What changes

| Rule | Other plans | Designated plans |
| :--- | :--- | :--- |
| Contribution | Going-concern result as recommended | Lesser of the going-concern and maximum funding results |
| Solvency or [[Hypothetical Wind-Up Valuation\|wind-up]] deficiency | Eligible | Eligible only within the same maximum |
| [[Phased Retirement\|Phased retirement]] | Allowed | Not allowed |
| Optional contributions in a [[Flexible Pension Plan\|flexible plan]] | Allowed | Not allowed |

Employees who aren't owners share the effects. A small plan can be required by pension law to fund a deficiency while the tax rules refuse the deduction, unless the province exempts it.

An [[Individual Pension Plan|individual pension plan]] is a separate label. Most of them are designated plans too, since the owner has all or most of the credits.

> [!trap] Counting heads
> The test compares pension credits. One owner among six members can have more than half.
