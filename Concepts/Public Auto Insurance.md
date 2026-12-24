---
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:20a6ca25afe7e2cd6352883a098af461836e35c55f3d08c098ffeb3a13488e00
  sources:
    - "British Columbia, Insurance (Vehicle) Act, R.S.B.C. 1996, c. 231, section 122, current to 15 December 2026, sha256:53bb3c84778511a1858942cd307370f3e9c0cf863cf9a26f1e8b02190af2176d — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96231_01"
    - "British Columbia, Enhanced Accident Benefits Regulation, B.C. Reg. 59/2021, sections 18 and 19, current to 15 December 2026, sha256:a0be06f90223eba7913f46ad72612006e5a92eb4db4bf93129ff60e4a9d4bc0c — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/59_2021"
    - "British Columbia, Income Replacement and Retirement Benefits Regulation, B.C. Reg. 60/2021, sections 2 and 3, current to 15 December 2026, sha256:1c0e45a62000e122a0696272365fd3f7b75454d8ef27c02d9e5df6c7280c02a8 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/60_2021"
    - "ICBC, Your guide to Enhanced Accident Benefits (2026), Section 2, sha256:e059046a3f0e7cf6841305db7e7d193e4a291c8ebf8f400adc5cc913cfd3cc0b — https://www.icbc.com/assets/en/e8k4Hx5iP61FewKpuQJOW/your-guide-enhanced-accident-benefits.pdf"
    - "Manitoba Public Insurance Corporation Act, C.C.S.M. c. P215, sections 111, 136 and 194, sha256:f4bb2e6aaec31f5cfda971ce74d5fdaba49b416784db384792a4e798064d233c — https://web2.gov.mb.ca/laws/statutes/ccsm/p215.php?lang=en"
    - "Saskatchewan, Automobile Accident Insurance Act, sections 138 and 201, sha256:ce46af5e020f3cb4d321588f0dd22927c0db75e355873a1d6da07cda28b9850a — https://publications.saskatchewan.ca/api/v1/products/388/formats/417/download"
    - "Ontario, O. Reg. 34/10, Statutory Accident Benefits Schedule, sections 4, 7 and 47, consolidation from 1 July 2026, sha256:ee40e233fe97336bedf0e8999a8cfd5af69cf0303501ce0c2ba5cd706859b2cf — https://www.ontario.ca/laws/regulation/100034"
    - "Québec, Automobile Insurance Act, chapter A-25, sections 51, 83.2 and 83.58, as published by the SAAQ in 2020, sha256:4d81244603e612ff5924e8036cfc598c9b95b654b6ec1099ee19c89327b65b6c — https://saaq.gouv.qc.ca/blob/saaq/documents/publications/consultation/act-automobile-insurance-2020.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Public Auto Insurance.md
---
![[Media/Figures/Public_Auto_Insurance.svg|340]]

**Public Auto Insurance** is the delivery of compulsory automobile coverage by a government-owned monopoly rather than by competing private insurers. Four Canadian provinces use it in some form:

| Province | Public insurer | What it covers |
| :--- | :--- | :--- |
| British Columbia | ICBC | Basic coverage, as a monopoly |
| Saskatchewan | SGI | Basic coverage, as a monopoly |
| Manitoba | MPI | Basic coverage, as a monopoly |
| Quebec | SAAQ | Bodily injury only, with property damage left to private insurers |

A basic-coverage monopoly still leaves a private market for optional and excess coverage in British Columbia, Saskatchewan and Manitoba.

## Arguments for and against the public model

The arguments made for the public model are:

1. A lower expense ratio, with no commissions, no advertising, no profit margin and a single administrator.
2. Universal availability, with no [[Residual Market|residual market]] problem.
3. Premiums collected efficiently with vehicle registration.
4. The ability to fund road safety programs from the same body.

The arguments made against it are:

1. No competition, and therefore no pressure to innovate or improve service.
2. A political dynamic that suppresses rates before elections and requires large catch-up increases afterward.
3. Cross-subsidies decided politically rather than actuarially.
4. No consumer choice at all where the monopoly extends to optional coverage.

A public insurer is evaluated with the [[Social Insurance]] framework: its objective, sustainability, efficiency, equity, and effect on the private market.

## Rate setting and capital

Rate setting is public. The insurer files with a provincial utilities board, and the hearing is adversarial and on the record. This makes the actuarial work unusually transparent and unusually contested.

A public insurer is not subject to [[OSFI]] and often not to the [[MCT]]. Its capital adequacy is governed instead by a legislated rate stabilisation or capital target. Where governments have drawn surpluses into general revenue, the resulting capital deficiency has been a recurring controversy, and ICBC's is the best-documented Canadian case.

## Comparing premiums across provinces

A cross-province premium comparison means nothing unless the product is held constant. Benefit levels, access to [[Tort Litigation|tort]], accident benefit limits, whether bodily injury is in the private premium at all, and vehicle and driving-density differences all vary. Quebec, where bodily injury is outside the private premium, is the clearest illustration ([[Autorité des marchés financiers]]).

