---
aliases:
  - Currency Market
  - Forex Market
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:06bd7b3b1717248d49cb6de33e41f29c2ff9d37d8b325030940181fd15cf40a0
  sources:
    - "IMF Staff Papers - Volume 50, Number 3, 2003 - An Unbiased Appraisal of Purchasing Power Parity by Paul Cashin and C. John McDermott (December 2003), abstract, p.321, note 2, p.322, and section II, sha256:45fa5a349bf0171a211b6d93516f395da709e0465ba757af820bc24f484145c6 — https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf"
    - "An Introduction to Financial Derivatives: Open Lecture Notes, Exercise 3.7, p.71, and Exercise 6.9, p.122, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Foreign Exchange Market.md
---
The **foreign exchange market** is the over-the-counter market in which one currency is traded for another, for delivery now at the **spot rate** or on a later date at a **forward rate**. An exchange rate is the price of one currency in units of another. Here $S$ is the number of domestic units paid for one unit of foreign currency, so a rise in $S$ means that the domestic currency has weakened.

The rates between three currencies must agree with each other. If $S_{A/B}$ is the number of units of $A$ per unit of $B$, the cross rate is

> $$S_{A/C} = S_{A/B} \times S_{B/C}$$

> [!example]- What profit does a cross rate that is out of line offer? {Example}
> A dealer quotes 1.3500 Canadian dollars per U.S. dollar and 1.1000 U.S. dollars per euro. Another quotes 1.5000 Canadian dollars per euro. Ignore bid-ask spreads and start with $\$1{,}000{,}000$ Canadian.
>
> > [!answer]-
> > - The cross rate implied by the first dealer is $1.3500 \times 1.1000 = 1.4850$ Canadian dollars per euro, so the euro is dear at 1.5000.
> > - Buy euros through the U.S. dollar. The $\$1{,}000{,}000$ buys $1{,}000{,}000/1.4850 = 673{,}400.67$ euros.
> > - Sell them at 1.5000 for $\$1{,}010{,}101$.
> > - The riskless profit is $\$10{,}101$. Trades like this one push the three rates back into line.

## Law of one price

The **law of one price** says that the same good or asset sells for the same price everywhere once prices are put in one currency, provided that it can be traded freely and moved without cost. For a domestic price $P$ and a foreign price $P_f$ the relation is

> $$P = S \times P_f$$

It holds closely for financial assets, where a difference can be traded away in moments, and it is then the [[No-Arbitrage Condition|no-arbitrage condition]] applied across borders. It holds loosely for goods, because of transport costs, tariffs, taxes and services that cannot be moved.

Applied to deposits in two currencies it gives **covered interest parity**. Investing at home must earn the same as converting at the spot rate, investing abroad and selling the proceeds forward. The forward rate for $T$ years is

> $$F = S\left(\frac{1 + i}{1 + i_f}\right)^{T}$$

- $i$ and $i_f$ are the annual effective domestic and foreign interest rates for the term.

> [!example]- What is the one-year forward rate for the U.S. dollar? {Example}
> The spot rate is 1.3500 Canadian dollars per U.S. dollar. One-year rates are 3.0% in Canada and 4.5% in the United States.
>
> > [!answer]-
> > - The Canadian dollar is the domestic currency, so $F = 1.3500 \times 1.030/1.045 = 1.3306$.
> > - The U.S. dollar trades at a forward discount, because the currency with the higher interest rate must be cheaper forward.

Contracts that use the forward rate are in [[Currency Derivative]].

## Purchasing power parity

**Purchasing power parity** applies the law of one price to a whole basket of goods. The absolute form says that the exchange rate equals the ratio of the two price levels. The relative form says that the rate moves with the difference in inflation, so that after $T$ years the expected rate is

> $$S_T = S_0\left(\frac{1 + \pi}{1 + \pi_f}\right)^{T}$$

- $\pi$ and $\pi_f$ are the domestic and foreign annual inflation rates.

The absolute form needs both countries to consume the same basket. The relative form needs only that the gap between the baskets, and the costs of trade, stay constant.

> [!example]- Where does relative purchasing power parity put the rate in five years? {Example}
> The spot rate is 1.3000 domestic units per foreign unit. Inflation is expected to be 2.0% a year at home and 3.5% abroad.
>
> > [!answer]-
> > - $S_5 = 1.3000 \times (1.020/1.035)^5 = 1.2085$.
> > - The foreign currency is expected to lose about 7% of its value, which offsets its higher inflation and leaves the real exchange rate unchanged.

Exchange rates can stay away from purchasing power parity for years. The consensus of earlier studies is that half of a gap closes in three to five years, and [Cashin and McDermott](https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf) found an average of about five for 20 industrial countries. Purchasing power parity is therefore a guide to long horizons and a poor forecast for a hedging decision. Covered interest parity is different, since a gap there is an arbitrage. A forward rate follows from interest rates alone and is not a forecast.

> [!trap] Turning the quote upside down
> With $S$ in domestic units per foreign unit, the domestic rate goes in the numerator. If the rate is quoted as foreign units per domestic unit, both the rate and the ratio are inverted. Check that the currency with the higher interest rate comes out weaker forward.
