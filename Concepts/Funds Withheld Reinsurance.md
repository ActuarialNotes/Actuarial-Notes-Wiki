---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:aaf420f6166af4592a19ac14feb6d48b7ec0ee6137852acab8b90ae8289cf6b0
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Funds Withheld Reinsurance.md
---

**Funds Withheld Reinsurance** is [[Coinsurance Reinsurance|coinsurance]] in which the insurer that cedes the business, the cedant, keeps the assets that would have gone to the reinsurer. The reinsurer sets up its share of the [[Reserve|reserve]]. The cedant records a liability for the assets it holds, the funds withheld payable, and the reinsurer records an asset of the same amount.

The cedant credits the reinsurer with investment income on the balance. When the balance is kept equal to the ceded reserve, the amount paid to the reinsurer at the end of a period is

> $$\text{Settlement} = F_0 + I + P - B - A - F_1$$

- $F_0$ and $F_1$ are the opening and closing balances of funds withheld.
- $I$ is the investment income credited on the balance.
- $P$, $B$ and $A$ are the ceded premiums, the ceded benefits and the allowance.

A negative settlement is paid by the reinsurer to the cedant.

> [!example]- What is the settlement for the year on this funds withheld treaty? {Example}
> The amounts for the ceded share, in millions, are:
>
> | Item | Amount |
> | --- | ---: |
> | Opening funds withheld | 100 |
> | Closing ceded reserve | 104 |
> | Premiums | 10 |
> | Benefits | 6 |
> | Allowance | 1 |
>
> The cedant credits $5\%$ on the opening balance, and the funds withheld always equal the ceded reserve.
>
> > [!answer]-
> > - The income credited is $0.05(100) = 5$.
> > - The settlement is $100 + 5 + 10 - 6 - 1 - 104 = 4$.
> > - The cedant pays the reinsurer $4$ million, which is the reinsurer's gain for the year.

## Why the assets are withheld

- **Security.** If the reinsurer fails, the cedant already holds the assets behind the ceded reserve. In the United States and Canada, funds withheld can serve as collateral for [[Credit for Reinsurance|credit for reinsurance]] with a reinsurer that isn't licensed there.
- **Fewer transfers.** Assets don't have to be sold or moved at the start, so the cedant avoids realizing gains and losses.
- **Control.** The cedant keeps managing the investments.

The reinsurer gives up control of the assets and depends on the cedant to pay what it owes. Its treaty may set investment guidelines for the withheld assets.

> [!example]- Does this funds withheld arrangement secure a 20-year treaty? {Example}
> A Canadian insurer cedes business to an unregistered reinsurer for 20 years. The funds are withheld for 5 years, and the balance is then paid to the reinsurer.
>
> - The liabilities last for 20 years, but the security lasts for 5.
> - After year 5 the insurer would again depend on the reinsurer's ability to pay.
> - The arrangement earns no capital credit, because the collateral must be available for the whole term of the treaty.

## Funds withheld and modified coinsurance

In both forms the cedant holds the assets. They differ in who holds the reserve:

| | Funds withheld | Modified coinsurance |
| --- | --- | --- |
| Ceded reserve held by | Reinsurer | Cedant |
| Cedant takes a reserve credit | Yes | No |
| Cedant's liability to the reinsurer | Funds withheld payable | None for the assets |

> [!trap] Expecting the balance sheet to shrink
> The cedant's reserve falls, but the funds withheld payable takes its place. Apart from any allowance, total assets and total liabilities don't change.
