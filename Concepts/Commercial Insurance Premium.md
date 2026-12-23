---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:088119477410f3dc1ca33f7fc2f3caeab4ea946544896e0e5dc05895a52bc4cf
  sources:
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed., May 2016), PDF pp.28, 41-45, 309-312 — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c)"
    - "Insurance Bureau of Canada, How business insurance rates are set, six factors; co-insurance — https://ibc.ca/insurance-basics/business/how-business-insurance-rates-are-set (sha256 a38c7f524c42244e40397ed0eff2a209adeaf61b8042e73276524e9b066dddf1)"
    - "Texas Department of Insurance, Commercial property insurance guide, Saving money — https://www.tdi.texas.gov/pubs/consumer/cb021.html (sha256 c485b948ac74f8b10b2315cb31d450b4ff069780e204472c38a52a005a7b72d4)"
    - "SOA, General Insurance Operations (Study Note, May 2025), underwriting cycle section — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-operations.pdf (sha256 8c08a87d1564bbc3745ba4bb69e18fdcf361c85eb2135ddbb4f94d84b4130bd2)"
    - "NCCI form WC 00 00 00 C (Ed. 1-15), copy published by the North Carolina Rate Bureau, Part Five E and G — https://webha.ncrb.org/Portals/0/ncrb/workers%20comp%20services/WC%20Endorsements/WC_00_00_00_C.pdf (sha256 859f3b76b855df640165823d0b23014c8393b22c8fe86c943e81718110794050)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Commercial Insurance Premium.md
---

A **Commercial Insurance Premium** is the price a business pays for a policy covering its property, its liability or its employees. It starts from the rates in the insurer's rating manual and is then adjusted for the individual business, because commercial risks in the same class differ from one another more than their class rate shows.

> $$\text{Manual Premium} = \sum_{\text{classes}} \text{Rate} \times \text{Exposure}$$

- $\text{Rate}$ is the manual rate for the class of business.
- $\text{Exposure}$ is the amount of the [[Exposure Base|exposure base]], such as payroll in hundreds of dollars for workers compensation, receipts in thousands of dollars for some general liability classes, or the amount of insurance for property.

The premium is then determined in four steps:

1. Put each operation of the business in its class and find the class rate.
2. Multiply each rate by the estimated exposure and add the results.
3. Adjust the total for the individual business with [[Experience Rating|experience rating]], [[Schedule Rating|schedule rating]] and any other credits, as set out in [[Commercial Lines Rating]].
4. Add any fixed expense charge and apply the [[Minimum Premium|minimum premium]].

> [!example]- What is the estimated premium, and what does the audit change? {Example}
> A manufacturer buys workers compensation insurance. Its estimated payroll is $\$1{,}500{,}000$ in a shop class rated $\$4.00$ per $\$100$ of payroll and $\$400{,}000$ in a clerical class rated $\$0.50$. The experience modification is $1.10$, the underwriter gives a $10\%$ schedule credit, and the expense constant is $\$200$. The audit after the policy ends finds that shop payroll was $\$1{,}800{,}000$.
>
> > [!answer]-
> > - The manual premium is $15{,}000 \times 4.00 + 4{,}000 \times 0.50 = \$62{,}000$.
> > - The estimated premium is $62{,}000 \times 1.10 \times 0.90 + 200 = \$61{,}580$.
> > - With actual payroll, the manual premium is $18{,}000 \times 4.00 + 2{,}000 = \$74{,}000$.
> > - The final premium is $74{,}000 \times 1.10 \times 0.90 + 200 = \$73{,}460$, so the manufacturer owes another $\$11{,}880$.

## What affects the premium

| Factor | Effect on the premium |
| :--- | :--- |
| Type of business | Sets the class, and so the rate and the exposure base |
| Size of the business | More payroll, sales or property raises the premium, though some workers compensation plans give large insureds a premium discount because expenses do not grow in proportion |
| Location | An area with more frequent or more costly claims, or more severe weather, is charged more |
| Property characteristics | The size, building materials and replacement cost of a building and its contents set the amount at risk |
| Coverage chosen | More coverages and higher [[Policy Limit|limits]] cost more, and a higher [[Deductible|deductible]] costs less |
| Claims history | Losses worse than the class average raise the experience modification |
| Risk management | Safety programs, training and well-kept premises can earn schedule credits |
| Market conditions | Higher repair and legal costs raise rates, and the [[Underwriting Cycle|underwriting cycle]] moves prices between periods of loose and tight underwriting |

A property owner who insures for too little pays a premium on too small an amount. A [[Coinsurance|coinsurance]] clause answers this by reducing the claim payment in the same proportion.

## Estimated and final premium

The premium quoted at the start rests on estimated exposure, such as next year's payroll or sales. A [[Premium Audit|premium audit]] after the policy ends replaces the estimate with the actual figure, and the business pays or receives the difference.

The largest accounts can be priced in other ways. A [[Large Deductible Policy|large deductible policy]] leaves most claims with the insured. A [[Retrospective Rating|retrospective rating]] plan sets the final premium partly from the losses of the policy period itself.

> [!trap] Counting one feature twice
> A new safety program can earn a schedule credit at once, because past losses do not reflect it yet. As the lower losses enter the experience period they reduce the experience modification, so the schedule credit should then be cut back or withdrawn.
