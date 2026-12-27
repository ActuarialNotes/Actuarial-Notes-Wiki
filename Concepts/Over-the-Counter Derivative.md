---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:60008f5bd613c324b5cf66ba93fab3750b8a54a6592291aac21852b9d8a3d46a
  sources:
    - "Bank for International Settlements, International finance through the lens of BIS statistics: derivatives markets, Quarterly Review (December 2025), netting, collateral, share centrally cleared, exchange of principal, sha256:d787247e69b011ea48ee28d3b2e2d4221108c9f66ed925df73754f2f6077d3c5 — https://www.bis.org/publ/qtrpdf/r_qt2512d.htm"
    - "Bank for International Settlements, OTC derivatives statistics at end-June 2025, Key takeaways and Graph 3 text, sha256:aa87a53ae422a7a65c4d961086ff249655cc0d0babb583aaccaa4544489459b8 — https://www.bis.org/publ/otc_hy2512.htm"
    - "Comptroller's Handbook, Risk Management of Financial Derivatives, pp. 55, 64 and 73, netting, sha256:096e090e2070ac6711b8375c1e81197975223b66c253f3dc35c48eadeb569391 — https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/risk-mgmt-financial-derivatives/pub-ch-risk-mgmt-financial-derivatives.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Over-the-Counter Derivative.md
---

An **Over-the-Counter Derivative** (OTC derivative) is a [[Derivative Instrument|derivative]] agreed directly between two parties, usually a dealer and a client, instead of on an exchange. The two can agree on any size, date, asset and payoff. Most swaps, forwards and [[Exotic Option|exotic options]] are OTC.

| | OTC | [[Exchange-Traded Derivative]] |
| --- | --- | --- |
| Terms | Agreed by the two parties | Set by the exchange |
| Price | Quoted privately by dealers | Public |
| Other side of the trade | The counterparty, or a clearing house if cleared | The clearing house |
| Ending it early | Negotiate, or make an offsetting trade | Make the opposite trade |
| Main risk | The counterparty defaults | The contract doesn't match the exposure |

> [!example]- Should this insurer hedge with an OTC or an exchange-traded contract? {Example}
> An insurer has written guarantees worth $\$37$ million that mature in 15 years. They depend on the average of two stock indexes, and the most distant listed options expire in 3 years.
>
> > [!answer]-
> > - Listed options cover one index at a time and expire 12 years too early, so they would have to be replaced as they expire at prices unknown today.
> > - An OTC option can be written on the average of the two indexes, for $\$37$ million and 15 years.
> > - The insurer then depends on the dealer for 15 years, may pay more for a contract that is hard to compare or resell, and should ask for collateral.
> > - The OTC contract is the better match. The insurer could combine it with listed futures for the part of the risk that changes from day to day.

## Counterparty risk

If the counterparty defaults, the loss is what it owes at that time. For the holder of a set of contracts that can be netted, the exposure is

> $$\max\Big(\sum_i V_i - C,\ 0\Big)$$

- $V_i$ is the current value of contract $i$ to the holder, negative if the holder owes money on it.
- $C$ is the collateral the holder has received.

Without a netting agreement, the exposure is the sum of the positive values alone.

> [!example]- How much do netting and collateral cut this insurer's exposure? {Example}
> An insurer has three swaps with one dealer, worth $\$12$ million, $-\$7$ million and $\$3$ million to the insurer. The dealer has posted $\$6$ million of collateral.
>
> > [!answer]-
> > - Without netting or collateral, the exposure is $12 + 3 = \$15$ million.
> > - With netting it is $12 - 7 + 3 = \$8$ million.
> > - With the collateral as well it is $8 - 6 = \$2$ million.

The tools against [[Counterparty Risk|counterparty risk]] are:

- a netting agreement
- collateral that is topped up as values change
- terms that end the contract, or ask for more collateral, if a credit rating falls
- a [[Credit Derivative|credit default swap]] on the counterparty
- several dealers instead of one

## Clearing OTC trades

Many standard OTC trades are now sent to a central counterparty after they are agreed. The trade is still negotiated privately, but the central counterparty becomes the other side of it and collects initial and variation margin ([[Central Clearing|central clearing]]). More than half of outstanding OTC interest rate and credit derivatives are cleared. Most currency derivatives aren't. One reason is that many of them exchange the full principal.

Clearing works for contracts that are standard enough to value every day. A contract made to fit one insurer usually stays between the two parties.

## Size of the market

The notional amount of OTC derivatives was $\$846$ trillion in June 2025, and $79\%$ of it was interest rate derivatives (Bank for International Settlements). For an interest rate contract, the notional amount is only the base for the payments. The gross market value, which is what it would cost to replace the contracts, was $\$21.8$ trillion.

> [!trap] OTC doesn't mean uncleared
> OTC describes how a trade is agreed. It can still be cleared through a central counterparty afterward.
