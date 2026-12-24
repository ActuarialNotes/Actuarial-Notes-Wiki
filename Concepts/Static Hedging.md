---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:965e2a16e8c5075cb17f4cf956b1dc6e502bf5a89af623f9f74677708fbe5b49
  sources:
    - "SOA, INV 201 curated past solutions (Version 2025-1), QFI QF Fall 2020 Q6(a) and (c), PDF pp.97-98, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 9, Lemma 9.3, p.379, sha256:a08fa096cd4981de41f3012025a3f9c64b4cdbfe128338d6d19710b7cb2caed1 — https://personal.ntu.edu.sg/nprivault/MA5182/volatility-estimation.pdf"
    - "Lorig, An Introduction to Financial Derivatives, open lecture notes (2026), Chapter 11, pp.149-151, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Static Hedging.md
---

**Static Hedging** offsets a liability with a portfolio of traded instruments that is set up once and held to maturity without rebalancing. It works when the portfolio's payoff matches the liability's payoff at every price of the underlying asset. The [[No-Arbitrage Condition|no-arbitrage condition]] then makes the cost of the portfolio the value of the liability, whatever model the asset price follows.

## Matching a payoff made of straight lines

A payoff at one date that is made of straight lines can be matched exactly with [[European Option|European]] options.

1. Mark each price at which the slope of the payoff changes.
2. Pick a middle price. Use calls at strikes above it and puts at strikes below it.
3. At each strike, hold a number of options equal to the slope just above the strike less the slope just below it.
4. Use cash and the asset for the straight line at the middle price.

> [!example]- How can this maturity guarantee be hedged with options, and at what cost? {Example}
> For each $\$100$ invested in an index, an insurer pays a benefit in one year on top of the index fund's value. It makes up any shortfall below $\$90$, and adds $50\%$ of the growth above $\$100$ up to an index of $\$120$. The index is at $\$100$. One-year options cost $\$3.68$ for the put at $90$, $\$9.41$ for the call at $100$ and $\$1.85$ for the call at $120$.
>
> > [!answer]-
> > - Between $90$ and $100$ the benefit is zero, so no cash or index is needed.
> > - The slope is $-1$ below $90$ and $0$ above it, a change of $1$. Buy one put at $90$.
> > - Going up through $100$, the slope rises from $0$ to $0.5$. Buy half a call at $100$.
> > - Going up through $120$, the slope returns to $0$. Sell half a call at $120$.
> > - At an index of $70$ the hedge pays $\$20$. At $110$ it pays $\$5$, and at $150$ it pays $25 - 15 = \$10$. Each matches the benefit.
> > - The hedge costs $3.68 + 0.5(9.41) - 0.5(1.85) = \$7.46$.

A curved payoff $\varphi(S_T)$ needs options at every strike. If $\varphi$ is twice differentiable, the number held at each strike $K$ is $\varphi''(K)\,dK$, with puts below the middle price and calls above it. In practice a limited set of strikes gives an approximate hedge.

## Exotic options

Some [[Exotic Option|exotic options]] can be matched in part:

- A cash-or-nothing call that pays $\$1$ above $K$ is close to a [[Call Spread|call spread]] with strikes that are close together. Buying a call at $50$ and selling one at $51$ pays $\$1$ above $51$ and nothing below $50$.
- An up-and-out call with $K = 50$ and a barrier at $60$ can be matched at maturity. The hedge is a call at $50$, a short call at $60$ and 10 short cash-or-nothing calls at $60$ that pay $\$1$ each.

The second match holds only at maturity. If the stock crosses the barrier earlier, the barrier option is worth nothing and the hedge has to be sold at the market price.

## Compared with dynamic hedging

| | Static hedge | [[Dynamic Hedging\|Dynamic hedge]] |
| --- | --- | --- |
| Trading after the start | None | Repeated rebalancing |
| Dependence on a model | None if the payoffs match exactly | Hedge ratios come from a model |
| Volatility | Locked in by the option prices paid | Result depends on realized volatility |
| Instruments | Options at the right strikes and maturities, which may be illiquid or missing | The asset or its futures |
| Main weakness | Path-dependent payoffs and changes in the liability | Jumps, trading costs and volatility |

An insurer's guarantee also changes with deaths and lapses. Options bought for the contracts expected to survive will be too many or too few if [[Mortality Risk|mortality]] or lapse experience differs.

> [!trap] Matching the payoff only at maturity
> A portfolio with the same payoff at maturity is a full hedge only if the liability has no earlier payments, exercise or barrier. Check what happens before maturity as well.
