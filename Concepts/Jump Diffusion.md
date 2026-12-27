---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8bd0212713e598bc56ca2d4ccea504e1f983c20950eb6e78665b674d73c1a0c8
  sources:
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 21, sections 21.2 and 21.3, Propositions 21.4 and 21.5, sha256:0256e0c9ac9051beb679f82263733ba235d8cde587e732cc51272df885217ffb — https://personal.ntu.edu.sg/nprivault/MA5182/pricing-hedging-jump-models.pdf"
    - "Kohn, PDE for Finance (2011), Section 8, PDF pp.4-8, sha256:d554877a1fbd61477685fcac77fe68d585e3788c4c89e83e6cbad2a4bbe99c49 — https://math.nyu.edu/~kohn/pde.finance/2011/section8.pdf"
    - "Lee, Implied Volatility: Statics, Dynamics, and Probabilistic Interpretation (2002), pp.11-15, sha256:c6fbf9bf1bbc7325da4b68af11eb53c8174a1367ac1a220c9fb3b10b277e7e28 — https://math.uchicago.edu/~rogerlee/impvol.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Jump Diffusion.md
---

A **Jump Diffusion** is a model in which an asset price moves continuously most of the time and jumps by a random amount at random times. It adds jumps, timed by a [[Poisson Process|Poisson process]], to the geometric Brownian motion of the [[Black-Scholes Model|Black-Scholes model]]:

> $$\frac{dS_t}{S_{t^-}} = \mu\,dt + \sigma\,dW_t + (Y_t - 1)\,dN_t$$

- $S_{t^-}$ is the price just before time $t$.
- $\mu$ is the drift between jumps and $\sigma$ the volatility of the continuous part.
- $N_t$ counts the jumps and has a constant intensity of $\nu$ jumps a year.
- $Y_t$ is the ratio of the price after a jump to the price before it.

The Brownian motion, the jump times and the jump sizes are independent of each other. In **Merton's model** the jump sizes are lognormal, with $\ln Y \sim N(m, \delta^2)$, so the average proportional jump is

> $$k = E[Y - 1] = e^{m + \delta^2/2} - 1$$

> [!example]- How likely is a jump, and how volatile is this stock in all? {Example}
> A stock has $\sigma = 20\%$ and one jump a year on average, with $m = -0.10$ and $\delta = 0.10$.
>
> - The average jump is $k = e^{-0.095} - 1 = -9.06\%$.
> - The probability of at least one jump in three months is $1 - e^{-0.25} = 22.1\%$.
> - The variance of the yearly log return is $\sigma^2 + \nu(m^2 + \delta^2) = 0.04 + 0.02 = 0.06$.
> - The total volatility is $\sqrt{0.06} = 24.5\%$.

## Hedging and completeness

Delta hedging removes the risk of small moves. It cannot remove a jump of random size, because an option's value is not a straight line in the stock price and there is no time to trade during the jump. The stock and the bond do not replicate an option, so the market is not a [[Complete Market|complete market]], and it has many risk-neutral measures.

> [!example]- What does a delta-hedged seller lose in a jump? {Example}
> A dealer sells a three-month call with $K = \$100$ for $\$4.36$ and holds its Black-Scholes delta of $0.5497$ shares. At once the stock jumps from $\$100$ to $\$85$, and the call is then worth $\$0.24$.
>
> > [!answer]-
> > - The dealer gains $4.36 - 0.24 = \$4.12$ on the call.
> > - It loses $0.5497 \times 15 = \$8.25$ on the shares.
> > - The net loss is $\$4.13$ a call. A jump up would also cause a loss, because the seller is short gamma.

## Merton's price

One way to choose a price is to assume that jump risk earns no extra return, because investors can diversify it away. The jumps then keep the same intensity and sizes under the risk-neutral measure, and the drift between jumps is $r - \nu k$. A European call on a stock with no dividends is worth a weighted average of Black-Scholes prices:

> $$C = \sum_{n=0}^{\infty}\frac{e^{-\nu T}(\nu T)^n}{n!}\,C_{BS}(S_n, \sigma_n)$$

- $C_{BS}(S_n, \sigma_n)$ is the Black-Scholes price with stock price $S_n$, volatility $\sigma_n$ and the same $K$, $T$ and $r$.
- $S_n = S_0(1 + k)^ne^{-\nu kT}$ is the stock price adjusted for $n$ jumps.
- $\sigma_n^2 = \sigma^2 + n\delta^2/T$ is the variance a year given $n$ jumps.

> [!example]- What is this three-month call worth when the stock can jump? {Example}
> Use the stock above, now at $\$100$, with $K = \$100$ and $r = 3\%$.
>
> > [!answer]-
> > | Jumps | Probability | $S_n$ | $\sigma_n$ | Black-Scholes price |
> > | ---: | ---: | ---: | ---: | ---: |
> > | 0 | $0.7788$ | $\$102.29$ | $20.0\%$ | $\$5.72$ |
> > | 1 | $0.1947$ | $\$93.02$ | $28.3\%$ | $\$2.86$ |
> > | 2 | $0.0243$ | $\$84.59$ | $34.6\%$ | $\$1.52$ |
> >
> > - The weighted sum of the three is $\$5.048$, and later terms bring the total to $\$5.050$.
> > - Black-Scholes with $\sigma = 20\%$ gives $\$4.36$, which ignores the jumps.

## The implied volatility smile

Jumps that are negative on average make out-of-the-money puts dearer than Black-Scholes prices with one volatility. Fitting Black-Scholes to the model above gives these implied volatilities:

| Strike | 3 months | 2 years |
| ---: | ---: | ---: |
| $\$80$ | $28.2\%$ | $24.6\%$ |
| $\$100$ | $23.5\%$ | $24.1\%$ |
| $\$120$ | $22.1\%$ | $23.8\%$ |

The [[Volatility Smile|smile]] is steep at short maturities and flattens at long ones.

> [!trap] Using the drift $r$ between jumps
> Under Merton's assumption the drift between jumps is $r - \nu k$. Leaving out $\nu k$ gives the stock an expected return of $r + \nu k$, which breaks [[Risk-Neutral Valuation|risk-neutral pricing]].
