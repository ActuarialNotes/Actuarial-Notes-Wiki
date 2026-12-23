---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b7c51cba1907d97240e786ca372d320c348f55fb8a29e8e48fff96c34ec6e8d0
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Coinsurance Reinsurance.md
---

**Coinsurance Reinsurance** is proportional [[Reinsurance|reinsurance]] of life or annuity business in which the reinsurer takes the same share of every premium, benefit and [[Reserve|reserve]] of the policies it covers. It holds its share of the assets, and it pays the insurer that cedes the business, the cedant, an allowance towards the policies' expenses. With a share $s$ ceded, the reinsurer's gain in a year is

> $$\text{Gain} = s\,(P + I - B - \Delta V) - A$$

- $P$ is the premiums on the whole block.
- $I$ is the investment income on the assets behind the reserve.
- $B$ is the benefits paid, including surrenders.
- $\Delta V$ is the increase in the reserve.
- $A$ is the allowance.

> [!example]- What are the reinsurer's and the cedant's gains for the year? {Example}
> A block is coinsured at $60\%$, with an allowance of $12\%$ of the ceded premium. The cedant pays all of the block's expenses. The year's results for the whole block, in thousands, are:
>
> | Item | Amount |
> | --- | ---: |
> | Premiums | 100 |
> | Investment income on reserves | 10 |
> | Benefits | 55 |
> | Increase in reserve | 15 |
> | Expenses | 11 |
>
> > [!answer]-
> > - Before expenses the block gains $100 + 10 - 55 - 15 = 40$.
> > - The allowance is $0.12(60) = 7.2$.
> > - The reinsurer's gain is $0.6(40) - 7.2 = 16.8$.
> > - The cedant's gain is $0.4(40) + 7.2 - 11 = 12.2$.
> > - Together they gain $29$, which is the block's $40$ less its expenses of $11$.

## Risks transferred

The reinsurer takes its share of all the policy's risks: mortality or longevity, lapse, credit and [[Interest Rate Risk|interest rate]] risk. [[Yearly Renewable Term Reinsurance|Yearly renewable term reinsurance]] transfers mortality risk alone.

A U.S. cedant can reduce its reserve for the reinsurance only if the treaty transfers all the significant risks of the business, among other conditions. Because coinsurance shares everything in the same proportion, it meets that condition more readily than most forms ([[Credit for Reinsurance]]).

In return the cedant gives up the reinsurer's share of future profits and takes on the risk that the reinsurer fails. The cedant still owes the policyholders every benefit in full.

## Who holds the reserve and the assets

Two variations of coinsurance leave the assets with the cedant:

| Form | Reserve held by | Assets held by |
| --- | --- | --- |
| Coinsurance | Reinsurer | Reinsurer |
| Coinsurance with funds withheld | Reinsurer | Cedant |
| Modified coinsurance | Cedant | Cedant |

They share the same risks as coinsurance, but the cedant keeps control of the investments and has less exposure to the reinsurer's failure. [[Reinsurance Transaction]] works through the payments under modified coinsurance.

> [!example]- How does each form change the cedant's balance sheet? {Example}
> A cedant has reserves of $100$ million and assets of the same amount, and reinsures $50\%$. Ignore any allowance.
>
> - Under coinsurance both the reserves and the assets fall to $50$ million.
> - With funds withheld the reserves fall to $50$ million. The assets stay at $100$ million, and the cedant owes the reinsurer the $50$ million it withheld.
> - Under modified coinsurance the reserves and the assets both stay at $100$ million.

> [!trap] Confusing it with coinsurance in property or health insurance
> The [[Coinsurance]] clause of a property policy reduces a claim when the owner has bought too little insurance. In health insurance, coinsurance is the share of a bill the patient pays. Neither is a form of reinsurance.
