---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us
  content_hash: sha256:d81fcbed9a77dbbf77b658359c150cd96b3a82a95ebf2a4641e45ea1940425e6
  sources:
    - "NAIC Model Act 540, sections 5 and 8, PDF pages 7 to 11, sha256:dc6da2405ba511c4310b26d120684d045df8ce5aea850696b0bd2d42e4365a2f — https://content.naic.org/sites/default/files/model-law-540.pdf"
    - "PACICC, Coverage, membership, premium refunds and limits, sha256:4bd258d82e93f05a235874b2dbd47fb4e4d1fa144d297626a7f5b64800336274 — https://www.pacicc.ca/what-we-do/coverage/"
    - "PACICC, Guide to the Compensation Plan, 2010, section 8, PDF pages 5 to 6, sha256:5f983f23846df2d2d36fdc6a8b20578b058eed910e3c96d2f9be30162b229441 — https://www.casact.org/sites/default/files/2021-03/6C_PACICC.pdf"
    - "Winding-up and Restructuring Act (Canada), Department of Justice XML, s. 161(1), sha256:a89cbbeb738a6f6541925efe648a7dee46c635894cc47279ba5decfdb24249b1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/W-11.xml"
    - "PACICC, Coverage, membership and limits, sha256:4bd258d82e93f05a235874b2dbd47fb4e4d1fa144d297626a7f5b64800336274 — https://www.pacicc.ca/what-we-do/coverage/"
    - "PACICC's 2010 guide, section 8, sha256:5f983f23846df2d2d36fdc6a8b20578b058eed910e3c96d2f9be30162b229441 — https://www.casact.org/sites/default/files/2021-03/6C_PACICC.pdf"
    - "Winding-up and Restructuring Act, Department of Justice XML, s. 161, sha256:a89cbbeb738a6f6541925efe648a7dee46c635894cc47279ba5decfdb24249b1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/W-11.xml"
    - "PACICC, Why Insurers Fail: Analyzing Failure Clusters, 2024, PDF page 7, sha256:58dd40bc61d548a4b4156026058b183d77b6d14e799579b22e4c9602c286a081 — https://www.pacicc.ca/wp-content/uploads/WIF-2024-Analyzing-Failure-Clusters.pdf"
    - "Assuris, about, sha256:c2afc000c855b62c36cacd40d531a948789ed57fcdec0a9a3b3fd12b8af89785 — https://assuris.ca/about-us/"
    - "SOA, The General Insurance Regulatory Environment, 2025, section 9.2, sha256:2820ae03f8988217aeb587e3eae3d819234ca440cc2699de51500256e2e6e6ab — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-regulatory.pdf"
    - "OSFI, Guide to Intervention, stages, sha256:ed8d2f848e1f56ec9ce286cf0d9f52c83c3feb1366df052e22e7c847e6e36df9 — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/guides-intervention/guide-intervention-federally-regulated-property-casualty-insurance-companies"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Guaranty Funds.md
---

![[Media/Figures/Guaranty_Funds.svg|340]]

