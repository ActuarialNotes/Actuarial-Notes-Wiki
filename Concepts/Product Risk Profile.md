---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:0c3c0dbc4300158fd8cc4140e6200d8ca4266f7fb94b4af00cba81e8ee0a1786
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test 2025, Chapter 6, sections 6.2 to 6.6, sha256:e41dfd08dce971d8cb540756a5e2099672f2dd601d7cf7dd8a37c3fbcf3ad528 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk"
    - "SOA ILA 101 curated past exam solutions, PDF pp. 97, 147, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Product Risk Profile.md
---

A **Product Risk Profile** is a summary of the risks that a product exposes the insurer to, how large each one is, and how the insurer can control it. It is used to judge whether a design is feasible, to set the [[Regulatory Capital|capital]] the product needs, and to decide what to hedge or reinsure.

The main risks of the common individual life and annuity products are:

| Product | Mortality or longevity | Lapse | Interest rate and market | Expense and other |
|---|---|---|---|---|
| [[Term Life Insurance|Term insurance]] | Deaths above expected, mostly in the level period | Healthy lives leave at renewal | Small, as reserves are small | First-year costs lost on an early lapse |
| Non-participating whole life | Deaths above expected | *Low* lapses at late durations | Large, from fixed premiums far into the future | Inflation of administration costs |
| Participating whole life | Shared through dividends | Shared through dividends | Shared through dividends | Dividend expectations |
| [[Universal Life Insurance|Universal life]] with a no-lapse guarantee | Deaths above expected | Low lapses while the guarantee is in the money | Minimum credited rate and long guarantees | Low premium payments |
| [[Life Annuity|Payout annuity]] | People living longer than expected | None, as it can't be surrendered | Long fixed payments to match | Small |
| Segregated fund with guarantees | Deaths while funds are down | Low lapses when guarantees are in the money | Falling equity markets and interest rates | Fees fall with the fund |

## Building a risk profile

1. List the risks that come from each benefit, option and guarantee.
2. Measure each one, with a sensitivity test, a stress test or a [[Stochastic Model|stochastic model]].
3. Consider how they combine. Some offset each other, and some, such as a market fall and low lapses on guarantees, arrive together.
4. Compare the total with the insurer's risk appetite.
5. Change the design, the price, the hedging or the [[Reinsurance|reinsurance]] until it fits.

The effect on the insurer depends on what it already sells. A payout annuity adds longevity risk, which partly offsets the mortality risk of a book of life insurance.

> [!example]- What does this sensitivity test show about the product's risk profile? {Example}
> The present value of profit on a non-participating permanent life product is $\$12.0$ million on best-estimate assumptions.
>
> | Test | Present value of profit ($ million) |
> |---|---|
> | Mortality 10% higher | 8.9 |
> | Lapses 25% higher | 14.6 |
> | Lapses 25% lower | 7.1 |
> | Interest rates 1% lower | 2.3 |
> | Expenses 10% higher | 10.8 |
>
> > [!answer]-
> > - The changes are $-3.1$, $+2.6$, $-4.9$, $-9.7$ and $-1.2$ million.
> > - Interest rates are the largest risk. Closer asset matching or a shorter guarantee would reduce it.
> > - Profit rises with lapses, so the product is lapse-supported and the insurer is exposed to *low* lapses.
> > - Mortality is next, and can be reinsured.

> [!trap] Assuming that higher lapses are always the bad case
> For a lapse-supported product, the insurer loses when fewer policies lapse than expected. The adverse direction has to be tested for each product and duration.
