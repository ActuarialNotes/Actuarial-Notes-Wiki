---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0426114f268ce431e35347e14ec0a72e36ea21e896d674823ba365ab6b311037
  sources:
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 7, Exercise 7.6, sha256:2d96693eb19e6e0959f8df0d08fc07b916aca56ca5377ad5f3ee3f602503f0f6 — https://personal.ntu.edu.sg/nprivault/MA5182/martingale-pricing-hedging.pdf"
    - "SOA, INV 201 July 2026 solutions, Question 2, pp.6-9, sha256:47693d9d238f42a08ff4d01d67d028c0b13f287adcff7992fb25df04bb04c4bf — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-inv201-solutions.pdf"
    - "Lorig, An Introduction to Financial Derivatives, open lecture notes (2026), sections 2.9 and 2.11, pp.32-34, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355"
    - "Čudina, University of Texas M339D Lecture 14, sections 14.2 to 14.4, sha256:45ece2e29e7ebba14e3e68894f97ddc60d2dafe7067c87ef0c3bff9e085247c6 — https://web.ma.utexas.edu/users/mcudina/m339d-lecture-14-bounds-bull-spreads.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Option Price Bounds.md
---

**Option Price Bounds** are the limits that the absence of arbitrage puts on an option's price, whatever model the asset price follows. For a [[European Option|European]] call and put on an asset that pays no dividends, they are

> $$\max(S_0 - Ke^{-rT},\, 0) \le c \le S_0$$

> $$\max(Ke^{-rT} - S_0,\, 0) \le p \le Ke^{-rT}$$

- $c$ and $p$ are the prices of the European call and put.
- $S_0$ is the asset price today and $K$ the strike.
- $r$ is the continuously compounded risk-free rate and $T$ the time to maturity.

Each bound compares two portfolios. A call pays at least as much as the asset less a debt of $K$ due at $T$, so it must cost at least $S_0 - Ke^{-rT}$. It never pays more than the asset, so it cannot cost more than $S_0$. The [[No-Arbitrage Condition|no-arbitrage condition]] turns each comparison of payoffs into a comparison of prices.

> [!example]- How does a trader profit from a call priced at \$4 on this stock? {Example}
> A non-dividend-paying stock is at $\$50$ and $r = 6\%$. A one-year European call with $K = \$45$ trades at $\$4$.
>
> > [!answer]-
> > - The lower bound is $50 - 45e^{-0.06} = \$7.62$, so the call is too cheap.
> > - The trader buys the call, shorts the stock and lends the $\$46$ left over, which grows to $46e^{0.06} = \$48.84$.
> > - If $S_T > 45$, the trader exercises, pays $\$45$ for the stock and closes the short position. The profit is $\$3.84$.
> > - If $S_T \le 45$, the trader buys the stock in the market for $S_T$, and the profit is $48.84 - S_T$, which is at least $\$3.84$.

## American options

An [[American Option|American option]] is worth at least its value on immediate exercise, since the holder could exercise at once. With no dividends and $r > 0$, the bounds are

> $$\max(S_0 - Ke^{-rT},\, 0) \le C \le S_0$$

> $$\max(K - S_0,\, 0) \le P \le K$$

- $C$ and $P$ are the prices of the American call and put.

The call's lower bound exceeds $S_0 - K$, so selling the call always beats exercising it early. An American call on an asset with no dividends is therefore worth the same as the European call.

The put is different. When $S_0$ is close to zero, exercising now collects almost the whole of $K$, which is more than the most a European put can be worth, $Ke^{-rT}$.

> [!example]- Can a European put be worth less than its exercise value? {Example}
> With $r = 6\%$, a one-year European put with $K = \$60$ is written on a non-dividend-paying stock at $\$2$.
>
> - The European put is worth at most $60e^{-0.06} = \$56.51$.
> - Exercising an American put now pays $60 - 2 = \$58$.
> - So the European put is worth less than $\$58$, and the American put should be worth at least $\$58$.

## Options with different strikes

For two European calls with the same maturity and strikes $K_1 < K_2$, the same reasoning gives

> $$0 \le c(K_1) - c(K_2) \le (K_2 - K_1)e^{-rT}$$

- $c(K_i)$ is the price of the call with strike $K_i$.

A [[Call Spread|call spread]] that is long the $K_1$ call and short the $K_2$ call never pays less than zero or more than $K_2 - K_1$, so its price lies between zero and the present value of $K_2 - K_1$.

## Options with different maturities

On an asset with no dividends, a longer European call is worth at least as much as a shorter one if its strike grows at the risk-free rate:

> $$c(Ke^{r(T_2 - T_1)}, T_2) \ge c(K, T_1)$$

- $T_1 < T_2$ are the two maturities.

If the price of the shorter call were higher, a trader would sell it and buy the longer one. At $T_1$ the longer call is worth at least $S_{T_1} - K$, by its own lower bound, which covers whatever the short call has to pay.

[[Put-Call Parity|Put-call parity]] links the call bounds to the put bounds.

> [!trap] Using the exercise value as the bound for a European put
> The lower bound uses the present value of the strike, $Ke^{-rT} - S_0$. The exercise value $K - S_0$ is a bound only for an American put.
