---
aliases:
  - Foreign Currency Risk
  - Currency Risk
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:4e3d9b6637b2139425d0a95be695c8861259f7f8d11c5797cc1b3c3ba17b56d7
  sources:
    - "OSFI, Minimum Capital Test guideline (2026), section 5.2, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), sections 5.6, 5.6.1, 5.6.2 and 5.6.6, sha256:cd285f2447a0334247b364bb2b17ef305fb4967535017ef63369f5988b7d691e — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-5-market-risk"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Foreign Exchange Risk.md
---
**Foreign Exchange Risk** is the risk of loss from changes in currency exchange rates. An insurer has it when its assets and liabilities in a currency do not match. It is one part of [[Market Risk|market risk]].

If the exchange rate $S$ is the price of one unit of the foreign currency in Canadian dollars, the gain or loss from a change in the rate is

> $$\Delta = N\,(S_1 - S_0)$$

- $N$ is the net open position, foreign currency assets less foreign currency liabilities, in units of that currency.
- $S_0$ and $S_1$ are the exchange rates before and after the change.

A positive $N$ is a long position and loses when the foreign currency weakens. A negative $N$ is a short position and loses when it strengthens.

> [!example]- What does this insurer lose if the U.S. dollar falls from C\$1.40 to C\$1.30? {Example}
> The insurer has US\$100 million of assets and US\$60 million of liabilities.
>
> - The net position is long US\$40 million.
> - The change is $40(1.30 - 1.40) = -4$, a loss of C\$4 million.
> - The assets alone fell by C\$10 million, but the liabilities fell by C\$6 million as well.

## Where it comes from

- **Investments** in foreign bonds or shares that back Canadian liabilities.
- **Claims** settled in another currency, such as a travel claim in the United States, even where the reserve is recorded in Canadian dollars.
- **Reinsurance** priced or paid in U.S. dollars.
- **Foreign operations**, whose results are converted for the group's accounts ([[Foreign Currency Translation]]).

## Foreign exchange in the MCT

OSFI's [[MCT]] guideline (2026, section 5.2) first finds the net open position in each currency, after allowed hedges. A net long position may be reduced, to no less than zero, by up to 25% of the liabilities in that currency. The capital requirement is then

> $$\text{Margin} = 10\% \times \max\left(\sum \text{long positions},\ \left|\sum \text{short positions}\right|\right)$$

Long and short positions in different currencies are not netted against each other.

> [!example]- What is the MCT foreign exchange margin for this insurer? {Example}
> Amounts are in millions of Canadian dollars at the spot rate.
>
> | Currency | Assets | Liabilities |
> | :--- | ---: | ---: |
> | U.S. dollar | 100 | 60 |
> | Euro | 20 | 26 |
> | Pound | 12 | 4 |
>
> > [!answer]-
> > - U.S. dollar: long 40, less $25\%(60) = 15$, leaves 25.
> > - Euro: short 6. The reduction applies only to long positions.
> > - Pound: long 8, less $25\%(4) = 1$, leaves 7.
> > - The long positions total 32 and the short positions 6, so the margin is $10\%(32) = \$3.2$ million.

## Foreign exchange in the LICAT

A life insurer often meets this risk through foreign subsidiaries, policies sold in U.S. dollars and foreign bonds that back Canadian liabilities. OSFI's [[LICAT]] guideline (2025, section 5.6) also starts from the net open position in each currency. Apart from gold and options, the requirement is

> $$\text{Required capital} = 30\% \times \max\left(\sum \text{long positions},\ \left|\sum \text{short positions}\right|\right)$$

An insurer may first reduce a long position, to no less than zero, by up to 120% of the [[Base Solvency Buffer]] for its business in that currency. It needs capital in that currency to support the business, so holding some is not treated as a risk.

| | LICAT (life) | MCT (P&C) |
| --- | --- | --- |
| Factor | 30% | 10% |
| Reduction of a long position | Up to 120% of the buffer for that currency | Up to 25% of the liabilities in that currency |

Options count in the LICAT. The insurer tests the position and the options together in scenarios that move the currency by up to 30% each way, and may need extra capital for volatility.

> [!example]- What is the LICAT currency requirement for this life insurer? {Example}
> Amounts are in millions of Canadian dollars at the spot rate.
>
> | Currency | Assets | Liabilities | Buffer for the currency |
> | :--- | ---: | ---: | ---: |
> | U.S. dollar | 900 | 700 | 100 |
> | Euro | 60 | 45 | 10 |
> | Pound | 80 | 110 | 15 |
>
> > [!answer]-
> > - U.S. dollar: long 200, less $1.2(100) = 120$, leaves 80.
> > - Euro: long 15, less $1.2(10) = 12$, leaves 3.
> > - Pound: short 30. The reduction applies only to long positions.
> > - The long positions total 83 and the short position is 30, so the requirement is $30\%(83) = \$24.9$ million.
> > - Without the reduction it would be $30\%(215) = \$64.5$ million.

## Managing it

An insurer can hold assets in the currency of its liabilities, set a limit on the open position in each currency, or hedge with a [[Currency Derivative|currency derivative]]. The MCT recognizes futures, forwards and currency swaps as hedges, and not currency options. A hedge can bring [[Credit Risk|credit risk]] on the counterparty and a need for cash if collateral is called.

> [!example]- How far does selling US\$15 million forward cut the margin in the last example? {Example}
> Take the forward's value as C\$15 million at the spot rate, and assume that it meets OSFI's conditions.
>
> - The U.S. dollar position falls to $40 - 15 = 25$ long, and to $25 - 15 = 10$ after the reduction.
> - The long positions total $10 + 7 = 17$, so the margin is $\$1.7$ million, down from $\$3.2$ million.
