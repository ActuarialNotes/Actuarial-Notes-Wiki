---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:06a607e1669bc1f83940bebe1acce9134105c30f72ad1f95b4da64d5049ea537
  sources:
    - "PRA, The impact of climate change on the UK insurance sector (Sept 2015), pp. 8, 30-31, 43, sha256:c9f7286c3fcdd1e3fa50d12c8feba8b596a9813a26c7443ffc821ddf7069e777 — https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/publication/impact-of-climate-change-on-the-uk-insurance-sector.pdf?la=en"
    - "OSFI, Guideline B-15, Climate Risk Management, definitions and Annex 1, sha256:b9be656f0dcb6e56d0be49d31b1dce0ef1941950fdb8db99e37018f33142c838 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/climate-risk-management"
    - "OSFI, Guideline B-15: Climate Risk Management, definition of physical risks, sha256:a2ba55a784ec343f15c53d0b65ed4f1ba8c82f8638f6d1f0633c317092b0e53b — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/climate-risk-management"
    - "CIA, Financial Condition Testing (August 27, 2025), Appendix A, Climate-related risks, sha256:a7000684b226d0bc23a50fb6fa1e4193da8ebfa05ea0aea619df186acb3aa3f8 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623006&fid=623007"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Physical Risk.md
---

**Physical Risk** is the risk of financial loss from the effects of a changing climate itself, such as more frequent or severe floods, storms, wildfires and heat. It is one of the two main forms of [[Climate Risk|climate risk]] in OSFI's Guideline B-15, beside [[Transition Risk|transition risk]].

B-15 divides it in three:

| Form | Meaning | Example |
| --- | --- | --- |
| **Acute** | Extreme events that are more frequent or severe | A wildfire that reaches a town |
| **Chronic** | Gradual, long-term shifts | A rising sea level |
| **Indirect** | Effects that follow through something else, such as public health | More illness and deaths in hotter summers |

> [!example]- How does a small rise in frequency change the chance of a flood within ten years? {Example}
> A flood that had a 1-in-100 chance each year now has a 1-in-60 chance.
>
> - Before, the chance of at least one in ten years was $1 - 0.99^{10} = 9.6\%$.
> - Now it is $1 - (59/60)^{10} = 15.5\%$.
> - The expected number of floods rises by $100/60 - 1 = 67\%$, and so does the average annual loss if the size of each flood is unchanged.

## How it reaches an insurer

Physical risk touches both sides of the balance sheet:

- **Claims.** Property losses rise, and so do claims for [[Business Income Coverage|business interruption]], travel, marine and crops.
- **Reinsurance.** Cover costs more or is offered with a higher retention.
- **Assets.** Real estate, mortgages and municipal bonds in exposed places lose value.
- **Operations.** The insurer's own offices, systems and suppliers are interrupted.

The effect can travel far. The PRA's 2015 report uses the 2011 floods in Thailand, where factories stopped and business interruption claims arose in other countries. Losses of this kind are often outside catastrophe models.

> [!example]- Which of these losses to a Canadian insurer would its flood model probably miss? {Example}
> 1. Water damage to homes in a mapped flood zone.
> 2. A car maker's lost profit in Ontario when a flooded supplier abroad stops shipping.
> 3. A fall in the value of a flooded office building that the insurer owns.
>
> > [!answer]-
> > - 1: the model covers it, provided the locations are entered correctly.
> > - 2: likely missed. It is an indirect loss through a supply chain, and the flood is in another country.
> > - 3: likely missed, because the model is run on insured property and not on the insurer's own assets.
> > - Loss 3 could come from the same flood as loss 1, so a scenario should add the two.

## At a life insurer

A life insurer covers people, so physical risk reaches it through health and through its assets. OSFI's B-15 names morbidity and mortality as indirect effects, and the CIA's guidance on [[FCT|financial condition testing]] gives more:

| Area | Effect |
| --- | --- |
| [[Mortality]] | More deaths in heat and disasters, or from infectious disease that spreads. This costs money on life insurance and saves it on annuities |
| [[Morbidity]] | More disability and health claims |
| [[Lapse|Lapses]] and sales | Policies end and sales fall where a disaster disrupts lives and incomes |
| Assets | Mortgaged and owned buildings in exposed places lose value |
| Operations | Offices and systems are damaged |

> [!example]- What do hotter summers cost this insurer in a year? {Example}
> A life insurer expects 4,000 deaths a year among its insured lives, with an average benefit of $\$120{,}000$. It also expects 3,000 deaths among its annuitants, each of which releases an average liability of $\$90{,}000$. Heat raises deaths in both groups by 1%.
>
> > [!answer]-
> > - Life insurance: 40 more deaths cost $40(120{,}000) = \$4.8$ million.
> > - Annuities: 30 more deaths release $30(90{,}000) = \$2.7$ million.
> > - The net cost is $\$2.1$ million. It would come back each year and could grow.
> > - If heat affects older people more, the increase is larger among annuitants, which lowers the net cost. An insurer with no annuities bears all of the $\$4.8$ million.

Premiums on individual life insurance are often guaranteed for many years, so a life insurer can't reprice each year as a P&C insurer can. It has to allow for the trend in its assumptions when it sells the policy.

## Managing it

A P&C insurer can reprice at each renewal, which limits the risk within a year. Longer commitments, such as its own real estate and its choice of markets, do not reset. The usual tools are:

- [[Catastrophe Modelling|catastrophe models]] set to the present climate, with the location of each risk recorded
- limits on exposure in each zone, and reinsurance
- deductibles, inspections and discounts for prevention
- [[Scenario Analysis|scenarios]] for longer horizons, which B-15 expects.

> [!trap] Counting on a spread of regions as if events were independent
> A shift in climate can raise several perils in several regions in the same season. The PRA's report notes that correlation between events reduces the benefit of diversification.
