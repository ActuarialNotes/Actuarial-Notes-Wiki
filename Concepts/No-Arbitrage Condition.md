---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ea90bc3a454d4601e6fbbee9cd31bf53c236462f6d467cb6ff65dc03618cd07a
  sources:
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 1, Theorem 1.6, pp.28-30 and section 1.6, sha256:d55f663e7d8719dda278e8d1c23d2f2cef34189c52b2693966874e4f20181ac1 — https://personal.ntu.edu.sg/nprivault/MA5182/assets-portfolios-arbitrage.pdf"
    - "Rutgers Math 621, Lecture 3, Theorem 1 and section 2, sha256:836a3f0ecd13d399695fea1f21fb34907be9c38e718be37b4ccf5594d08ee8b8 — https://sites.math.rutgers.edu/~feehan/teaching/621/lecture3.pdf"
    - "Lorig, An Introduction to Financial Derivatives, open lecture notes (2026), p.25 and section 2.9, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/No-Arbitrage Condition.md
---

The **No-Arbitrage Condition** says that a market offers no portfolio that costs nothing, or pays its holder at the start, can never lose, and has a positive probability of a gain. It is the assumption that derivative pricing rests on. In a one-period market it holds exactly when there is a vector $\psi$ with every entry strictly positive that solves

> $$D\,\psi = S_0$$

- $D$ is the payoff matrix, with one row per traded asset and one column per state.
- $S_0$ is the column of today's prices.
- $\psi_j$ is the state price of state $j$, the value today of $\$1$ paid only in that state.

This is the first fundamental theorem of asset pricing. Dividing each $\psi_j$ by the bond price turns the state prices into [[Risk-Neutral Valuation|risk-neutral probabilities]], so the theorem also says that a market has no arbitrage exactly when it has a risk-neutral measure equivalent to the real-world one. State prices are the prices of [[Arrow-Debreu Security|Arrow-Debreu securities]].

> [!example]- Is this three-state market free of arbitrage? {Example}
> A zero-coupon bond paying $\$1$ costs $\$0.96$. A non-dividend-paying stock costs $\$100$ and will be worth $\$130$, $\$100$ or $\$80$.
>
> > [!answer]-
> > - The state prices must satisfy $\psi_1 + \psi_2 + \psi_3 = 0.96$ and $130\psi_1 + 100\psi_2 + 80\psi_3 = 100$.
> > - Setting $\psi_2 = t$ gives $\psi_1 = 0.464 - 0.4t$ and $\psi_3 = 0.496 - 0.6t$.
> > - All three are positive when $0 < t < 0.8267$.
> > - A strictly positive solution exists, so there is no arbitrage.
> > - There are many solutions, so the market is not a [[Complete Market|complete market]].

## Pricing by replication

If two portfolios pay the same in every state, they must cost the same today. Otherwise a trader would buy the cheaper one, sell the dearer one and keep the difference. This is the **law of one price**, and it follows from the no-arbitrage condition. A derivative with a [[Replicating Portfolio|replicating portfolio]] is therefore worth what that portfolio costs, whatever probabilities investors attach to the states.

If one portfolio pays at least as much as another in every state, it must cost at least as much. [[Option Price Bounds|Option price bounds]] come from this comparison.

> [!example]- How does a trader profit if a put on this stock with strike \$100 trades at \$11? {Example}
> Use the three-state market above. The put pays $0$, $0$ and $\$20$ in the three states.
>
> > [!answer]-
> > - The put's price is $20\psi_3$, and $\psi_3$ is below $0.496$ in any arbitrage-free market.
> > - So the put must cost less than $20(0.496) = \$9.92$, and $\$11$ allows an arbitrage.
> > - To find it, look for the cheapest mix of bond and stock that pays at least as much as the put. Shorting $0.4$ of a share and buying $52$ bonds pays $0$, $\$12$ and $\$20$.
> > - That portfolio costs $52(0.96) - 0.4(100) = \$9.92$.
> > - The trader sells the put for $\$11$ and buys the portfolio, keeping $\$1.08$ today.
> > - At maturity the net payoff is $0$, $\$12$ or $0$, so the trader cannot lose.

## The binomial model

In a one-period [[Binomial Option Pricing Model|binomial model]] the stock moves from $S_0$ to $uS_0$ or $dS_0$. For a stock with no dividends and a period of length $T$, there is no arbitrage exactly when

> $$d < e^{rT} < u$$

- $u$ and $d$ are the up and down factors, with $d < u$.
- $r$ is the continuously compounded risk-free rate.

If $e^{rT} \ge u$, the bond never does worse than the stock, so a trader shorts the stock and lends. If $e^{rT} \le d$, a trader borrows and buys the stock.

> [!trap] Accepting a state price of zero
> Every state price must be strictly positive. If the only solution has $\psi_j = 0$, a payoff of $\$1$ in state $j$ costs nothing, which is an arbitrage.
