---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:21169bee9d243e0f6adaed714ff2d9438638cf98b2852daf1b3f4eb1d10f44e3
  sources:
    - "SOA, CP 341 Curated Past Exam Questions and Solutions, September 2026, PDF pp.17-20, 36-37 and 54-56 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-341-questions.pdf (sha256 94be26207a669e8837c8899f7115605d0c9c9691a3a07ace1a73168381da3491)"
    - "SOA, CP 341 July 2026 solutions, PDF pp.3 and 30 — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf (sha256 acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe)"
    - "American Academy of Actuaries, Asset-Intensive Reinsurance Ceded Offshore From U.S. Life Insurers (February 2024), pp.13-15 — https://actuary.org/wp-content/uploads/2024/02/risk-brief-bermuda-reinsurance_0.pdf (sha256 847c1632b7d785190303c5c917f928f14ff9dff6abdec7af27b0a1db2564f86e)"
    - "NAIC Life and Health Reinsurance Agreements Model Regulation (MO-791, October 2002), NAIC posting, Section 4A(7), pp.4-5 — https://content.naic.org/sites/default/files/model-law-791.pdf (sha256 8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Funds Withheld Reinsurance.md
---

**Funds Withheld Reinsurance** is coinsurance in which the ceding insurer keeps the assets that would otherwise be transferred, and owes them to the reinsurer as a liability. The reinsurer holds its share of the reserve, as in ordinary [[Coinsurance Reinsurance|coinsurance]], and its main asset is the amount the cedant owes it.

The three proportional forms that transfer all the risks differ in who holds what:

| | Cedant's reserve | Assets held by | Cedant's extra liability |
| --- | --- | --- | --- |
| Coinsurance | Reduced by the ceded share | Reinsurer | None |
| Funds withheld | Reduced by the ceded share | Cedant | Funds withheld balance |
| Modified coinsurance | Not reduced | Cedant | None |

## At the start of a treaty

For a block already in force, the cedant owes the ceded reserve less the ceding allowance. It records that amount as payable and moves no cash. The opening balance is

> $$F_0 = s\,V_0 - \text{Allowance}$$

- $s$ is the ceded share.
- $V_0$ is the reserve on the block at the effective date.

> [!example]- How does the cedant's balance sheet change when it cedes 60% of this block on a funds withheld basis? {Example}
> The block's reserve is $\$500$ million. The initial allowance is 8% of the ceded reserve.
>
> > [!answer]-
> > - The ceded reserve is $0.60 \times 500 = \$300$ million, and the allowance is $0.08 \times 300 = \$24$ million.
> > - The cedant's net reserve falls to $\$200$ million.
> > - The funds withheld liability is $300 - 24 = \$276$ million.
> > - Its assets do not change, and its liabilities fall by $300 - 276 = \$24$ million. Before tax, surplus rises by the allowance.

## The funds withheld account

After that, the cedant credits the account with investment income and with the settlement it would have paid the reinsurer in cash. The balance rolls forward as

> $$F_t = F_{t-1} + I_t + s\,(P_t - B_t) - A_t - K_t$$

- $I_t$ is the investment income on the balance, at the rate the treaty sets, often what the assets earn.
- $P_t$ and $B_t$ are the premiums and benefits on the block.
- $A_t$ is the expense allowance.
- $K_t$ is any amount taken out for the reinsurer, such as a risk charge.

> [!example]- What is the funds withheld balance after two years on this new block? {Example}
> The cedant cedes 60% and nothing is taken out for the reinsurer. The balance earns 5% a year on its opening amount.
>
> | Year | Premium | Benefits | Allowance on ceded premium |
> | --- | --- | --- | --- |
> | 1 | 200 | 40 | 25% |
> | 2 | 180 | 70 | 10% |
>
> > [!answer]-
> > - In year 1, ceded premium is 120, ceded benefits are 24 and the allowance is 30, so the balance is $120 - 24 - 30 = 66$.
> > - In year 2, income is $0.05 \times 66 = 3.3$.
> > - Ceded premium is 108, ceded benefits are 42 and the allowance is 10.8, which adds 55.2.
> > - The balance is $66 + 3.3 + 55.2 = 124.5$.

## Why it is used

For the cedant, the withheld assets act as collateral. If the reinsurer fails to pay, the cedant can use them, so its [[Reinsurance Credit Risk|credit risk]] is limited to any shortfall. It keeps control of the investments, avoids selling assets, and has no assets to get back if the treaty ends. The withheld funds can also support [[Credit for Reinsurance|reserve credit]] for a reinsurer not authorized in the cedant's state.

For the reinsurer, the position is reversed. It has the investment results of assets it does not hold, and it depends on the cedant to pay them. Treaties therefore set investment guidelines for the withheld assets.

In the U.S., the withheld assets generally have to be legally segregated when the business has significant credit, reinvestment or disintermediation risk. Traditional permanent life insurance and long-term care and disability insurance are among the exceptions. The balance starts below the ceded reserve by the allowance, and claims can use it up. A cedant may ask for a floor on it as added protection.

> [!trap] Leaving the reserve with the cedant
> Assets staying put makes the arrangement look like modified coinsurance. Under funds withheld the cedant takes a reserve credit and shows a separate liability to the reinsurer. Under modified coinsurance it keeps the whole reserve and shows neither.
