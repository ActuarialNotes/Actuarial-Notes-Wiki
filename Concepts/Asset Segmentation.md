---
aliases: ["Asset Segmentation Plan"]
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6967864175664c4ffc34cc8de0ef36d21e39290f89179cfa8be702d2444a09a0
  sources:
    - "American Academy of Actuaries glossary, Asset Segmentation Plans — https://actuary.org/glossary/asset-segmentation-plans/ (sha256 6b02f7adbdb74c4d44194adcd2434f66da445e25efa3ae99c474be533a9a9e5f)"
    - "Attwood and Ohman, Segmentation of Insurance Company General Accounts, abstract — https://casact.org/abstract/segmentation-insurance-company-general-accounts (sha256 5fd9bfcc2d35ca8b874e6965cebe1ed267b45dfe640c3cca2feed822443797dd)"
    - "SOA, ALM practitioners report (2025), pp. 10, 15 — https://www.soa.org/globalassets/assets/files/resources/research-report/2025/alm-practitioners-report.pdf (sha256 9aeebae715cdd63a22b57a12dfc77a7308832b4fb2e5f2d38b95b90cdf459748)"
    - "NAIC Valuation Manual, 2026 edition, VM-01 \"model segment\"; VM-20 sections 7.A.1 (p. 20-31) and 7.D.2 (p. 20-34) — https://content.naic.org/sites/default/files/pbr_data_valuation_manual_current_edition.pdf (sha256 6613dea507978eab74b2ca756f59ee2abe3c8142aa404bff27affd8aeee29d40)"
    - "SOA, overview of nonguaranteed elements (2022), pp. 8-9 (credited rates and backing assets) — https://www.soa.org/globalassets/assets/files/resources/research-report/2022/overview-nges.pdf (sha256 dc0ffed493365b83444eca4c642f5db7ccf2a58b664f474f66b0a52b7311be75)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Asset Segmentation.md
---

An **Asset Segmentation** is a division of a life insurer's general account assets into separate portfolios, each assigned to a line of business or a block of liabilities. The plan that sets the division decides how investment income is allocated among the lines. Each segment can then have its own investment strategy, suited to the cash flows of the liabilities it backs.

Many plans also have a portfolio for surplus. Assets without defined cash flows, such as equities, have historically been held there and not in the segments that back a product's reserve.

The division is internal. General account assets legally back all general account liabilities, so a segment doesn't protect its policyholders from losses in another.

## Allocating investment income

If one pooled portfolio is shared in proportion to assets, every line is credited the average yield. With segments, each line is credited the income on its own assets. The income of segment $k$ is

> $$I_k = A_k\,y_k$$

- $A_k$ is the segment's assets.
- $y_k$ is the yield on those assets.

> [!example]- How does segmentation change the investment income of each line? {Example}
> Payout annuities are backed by $\$600$ million of long bonds yielding 5.5%, and universal life by $\$400$ million of medium-term bonds yielding 4.0%. The insurer now credits both lines the average yield.
>
> > [!answer]-
> > - The total income is $600 \times 5.5\% + 400 \times 4.0\% = 33 + 16 = \$49$ million, an average of 4.9%.
> > - Pooled, payout annuities receive $600 \times 4.9\% = \$29.4$ million and universal life $400 \times 4.9\% = \$19.6$ million.
> > - Segmented, they receive $\$33$ million and $\$16$ million.
> > - Pooling moves $\$3.6$ million a year from the annuity line to universal life, so universal life looks more profitable than its assets make it.

## Uses

1. **[[Asset-Liability Management]]**: cash flows and [[Duration|duration]] are matched within each segment, where a mismatch hidden in a pool can be seen.
2. **Pricing and crediting**: a product's price and credited rate use the yield on the assets that back it.
3. **Valuation**: the reserve can reflect the assets behind each block.

## U.S. principle-based reserves

The NAIC Valuation Manual (2026 edition) carries segmentation into [[Principles-Based Reserving|principle-based reserves]] for life insurance. A **model segment** is a group of policies and associated assets modelled together to determine the path of net asset earned rates. The rules in VM-20 are:

1. Model segments are consistent with the insurer's asset segmentation plan, investment strategies or method of allocating investment income for statutory purposes.
2. Each policy belongs to only one model segment, and each segment has its own cash flow model.
3. If a portfolio also supports policies outside the requirements, its starting assets are divided between the two groups by an equitable method.

## Practice

A 2025 Society of Actuaries report on asset-liability management found that almost all insurers surveyed had some form of informal segmentation. The number of portfolios depended on the insurer's size and the sophistication of its products, and 28% had no dedicated surplus portfolio.

> [!trap] Treating a segment as legally separate
> The segments are informal. All general account assets back all general account liabilities, so a shortfall in one segment is met from the rest.
