---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d9a26118f4b1b68ce105cf5f8d39bd74857eea23644d003ba79dee2603f4b990
  sources:
    - "Options Industry Council, Long Strangle, whole page, sha256:4c80623bae6375820d27b845eb5c53bf610227d20c5bd66f60866ed8c068b97e — https://www.optionseducation.org/strategies/all-strategies/long-strangle-long-combination"
    - "Options Industry Council, Long Straddle, whole page, sha256:e02f8c03e49384add98ba9f0cb81dd1bc330bd768bc8e7d0c1de09d86c381334 — https://www.optionseducation.org/strategies/all-strategies/long-straddle"
    - "Options Industry Council, Short Straddle, whole page, sha256:a3aa29d0c2958e0a5c681e02fd88eac550d27338ca97a07198707995f8ad6651 — https://www.optionseducation.org/strategies/all-strategies/short-straddle"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Strangle.md
---

A **Strangle** is a [[Put Option|put]] with strike $K_1$ and a [[Call Option|call]] with a higher strike $K_2$ on the same asset and with the same maturity $T$, both bought or both sold. Both options are usually out of the money. The [[Payoff|payoff]] of a long strangle is

> $$(K_1 - S_T)^+ + (S_T - K_2)^+$$

- $S_T$ is the asset price at maturity.

The payoff is zero anywhere between the strikes. Ignoring interest on the premium, the buyer breaks even at $K_1$ less the total premium or at $K_2$ plus the total premium, and the most the buyer can lose is the total premium.

> [!example]- Where does this strangle break even? {Example}
> A non-dividend-paying stock is at $\$100$, with $r = 4\%$ and $\sigma = 25\%$. An investor buys a six-month put with $K_1 = \$90$ and a six-month call with $K_2 = \$110$ at [[Black-Scholes Model|Black-Scholes]] prices.
>
> > [!answer]-
> > - The put costs $\$2.33$ and the call $\$4.06$, for a total of $\$6.39$.
> > - The break-even prices are $90 - 6.39 = \$83.61$ and $110 + 6.39 = \$116.39$.
> > - At $S_T = \$130$ the payoff is $\$20$ and the profit is $\$13.61$, ignoring interest on the premium.
> > - Anywhere from $\$90$ to $\$110$ the investor loses the whole $\$6.39$.

## Compared with a straddle

A [[Straddle|straddle]] uses one strike. On the same stock, a six-month straddle with $K = \$100$ costs $\$14.04$. The profits at maturity are:

| $S_T$ | Straddle | Strangle |
| ---: | ---: | ---: |
| $\$70$ | $\$15.96$ | $\$13.61$ |
| $\$85$ | $\$0.96$ | $-\$1.39$ |
| $\$100$ | $-\$14.04$ | $-\$6.39$ |
| $\$115$ | $\$0.96$ | $-\$1.39$ |
| $\$130$ | $\$15.96$ | $\$13.61$ |

The strangle is cheaper and loses less when nothing happens. It needs a larger move to profit, and after a large move it pays $\$10$ less than the straddle for $\$7.65$ less premium.

Both positions gain when implied [[Volatility|volatility]] rises and lose value as time passes. Either one suits an investor who expects large jumps in both directions that option prices understate.

## Short strangle

The seller keeps the whole premium if the stock ends between the strikes. The seller is short a call as well as a put, so the loss is unlimited if the stock rises.

> [!trap] Reading the strikes as the break-even prices
> The options start to pay at $K_1$ and $K_2$, but the premium still has to be recovered. At $S_T = \$115$ the call pays $\$5$ and the strangle loses $\$1.39$.
