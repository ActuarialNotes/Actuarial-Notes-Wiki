---
aliases:
  - Feynman-Kac Formula
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:ed926adda014108a817a75fff03b4af3566cd884f2fddeadd852935ac33d4080
  sources:
    - "R. Kohn (NYU), PDE for Finance, 2014 lecture notes, section 1, equations 2 and 3, pp.2-3, sha256:3ac4b4c0a82335fb8ff11cefc7132d4ebff4891296b272ad29576442f33ed179 — https://math.nyu.edu/~kohn/pde.finance/2014/section1.pdf"
    - "Black-Scholes Pricing and Hedging (Chapter 6) - Introduction to Stochastic Finance with Market Examples, Proposition 6.1, sha256:167696a4bbddc0a46390bb60e20e70fa3912df0a1ff520012d1405561eba3b38 — https://personal.ntu.edu.sg/nprivault/MA5182/black-scholes-pde.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Feynman-Kac Theorem.md
---
The **Feynman-Kac theorem** is the result that the solution of a certain kind of partial differential equation can be written as an expected value over the paths of a diffusion process. It is what joins the two ways of pricing a derivative, solving a pricing equation and averaging discounted payoffs.

Let $X$ follow the [[Stochastic Differential Equation|stochastic differential equation]]

> $$dX_t = \mu(t, X_t)\,dt + \sigma(t, X_t)\,dW_t$$

Suppose $V(t,x)$ solves the equation

> $$\frac{\partial V}{\partial t} + \mu(t,x)\frac{\partial V}{\partial x} + \tfrac{1}{2}\sigma^2(t,x)\frac{\partial^2 V}{\partial x^2} - r(t,x)\,V = 0$$

with the final condition $V(T,x) = h(x)$. Then, under technical conditions on the size of $V$ and the coefficients, the solution is

> $$V(t,x) = E\!\left[\exp\!\left(-\int_t^T r(s, X_s)\,ds\right) h(X_T)\,\Big|\,X_t = x\right]$$

- $h$ is the payoff at time $T$.
- $r$ is the discount rate, which may depend on the state $X$.

The coefficients can be read straight across. The factor on $\partial V/\partial x$ is the drift of $X$, the factor on the second derivative is half its squared volatility, and the factor on $V$ is the discount rate.

> [!example]- What is the value of a claim that pays the square of the stock price? {Example}
> Under the risk-neutral measure $dS = 0.04S\,dt + 0.20S\,dW$, and the interest rate is 4%. The stock is at 50. Value a claim paying $S_T^2$ in two years, and check it against the pricing equation.
>
> > [!answer]-
> > - By the theorem the value is $V = e^{-r\tau}E[S_T^2 \mid S_t = S]$, with $\tau = T - t$.
> > - For geometric Brownian motion $E[S_T^2] = S^2e^{(2r + \sigma^2)\tau}$, so $V = S^2e^{(r+\sigma^2)\tau}$.
> > - The derivatives are $V_t = -(r+\sigma^2)V$, $SV_S = 2V$ and $S^2V_{SS} = 2V$.
> > - The left side of the equation is $-(r+\sigma^2)V + 2rV + \tfrac12\sigma^2(2V) - rV = 0$, and at $\tau = 0$ the value is $S^2$, as it should be.
> > - The value is $50^2e^{(0.04+0.04)(2)} = \$2{,}933.78$.

## Why it holds

Apply [[Itō's Lemma|Itō's lemma]] to the discounted value $e^{-\int_0^t r\,ds}\,V(t,X_t)$. The $dt$ terms are exactly the left side of the partial differential equation, multiplied by the discount factor. When $V$ solves the equation those terms vanish and only a $dW$ term is left, so the discounted value is a [[Martingale|martingale]] and its value today is the expected value of its final value. [Kohn's lecture notes](https://math.nyu.edu/~kohn/pde.finance/2014/section1.pdf) (section 1) work through this argument.

## Option prices

With $X = S$, $\mu = rS$ and $\sigma(t,S) = \sigma S$, the equation is the [[Black-Scholes-Merton PDE]], and the theorem turns it into [[Risk-Neutral Valuation|risk-neutral valuation]]. The drift in the equation is $rS$ and not the stock's expected return, so the expectation has to be taken under the risk-neutral measure.

With $X$ equal to the short rate and $h = 1$, the theorem gives the price of a zero-coupon bond as $E\big[e^{-\int_t^T r_s\,ds}\big]$. This is the starting point of an [[Interest Rate Model|interest rate model]].

## Choosing a method

| | Solve the equation | Average the paths |
| --- | --- | --- |
| Technique | Finite differences on a grid | Monte Carlo simulation |
| Suits | One or two state variables, early exercise | Many state variables, payoffs that depend on the path |
| Weakness | The grid grows too large as variables are added | The error falls only with the square root of the number of paths |

The theorem says both reach the same value, so one can be used to check the other.

> [!trap] Simulating with the real-world drift
> The expectation belongs to the diffusion whose drift is in the equation. Averaging payoffs over paths that grow at the stock's expected return, then discounting at the risk-free rate, solves a different equation and overprices a claim that rises with the stock.
