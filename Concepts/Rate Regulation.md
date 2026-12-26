---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us2
  content_hash: sha256:829830aa8f72cc4e1cf5b6a8d5c8135ef605e1dc2a06ffbdf2fdd65858caa962
  sources:
    - "Ontario, Automobile Insurance Rate Stabilization Act, 2003, section 3(1), (5) and (6), sha256:f9c40ed26298a8101f08dee4a270520a13036904d364aebb6b76f5f0730dcc01 — https://www.ontario.ca/laws/docs/03a09_e.doc"
    - "Ontario, Insurance Act, sections 410 and 417, sha256:0c74a6d1b0b16e041b47f39b392759c59df0a1be559a9aed9406d5fbd110663d — https://www.ontario.ca/laws/docs/90i08_e.doc"
    - "Ontario, Regulation 664, section 16, sha256:06f8f98ff55c7fb6822f882b13473c1c764246b881a741db56f2097efb764c22 — https://www.ontario.ca/laws/docs/900664_e.doc"
    - "FSCO, Private Passenger Automobile Filing Guidelines - Major, October 2016, pp.13-17, sha256:c2069298d69234c392d1fdb56795b12ad5d2a75331f3c8183045213e63b4c06e — https://www.casact.org/sites/default/files/2023-08/6C_FSRA_Private_Passenger_Auto_Filing_Major.PDF"
    - "FSCO, Technical Notes, October 2016, pp.3-7, sha256:b2ca7a6cdf4e19924f8f4dcb0e2890d723ba9ee3bcd31c31277e72a298f6d2a0 — https://www.casact.org/sites/default/files/2022-05/6C_FSCOTechNotes_102016.pdf"
    - "Alberta, Report on Fundamental Reform of the Alberta Automobile Insurance Compensation System, 2020, pp.30 and 195, sha256:2fb0e97ad65126b5f2bcd44abf9f1215a21f2240dc2be147e9df66f86e8a163e — https://www.casact.org/sites/default/files/2021-05/6C_Alberta_Auto_Reform.pdf"
    - "NAIC, Property and Casualty Model Rating Law (Prior Approval Version), GL-1780, sections 1 and 4, sha256:2ae77bc038564784874e25044d6b9b88d2dd4db1176ecb84269799bae5415bac — https://content.naic.org/sites/default/files/GL1780.pdf"
    - "NAIC, Rate Filing Methods chart PA-10, state rows and definitions, p.26, sha256:d479b50c6d65a7a81d2df71eb1e98e72cf2e12af706ec8355e5403b2aa1dad1f — https://content.naic.org/sites/default/files/model-law-chart-pa-10-rate-filing-methods-for-property-casualty-insurance-workers-comp-title.pdf"
    - "15 U.S.C. § 1012, (a)-(b), sha256:535ac29a8bf43a413de01cd9bf4496970aff48d88a47c87cfbf296696012ef32 — https://www.law.cornell.edu/uscode/text/15/1012"
    - "FSRA, Automobile Insurance Rating and Underwriting Guidance, the grounds for refusing a rate, sha256:560426bb7ee1593fbdf1391c4ed305561f3184554fee2b9074d6adfd52d70125 — https://www.fsrao.ca/industry/auto-insurance/regulatory-framework/guidance-auto-insurance/automobile-insurance-rating-and-underwriting-guidance"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Rate Regulation.md
---
![[Media/Figures/Rate_Regulation.svg|340]]

**Rate Regulation** is government oversight of the premiums insurers may charge. In Canada it is provincial, and this page's Canadian sections are about [[Automobile Insurance Reform|automobile insurance]].

Each province's law sets its own test. In Ontario, the regulator must refuse a private passenger auto application if:

1. The risk classification system or the rates are not just and reasonable in the circumstances.
2. The risk classification system is not reasonably predictive of risk, or does not distinguish fairly between risks.
3. The rates would impair the insurer's solvency.
4. The rates are excessive in relation to the insurer's financial circumstances.

This is not the U.S. three-part test, which is covered below.

## Regimes of rate regulation

The main regimes, from the tightest to the loosest, are:

| Regime | When the insurer may use a new rate |
| :--- | :--- |
| Prior approval (file-and-approve) | Only once the regulator approves it |
| File-and-use | Once it is filed. The regulator may disapprove it later |
| Use-and-file | At once. The insurer files it within a set period after first using it |
| No filing | At once. The rate is neither filed nor approved |

