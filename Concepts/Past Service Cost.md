---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:664a7b11fb21eb36afd617b58ae5ea9ebddc677699afbae212cfa66db60f4256
  sources:
    - "IAS 19, paragraphs 99 to 108, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
    - "FASB, Statement No. 87, paragraphs 24 to 27, sha256:35bde2a2b7adcf57dce79808360293746155e03c0a748bacfe360a901b56dc1d — https://storage.fasb.org/fas87.pdf"
    - "FASB, Statement No. 158, paragraph 4, sha256:4c9a0827c9de6b51c4079f5e35dfe9026dc42aa4f2712928567bd3ee5a62ccfe — https://storage.fasb.org/fas158.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Past Service Cost.md
---

A **Past Service Cost** is the change in an employer's [[Defined Benefit Obligation|defined benefit obligation]] for service already given, caused by a [[Plan Amendment|plan amendment]] or, under [[IAS 19]], a [[Plan Curtailment|curtailment]]. It is

> $$\text{PSC} = \text{DBO}_{\text{after}} - \text{DBO}_{\text{before}}$$

- $\text{DBO}_{\text{before}}$ and $\text{DBO}_{\text{after}}$ are both measured on the date of the change with the same assumptions, first on the old terms and then on the new ones.

It is positive when benefits improve and negative when they are cut. If a plan cuts one benefit and improves another for the same employees at the same time, the two are treated as one net change. [[ASC 715]] calls it *prior service cost*, or a prior service credit when it is negative.

## Recognition

| | IAS 19 | ASC 715 |
| :--- | :--- | :--- |
| When the plan changes | The whole amount goes to profit or loss | The whole amount goes to other comprehensive income (OCI) |
| Later years | Nothing more | Moved from OCI into cost over the affected members' remaining service |
| Vested and unvested benefits | Treated the same | Treated the same |

Under IAS 19 the cost is recorded on the earlier of two dates: when the change happens, and when the employer records the related restructuring costs or [[Employment Termination Benefit|termination benefits]].

Under ASC 715, a straight line over the average remaining service is an accepted method. Its yearly charge is

> $$\text{Amortization} = \frac{\text{PSC}}{n}$$

- $n$ is the average remaining service of the active members expected to benefit. If almost all the members are inactive, it is their average remaining life expectancy.

> [!example]- How does this amendment affect profit under each standard? {Example}
> An employer raises its pension formula from 1.4% to 1.6% of final salary for all past and future service. The obligation for past service was $\$84$ million on the old formula. The active members have an average of 8 years of service left. Ignore interest.
>
> > [!answer]-
> > - The obligation rises in proportion to the formula, to $84 \times 1.6/1.4 = \$96$ million.
> > - The past service cost is $96 - 84 = \$12$ million.
> > - Under IAS 19, profit falls by $\$12$ million in the year of the amendment.
> > - Under ASC 715, OCI falls by $\$12$ million, and cost then includes $12/8 = \$1.5$ million a year for 8 years.
> > - Both balance sheets show the extra $\$12$ million at once.

## What isn't past service cost

- A pay rise larger than assumed. It is an [[Actuarial Gain and Loss|actuarial loss]], because the obligation already allows for raises.
- A change in the discount rate or the mortality table. The benefits haven't changed.
- An improvement for future service only. It raises future current service cost.

## Funding

An amendment also creates a past service cost in the [[Funding|funding]] valuation, where it is a liability to be paid off by special payments under pension law. The two amounts differ, because the assumptions differ. The way they are spread differs as well.

> [!trap] Spreading a past service cost under IAS 19
> IAS 19 charges the whole cost at once, even if members must work several more years to vest in the improvement. Spreading it over future service is the ASC 715 treatment.
