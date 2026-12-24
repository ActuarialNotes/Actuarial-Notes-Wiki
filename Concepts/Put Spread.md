---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:48e2873b44ec8a36c3bf88d0df0d2c5b62009f17d13d252c955af6f2a573fdf6
  sources:
    - "Options Industry Council, Bear Put Spread, maximum gain and loss, breakeven, sha256:1b2b09b7ee341388a6f957f7190bdbb3f1aa680654ae8832d8f99827992049b3 — https://www.optionseducation.org/strategies/all-strategies/bear-put-spread"
    - "Options Industry Council, Bull Put Spread, maximum gain and loss, breakeven, sha256:c1fa30f92478f60892230b5f2a4cbf67a144a13afa10707bc7958b288939a7bb — https://www.optionseducation.org/strategies/all-strategies/bull-put-spread-credit-put-spread"
    - "Haugh, Forwards, Swaps, Futures and Options (Columbia, 2016), put-call parity, equation (7), p. 12, sha256:6a3caf17b5eb58b25a68e5758bb1885d94d1d7ce4174b3f13319f2d442c5bd02 — https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Put Spread.md
---

A **Put Spread** is a position that buys one [[Put Option|put]] and sells another on the same asset with the same expiry date but a different strike. A **bear put spread** buys the higher strike. Its payoff at expiry is

> $$\max(K_2 - S_T,\ 0) - \max(K_1 - S_T,\ 0)$$

- $S_T$ is the price of the asset at expiry.
- $K_2$ is the strike of the put bought.
- $K_1$ is the strike of the put sold, with $K_1 < K_2$.

The payoff is zero above $K_2$, rises one for one as the price falls between the strikes, and stays at $K_2 - K_1$ below $K_1$.

> [!example]- What does this bear put spread cost, and what is its profit at each price? {Example}
> A stock trades at $\$100$. A six-month put with strike $100$ costs $\$5.79$ and one with strike $90$ costs $\$2.22$. Ignore interest.
>
> > [!answer]-
> > - The net premium is $5.79 - 2.22 = 3.57$.
> >
> > | $S_T$ | Long 100 put | Short 90 put | Payoff | Profit |
> > | ---: | ---: | ---: | ---: | ---: |
> > | 80 | 20 | -10 | 10 | 6.43 |
> > | 90 | 10 | 0 | 10 | 6.43 |
> > | 95 | 5 | 0 | 5 | 1.43 |
> > | 100 | 0 | 0 | 0 | -3.57 |
> > | 110 | 0 | 0 | 0 | -3.57 |
> >
> > - The most it can lose is $\$3.57$ and the most it can gain is $\$6.43$.
> > - It breaks even at $100 - 3.57 = 96.43$.

## Bull put spread

A **bull put spread** is the other side of the trade. It sells the put at $K_2$ and buys the one at $K_1$, so it brings in a premium. Its payoff is never positive. The gain is the premium, kept in full if the price ends above $K_2$. In the example it receives $\$3.57$ and loses at most $10 - 3.57 = \$6.43$.

| | Bear put spread | Bull put spread |
| --- | --- | --- |
| Net premium | Paid | Received |
| Gains when the price | Falls | Rises or stays still |
| Largest gain | $K_2 - K_1$ less the premium | The premium |
| Largest loss | The premium | $K_2 - K_1$ less the premium |
| Break-even price | $K_2$ less the premium | $K_2$ less the premium |

## Cheaper protection with a gap

An investor who owns the asset can buy a bear put spread in place of a single put. It costs less, but the protection stops at $K_1$.

> [!example]- How do a put and a put spread protect this fund if the index falls 5%, 15% or 40%? {Example}
> A fund is worth $\$100$ million and tracks an index at $100$. For each $\$100$ of the fund, a six-month put with strike $90$ costs $\$2.22$ and one with strike $80$ costs $\$0.57$. The fund either buys the $90$ put, or also sells the $80$ put.
>
> > [!answer]-
> > - The put costs $\$2.22$ million and the spread costs $2.22 - 0.57 = \$1.65$ million.
> >
> > | Index | Fund | With the put | With the spread |
> > | ---: | ---: | ---: | ---: |
> > | 95 | 95 | 95 | 95 |
> > | 85 | 85 | 90 | 90 |
> > | 60 | 60 | 90 | 70 |
> >
> > - Values are in millions of dollars, before the cost of the options.
> > - The two protect equally down to $80$. In a crash to $60$, the spread leaves the fund with $\$20$ million less.
> > - The spread saves $\$0.57$ million and suits a fund that can bear a crash but not a moderate fall. It doesn't meet a guarantee of $\$90$ million.

## Put spread and call spread

A bull put spread and a [[Call Spread|bull call spread]] with the same strikes differ by a fixed amount at expiry:

> $$\text{Call spread payoff} = \text{Put spread payoff} + (K_2 - K_1)$$

By [[Put-Call Parity|put-call parity]], their prices today must therefore differ by $(K_2 - K_1)e^{-rT}$, where $r$ is the continuously compounded risk-free rate and $T$ the time to expiry. The two have the same profits once interest is counted. The call spread is paid for at the start, while the put spread brings in cash and may owe it later.

> [!trap] The largest loss on a credit
> A bull put spread receives money at the start, but it can still lose more than it received. Its largest loss is the distance between the strikes less the premium.
