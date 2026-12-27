---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f30a1d77808119fa878c71dc6ede1a8bd241d7d476d866a41883fe9b2649a9ea
  sources:
    - "BCBS FEP Dental 2027 brochure, pp. 12-17 and Section 5 — https://www.fepblue.org/-/media/PDFs/Brochures/2027/BCBS-Dental_2027-Brochure.pdf (sha256 a427a2e9b177f60803dbd6db2e369a6d8519b0b805ad2bdd681f1350d7f7ca7e)"
    - "Cabral, Claim Timing and Ex Post Adverse Selection (2013 working paper, author hosted at NYU Stern), abstract, pp. 1-3, 13-15 — https://pages.stern.nyu.edu/~agavazza/cabral.PDF (sha256 c10bd2ca0af5608d1f6cebdbffe8551db1c2bcf654ce81e1dad462bc0b2fbcbe)"
    - "45 CFR 146.145 (Cornell LII copy), (b)(1), (b)(3)(i) and (iii) — https://www.law.cornell.edu/cfr/text/45/146.145 (sha256 df064351c428a9ed846ebcc9b63c09dcce72e53d657626d6828bd873a3a832df)"
    - "Canadian Dental Care Plan: who can qualify, whole page — https://www.canada.ca/en/services/benefits/dental/dental-care-plan/qualify.html (read on 2026-12-23 through WebFetch; no local copy to hash)"
    - "Canadian Dental Care Plan: coverage, whole page — https://www.canada.ca/en/services/benefits/dental/dental-care-plan/coverage.html (read on 2026-12-23 through WebFetch; no local copy to hash)"
    - "What OHIP covers (Ontario, updated 2026-11-09), whole page — https://www.ontario.ca/page/what-ohip-covers (sha256 d630f173c3414c68ae11a47f39f59b6e28dec042d0e9f0f4c9dcd0add42c5a6a)"
    - "Canada Health Act Annual Report 2023-2024 (Health Canada), opening chapters: surgical-dental services — https://www.canada.ca/en/health-canada/services/publications/health-system-services/canada-health-act-annual-report-2023-2024.html (read on 2026-12-23 through WebFetch; no local copy to hash)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Dental Benefit.md
---

A **Dental Benefit** is the part of a benefits program that pays for dental care. In the U.S. it is usually insured apart from medical care. A typical plan sorts services into classes, pays a different share of each, and caps what it pays per person in a year.

For the services one person receives in a year, the plan pays

> $$B = \min\Big(\sum_j c_j\,(A_j - D_j),\ M\Big)$$

- $A_j$ is the allowed charge for class $j$ services.
- $D_j$ is the part of the [[Deductible|deductible]] applied to class $j$.
- $c_j$ is the plan's share after [[Coinsurance|coinsurance]].
- $M$ is the annual maximum.

As an example of the classes, these are the in-network terms of one 2027 plan offered to U.S. federal employees, the Standard Option of Blue Cross Blue Shield FEP Dental:

| Class | Typical services | Plan pays (adult) |
| :--- | :--- | ---: |
| A, basic | Exams, cleanings, X-rays | 100% |
| B, intermediate | Fillings | 55% |
| C, major | Crowns, dentures | 35% |
| D, orthodontic | Braces | 50%, to a lifetime maximum of \$2,500 |

Its annual maximum for classes A to C is $\$1{,}500$.

> [!example]- What do the plan and this member each pay for the year? {Example}
> A plan pays 100% of preventive, 80% of basic and 50% of major services. A $\$50$ deductible applies to basic and major services together, and the annual maximum is $\$1{,}500$. A member has a $\$120$ cleaning, then a $\$200$ filling, then a $\$2{,}700$ crown.
>
> > [!answer]-
> > - The cleaning is paid in full, $\$120$.
> > - The filling takes the deductible, so the plan's share is $0.80(200 - 50) = \$120$.
> > - The plan's share of the crown is $0.50(2{,}700) = \$1{,}350$.
> > - The total of $\$1{,}590$ is over the maximum, so the plan pays $\$1{,}500$.
> > - The member pays $3{,}020 - 1{,}500 = \$1{,}520$.

## Controlling cost

The same Blue Cross Blue Shield plan uses these controls:

- **Networks.** Dentists in the network accept the plan's allowance. Out of network, the member pays the excess over it as well as the coinsurance.
- **Alternate benefit.** When a cheaper treatment meets accepted standards, the plan pays as if it had been used. A crown may be paid at the price of a filling.
- **Frequency limits.** Exams, cleanings and X-rays are covered a set number of times in a period, and a crown or inlay once every 60 months for each tooth.
- **Pre-treatment estimate.** The dentist can submit costly treatment before it starts, and the plan estimates what it would pay.

## Adverse selection

Much dental work can wait. A person can put off treatment until the next benefit year, when the annual maximum starts again, or until after joining a more generous plan. That delay is a form of [[Moral Hazard|moral hazard]], and it leads to [[Adverse Selection|adverse selection]] when people choose coverage knowing what work they need. Waiting periods, set enrolment periods and terms for pre-existing conditions may reduce it.

## United States and Canada

In the U.S., limited-scope dental benefits under a separate policy, or otherwise not an integral part of the group health plan, are *excepted benefits*. They fall outside many of the federal rules for group health plans.

In Canada, the [[Provincial Health Plan|provincial health plans]] must cover dental surgery only when it needs a hospital. The federal Canadian Dental Care Plan covers residents who file a tax return, have no access to private dental coverage and have an adjusted family net income under $\$90{,}000$. As of 2026 it pays 100% of its own fees at incomes under $\$70{,}000$, 60% from $\$70{,}000$ to $\$79{,}999$ and 40% from $\$80{,}000$ to $\$89{,}999$. Anyone who can get dental coverage through work can't join it, even if that coverage pays only part of the cost.

> [!trap] Reading the annual maximum as a cap on the member's cost
> The maximum limits what the plan pays. Above it the member pays everything, so a dental plan gives little protection against a very expensive year.
