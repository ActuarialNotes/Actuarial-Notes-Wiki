---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:f727ffd3d77333006c0227f017bbd4035727121570dc2b01f71cee0dda79a3b9
  sources:
    - "Bingham, interest rate lecture notes 3a, sha256:2461986911df571991ec17743d25f8e03fb97a3ffba892cec350d0604ce37694 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf"
    - "Itkin, Lipton and Muravey, From the Black-Karasinski to the Verhulst model, sha256:de9434766a1fabf6a7a1775d69cc39454715357a1144a4ff3626a4b0a6053f72 — https://arxiv.org/pdf/2006.11976"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Black-Karasinski Model.md
---

The **Black-Karasinski Model** is a short-rate model in which the logarithm of the short rate is mean reverting and normally distributed, so the rate itself is lognormal and always positive. The logarithm of the short rate follows

> $$d\ln r = [\theta(t) - a\,\ln r]\,dt + \sigma\,dW$$

- $\theta(t)$ is a function of time chosen to fit today's [[Yield Curve|yield curve]].
- $a$ is the speed of mean reversion of $\ln r$.
- $\sigma$ is the volatility of $\ln r$, so it is a proportion of the rate and not a number of percentage points.

The model can also let $a$ and $\sigma$ vary with time, to fit a set of volatilities as well.

> [!example]- In what range will the short rate be in three years? {Example}
> The short rate is 4%, and $\theta$ is such that its median stays at 4%. The parameters are $a = 0.10$ and $\sigma = 0.25$.
>
> > [!answer]-
> > - The standard deviation of $\ln r$ in three years is $0.25\sqrt{(1 - e^{-0.6})/0.2} = 0.3755$.
> > - The rate lies between $4\%\,e^{-1.96(0.3755)} = 1.92\%$ and $4\%\,e^{1.96(0.3755)} = 8.35\%$ with 95% probability.
> > - A [[Hull-White Model|Hull-White model]] with the same centre and a volatility of 1% gives 1.06% to 6.94%.
> > - The lognormal range is lopsided. It leaves more room above and never reaches zero.

## Compared with Hull-White

| | Hull-White | Black-Karasinski |
| :--- | :--- | :--- |
| Distribution of the short rate | Normal | Lognormal |
| Negative rates | Possible | Impossible |
| Size of moves | The same at any rate | In proportion to the rate |
| Bond and option prices | Exact formulas | Found numerically, usually on a trinomial tree |
| Implied Black volatilities of caps | Fall as the strike rises | Roughly level across strikes |

## Why it needs a tree

The model isn't [[Affine Term Structure Model|affine]], so there is no formula for a bond price. The price of every bond at every future date has to be worked out numerically, which makes fitting slow. The usual tool is a trinomial tree for $\ln r$, with $\theta(t)$ found one step at a time so that the tree gives today's bond prices.

## Strengths and weaknesses

- A lognormal rate matches a market that quotes [[Caplet Volatility|caplets]] in Black volatilities, so the model fits those prices well with few parameters.
- It can't be used when rates are negative, because the logarithm doesn't exist.
- When the rate is near zero it also barely moves, which understates how quickly rates can rise from there.
- In continuous time the expected value of a bank account is infinite under lognormal rates, even over a short period. A tree has a finite number of rates and hides the problem.

> [!trap] Reading σ as percentage points
> A volatility of 25% means moves of about a quarter of the rate in a year. At a rate of 4% that is 1 percentage point, and at 1% it is a quarter of a point.
