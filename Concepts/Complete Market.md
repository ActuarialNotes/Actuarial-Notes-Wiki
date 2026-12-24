---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d318d0fb831ac2237a8d14f6e353bac0212dce5121b3e0346f154c7176aa4d8b
  sources:
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 1, Definitions 1.10 and 1.12, Theorem 1.13, sha256:d55f663e7d8719dda278e8d1c23d2f2cef34189c52b2693966874e4f20181ac1 — https://personal.ntu.edu.sg/nprivault/MA5182/assets-portfolios-arbitrage.pdf"
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 5, Definition 5.10, Theorem 5.11, sha256:884bb707167aa748343b397f91956022676cae333894d792f6c6e8367c0570ff — https://personal.ntu.edu.sg/nprivault/MA5182/continuous-time-model.pdf"
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 21, section 21.3, p.794, sha256:0256e0c9ac9051beb679f82263733ba235d8cde587e732cc51272df885217ffb — https://personal.ntu.edu.sg/nprivault/MA5182/pricing-hedging-jump-models.pdf"
    - "Lorig, An Introduction to Financial Derivatives, open lecture notes (2026), section 4.2, pp.72-73, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355"
    - "SOA, INV 201 July 2026 solutions, Question 4(c), p.16, sha256:47693d9d238f42a08ff4d01d67d028c0b13f287adcff7992fb25df04bb04c4bf — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-inv201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Complete Market.md
---

A **Complete Market** is one in which every contingent claim can be replicated by a portfolio of traded assets. Each payoff then has a single arbitrage-free price, the cost of its [[Replicating Portfolio|replicating portfolio]]. If a market satisfies the [[No-Arbitrage Condition|no-arbitrage condition]], it is complete exactly when its [[Risk-Neutral Valuation|risk-neutral measure]] is unique. This is the second fundamental theorem of asset pricing.

In a one-period market with a finite number of states, a claim with payoff row $C$ can be replicated if there is a row of holdings $\varphi$ with

> $$\varphi\,D = C$$

- $D$ is the payoff matrix, with one row per traded asset and one column per state.
- $\varphi_i$ is the number of units held of asset $i$.

Every $C$ has a solution only if the rows of $D$ span all the states. That takes at least as many assets with linearly independent payoffs as there are states.

> [!example]- Can the call be replicated, and what completes this market? {Example}
> A zero-coupon bond paying $\$1$ costs $\$0.96$. A stock costs $\$100$ and will be worth $\$130$, $\$100$ or $\$80$. Consider a call on the stock with $K = \$100$.
>
> > [!answer]-
> > - The call pays $\$30$, $0$ and $0$.
> > - A portfolio of $\varphi_1$ bonds and $\varphi_2$ shares must pay $0$ in the last two states, so $\varphi_1 + 100\varphi_2 = 0$ and $\varphi_1 + 80\varphi_2 = 0$.
> > - The only solution is $\varphi_1 = \varphi_2 = 0$, which pays nothing in the first state. The call cannot be replicated and the market is incomplete.
> > - If the call itself trades, the three payoff rows are $(1, 1, 1)$, $(130, 100, 80)$ and $(30, 0, 0)$. They are linearly independent, so the market is now complete.
> > - Suppose the call trades at $\$9$. Then the state price of the first state is $9/30 = 0.30$, and the bond and stock prices give $0.41$ for the second and $0.25$ for the third.
> > - Every other claim is now priced. A put with $K = \$100$ pays $\$20$ in the third state only and is worth $20(0.25) = \$5$.

## When the market is incomplete

An incomplete market has many risk-neutral measures. A claim that can be replicated still has one price, but any other claim has a range of prices that are all free of arbitrage. An [[Arrow-Debreu Security#Complete and incomplete markets|Arrow-Debreu]] calculation gives the range in a one-period market.

In continuous time, the [[Black-Scholes Model|Black-Scholes model]] is complete. Two changes to it break completeness:

- With [[Stochastic Volatility|stochastic volatility]], the volatility is a second source of risk that is not itself traded. The stock and the bond alone no longer replicate an option.
- With a [[Jump Diffusion|jump diffusion]], the stock can jump by a random amount before the hedge is changed.

Trading further options can close the gap. Without them, a pricing rule or a view on the [[Market Price of Risk|market price of risk]] has to select one of the measures.

> [!example]- What prices could the call have before it trades? {Example}
> Use the bond and stock above, without the call.
>
> - With $\psi_2 = t$, the first state price is $0.464 - 0.4t$, and all three are positive for $0 < t < 0.8267$.
> - The call is worth $30(0.464 - 0.4t)$.
> - Any price strictly between $\$4.00$ and $\$13.92$ is free of arbitrage.

> [!trap] Reading incomplete as mispriced
> An incomplete market can be free of arbitrage. Completeness is about whether a risk-neutral measure is unique, and the absence of arbitrage is about whether one exists.