> [!example]- Can one conclude from these figures that the public model is cheaper? {Example}
> Province X (public monopoly) reports an average auto premium of $\$1{,}150$ and an expense ratio of $18\%$. Province Y (private, competitive) reports $\$1{,}680$ and an expense ratio of $28\%$. Both have similar populations and vehicle counts.
>
> > [!answer]-
> > - Expenses are $0.18 \times 1{,}150 = \$207$ in X and $0.28 \times 1{,}680 = \$470$ in Y, a difference of about $\$263$.
> > - The rest of the premium is $\$943$ in X and $\$1{,}210$ in Y, so about $\$267$ of the $\$530$ gap comes from loss cost, not from efficiency.
> > - Benefit design may explain it. If X restricts [[Tort Litigation|tort]] access or caps [[Statutory Accident Benefits|accident benefits]] more tightly, its product is cheaper because it is a smaller product.
> > - Exposure may explain it. Traffic density, urbanisation, theft rates, weather, repair costs and litigation propensity all differ by province, and none is under the insurer's control.
> > - X's premium may not cover its costs. A public insurer running down a rate stabilisation reserve reports a low premium and accumulates a deficit, as ICBC did. The fair comparison uses the premium adequate to fund the benefits.
> > - If X funds part of its scheme from vehicle registration levies or general revenue, its premium understates the cost to the citizen.
> > - No. The figures show only that the public model has a lower expense ratio. The rest of the gap is product design and exposure, and attributing it to ownership is the error.

## Effect on group insurance

Someone injured in a car accident may have both auto benefits and a [[Group Insurance|group plan]] at work. The provinces' laws differ on how much the auto insurer pays when the group plan covers the same loss.

| Province | Income benefit from the auto insurer | If a group disability plan also covers the loss |
| :--- | :--- | :--- |
| British Columbia, since May 2021 | 90% of net income, up to a maximum | ICBC pays only what its benefit exceeds the group benefit by, even if the member didn't claim the group benefit |
| Saskatchewan (no-fault coverage), Manitoba, Québec | 90% of net income, up to a maximum | The act doesn't limit a claim under private insurance, and the auto benefit is not reduced for it |
| Ontario, private insurers | 70% of gross income, up to a maximum, if the driver bought this optional benefit | The auto insurer deducts the group disability benefit |

In British Columbia, the starting amount is 75% of average gross weekly earnings, up to $\$740$ a week, if that is more than 90% of net income. ICBC's [guide to its benefits](https://www.icbc.com/assets/en/e8k4Hx5iP61FewKpuQJOW/your-guide-enhanced-accident-benefits.pdf) takes the larger amount first, then subtracts the group benefit.

So a group disability plan bears more of the cost in British Columbia and Ontario. In Saskatchewan, Manitoba and Québec the plan's own contract decides. Most disability plans subtract the public auto benefit or cap total income from all sources, which can leave little for the group plan to pay.

> [!example]- What does the group plan pay for the same injury in Manitoba and in British Columbia? {Example}
> A member earns $\$5{,}000$ a month, or $\$3{,}900$ after tax. The group long-term disability plan pays 60% of gross pay. In Manitoba it subtracts the public auto benefit. In British Columbia it pays first, with no reduction. Ignore tax on the benefits.
>
> > [!answer]-
> > - The full auto benefit is $0.90 \times 3{,}900 = \$3{,}510$, and the group benefit is $0.60 \times 5{,}000 = \$3{,}000$.
> > - In Manitoba the auto insurer pays $\$3{,}510$. The group plan pays nothing, because $3{,}000 - 3{,}510$ is below zero.
> > - In British Columbia the group plan pays $\$3{,}000$, and ICBC pays $3{,}510 - 3{,}000 = \$510$.
> > - The member receives $\$3{,}510$ in both provinces. Only the split changes.

### Health expenses

The CLHIA's [[Coordination of Benefits|guideline on coordination of benefits]] leaves the order between an auto plan and a group health plan to provincial law. If the auto plan pays first, the group plan may subtract its payment.

- **British Columbia.** The regulation keeps some benefits out of the deduction. ICBC doesn't reduce its set amounts for treatments such as physiotherapy, massage and counselling because a group plan covers them, and it doesn't reduce payments for permanent impairment or death.
- **Ontario.** For accidents since 1 July 2026, the auto insurer must pay medical and rehabilitation expenses even if a group plan covers them. Medication is the exception, and the group plan still pays for it first.
- **Manitoba and Québec.** The auto insurer pays medical expenses that a public plan doesn't cover.

### Designing and pricing the group plan

- **Pricing.** Expected disability costs depend on where the members live. A rate based on Manitoba experience is too low for the same plan in British Columbia.
- **Wording.** The contract should name provincial auto benefits as a source of income to subtract, and say what happens if the member doesn't apply for them.
- **Claims.** The claim form should ask whether a car accident caused the disability, so that the insurer can find out which benefits apply.

The rules above are in British Columbia's [Insurance (Vehicle) Act](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96231_01) (section 122) and [Enhanced Accident Benefits Regulation](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/59_2021), Saskatchewan's [Automobile Accident Insurance Act](https://publications.saskatchewan.ca/api/v1/products/388/formats/417/download) (sections 138 and 201), the [Manitoba Public Insurance Corporation Act](https://web2.gov.mb.ca/laws/statutes/ccsm/p215.php?lang=en) (sections 111, 136 and 194), Québec's [Automobile Insurance Act](https://www.legisquebec.gouv.qc.ca/en/document/cs/A-25) (sections 51, 83.2 and 83.58) and Ontario's [accident benefits regulation](https://www.ontario.ca/laws/regulation/100034) (sections 4, 7 and 47).
