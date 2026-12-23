---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:bdf85991cc25be5d030cd40089112a7d8d6fb74b30c9d7cd627157fc85bf2ec1
  sources:
    - "Options Industry Council, Covered Call (Buy/Write), maximum gain and loss, breakeven, sha256:f0c5109efa689491e74aac45591af183854ff78224b7c284d56fb5b95f01f8b6 — https://www.optionseducation.org/strategies/all-strategies/covered-call-buy-write"
    - "Haugh, Forwards, Swaps, Futures and Options (Columbia, 2016), put-call parity, equation (7), p. 12, sha256:6a3caf17b5eb58b25a68e5758bb1885d94d1d7ce4174b3f13319f2d442c5bd02 — https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf"
    - "Cai, Derivatives lecture 8 (NYU), pp. 1-10, equations (1) and (2), sha256:d813e8f479e5ce6abddb21faa72d27cc2e205faee3139b153dd289f47a77229f — https://www.math.nyu.edu/%7Ecai/Courses/Derivatives/lecture8.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Covered Call.md
---

A **Covered Call** is a position that owns an asset and sells a [[Call Option|call]] on the same amount of it. The seller can always deliver the asset if the call is exercised, so the call is covered. The position is worth, at expiry,

> $$S_T - \max(S_T - K,\ 0) = \min(S_T,\ K)$$

- $S_T$ is the price of the asset at expiry.
- $K$ is the strike of the call sold.

The investor keeps the premium, and in return gives up any gain above $K$.

> [!example]- What is the profit at each price, with and without the call? {Example}
> An investor buys a stock at $\$100$ and sells a six-month call with strike $110$ for $\$4.23$. Ignore interest.
>
> > [!answer]-
> > | $S_T$ | Stock alone | Short 110 call | Covered call |
> > | ---: | ---: | ---: | ---: |
> > | 80 | -20 | 4.23 | -15.77 |
> > | 95.77 | -4.23 | 4.23 | 0.00 |
> > | 100 | 0 | 4.23 | 4.23 |
> > | 110 | 10 | 4.23 | 14.23 |
> > | 120 | 20 | -5.77 | 14.23 |
> >
> > - The position breaks even at $100 - 4.23 = 95.77$.
> > - The largest gain is $110 - 100 + 4.23 = 14.23$, at any price of $110$ or more.
> > - Selling the call was the better choice if the stock ends below $110 + 4.23 = 114.23$.

## Gain and loss

With the stock bought at $S_0$ and a premium of $C$, ignoring interest:

| | Covered call |
| --- | --- |
| Largest gain | $K - S_0 + C$ |
| Largest loss | $S_0 - C$, if the asset becomes worthless |
| Break-even price | $S_0 - C$ |

The premium is a small cushion, not protection. An investor who needs a floor has to buy a put, and one who sells a call to pay for it has a [[Collar|collar]].

## Choosing the strike

| Strike sold | Premium | Gain given up | Suits |
| --- | --- | --- | --- |
| Close to the price | High | Starts sooner | An investor who expects little movement |
| Far above the price | Low | Starts later | An investor who expects a modest rise |

The strike plus the premium should be a price at which the investor would be happy to sell. The strategy doesn't suit someone who expects a large move in either direction.

## Covered call and short put

By [[Put-Call Parity|put-call parity]], a covered call has the same payoff as cash of $K$ at expiry and a short [[Put Option|put]] with the same strike:

> $$\min(S_T,\ K) = K - \max(K - S_T,\ 0)$$

A covered call therefore carries the risk of a put writer: a limited gain and a large loss if the price falls.

> [!example]- Does the short put give the same result as the covered call? {Example}
> A six-month European put with strike $110$ costs $\$11.51$ and the risk-free rate is $5\%$, continuously compounded. The stock costs $\$100$ and the call with strike $110$ costs $\$4.23$.
>
> > [!answer]-
> > - The covered call costs $100 - 4.23 = \$95.77$ today.
> > - A bond that pays $110$ in six months costs $110e^{-0.05(0.5)} = \$107.28$. Selling the put brings in $\$11.51$, so this position also costs $\$95.77$.
> > - Both pay $\min(S_T, 110)$ in six months, so they are the same investment.

## Early assignment

The holder of an [[American Option|American]] call may exercise it just before the stock goes ex-dividend. The covered call writer then delivers the stock and misses the dividend. To avoid this, the writer has to buy the call back first, and that costs more if the stock has risen.

> [!trap] Income isn't free
> A premium that arrives every month looks like extra yield. It is payment for giving up large gains, and the investor still bears nearly all of any large loss.
