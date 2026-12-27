---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0ad549fec4912f9054dca12dc82b54ce58b3ed4a4335f0e3d0dec451eff59aba
  sources:
    - "Options Industry Council, Long Straddle, whole page, sha256:e02f8c03e49384add98ba9f0cb81dd1bc330bd768bc8e7d0c1de09d86c381334 — https://www.optionseducation.org/strategies/all-strategies/long-straddle"
    - "Options Industry Council, Short Straddle, whole page, sha256:a3aa29d0c2958e0a5c681e02fd88eac550d27338ca97a07198707995f8ad6651 — https://www.optionseducation.org/strategies/all-strategies/short-straddle"
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 6, Propositions 6.4 and 6.5, sha256:167696a4bbddc0a46390bb60e20e70fa3912df0a1ff520012d1405561eba3b38 — https://personal.ntu.edu.sg/nprivault/MA5182/black-scholes-pde.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Straddle.md
---

A **Straddle** is a [[Call Option|call]] and a [[Put Option|put]] on the same asset with the same strike $K$ and the same maturity $T$, both bought or both sold. A long straddle gains from a large move in either direction. Its [[Payoff|payoff]] at maturity is

> $$(S_T - K)^+ + (K - S_T)^+ = |S_T - K|$$

- $S_T$ is the asset price at maturity.

The most the buyer can lose is the two premiums, which happens when $S_T = K$. Ignoring interest on the premium, the buyer breaks even at maturity at $K$ plus or minus the total premium.

> [!example]- How far must this stock move for the straddle to make a profit? {Example}
> A non-dividend-paying stock is at $\$100$, with $r = 4\%$ and $\sigma = 25\%$. An investor buys a six-month straddle with $K = \$100$ at [[Black-Scholes Model|Black-Scholes]] prices.
>
> > [!answer]-
> > - The call costs $\$8.01$ and the put $\$6.03$, for a total of $\$14.04$.
> > - The stock must end above $\$114.04$ or below $\$85.96$.
> > - At $S_T = \$130$ or $S_T = \$70$ the payoff is $\$30$, and the profit is $\$15.96$, ignoring interest on the premium.
> > - At $S_T = \$100$ both options expire worthless and the loss is $\$14.04$.
> > - The risk-neutral probability of ending beyond either break-even is $42.6\%$, so the move has to be a large one.

## Exposure to volatility

The [[Option Greeks|delta]] of a long straddle on a non-dividend-paying stock is

> $$\Delta = 2N(d_1) - 1$$

- $N(d_1)$ is the call's delta in the Black-Scholes model.

It is close to zero when the strike is near the stock price, while the gamma and vega are both twice those of the call. The position is therefore a bet on volatility more than on direction. It gains if implied [[Volatility|volatility]] rises, and it loses time value every day the stock stays still.

A long straddle suits an investor who expects large jumps of either sign that the option prices don't reflect. If the market prices with a volatility that is too low, both options are too cheap.

> [!example]- What are this straddle's delta and its gain if implied volatility jumps to 35%? {Example}
> Take the straddle above on the day it is bought, with $d_1 = 0.2015$.
>
> - The delta is $2(0.57986) - 1 = 0.160$, so the position is slightly long the stock.
> - Its vega is $55.28$ per unit of volatility, or $\$0.553$ per percentage point.
> - Repriced at $\sigma = 35\%$, the straddle is worth $\$19.56$.
> - The gain is $\$5.53$ with no move in the stock.

## Short straddle

The seller of a straddle keeps the premium if the stock ends near $K$, and profits from a fall in implied volatility and from the passage of time. The gain is limited to the premium. The loss is unlimited if the stock rises, because the seller is short a call.

A [[Strangle|strangle]] is the same bet with two different strikes. It costs less and needs a larger move.

> [!trap] Counting only one premium
> The break-even uses both premiums. In the example a rise to $\$110$ makes the call worth more than the $\$8.01$ paid for it, but the straddle still loses $\$4.04$.
