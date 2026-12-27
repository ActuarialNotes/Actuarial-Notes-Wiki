---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:08640f01df9ec17bad8fb09a0c06c0f16b0b56ceccb094388ad8cfe193169109
  sources:
    - "Options Industry Council, Long Call Butterfly, maximum gain and loss, breakeven, sha256:50b5f53a4fe19ea336e40c3ae4c8e4c044b32c043f6ca5e0d45248311f104a35 — https://www.optionseducation.org/strategies/all-strategies/long-call-butterfly"
    - "Options Industry Council, Long Put Butterfly, maximum gain and loss, breakeven, sha256:63aa0c2df68b5158a01e49094a6a0b1e7341b179698c4241e054f771cc49db91 — https://www.optionseducation.org/strategies/all-strategies/long-put-butterfly"
    - "Options Industry Council, Short Iron Butterfly, maximum gain and loss, breakeven, sha256:9ece37ce93a24387620bd6a596a65193969b6dac36da654529dd09b80b41ae30 — https://www.optionseducation.org/strategies/all-strategies/short-iron-butterfly"
    - "Options Industry Council, Short Straddle, maximum gain and loss, breakeven, sha256:f57825a858c083af9509a383cdb5dac1ddd7b9c3cf11b1ae491d0d8a34cb4120 — https://www.optionseducation.org/strategies/all-strategies/short-straddle"
    - "Haugh, Black-Scholes and the Volatility Surface (Columbia), equation (18), p. 6, density from a butterfly, sha256:29f4338ccc498629e2c3f0ecb5c87a7af43f9cb501b9b482ef1f59c1db3083ff — https://www.columbia.edu/~mh2078/ContinuousFE/BlackScholesCtsTime.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Butterfly Spread.md
---

A **Butterfly Spread** is a position in options at three equally spaced strikes that pays most when the asset ends at the middle one. It buys one [[Call Option|call]] at the lowest strike, sells two at the middle strike and buys one at the highest. Its payoff at expiry is

> $$\max(S_T - K_1,\ 0) - 2\max(S_T - K_2,\ 0) + \max(S_T - K_3,\ 0)$$

- $S_T$ is the price of the asset at expiry.
- $K_1 < K_2 < K_3$ are the strikes, with $K_2$ halfway between the others.

The payoff rises from zero at $K_1$ to $K_2 - K_1$ at $K_2$, and falls back to zero at $K_3$.

> [!example]- What does this butterfly cost, and what is its profit at each price? {Example}
> A stock trades at $\$100$. Six-month calls with strikes $90$, $100$ and $110$ cost $\$14.44$, $\$8.26$ and $\$4.23$. Ignore interest.
>
> > [!answer]-
> > - The net premium is $14.44 - 2(8.26) + 4.23 = 2.15$.
> >
> > | $S_T$ | Long 90 call | Short two 100 calls | Long 110 call | Payoff | Profit |
> > | ---: | ---: | ---: | ---: | ---: | ---: |
> > | 80 | 0 | 0 | 0 | 0 | -2.15 |
> > | 95 | 5 | 0 | 0 | 5 | 2.85 |
> > | 100 | 10 | 0 | 0 | 10 | 7.85 |
> > | 105 | 15 | -10 | 0 | 5 | 2.85 |
> > | 120 | 30 | -40 | 10 | 0 | -2.15 |
> >
> > - It breaks even at $90 + 2.15 = 92.15$ and $110 - 2.15 = 107.85$.

## Gain and loss

| | Long butterfly with net premium $c$ |
| --- | --- |
| Largest gain | $K_2 - K_1 - c$, at $S_T = K_2$ |
| Largest loss | $c$, at or outside $K_1$ and $K_3$ |
| Break-even prices | $K_1 + c$ and $K_3 - c$ |

A long butterfly suits someone who expects the price to stay near $K_2$. It usually gains as time passes if the price is near the middle strike, and loses if implied volatility rises. A **short butterfly** takes the other side. It gains the premium if the price moves far enough either way.

## Three ways to build it

| Built from | Position |
| --- | --- |
| Calls | Buy $K_1$, sell two at $K_2$, buy $K_3$ |
| Puts | Buy $K_1$, sell two at $K_2$, buy $K_3$ |
| Two spreads | A bull call spread on $K_1$ and $K_2$ with a bear call spread on $K_2$ and $K_3$ |

By [[Put-Call Parity|put-call parity]], the European call and [[Put Option|put]] versions have the same payoff and so the same price. In the example, puts at $\$2.22$, $\$5.79$ and $\$11.51$ give $2.22 - 2(5.79) + 11.51 = 2.15$.

## Butterfly or short straddle

A short [[Straddle|straddle]] also gains when the price stays still. It earns more at the middle strike, but its loss has no limit. A short straddle at $K_2$ with a [[Strangle|strangle]] at $K_1$ and $K_3$ bought to limit the loss has the same profit as a butterfly, once interest is counted.

## What butterfly prices show

The payoff is never negative, so a butterfly can never have a negative price. For equally spaced strikes this means

> $$C(K_1) - 2\,C(K_2) + C(K_3) \geq 0$$

- $C(K)$ is the price today of the European call with strike $K$.

A set of quotes that breaks this rule is an arbitrage.

> [!example]- What arbitrage do these call prices offer? {Example}
> Calls with the same expiry and strikes $90$, $100$ and $110$ are quoted at $\$14.00$, $\$9.50$ and $\$4.50$.
>
> > [!answer]-
> > - The butterfly costs $14.00 - 2(9.50) + 4.50 = -0.50$, so its buyer is paid $\$0.50$.
> > - The payoff at expiry is zero or more at every price.
> > - Buying the butterfly gives $\$0.50$ now, up to $\$10$ later and no chance of a loss.

As the strikes move closer together, the butterfly pays only if the price ends in a narrow band around $K_2$. Its price for each unit of payoff area then gives the discounted risk-neutral density of the price at expiry:

> $$\frac{C(K - h) - 2\,C(K) + C(K + h)}{h^2} \approx e^{-rT}f(K)$$

- $h$ is the distance between strikes.
- $f(K)$ is the risk-neutral density of $S_T$ at $K$.
- $r$ is the continuously compounded risk-free rate.
- $T$ is the time to expiry.

> [!trap] Two calls are sold in the middle
> The two short calls lose $\$2$ for each $\$1$ rise above $K_2$. The call at $K_3$ brings the total back to flat. Without it, the position has no limit on its loss.
