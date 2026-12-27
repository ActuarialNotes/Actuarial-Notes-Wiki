---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:03730b7216048ea7055ac9879dfb102d53fbb591cea82627f8438959e4fa0b08
  sources:
    - "Haugh, Forwards, Swaps, Futures and Options (Columbia, 2016), pp. 10-12, equations (7) and (8), sha256:6a3caf17b5eb58b25a68e5758bb1885d94d1d7ce4174b3f13319f2d442c5bd02 — https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf"
    - "Options Industry Council, Protective Put, maximum gain and loss, breakeven, sha256:256ac9ed2dd2765b130b7dce396cf891f1aa64104117624ef1896555c04e4307 — https://www.optionseducation.org/strategies/all-strategies/protective-put-married-put"
    - "Options Industry Council, Options Pricing, intrinsic and time value; factors influencing premium, sha256:2cce99d5efe4d9006b07ebabe1c4de734047757d34b2b173b46f1ca68a44d57e — https://www.optionseducation.org/optionsoverview/options-pricing"
    - "Haugh, Black-Scholes and the Volatility Surface (Columbia), put and call prices, pp. 2-3, sha256:29f4338ccc498629e2c3f0ecb5c87a7af43f9cb501b9b482ef1f59c1db3083ff — https://www.columbia.edu/~mh2078/ContinuousFE/BlackScholesCtsTime.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Put Option.md
---

A **Put Option** is a contract that gives its holder the right, but not the obligation, to sell an asset at a fixed price. The holder pays a **premium** for that right. The payoff to the holder at expiry is

> $$\max(K - S_T,\ 0)$$

- $K$ is the **strike price**, at which the holder may sell.
- $S_T$ is the price of the asset at the expiry date $T$.

The holder exercises only if the asset is worth less than the strike.

## Payoff and profit

The holder's profit is the payoff less the premium, grown with interest to the expiry date:

> $$\max(K - S_T,\ 0) - P\,e^{rT}$$

- $P$ is the premium.
- $r$ is the continuously compounded risk-free rate.

The writer has the opposite profit. The holder breaks even at $S_T = K - Pe^{rT}$.

> [!example]- What are the payoff and profit to the holder and the writer at each price? {Example}
> A six-month European put has $K = 100$ and costs $\$5.79$. The risk-free rate is $5\%$. The stock ends at $75$, $94.06$, $100$ or $115$.
>
> > [!answer]-
> > - The premium grows to $5.79e^{0.05(0.5)} = 5.94$ by expiry.
> >
> > | $S_T$ | Holder's payoff | Holder's profit | Writer's profit |
> > | ---: | ---: | ---: | ---: |
> > | 75.00 | 25.00 | 19.06 | -19.06 |
> > | 94.06 | 5.94 | 0.00 | 0.00 |
> > | 100.00 | 0.00 | -5.94 | 5.94 |
> > | 115.00 | 0.00 | -5.94 | 5.94 |
> >
> > - The holder can't lose more than the premium, and can't gain more than $100 - 5.94 = 94.06$, because the price can't fall below zero.
> > - The writer's largest loss is also $94.06$, unlike the writer of a [[Call Option|call]], whose loss has no limit.

## Insurance for a stock

A put on a stock that is owned works like insurance on it. The stock and the put together are a **protective put**, with payoff

> $$S_T + \max(K - S_T,\ 0) = \max(S_T,\ K)$$

| Insurance term | In a protective put |
| --- | --- |
| Insured property | The stock |
| Premium | The put's premium |
| Deductible | $S_0 - K$, the fall borne before the put pays |
| Claim payment | $K - S_T$, when the price ends below $K$ |

A lower strike is a higher deductible, so the put is cheaper.

## Portfolio insurance

An index put can protect a whole portfolio. If the portfolio has a beta of 1 against the index, the number of units of the index to insure is

> $$\frac{V_0}{I_0}$$

- $V_0$ is the value of the portfolio.
- $I_0$ is the level of the index.

The strike is the index level at which the portfolio reaches its floor.

> [!example]- Which put protects this portfolio, and what does it cost? {Example}
> A $\$500$ million portfolio tracks an index at $5{,}000$. The manager wants to lose no more than $10\%$ over one year. The index pays no dividends, its volatility is $20\%$ and the risk-free rate is $4\%$.
>
> > [!answer]-
> > - The portfolio equals $500{,}000{,}000/5{,}000 = 100{,}000$ units of the index.
> > - A $10\%$ fall takes the index to $4{,}500$, which is the strike.
> > - The [[Black-Scholes Model|Black-Scholes]] price of the one-year put is $\$126.57$ a unit.
> > - The cost is $100{,}000 \times 126.57 = \$12.7$ million, about $2.5\%$ of the portfolio.
> > - If the index ends at $4{,}000$, the portfolio is worth $\$400$ million and the puts pay $100{,}000 \times 500 = \$50$ million, which brings the total back to $\$450$ million.

The same floor can be built without buying puts. By [[Put-Call Parity|put-call parity]], calls at the same strike plus risk-free bonds give the same payoff. A manager can also copy the put by trading the index or its futures as prices move, which is [[Dynamic Hedging|dynamic hedging]].

## What moves the price

| Change, all else the same | European put price |
| --- | --- |
| Asset price rises | Falls |
| Strike rises | Rises |
| Volatility rises | Rises |
| Interest rate rises | Falls, because the strike is received later |
| Dividends rise | Rises, because they lower the asset price |

An [[American Option|American]] put can be worth more than a European one, even with no dividends.

> [!trap] Writing a put isn't the same as buying a call
> Both gain when the price rises. The call's buyer can lose only the premium, while the put's writer can gain only the premium and loses when the price falls.
