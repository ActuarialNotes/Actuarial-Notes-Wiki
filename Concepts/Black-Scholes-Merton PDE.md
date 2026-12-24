---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5609c727e9fc78f4652edcd1b33505a9a1d14c330882a3835f93fb39b65eaf21
  sources:
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 6, Propositions 6.1, 6.2 and 6.4, sha256:167696a4bbddc0a46390bb60e20e70fa3912df0a1ff520012d1405561eba3b38 — https://personal.ntu.edu.sg/nprivault/MA5182/black-scholes-pde.pdf"
    - "SOA, INV 201 curated past solutions (Version 2025-1), QFI QF Fall 2020 Q6(d), PDF p.99, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 15, American put pricing, sha256:1653cb2eef117b9fafddb94920a2cb3a478b4319c7c89fa8bc73910ada098379 — https://personal.ntu.edu.sg/nprivault/MA5182/american-options.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Black-Scholes-Merton PDE.md
---

The **Black-Scholes-Merton PDE** is the partial differential equation satisfied by the price $V(t, S)$ of any derivative on a stock in the [[Black-Scholes Model|Black-Scholes model]]. For a stock that pays no dividends, it is

> $$\frac{\partial V}{\partial t} + rS\frac{\partial V}{\partial S} + \tfrac12\sigma^2S^2\frac{\partial^2 V}{\partial S^2} = rV$$

- $S$ is the stock price, which follows $dS_t = \mu S_t\,dt + \sigma S_t\,dW_t$ with constant $\sigma$.
- $r$ is the constant risk-free rate.

It applies while the derivative is alive and makes no payment, and when $V$ has a continuous first derivative in $t$ and a continuous second derivative in $S$. The stock's expected return $\mu$ does not appear.

## Derivation

Hold the derivative and short $\partial V/\partial S$ shares. [[Itō's Lemma|Itō's lemma]] gives the change in the derivative's value:

> $$dV = \left(\frac{\partial V}{\partial t} + \tfrac12\sigma^2S^2\frac{\partial^2 V}{\partial S^2}\right)dt + \frac{\partial V}{\partial S}\,dS$$

- The change in the hedged portfolio is $dV - (\partial V/\partial S)\,dS$, so the $dS$ term cancels and no randomness is left.
- With no risk, the portfolio must earn the risk-free rate under the [[No-Arbitrage Condition|no-arbitrage condition]]. Its value is $V - S\,\partial V/\partial S$, so it earns $r(V - S\,\partial V/\partial S)\,dt$.
- Setting the two equal and rearranging gives the PDE.

The hedge ratio $\partial V/\partial S$ is the derivative's delta, so the derivation is also the recipe for [[Delta Hedging|delta hedging]]. It needs trading that is continuous and free of cost.

## Boundary conditions

The equation is the same for every derivative on the stock. The payoff picks out the solution. For a derivative that pays $h(S_T)$ at $T$, the condition is

> $$V(T, S) = h(S)$$

A European call has $h(S) = (S - K)^+$, and the solution is the Black-Scholes formula. A barrier option, an [[Exotic Option|exotic option]], adds a condition at the barrier.

> [!example]- Does the value of a forward contract satisfy the PDE? {Example}
> A [[Forward Contract|forward contract]] to buy a non-dividend-paying stock for $K$ at $T$ is worth $V = S - Ke^{-r(T-t)}$.
>
> - $\partial V/\partial t = -rKe^{-r(T-t)}$, $\partial V/\partial S = 1$ and $\partial^2 V/\partial S^2 = 0$.
> - The left side is $-rKe^{-r(T-t)} + rS$, which equals $rV$.
> - At $T$ the value is $S - K$, the payoff of the contract.
> - Both conditions hold, so this is the price.

## In terms of the Greeks

The derivatives in the equation are the [[Option Greeks|Greeks]], so it can be written as

> $$\Theta + rS\Delta + \tfrac12\sigma^2S^2\Gamma = rV$$

- $\Theta$, $\Delta$ and $\Gamma$ are theta, delta and gamma.

Any one of the terms follows from the others.

> [!example]- What is this call's theta? {Example}
> A six-month European call with $K = \$100$ is written on a non-dividend-paying stock at $\$100$, with $r = 4\%$ and $\sigma = 25\%$. The call is worth $\$8.008$, its delta is $0.5799$ and its gamma is $0.02211$.
>
> > [!answer]-
> > - $rV = 0.04(8.008) = 0.320$.
> > - $rS\Delta = 0.04(100)(0.5799) = 2.319$.
> > - $\tfrac12\sigma^2S^2\Gamma = 0.5(0.0625)(10{,}000)(0.02211) = 6.911$.
> > - $\Theta = 0.320 - 2.319 - 6.911 = -8.91$ a year, about $-\$0.024$ a day.

## With a dividend yield

If the stock pays a continuous dividend yield $q$, the holder of the hedge shares also earns the dividends, and the term in $\partial V/\partial S$ changes:

> $$\frac{\partial V}{\partial t} + (r - q)S\frac{\partial V}{\partial S} + \tfrac12\sigma^2S^2\frac{\partial^2 V}{\partial S^2} = rV$$

> [!trap] Using the PDE for an American option after it should be exercised
> Where waiting is optimal, an American option satisfies the PDE. Where immediate exercise is optimal, its value is the exercise payoff, and the left side is at most $rV$.
