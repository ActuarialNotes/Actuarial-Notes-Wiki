---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e6059561daaf4c640e0d225e01db8ac84b33304cad55cc61f230085d23ce33bd
  sources:
    - "Bank for International Settlements, International finance through the lens of BIS statistics: derivatives markets, Quarterly Review (December 2025), exchange trading, clearing houses, open interest and note 13, sha256:d787247e69b011ea48ee28d3b2e2d4221108c9f66ed925df73754f2f6077d3c5 — https://www.bis.org/publ/qtrpdf/r_qt2512d.htm"
    - "OpenStax, Principles of Finance, Section 20.3, sha256:e6bda6128f24f9dfebd629a7cc7ff5c4856e508ddd3b7a07fbd926d0936b5edd — https://openstax.org/books/principles-finance/pages/20-3-exchange-rates-and-risk"
    - "Options Industry Council, Options Basics, contract size and strikes, sha256:cf60c65b736fce86e0f7cf69a8dfc7db4550a671d12c0e8234671bbb31c1cb33 — https://www.optionseducation.org/optionsoverview/options-basics"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Exchange-Traded Derivative.md
---

An **Exchange-Traded Derivative** is a standardized [[Derivative Instrument|derivative]] bought and sold on an organized exchange, such as a [[Futures Contract|futures contract]] or a listed option. The exchange sets the terms of the contract and matches buyers with sellers. Its clearing house then becomes the other side of every trade. The only term left for traders to agree on is the price.

| Term set by the exchange | Example |
| --- | --- |
| Contract size | One stock option covers 100 shares |
| Delivery or expiry dates | The third Wednesday of the month, for many currency futures |
| Settlement | Delivery of the asset, or cash |
| Strike prices | A list of strikes for each expiry |

> [!idea] The idea
> Identical contracts can be bought from one trader and sold to another, which makes the market liquid. The price of that is a contract that may not fit the user's exact need.

## How a trade works

1. Orders to buy and sell meet in the exchange's order book, and the prices are public.
2. The clearing house steps in between the two traders, so neither depends on the other ([[Central Clearing|central clearing]]).
3. Both sides of a futures trade, and the writer of an option, post margin.
4. Futures gains and losses are paid every day ([[Daily Settlement|daily settlement]]).

## Closing a position

A trader ends a position with an equal and opposite trade in the same contract. The clearing house nets the two to zero, and it doesn't matter who takes the other side of the second trade. **Open interest** is the number of contracts still outstanding. It counts each contract once, not once for the buyer and again for the seller.

> [!example]- What are the volume and the open interest after each of these trades? {Example}
> A new futures contract is listed. On day 1, A buys 10 contracts from B. On day 2, C buys 4 contracts from A. On day 3, B buys 6 contracts from D, who had no position.
>
> > [!answer]-
> > | Day | Volume | A | B | C | D | Open interest |
> > | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
> > | 1 | 10 | 10 | -10 | 0 | 0 | 10 |
> > | 2 | 4 | 6 | -10 | 4 | 0 | 10 |
> > | 3 | 6 | 6 | -4 | 4 | -6 | 10 |
> >
> > - Open interest is the sum of the long positions, which always equals the sum of the short ones.
> > - On days 2 and 3 one trader closed contracts as another opened the same number, so open interest stayed at 10 while 10 more contracts were traded.

## Fitting a standard contract to a need

A standard contract rarely matches the amount or the date of an exposure.

> [!example]- How well can this firm hedge with futures? {Example}
> A U.S. importer has to pay $200$ million won on 1 March. Won futures cover $125$ million won each and settle on the third Wednesday of the month.
>
> > [!answer]-
> > - The firm needs $200/125 = 1.6$ contracts, which it can't buy.
> > - One contract leaves $75$ million won unhedged. Two contracts are $50$ million won too many.
> > - The settlement date is also wrong, so the futures price may not match the exchange rate on 1 March.
> > - An [[Over-the-Counter Derivative|over-the-counter]] forward for $200$ million won on 1 March fits exactly, but puts the firm at risk if its bank fails.

## Strengths and weaknesses

| Strength | Weakness |
| --- | --- |
| Prices are public | Sizes and dates are fixed |
| Easy to enter and leave | Long maturities and unusual assets are often missing |
| The clearing house guarantees the trade | Margin calls need cash at short notice |
| Opposite trades in one contract cancel | An imperfect match leaves [[Basis Risk|basis risk]] |

> [!trap] Comparing market sizes
> Open interest on an exchange is net of closed trades, while the notional amount reported for over-the-counter contracts adds up trades that offset each other. The two totals can't be compared directly.
