---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-d
  content_hash: sha256:d834be8b38d48721b99cf87e9b178241f6324935da0cae0ec2c2e5a9f1d572dd
  sources:
    - "An Introduction to Financial Derivatives: Open Lecture Notes, Exercise 3.6, p.71, and its solution, p.174, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355"
  open_findings: 0
  open_critical: 0
  log: ".verify/Concepts/Jensen's Inequality.md"
---

**Jensen's inequality** is the result that the expected value of a convex function of a random variable is at least the function of its expected value. For a convex function $f$ the inequality is

> $$E[f(X)] \ge f(E[X])$$

A function is convex when the straight line joining any two points of its graph lies on or above the graph, which for a smooth function means $f''(x) \ge 0$. For a concave function, where $f''(x) \le 0$, the inequality runs the other way. The two sides are equal when $f$ is linear over the values $X$ can take, or when $X$ is constant.

> [!example]- How much does an uncertain yield add to the expected price of a 10-year zero? {Example}
> The yield on a 10-year zero-coupon bond paying 100 will be 2% or 6% tomorrow, with equal probability. Compare the expected price with the price at the expected yield.
>
> > [!answer]-
> > - The price $100(1+y)^{-10}$ is convex in the yield, so the expected price must be the larger.
> > - The two prices are $100(1.02)^{-10} = 82.03$ and $100(1.06)^{-10} = 55.84$, with a mean of 68.94.
> > - At the expected yield of 4% the price is $100(1.04)^{-10} = 67.56$.
> > - The uncertainty adds $68.94 - 67.56 = 1.38$. This is the value of the bond's [[Convexity|convexity]].

## The size of the gap

A second-order Taylor expansion around the mean shows how large the difference is when $X$ does not vary too widely, which is approximately

> $$E[f(X)] - f(E[X]) \approx \tfrac{1}{2} f''(E[X])\,\operatorname{Var}(X)$$

The gap grows with the curvature of the function and with the variance of $X$, and either one alone is not enough to create it.

## Average return and compound growth

The logarithm is concave, so $E[\ln S] \le \ln E[S]$. When a stock price follows geometric Brownian motion with drift $\mu$ and volatility $\sigma$, the gap can be computed exactly. The growth rates of the mean and of the log price are

> $$\frac{1}{T}\ln\frac{E[S_T]}{S_0} = \mu$$
>
> $$\frac{1}{T}E\!\left[\ln\frac{S_T}{S_0}\right] = \mu - \frac{\sigma^2}{2}$$

The same $-\sigma^2/2$ appears when [[Itō's Lemma|Itō's lemma]] is applied to $\ln S$, because the second derivative of the logarithm is negative.

> [!example]- How far apart are the mean and median of a fund after 10 years? {Example}
> A fund follows geometric Brownian motion with $\mu = 7\%$ and $\sigma = 18\%$. Find the mean and the median value of $\$1$ after 10 years.
>
> > [!answer]-
> > - The mean is $e^{0.07(10)} = 2.01$.
> > - The log growth rate is $0.07 - 0.18^2/2 = 0.0538$, so the median is $e^{0.0538(10)} = 1.71$.
> > - More than half of the paths end below the mean, because a few very high outcomes pull the mean up.

## Options

A call payoff $\max(S_T - K, 0)$ is a convex function of the stock price, so the expected payoff is at least the payoff at the expected price. If a stock now at 100 ends at 130 or 70 with equal probability, a call struck at 100 has an expected payoff of 15, while its payoff at the expected price of 100 is zero. A wider spread around the same mean raises the expected payoff further, which is why [[Volatility|volatility]] adds to the value of calls and puts. The inequality also explains why waiting pays. In a one-step model with a zero interest rate, an American option with a convex payoff is worth at least as much held as exercised at once ([Lorig](https://arxiv.org/pdf/2611.01355), Exercise 3.6).

> [!trap] Projecting a convex guarantee on the average scenario
> A single best-estimate scenario gives $f(E[X])$. For a guarantee, whose cost is a convex function of the fund value, that understates $E[f(X)]$ and can show a cost of zero.
