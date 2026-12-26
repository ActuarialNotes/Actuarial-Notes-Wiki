---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:19aa2e6763ced4cc4f969d4757af7225106f110204af5372a57ce9cd7e4dfbcb
  sources:
    - "45 CFR 154.200, (a)-(c), unchanged in the eCFR on 2026-12-01 — https://www.law.cornell.edu/cfr/text/45/154.200 (sha256 2caabf5ae5445b8b986224dabe11596bc7e523f64291bbaa9b16967addeede81)"
    - "45 CFR 154.215, (a)-(h), unchanged in the eCFR on 2026-12-01 — https://www.law.cornell.edu/cfr/text/45/154.215 (sha256 eb80454b4c1dec03bdb0da6081a2acdb383e5d64612cbd3b157a3633f217ec38)"
    - "42 USC 300gg-94, (a) — https://www.law.cornell.edu/uscode/text/42/300gg-94 (sha256 0c02e07f9e05290f19a91eaea97799ce0ad6b0aca5edbb7766482dc6adc19fe2)"
    - "42 CFR 422.254, unchanged in the eCFR on 2026-12-01 — https://www.govinfo.gov/content/pkg/CFR-2024-title42-vol3/xml/CFR-2024-title42-vol3-sec422-254.xml (sha256 6be781e680d9cecd93731d94a57adba1d0f3cd4e966d49042f889afe825d3476)"
    - "42 CFR 422.256, unchanged in the eCFR on 2026-12-01 — https://www.govinfo.gov/content/pkg/CFR-2024-title42-vol3/xml/CFR-2024-title42-vol3-sec422-256.xml (sha256 def1f62bae15a7d192364aff16150485f3c5c80fdbfa7540a39a568fa29c7073)"
    - "42 CFR 438.7, unchanged in the eCFR on 2026-12-01 — https://www.govinfo.gov/content/pkg/CFR-2024-title42-vol4/xml/CFR-2024-title42-vol4-sec438-7.xml (sha256 e6fd7d26586f1406a64f6c4147040bfda7edcc099b4f79ae2901f328ca3d82ff)"
    - "ASOP No. 49, section 2.1 — https://www.actuarialstandardsboard.org/wp-content/uploads/2015/03/asop049_179.pdf (sha256 fdfc7d05a5ecd3bb2b78c1440b472a70c21b167cd180098fd071e8a039c9f993)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Rate Filing.md
---

A **Rate Filing** is an insurer's submission of its proposed premium rates to a regulator, with the data, assumptions and actuarial justification that support them. This page covers U.S. health coverage, where the filing depends on the program. [[State Rating Laws]] covers the state systems for approving P&C rates, and [[Rate Regulation]] covers Canadian auto.

| Program | What is filed | Who files, and with whom |
| :--- | :--- | :--- |
| [[Affordable Care Act|ACA]] individual and small group | Rate filing justification | The insurer, with the state and the Centers for Medicare & Medicaid Services (CMS) |
| [[Medicare]] Advantage | Annual bid for each plan | The insurer, with CMS |
| [[Medicaid]] managed care | Certification of the capitation rates | The state, with CMS |

## Affordable Care Act

The ACA requires an annual review of unreasonable increases in health insurance premiums, and the insurer must justify such an increase before it takes effect. The rate filing justification has three parts:

1. **Part I, the unified rate review template**: past and projected claims, [[Medical Cost Trend|trend]] for use and unit cost, the effect of benefit changes, the split of the increase between claims and other costs, premium per member per month, and three years of past increases. It is filed for every product in the single risk pool.
2. **Part II, a written description**: a short plain account of what is driving the increase, filed when the increase is subject to review. CMS posts it on its website.
3. **Part III, the actuarial memorandum**: the reasoning and assumptions behind Part I, filed when any plan's rate rises, whatever the size of the increase.

An increase is subject to review if it is 15% or more over a 12-month period beginning January 1, or if it reaches a threshold set for the state. The increase is the average for all enrollees in a plan, weighted by premium volume, and one plan at the threshold is enough to bring in the product. An increase below the threshold is combined with any other increase in the preceding 12 months, and the combined increase is tested. The rule doesn't say whether to add or compound them.

> [!example]- Is this plan's rate increase subject to review? {Example}
> A plan raises rates by 10% for enrollees who pay 60% of its premium and by 18% for the other 40%. It also raised every rate by 3% nine months before. The 15% federal threshold applies.
>
> > [!answer]-
> > - The average increase is $0.60 \times 10\% + 0.40 \times 18\% = 13.2\%$, below 15%.
> > - Combined with the earlier increase, it is $13.2\% + 3\% = 16.2\%$ if added, or $1.132 \times 1.03 - 1 = 16.6\%$ if compounded. Both are above 15%.
> > - The increase is subject to review, so the insurer files all three parts.

## Medicare Advantage

A Medicare Advantage organization submits a bid to CMS for each plan by the first Monday in June before the plan year. The bid is the monthly revenue the plan needs to cover a beneficiary with a national average risk profile. It includes administrative costs and return on investment, and it is split between basic benefits, prescription drugs and supplemental benefits.

The bid is prepared under CMS's actuarial guidelines, and a member of the American Academy of Actuaries certifies it. CMS accepts a bid only if:

- The actuarial basis supports it.
- It reasonably and equitably reflects the plan's revenue requirements.
- The actuarial value of the plan's basic cost sharing is no higher than original Medicare's.

CMS may negotiate a bid, and it may decline one that proposes significant increases in cost sharing or cuts in benefits. The bid is then compared with a benchmark ([[Medicare#Medicare Advantage bids and rebates|bids and rebates]]).

## Medicaid managed care

In Medicaid, the state sets the capitation rates it pays to managed care plans, and its actuary certifies them. The state sends the certification to CMS, which reviews it at the same time as the contracts. It documents:

1. The base data and why they are appropriate.
2. Each trend factor.
3. The non-benefit costs in the rate.
4. Each material adjustment and its cost effect.
5. The [[Health Risk Adjustment|risk adjustment]] method.
6. Special contract provisions.

The state certifies the final rate for each rate cell. The rates must be actuarially sound, which means that the capitation and other revenue provide for all reasonable, appropriate and attainable costs. During the rating period, the state may move a rate by up to 1.5% without a revised certification.

> [!trap] Filing the actuarial memorandum only above 15%
> The 15% threshold decides whether an ACA increase is subject to review and needs Part II. The actuarial memorandum is required for an increase of any size.
