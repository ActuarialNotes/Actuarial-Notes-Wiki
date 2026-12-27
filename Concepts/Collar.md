---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:725124dda513d2959753255e85113f9e32ae43af629080566b862e69132e715b
  sources:
    - "Options Industry Council, Collar (Protective Collar), maximum gain and loss, breakeven, sha256:cdfaed56464ecf4d1e0f197fdba3156235ff8e10d33b3ad2c03ede287eba200b — https://www.optionseducation.org/strategies/all-strategies/collar-protective-collar"
    - "SOA, Exam IFM Derivatives Sample Questions and Solutions, Questions 1 and 59 and solution 1, pp. 2, 30 and 59; Question 74 on hedging jet fuel, p. 37, sha256:cc7a79d610e7057202ab0ac5c7164f6ff997459341fdcdbefbd9f81cff13f29b — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-derivatives-questions-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Collar.md
---

A **Collar** is a position that buys a [[Put Option|put]] and sells a [[Call Option|call]] at a higher strike on the same asset with the same expiry date. The holder usually owns the asset. The asset and the collar together are worth, at expiry,

> $$\min\!\big(\max(S_T,\ K_1),\ K_2\big)$$

- $S_T$ is the price of the asset at expiry.
- $K_1$ is the strike of the put bought, which is the floor.
- $K_2$ is the strike of the call sold, which is the ceiling, with $K_1 < K_2$.

The premium from the call pays for some or all of the put.

> [!example]- What does this collar cost, and what is the investor's profit at each price? {Example}
> An investor buys a stock at $\$100$, buys a six-month put with strike $90$ for $\$2.22$ and sells a six-month call with strike $110$ for $\$4.23$. Ignore interest.
>
> > [!answer]-
> > - The collar brings in $4.23 - 2.22 = 2.01$.
> >
> > | $S_T$ | Stock | Long 90 put | Short 110 call | Total | Profit |
> > | ---: | ---: | ---: | ---: | ---: | ---: |
> > | 80 | 80 | 10 | 0 | 90 | -7.99 |
> > | 90 | 90 | 0 | 0 | 90 | -7.99 |
> > | 100 | 100 | 0 | 0 | 100 | 2.01 |
> > | 110 | 110 | 0 | 0 | 110 | 12.01 |
> > | 120 | 120 | 0 | -10 | 110 | 12.01 |
> >
> > - The most the investor can lose is $\$7.99$ and the most it can gain is $\$12.01$.

## The collar on its own

Without the asset, a collar has the payoff

> $$\max(K_1 - S_T,\ 0) - \max(S_T - K_2,\ 0)$$

This gains when the price falls below $K_1$ and loses when it rises above $K_2$, much like a short [[Forward Contract|forward]] with a gap in the middle. The difference $K_2 - K_1$ is the **width** of the collar. If both strikes equal the forward price, the width is zero, the collar costs nothing and it is exactly a short forward.

## Zero-cost collar

In a **zero-cost collar** the two strikes are chosen so that the premiums are equal. There are many such pairs. A higher floor has to be paid for with a lower ceiling:

| Put strike | Put premium | Highest call strike that pays for it | Call premium |
| ---: | ---: | ---: | ---: |
| 85 | 1.19 | 120 | 1.95 |
| 90 | 2.22 | 115 | 2.91 |
| 95 | 3.73 | 110 | 4.23 |

These are [[Black-Scholes Model|Black-Scholes]] values for the same $\$100$ stock, with a choice of calls at $110$, $115$ and $120$. The collar has no premium, but it isn't free. The holder pays with the gains it gives up above the ceiling.

## Collar, put or forward

| Hedge for an asset that is owned | Cost at the start | Below $K_1$ | Between | Above $K_2$ |
| --- | --- | --- | --- | --- |
| Buy a put at $K_1$ | The full premium | Protected | Moves with the price | Keeps the gain |
| Collar | Little or none | Protected | Moves with the price | Gives up the gain |
| Short forward | None | Fixed | Fixed | Fixed |

A party that has to *buy* the asset uses the opposite collar. An airline can buy a call on fuel and sell a put at a lower strike, which keeps its cost between the two strikes.

> [!example]- What does this oil producer receive for each barrel at each price? {Example}
> A producer will sell oil in six months. It buys a put with strike $\$60$ and sells a call with strike $\$75$, each for $\$2.10$ a barrel. The price turns out to be $\$48$, $\$66$ or $\$90$.
>
> > [!answer]-
> > - The premiums cancel, so this is a zero-cost collar.
> > - At $\$48$ the put pays $\$12$, and the producer gets $\$60$.
> > - At $\$66$ neither option pays, and it gets $\$66$.
> > - At $\$90$ it owes $\$15$ on the call, and it gets $\$75$.
> > - Its lenders can count on at least $\$60$ a barrel, and the cost is the $\$15$ given up at $\$90$.

> [!trap] Collar and spread
> A collar combines a put and a call. A [[Call Spread|call spread]] combines two calls. Owning the stock with a collar has the same shape of payoff as a bull call spread, but at a different level.
