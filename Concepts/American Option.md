---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:18b4fddee41a1de8a7e68795494b35141f4f765aca1c13e94b0ba22b4979cb1c
  sources:
    - "Cai, Derivatives lecture 8 (NYU), pp. 1-10, equations (1) and (2), sha256:d813e8f479e5ce6abddb21faa72d27cc2e205faee3139b153dd289f47a77229f — https://www.math.nyu.edu/%7Ecai/Courses/Derivatives/lecture8.pdf"
    - "Haugh, Forwards, Swaps, Futures and Options (Columbia, 2016), pp. 10-15, equation (9) and the American put example, sha256:6a3caf17b5eb58b25a68e5758bb1885d94d1d7ce4174b3f13319f2d442c5bd02 — https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf"
    - "Haugh, Black-Scholes and the Volatility Surface (Columbia), p. 17, discrete dividends, sha256:29f4338ccc498629e2c3f0ecb5c87a7af43f9cb501b9b482ef1f59c1db3083ff — https://www.columbia.edu/~mh2078/ContinuousFE/BlackScholesCtsTime.pdf"
    - "Hagerty, Arbitrage Restrictions lecture (Kellogg, Fall 2006), pp. 10-18, sha256:b5e609894fd42b40779367fccc1dd0114a63e5a38e5a04a3940bdf771a8fb88b — https://www.kellogg.northwestern.edu/faculty/hagerty/ftp/D65/lecture/Fall2006/arbitrage%20restrictionsFall2006.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/American Option.md
---

An **American Option** is an option that its holder can exercise at any time up to and including the expiry date. A [[European Option|European option]] can be exercised only at expiry, and a [[Exotic Option#Bermudan option|Bermudan option]] only on set dates. An American option gives every right that the matching European option gives, so its price is at least as high:

> $$C_{\text{Am}} \geq C_{\text{Eur}}, \qquad P_{\text{Am}} \geq P_{\text{Eur}}$$

- $C$ is the price of a [[Call Option|call]].
- $P$ is the price of a [[Put Option|put]] with the same terms.

It is also worth at least what it pays if exercised now, $S - K$ for the call and $K - S$ for the put. The extra value over the European option is the **early exercise premium**.

## When early exercise pays

Exercising early gives up the time value that is left. It is worth doing only when what the holder gains sooner is worth more:

| | Call | Put |
| --- | --- | --- |
| Gained by exercising early | The dividends still to come | Interest on the strike, received now |
| Given up | Interest on the strike, paid now | The dividends still to come |
| Also given up | Protection if the price falls below $K$ | The gain if the price rises above $K$ |
| Early exercise is more likely when | The dividend is large and near | The put is deep in the money and rates are high |

High volatility and a long time to expiry both make waiting more valuable.

## Call on a stock with no dividends

This call should never be exercised early, so it is worth the same as the European call. By [[Put-Call Parity|put-call parity]],

> $$C_{\text{Eur}} = S - Ke^{-r\tau} + P_{\text{Eur}} > S - K$$

- $\tau$ is the time left to expiry.
- $r$ is the continuously compounded risk-free rate, taken as positive.

The call is worth more alive than it pays on exercise, so a holder who wants out should sell it.

## Call on a stock that pays dividends

The best time for early exercise is just before a stock goes ex-dividend, because the price then drops by about the dividend. Exercise just before the last dividend can be right only if

> $$D > K\left(1 - e^{-r\tau}\right)$$

- $D$ is the dividend.
- $\tau$ is the time from the dividend to expiry.

The right side is the interest saved by paying the strike later. If the dividend is smaller, waiting is better.

> [!example]- Could it be right to exercise this call before the dividend? {Example}
> An American call has $K = 50$. The stock pays its last dividend, $\$0.60$, three months before expiry, and $r = 6\%$. What if the dividend were $\$2.00$?
>
> > [!answer]-
> > - The interest saved by waiting is $50(1 - e^{-0.06(0.25)}) = 0.74$.
> > - A dividend of $\$0.60$ is less than this, so early exercise is never right.
> > - A dividend of $\$2.00$ is more, so early exercise can be right, but only if the call is far enough in the money that its time value is small.

## Put

An American put can be worth exercising early even with no dividends. If the price has fallen almost to zero, the payoff can hardly grow, and taking the strike now earns interest on it. For this reason a European put can trade below $K - S$, while an American put never does.

## Pricing on a binomial tree

A [[Binomial Option Pricing Model|binomial tree]] prices an American option from the last date backward. At every earlier node the value is the larger of exercising and holding. For a put it is

> $$V = \max\!\Big(K - S,\ e^{-rh}\big[p^*V_u + (1 - p^*)V_d\big]\Big)$$

- $h$ is the length of a period.
- $p^*$ is the risk-neutral probability of an up move.
- $V_u$ and $V_d$ are the option's values after an up move and a down move.

> [!example]- What are the American and European puts worth, and when is the American put exercised? {Example}
> A stock at $100$ rises by $20\%$ or falls by $15\%$ in each of two periods and pays no dividends. One dollar grows to $\$1.04$ in a period. Both puts have $K = 105$.
>
> > [!answer]-
> > - The risk-neutral probability is $p^* = (1.04 - 0.85)/(1.20 - 0.85) = 0.5429$.
> > - The final prices are $144$, $102$ and $72.25$, so the puts pay $0$, $3$ and $32.75$.
> > - After an up move, holding is worth $[0.5429(0) + 0.4571(3)]/1.04 = 1.32$. Exercise pays nothing at $120$, so hold.
> > - After a down move, holding is worth $[0.5429(3) + 0.4571(32.75)]/1.04 = 15.96$. Exercise pays $105 - 85 = 20$, so exercise.
> > - Today the American put is worth $[0.5429(1.32) + 0.4571(20)]/1.04 = 9.48$. This beats the $5$ from exercising now.
> > - The European put uses $15.96$ in place of $20$ and is worth $7.70$. The early exercise premium is $\$1.78$.

## Using American options in a hedge

An American option can be exercised only once. A firm that buys gold every month and exercises one option early has no protection for its later purchases, so an [[Exotic Option#Asian option|Asian option]] on the average price fits that exposure better.

> [!trap] Put-call parity
> Put-call parity is an equation for European options only. Prices of American calls and puts satisfy an inequality instead ([[Put-Call Parity#American options|American options]]).
