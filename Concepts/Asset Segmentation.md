---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fcc7f04e8b1ea6b833beb50d25701b5a89cea7434eb3855f49428b9445e0b27a
  sources:
    - "IAA Risk Book, Asset Liability Management Techniques and Practices for Insurance Companies, July 2025, section 7.1, p. 30, with footnotes 39 and 40, sha256:9638b3c3854b534a186759180aaa6d4de7b94cf29766276d6b1a78a1ea6d0821 — https://actuaries.org/app/uploads/2025/08/IAARiskBook_AssetLiabilityMgmt_2025_07.pdf"
    - "SOA Research Institute, Resources for ALM Practitioners, May 2025, p. 15, sha256:9aeebae715cdd63a22b57a12dfc77a7308832b4fb2e5f2d38b95b90cdf459748 — https://www.soa.org/globalassets/assets/files/resources/research-report/2025/alm-practitioners-report.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Asset Segmentation.md
---

**Asset Segmentation** is the practice of dividing an insurer's general account so that a chosen group of assets backs each group of liabilities. Each group is a segment. Liabilities with similar cash flows, such as payout annuities, are placed in one segment, and its assets are chosen and managed to suit them. In a segment, the insurer watches the difference between the dollar durations:

> $$\text{Gap}_k = D_{A,k}\,A_k - D_{L,k}\,L_k$$

- $A_k$ and $L_k$ are the values of the assets and liabilities in segment $k$.
- $D_{A,k}$ and $D_{L,k}$ are their [[Duration|durations]].

A negative gap means the segment loses value when interest rates fall.

> [!example]- Which segment loses value if interest rates fall? {Example}
> Values are in $\$$ millions.
>
> | Segment | Assets | Duration | Liabilities | Duration |
> | --- | ---: | ---: | ---: | ---: |
> | Payout annuities | 500 | 6.0 | 480 | 7.0 |
> | Deferred annuities | 300 | 5.0 | 290 | 3.6 |
>
> > [!answer]-
> > - The payout annuity gap is $3{,}000 - 3{,}360 = -360$.
> > - The deferred annuity gap is $1{,}500 - 1{,}044 = 456$.
> > - If rates fall by $1\%$, the payout segment loses about $0.01 \times 360 = \$3.6$ million and the deferred segment gains about $\$4.6$ million.

## How segments are set up

Most segments are notional. They exist in the insurer's own records, and all the general account's assets still support all its liabilities if the insurer fails. Some countries require a legal separation for certain business, such as a ring-fenced or participating fund.

The steps are

1. group the liabilities by cash flow pattern, interest sensitivity and policyholder options,
2. set an investment policy for each group, with limits on duration, credit quality and liquidity,
3. assign assets to each segment, often with a value equal to its liabilities,
4. hold the remaining assets in a surplus segment, invested to preserve or grow capital,
5. set rules for new cash flow and for transfers between segments.

Assets that move between segments should do so at market value, so that one segment doesn't gain at the expense of another.

> [!example]- Which assets suit each segment? {Example}
> - Payout annuities have long, fixed payments that policyholders can't withdraw. Long bonds and private placements suit them, because the insurer can accept less liquidity for a higher yield.
> - Deferred annuities can be surrendered when market rates rise. Shorter, liquid bonds suit them.
> - The surplus segment has no fixed payments to meet. It can hold shares, within the insurer's limits on risk and capital.

## Allocating investment income

With segments, each line of business is credited with the income on its own assets. Without them, a single portfolio rate is shared, and a line with long, high-yielding assets subsidises the others. Segmentation therefore makes [[Profit Testing|pricing]], credited rates and profit by line more accurate.

> [!example]- How much does a single portfolio rate shift between these lines? {Example}
> Annuity assets of $\$400$ million earn $5.5\%$, and universal life assets of $\$600$ million earn $4.5\%$.
>
> - The annuities earn $\$22.0$ million and universal life earns $\$27.0$ million, so the portfolio rate is $49/1{,}000 = 4.9\%$.
> - At $4.9\%$ the annuities are credited with $\$19.6$ million and universal life with $\$29.4$ million.
> - The single rate moves $\$2.4$ million a year from the annuities to universal life.

## Segmentation and matching

Segmentation decides which assets go with which liabilities. The matching techniques then decide how closely each segment is managed.

| Technique | What it requires | Suits |
| --- | --- | --- |
| [[Cash Flow Matching]] | Asset cash flows equal liability cash flows at each date | Fixed, predictable payments |
| [[Immunization]] | Equal present values and durations, with greater asset convexity | Small parallel changes in interest rates |
| Segmentation | A separate pool of assets for each liability group | Lines with different needs |

A segment can be cash flow matched for its first years and duration matched after that.

> [!example]- How should this insurer manage two new segments? {Example}
> An insurer sells structured settlements, with fixed payments for up to $40$ years, and five-year deferred annuities.
>
> - Structured settlements: match cash flows for as long as bonds are available, then match duration for the later payments.
> - Deferred annuities: match duration and convexity, and rebalance often, because surrenders change with interest rates.

## The view across the company

Managing each segment alone can add risk to the company. Gaps of opposite sign offset each other, and closing only one of them removes the offset. It can also mean that one segment sells an asset while another buys it. The insurer should add up the segments and manage the total exposure:

> $$\text{Company gap} = \sum_k \text{Gap}_k$$

- The sum includes the surplus segment.

> [!example]- What happens if only the payout annuity gap in the first example is closed? {Example}
> - The company gap is $-360 + 456 = 96$ before any trade.
> - Buying longer bonds takes the payout gap to $0$.
> - The company gap becomes $456$, so its interest rate exposure is almost five times as large.
> - Moving some long bonds from the deferred segment to the payout segment would shrink both gaps and leave the company gap unchanged.

| For segmentation | Against it |
| --- | --- |
| Assets suit each product | Offsets between lines can be missed |
| Clearer profit and credited rates by line | More systems, records and transfer rules |
| Clear responsibility for each portfolio | Small segments are less diversified and cost more to run |

> [!trap] Treating a notional segment as security for its policyholders
> A notional segment is a management tool. Its assets aren't reserved for its policyholders if the insurer becomes insolvent.
