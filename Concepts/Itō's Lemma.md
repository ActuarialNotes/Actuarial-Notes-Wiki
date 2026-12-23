---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e99d6eac0207acfc0cb702319ec34ef27bfd81d27c2eb279ad68250d2b60b6d9
  sources:
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 4, Theorem 4.24, equations (4.23)-(4.28), Table 4.1, sha256:450f58a061c576493c1908c80487c92e198583cb464c01b4fd83a0d06fb791b4 — https://personal.ntu.edu.sg/nprivault/MA5182/brownian-motion-stochastic-calculus.pdf"
  open_findings: 0
  open_critical: 0
  log: ".verify/Concepts/Itō's Lemma.md"
---

**Itō's Lemma** is the chain rule for functions of a process driven by Brownian motion. It gives the drift and the volatility of a derivative's price from those of the asset underneath. Let $X_t$ be an Itō process,

> $$dX_t = \mu_t\,dt + \sigma_t\,dW_t$$

- $\mu_t$ is the drift and $\sigma_t$ the diffusion coefficient, both adapted.
- $W_t$ is a standard Brownian motion.

If $f(t, x)$ has a continuous first derivative in $t$ and continuous first and second derivatives in $x$, then

> $$df(t, X_t) = \left(\frac{\partial f}{\partial t} + \mu_t\frac{\partial f}{\partial x} + \tfrac12\sigma_t^2\frac{\partial^2 f}{\partial x^2}\right)dt + \sigma_t\frac{\partial f}{\partial x}\,dW_t$$

The term with the second derivative is what ordinary calculus lacks. It is there because $(dW_t)^2$ behaves like $dt$, while $dt\,dW_t$ and $(dt)^2$ are negligible.

> [!example]- What process does the square of this stock price follow, and what is a claim that pays it worth? {Example}
> Under the risk-neutral measure $dS_t = 0.03S_t\,dt + 0.20S_t\,dW_t$, with $S_0 = 50$. A claim pays $S_T^2$ dollars at $T = 2$.
>
> > [!answer]-
> > - Take $f = S^2$. Its derivatives are $\partial f/\partial S = 2S$ and $\partial^2 f/\partial S^2 = 2$, with nothing in $t$.
> > - The drift is $0.03S(2S) + \tfrac12(0.20S)^2(2) = 0.10S^2$.
> > - The diffusion term is $0.20S(2S) = 0.40S^2$.
> > - So $df = 0.10f\,dt + 0.40f\,dW_t$. The square is also a geometric Brownian motion, with twice the volatility.
> > - Its expected value is $E[S_2^2] = 2{,}500e^{0.20} = 3{,}053.51$.
> > - The claim is worth $3{,}053.51e^{-0.06} = \$2{,}875.68$.

## Powers of a stock price

If $dS_t = \mu S_t\,dt + \sigma S_t\,dW_t$, then for any constant power $c$ the process $V_t = S_t^c$ satisfies

> $$\frac{dV_t}{V_t} = \left(c\mu + \tfrac12c(c-1)\sigma^2\right)dt + c\sigma\,dW_t$$

An exam question can run this backwards. Given the drift and volatility of $V_t$, match the $dW_t$ terms first to get $c\sigma$, then the $dt$ terms.

## Products and ratios

For two Itō processes driven by the same Brownian motion, the product rule has an extra term:

> $$d(X_tY_t) = X_t\,dY_t + Y_t\,dX_t + dX_t\,dY_t$$

- $dX_t\,dY_t$ is the product of the two diffusion terms times $dt$.

Suppose $X_t$ and $Y_t$ are geometric Brownian motions, with drifts $\mu_X$ and $\mu_Y$ and volatilities $\sigma_X$ and $\sigma_Y$, driven by the same $W_t$. Their ratio $R_t = X_t/Y_t$ satisfies

> $$\frac{dR_t}{R_t} = \left(\mu_X - \mu_Y + \sigma_Y^2 - \sigma_X\sigma_Y\right)dt + (\sigma_X - \sigma_Y)\,dW_t$$

This is the step that turns a price into units of a [[Numeraire|numeraire]].

> [!example]- Is this ratio of two asset prices a martingale? {Example}
> Two assets are driven by the same Brownian motion, with drifts of $9\%$ and $5\%$ and volatilities of $30\%$ and $10\%$.
>
> - The drift of the ratio is $0.09 - 0.05 + 0.10^2 - 0.30(0.10) = 0.02$.
> - Its volatility is $0.30 - 0.10 = 0.20$.
> - The drift is not zero, so the ratio is not a [[Martingale|martingale]] under this measure.

## Where it is used

Applied to $\ln S_t$, the lemma gives the lognormal distribution of the stock price, which [[Itō Calculus]] works through. Applied to the price of an option, it gives the [[Black-Scholes-Merton PDE]].

> [!trap] Dropping the second-derivative term
> The expected value of $S_T^2$ is not $\left(E[S_T]\right)^2$. In the example the drift of $S_t^2$ is $10\%$, where doubling the drift of $S_t$ gives only $6\%$.
