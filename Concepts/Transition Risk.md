---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:080dc1c47f1c01ea4c400cbbe026d4577da30791cd89f144c28040fb05b03fa8
  sources:
    - "PRA, The impact of climate change on the UK insurance sector (Sept 2015), pp. 52-53 (paragraphs 4.14-4.19), sha256:c9f7286c3fcdd1e3fa50d12c8feba8b596a9813a26c7443ffc821ddf7069e777 — https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/publication/impact-of-climate-change-on-the-uk-insurance-sector.pdf?la=en"
    - "OSFI, Guideline B-15, Climate Risk Management, definitions, scenario analysis and Annex 1, sha256:b9be656f0dcb6e56d0be49d31b1dce0ef1941950fdb8db99e37018f33142c838 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/climate-risk-management"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Transition Risk.md
---

**Transition Risk** is the risk of financial loss from the process of adjusting to an economy with low greenhouse gas emissions. It is one of the two main forms of [[Climate Risk|climate risk]] in OSFI's Guideline B-15, beside [[Physical Risk|physical risk]].

It comes from several kinds of change:

| Driver | Example |
| --- | --- |
| Policy and law | A price on carbon, or a limit on emissions |
| Technology | A cheaper clean process that makes existing plants uneconomic |
| Market and customer sentiment | Investors selling the shares of heavy emitters |

The Bank of England's Prudential Regulation Authority (PRA) added two triggers in its 2015 report on insurers: physical events, and advances in climate science. Either can bring on the other changes suddenly.

> [!example]- How does a carbon price change this bond issuer's interest coverage? {Example}
> A utility whose bonds an insurer holds earns $\$500$ million a year before interest and pays $\$100$ million of interest. It emits 4 million tonnes a year. A new charge of $\$50$ a tonne takes effect, and it can pass 40% of the cost to its customers.
>
> > [!answer]-
> > - The charge is $4(50) = \$200$ million a year, and the utility bears $200(1 - 0.40) = \$120$ million.
> > - Earnings fall to $500 - 120 = \$380$ million.
> > - Interest coverage falls from 5.0 to 3.8 times.
> > - The insurer may see the bond's price fall and its rating cut well before any default.

## How it reaches an insurer

- **Assets.** This is the main channel for an insurer. Carbon-intensive assets lose value, and the loss is greater if prices adjust suddenly.
- **Credit.** Borrowers in affected sectors default more often, and assets pledged as security may be **stranded**, meaning that they lose their value before the end of their expected life.
- **Premiums.** Sectors that shrink buy less insurance.
- **Liquidity.** Funding may be harder to get for an insurer seen as exposed.

The PRA sorted affected assets into two tiers. The first is companies that limits on carbon could hit directly, such as coal, oil and gas producers and utilities. The second is energy-intensive companies, such as chemical makers, hit through their costs. It put the two at about 30% of global equity and fixed-income investments.

## Orderly and sudden transitions

A transition spread over decades lets bonds mature and business change. The same change in a few months falls on whatever is held that day. A scenario should therefore state the speed as well as the size.

> [!example]- How much does the speed of the transition matter to this portfolio? {Example}
> An insurer holds $\$50$ million of coal utility bonds that mature evenly over the next five years, $\$10$ million at each year end. A repricing would cut the value of any bonds still held by 30%.
>
> > [!answer]-
> > - A repricing today cuts the value by $0.30(50) = \$15$ million.
> > - One just after the third year end finds $\$20$ million still held and cuts it by $0.30(20) = \$6$ million.
> > - If the insurer buys no more of these bonds, time removes the exposure. If it reinvests in them, waiting does not help.

## Managing it

OSFI's Guideline B-15 expects a Climate Transition Plan, data on matters such as emissions, and [[Scenario Analysis|scenarios]] that cover transition and physical risks and how they interact. Limits by sector and talks with issuers reduce the exposure.

> [!trap] Assuming a low physical risk means a low climate risk
> Acting quickly on emissions lowers physical risk in later decades and raises transition risk now. A scenario with little of one can hold a great deal of the other.