**Guaranty Funds** are industry-financed arrangements that pay the claims of an insolvent insurer's policyholders, up to defined limits, so that a failure does not leave claimants uncompensated. Canada's main property and casualty fund is [[PACICC]]. Every licensed property and casualty insurer must belong to a guarantee fund, and [almost all](https://www.pacicc.ca/what-we-do/coverage/) of those that insure homes, cars and businesses belong to PACICC.

PACICC is funded mainly after a failure. It pays the policyholders, then recovers what it can from the failed insurer and assesses the rest on the other insurers, separately in each jurisdiction where the failed insurer wrote business. They share it by direct written premium for protected policies there ([PACICC's 2010 guide](https://www.casact.org/sites/default/files/2021-03/6C_PACICC.pdf), section 8), so the assessment of insurer $i$ is

> $$\text{Assessment}_i = \text{Shortfall} \times \frac{\text{Premium}_i}{\sum_j \text{Premium}_j}$$

- $\text{Shortfall}$ is what PACICC paid, less what it recovered from the insolvent insurer and third parties.
- $\text{Premium}_i$ is insurer $i$'s direct written premium for protected policies in the affected jurisdiction.
- $\sum_j \text{Premium}_j$ is the same premium for all the insurers assessed there.

> [!example]- What is this surviving insurer's assessment? {Example}
> An insurer that wrote business in one province fails. PACICC pays $\$120$ million of covered claims and recovers $\$42$ million. The insurers assessed there write $\$14$ billion of premium for protected policies, and one of them writes $\$420$ million.
>
> > [!answer]-
> > - The shortfall is $120 - 42 = \$78$ million.
> > - The insurer's share is $420/14{,}000 = 3.0\%$.
> > - Its assessment is $0.030 \times \$78\text{M} = \$2{,}340{,}000$, about $0.56\%$ of its premium.
> > - The 2010 guide caps the yearly levy at $1.5\%$ of premium in the jurisdiction, which is $\$6.3$ million here, so one year is enough.

Life and health insurers have a separate fund, [Assuris](https://assuris.ca/about-us/), which every life and health insurer authorized in Canada must join.

## Limits of coverage

[[PACICC]] pays valid claims up to a [limit per policy](https://www.pacicc.ca/what-we-do/coverage/), and refunds $70\%$ of unearned premium up to a maximum. The part of a claim above the limit, and claims under policies of a kind it doesn't cover, are left to the liquidation. There, policyholders are paid after the costs of liquidation and preferred creditors ([Winding-up and Restructuring Act](https://laws-lois.justice.gc.ca/eng/acts/W-11/section-161.html), s. 161).

## Funding before or after a failure

A fund can assess insurers after a failure or collect money in advance ([Society of Actuaries study note, 2025](https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-regulatory.pdf), section 9.2):

- **After a failure**, with assessments that follow premium, an insurer pays for its size, not its risk. This may lead insurers to take more risk, a form of [[Moral Hazard|moral hazard]].
- **In advance**, with assessments that follow risk, insurers have a reason to manage their risks better. The cost can keep new insurers out, and someone must decide how large the fund should be.

PACICC also holds a Compensation Fund, built by levies in 1998 to 2000 and worth about $\$43$ million in June 2009 (2010 guide, section 8).

## Capacity of the fund

PACICC can absorb the failure of an average-sized member, but not every failure. Its [2024 study](https://www.pacicc.ca/wp-content/uploads/WIF-2024-Analyzing-Failure-Clusters.pdf) found that it could handle failures needing up to $\$1.3$ billion of assessments a year. Above $\$3$ billion its funding would be inadequate, and the failures would threaten the industry itself. This is why [[Solvency Regulation|solvency regulation]] comes first.

[[OSFI]] and PACICC also work together before a failure. OSFI tells a PACICC committee when it moves an insurer to an intervention stage and why, and PACICC helps plan the liquidation if one is needed ([OSFI's guide to intervention](https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/guides-intervention/guide-intervention-federally-regulated-property-casualty-insurance-companies)).

> [!trap] Treating the fund as full coverage
> A guaranty fund pays covered claims up to its limits. The part of a claim above the limit, and claims outside the covered classes, are left to the liquidation, where they may not be paid in full.

## Guaranty funds in the United States

In the United States, each state has its own guaranty association, which pays covered claims after an insurer fails and assesses the state's other insurers for the cost. Under the NAIC's [model act for property and casualty insurance](https://content.naic.org/sites/default/files/model-law-540.pdf) (#540), an insurer's share follows its net direct written premium, up to 2% of that premium a year. Workers compensation claims are paid in full and most other claims up to $\$500{,}000$ per claimant, but each state sets its own limits. The details are under [[Receivership#Guaranty associations|guaranty associations]].