Ontario auto is under prior approval. An insurer may not use a rate that [[Financial Services Regulatory Authority of Ontario|FSRA]] has not approved, but an application counts as approved after 60 days unless FSRA tells the insurer otherwise.

Prior approval takes time, so an approved rate can rest on a cost level that has already moved. When costs are rising, that lag alone can leave the approved rate inadequate, which is a [[Solvency Regulation|solvency]] problem as well as a pricing one.

A rate held below cost leaves the insurer with the loss. Alberta's 2020 review of automobile insurance reported that many insurers had significant losses from the rate cap the province imposed in 2019.

## What a rate filing contains

An Ontario auto filing supports its rates with prospective cost. Historical losses are developed to ultimate, trended to the period the new rates will cover and adjusted for enacted [[Automobile Insurance Reform|reforms]]. Expenses and a profit provision are added.

The regulator approves the [[Risk Classification Restrictions|risk classification system]] as well as the rates, so a filing with a supported overall level can still be refused for its classes. The regulations also prohibit some rating elements, such as credit history and income, however well they predict losses.

> [!example]- What does this rate decision cost the insurer, and what are its options? {Example}
> An insurer's Ontario auto indication is $+11.4\%$. FSRA approves $+4.0\%$. The insurer writes $\$80$ million of Ontario auto premium at a $101\%$ combined ratio before the change.
>
> > [!answer]-
> > - The shortfall is roughly $11.4\% - 4.0\% = 7.4\%$ of premium, about $0.074 \times 80 = \$5.9$ million of annual underwriting result on the current book.
> > - The insurer can refile with better support. Sometimes the gap is evidential rather than political, such as a thinly supported trend or an unadjusted reform.
> > - It can re-underwrite, tightening eligibility so the mix shifts to segments adequately priced at the approved level. That can leave some drivers with only the [[Facility Association]] to insure them.
> > - It can reduce its writings in the province, releasing capital to a jurisdiction where the rate is adequate.
> > - It can absorb the shortfall while the rate lag unwinds, if it believes approvals will catch up.
> > - The actuary does not restate the indication downward to match the approval. The indication is a technical estimate and the approved rate is a regulatory decision. The actuary documents the difference and its effect on the projected [[MCT]] and the [[FCT]] adverse scenarios.

> [!trap] Restating the indication to match the approved rate
> An approved rate below the indication does not make the indication wrong. The indication stays as estimated, and the gap between the two is what the actuary reports.

## Rate regulation in the United States

In the United States, the states regulate property and casualty rates. Under the McCarran-Ferguson Act, a federal law gives way to a state's insurance law unless it relates specifically to insurance.

The usual state test is that a rate may not be excessive, inadequate or unfairly discriminatory. Each state's law sets the filing method, which can differ by line, from prior approval to no filing at all. [[State Rating Laws]] covers the standards and the methods.

## Sources

The Canadian sections are from:

- Ontario, [*Automobile Insurance Rate Stabilization Act, 2003*](https://www.ontario.ca/laws/statute/03a09), section 3 (the test and the 60 days), [*Insurance Act*](https://www.ontario.ca/laws/statute/90i08), sections 410 to 417, and [Regulation 664](https://www.ontario.ca/laws/regulation/900664), section 16 (prohibited rating elements).
- Financial Services Commission of Ontario, [*Private Passenger Automobile Filing Guidelines – Major*](https://www.casact.org/sites/default/files/2023-08/6C_FSRA_Private_Passenger_Auto_Filing_Major.PDF) (2016), pp. 13 to 17, and [*Technical Notes for Automobile Insurance Rate and Risk Classification Filings*](https://www.casact.org/sites/default/files/2022-05/6C_FSCOTechNotes_102016.pdf) (2016), pp. 3 to 7.
- Alberta, [*Report on Fundamental Reform of the Alberta Automobile Insurance Compensation System*](https://www.casact.org/sites/default/files/2021-05/6C_Alberta_Auto_Reform.pdf) (2020), pp. 30 and 195 (delays in approval and the 2019 rate cap).

The regimes and the section on the United States are from the National Association of Insurance Commissioners, [*Property and Casualty Model Rating Law*](https://content.naic.org/sites/default/files/GL1780.pdf) (prior approval version), sections 1 and 4, and its chart of [*Rate Filing Methods for Property/Casualty Insurance*](https://content.naic.org/sites/default/files/model-law-chart-pa-10-rate-filing-methods-for-property-casualty-insurance-workers-comp-title.pdf) by state, with [15 U.S.C. § 1012](https://www.govinfo.gov/link/uscode/15/1012) for the McCarran-Ferguson Act.
