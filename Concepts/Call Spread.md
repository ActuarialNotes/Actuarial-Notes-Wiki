---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9137d7ce68754918dce73ddff5e69b171f7b5c0e5a33ec8ae29cbff07541de6a
  sources:
    - "Options Industry Council, Bull Call Spread, maximum gain and loss, breakeven, sha256:8cbf9dc12db443f9ecc69a9c7753c08e08749fca37e8b968d960453e75bfc328 — https://www.optionseducation.org/strategies/all-strategies/bull-call-spread-debit-call-spread"
    - "Options Industry Council, Bear Call Spread, maximum gain and loss, breakeven, sha256:e5914f7c3aff9d61a77886f4fe0f7f814a7809f70828f3cbe9c3fe343fc68df3 — https://www.optionseducation.org/strategies/all-strategies/bear-call-spread-credit-call-spread"
    - "American Academy of Actuaries, fixed indexed annuities policy paper (2026), pp. 6, 17 and 20, sha256:8ff56a495bac7527ec4233ecc6e15507b94b32053cce522d3ce4d39539b2c345 — https://actuary.org/wp-content/uploads/2026/02/life-FIA-policypaper.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Call Spread.md
---

A **Call Spread** is a position that buys one [[Call Option|call]] and sells another on the same asset with the same expiry date but a different strike. A **bull call spread** buys the lower strike. Its payoff at expiry is

> $$\max(S_T - K_1,\ 0) - \max(S_T - K_2,\ 0)$$

- $S_T$ is the price of the asset at expiry.
- $K_1$ is the strike of the call bought.
- $K_2$ is the strike of the call sold, with $K_1 < K_2$.

The payoff is zero below $K_1$, rises one for one between the strikes, and stays at $K_2 - K_1$ above $K_2$.

> [!example]- What does this bull call spread cost, and what is its profit at each price? {Example}
> A stock trades at $\$100$. A six-month call with strike $100$ costs $\$8.26$ and one with strike $110$ costs $\$4.23$. Ignore interest.
>
> > [!answer]-
> > - The net premium is $8.26 - 4.23 = 4.03$.
> >
> > | $S_T$ | Long 100 call | Short 110 call | Payoff | Profit |
> > | ---: | ---: | ---: | ---: | ---: |
> > | 90 | 0 | 0 | 0 | -4.03 |
> > | 100 | 0 | 0 | 0 | -4.03 |
> > | 105 | 5 | 0 | 5 | 0.97 |
> > | 110 | 10 | 0 | 10 | 5.97 |
> > | 120 | 20 | -10 | 10 | 5.97 |
> >
> > - The most it can lose is $\$4.03$ and the most it can gain is $\$5.97$.
> > - It breaks even at $100 + 4.03 = 104.03$.

## Why sell the higher call

The call sold pays for part of the call bought. In the example it cuts the cost from $\$8.26$ to $\$4.03$, and lowers the break-even price from $108.26$ to $104.03$. In return the holder gives up any gain above $K_2$. A bull call spread suits someone who expects a moderate rise.

The two calls also offset each other's sensitivity to volatility, so the spread depends mostly on the direction of the price.

## Bear call spread

A **bear call spread** is the other side of the trade. It sells the call at $K_1$ and buys the one at $K_2$, so it receives $\$4.03$ in the example. It keeps all of that if the price stays below $100$, and loses at most $10 - 4.03 = \$5.97$. The call bought limits the loss that a call sold alone would leave open.

| | Bull call spread | Bear call spread |
| --- | --- | --- |
| Net premium | Paid | Received |
| Gains when the price | Rises | Falls or stays still |
| Largest gain | $K_2 - K_1$ less the premium | The premium |
| Largest loss | The premium | $K_2 - K_1$ less the premium |
| Break-even price | $K_1$ plus the premium | $K_1$ plus the premium |

## Limits on the price

The spread's payoff is never below zero or above $K_2 - K_1$, so the net premium has to satisfy

> $$0 \leq C(K_1) - C(K_2) \leq (K_2 - K_1)\,e^{-rT}$$

- $C(K)$ is the price today of the European call with strike $K$.
- $r$ is the continuously compounded risk-free rate.
- $T$ is the time to expiry.

A price outside these limits is an arbitrage. If the $110$ call cost more than the $100$ call, the bull call spread would pay its buyer at the start and could never lose.

## Call spreads in insurance

An [[Indexed Annuity|indexed annuity]] that credits an index's return with a floor of zero and a cap gives its policyholder a bull call spread. The insurer often buys that spread, so the cap it can offer depends on what the option budget will buy.

> [!example]- What cap can the insurer offer with this option budget? {Example}
> For each $\$100$ of premium an insurer can spend $\$4.03$ on six-month options on an index at $100$. The premiums are $\$8.26$ for a strike of $100$, $\$5.99$ for $105$, $\$4.23$ for $110$ and $\$2.91$ for $115$.
>
> > [!answer]-
> > - The insurer buys the $100$ call for $\$8.26$, so it needs to sell a call for $8.26 - 4.03 = \$4.23$.
> > - The $110$ call sells for that, so the cap is $10\%$ for the six months.
> > - The $115$ call brings in only $\$2.91$. A $15\%$ cap would need a budget of $\$5.35$.

> [!trap] Which call is bought
> Buying the lower strike is bullish and costs money. Buying the higher strike is bearish and brings money in. A [[Put Spread|put spread]] follows the same rule on strikes, but the cash flows are reversed.
