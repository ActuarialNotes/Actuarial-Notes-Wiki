---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e6d1c987c53e44e7e9f0bd909810aaff76ad303c87488912164915b8acac1058
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Yearly Renewable Term Reinsurance.md
---

**Yearly Renewable Term Reinsurance** (YRT) is proportional life [[Reinsurance|reinsurance]] that transfers mortality risk only. The insurer that cedes the policy, the cedant, pays a premium each year for that year's cover. If the insured dies, the reinsurer pays its share of the net amount at risk, which is the death benefit less the policy's [[Reserve|reserve]]. The premium for a year is

> $$\text{YRT premium} = \text{YRT rate} \times \text{Ceded net amount at risk}$$

- The YRT rate depends on the insured's age and rises from year to year.

> [!example]- How do the net amount at risk and the YRT premium change over the life of this policy? {Example}
> An insurer issues a $1{,}000{,}000$ whole life policy, keeps $250{,}000$ and cedes $750{,}000$ on a YRT basis.
>
> | Policy year | Reserve per 1,000 | YRT rate per 1,000 |
> | ---: | ---: | ---: |
> | 1 | 5 | 0.90 |
> | 10 | 60 | 2.10 |
> | 20 | 160 | 5.80 |
>
> > [!answer]-
> > - In year 1 the ceded reserve is $750(5) = 3{,}750$, so the ceded net amount at risk is $746{,}250$.
> > - The year 1 premium is $746.25(0.90) = 671.63$.
> > - In year 10 the ceded net amount at risk is $750{,}000 - 45{,}000 = 705{,}000$, and the premium is $705(2.10) = 1{,}480.50$.
> > - In year 20 the ceded net amount at risk is $750{,}000 - 120{,}000 = 630{,}000$, and the premium is $630(5.80) = 3{,}654.00$.
> > - The amount at risk falls as the reserve grows. The premium still rises, because the rate rises faster.

Despite the name, the reinsurer can't end the cover at a renewal. It stays in force until the policy ends or the cedant takes the business back under the [[Life Reinsurance Treaty|treaty]].

## What the cedant keeps

The cedant holds the reserve for the policy's other benefits and the assets behind it. It therefore keeps the lapse, credit and [[Interest Rate Risk|interest rate]] risks. If the policy is surrendered, the reinsurer pays nothing.

[[Coinsurance Reinsurance|Coinsurance]] shares these risks as well:

| | YRT | Coinsurance |
| --- | --- | --- |
| Risks shared | Mortality | All the risks of the policy |
| Premium | The reinsurer's own rate on the net amount at risk | A share of the policy's premium |
| Assets transferred | None | The reinsurer's share |
| Expense allowance | Small or none | Covers the reinsurer's share of the policy's expenses |
| Relief from reserves and surplus strain | Small | Large |

## When YRT is used

YRT suits a cedant that wants to limit its losses from early deaths and has the capital to support its reserves. It usually costs less than coinsurance, because less risk is transferred, and it leaves the investments with the cedant. It is a poor choice for a cedant that needs surplus relief or wants to transfer the risks of an annuity, where mortality isn't the main risk.

> [!example]- Which form of reinsurance suits each insurer? {Example}
> - Insurer A has ample capital and has begun to sell policies much larger than its usual ones. YRT on the excess over its retention limits the loss on any one death.
> - Insurer B is growing quickly, and the reserves and expenses of new policies are using up its surplus. Coinsurance suits it better, because the reinsurer sets up its share of the reserves and pays an allowance towards the expenses.

> [!trap] Using the full death benefit
> The reinsurer's share applies to the net amount at risk, not the death benefit. With $60\%$ ceded on a $500{,}000$ policy with a reserve of $80{,}000$, the reinsurer pays $0.6(420{,}000) = 252{,}000$, not $300{,}000$.
