---
aliases:
  - Extreme-Value Theory
  - EVT
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:ef67d50a02a926e5a1d64037ea7690dfd83ad39abbccadf15277e07dbb39c187
  sources:
    - "McNeil, Estimating the Tails of Loss Severity Distributions Using Extreme Value Theory (ASTIN Bulletin 27, 1997), pp. 6-7, 13, 16-19 and section 3.4, sha256:8ca94ad74c39c419443d988ce11b36b8a016ecae19e229bc11b7d13f4d00e3ed — https://www.casact.org/library/astin/vol27no1/117.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Extreme Value Theory.md
---
**Extreme Value Theory** is the branch of probability that describes the largest values of a random variable. An actuary uses it to estimate losses at or beyond the edge of the data, for a high [[Reinsurance|reinsurance]] layer or for [[Economic Capital Model|economic capital]].

It has two main results, each with its own method:

| | Block maxima | Peaks over a threshold |
| --- | --- | --- |
| Data used | The largest loss in each period | Every loss above a high threshold |
| Limiting distribution | [[Generalized Extreme Value Distribution]] | [[Generalized Pareto Distribution]] |
| Theorem | Fisher–Tippett | Pickands–Balkema–de Haan |
| Drawback | Discards the other large losses of a bad year | Needs a choice of threshold |

Both distributions share a shape parameter $\xi$, which says how heavy the tail is:

- $\xi > 0$ is a heavy tail, as in the [[Pareto Distribution|Pareto]] and Burr distributions.
- $\xi = 0$ is a medium tail, as in the normal, exponential, gamma and lognormal distributions.
- $\xi < 0$ is a tail with an upper bound, as in the uniform and beta distributions.

## Estimating a tail probability

Take a threshold $u$ and fit a generalized Pareto distribution with shape $\xi$ and scale $\sigma$ to the excesses over it. For $x > u$, the estimated probability of a loss above $x$ is

> $$\Pr(X > x) = \frac{N_u}{n}\left(1 + \xi\,\frac{x - u}{\sigma}\right)^{-1/\xi}$$

- $n$ is the number of losses and $N_u$ is the number above $u$.

The first factor comes from the data, where there are plenty of losses. The second comes from the theory, where there are few.

> [!example]- What is the chance that a Danish fire loss exceeds 50 million kroner? {Example}
> McNeil (1997) studied 2,156 Danish fire losses above 1 million kroner from 1980 to 1990. Above a threshold of 10 million there were 109 losses, and the fit gave $\xi = 0.497$ and $\sigma = 6.98$ million.
>
> > [!answer]-
> > - The share of losses above 10 million is $109/2{,}156 = 0.0506$.
> > - Given a loss above 10 million, the chance that it exceeds 50 million is $(1 + 0.497 \times 40/6.98)^{-1/0.497} = 0.0664$.
> > - The answer is $0.0506(0.0664) = 0.0034$, or about one loss in 300.

## Estimating an extreme quantile

Solving the same equation for $x$ gives the loss that is exceeded with probability $1 - p$, which is

> $$x_p = u + \frac{\sigma}{\xi}\left[\left(\frac{n}{N_u}(1 - p)\right)^{-\xi} - 1\right]$$

> [!example]- What is the 99.9% quantile of the Danish fire losses? {Example}
> Use the same fit, with a threshold of 10 million.
>
> - $\dfrac{n}{N_u}(1 - p) = \dfrac{2{,}156}{109}(0.001) = 0.01978$.
> - $0.01978^{-0.497} = 7.027$.
> - $x_{0.999} = 10 + \dfrac{6.98}{0.497}(7.027 - 1) = 94.6$ million kroner.

## Limits of the method

The threshold is a judgment. If it is too low, the theory does not yet hold and the estimate is biased. If it is too high, few losses are left and the estimate is unstable. McNeil's 99.99% quantile was 306 million with a threshold of 10 million and 477 million with a threshold of 20 million.

A few losses decide the answer as well. With a threshold of 10 million, removing the largest loss of 263 million cut the 99.99% quantile from 306 to 201 million, and adding a loss of 350 million raised it to 469 million.

> [!trap] Reading a far quantile as a fact
> The formula returns a number for any $p$, however far beyond the data. Report the range over several thresholds beside it, and say how many losses it rests on.
