---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:de813ca5ccfd0bb9f6c0f48d46bb59d8b758818d78363683ac1db3190cc791f5
  sources:
    - "Bingham, interest rate lecture notes 3a, sha256:2461986911df571991ec17743d25f8e03fb97a3ffba892cec350d0604ce37694 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf"
    - "Cuchiero, Filipovic and Teichmann, Affine Models, sha256:50e11bcf88d1817a9610d35ed11d3c7167d276f73be063cc18b2d351fecef0a4 — https://arxiv.org/pdf/0809.1985"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Affine Term Structure Model.md
---

An **Affine Term Structure Model** is an [[Interest Rate Model|interest rate model]] in which the yield on every zero-coupon bond is a constant plus a multiple of the short rate. The price at time $t$ of a zero-coupon bond maturing at $T$ is

> $$P(t,T) = A(t,T)\,e^{-B(t,T)\,r_t}$$

- $r_t$ is the short rate at time $t$.
- $A(t,T)$ and $B(t,T)$ are functions of the dates and the model's parameters, and don't depend on $r_t$.

The yield for the same bond is therefore a straight line in the short rate:

> $$R(t,T) = -\frac{\ln A(t,T)}{T-t} + \frac{B(t,T)}{T-t}\,r_t$$

> [!example]- How far does the five-year yield move when the short rate rises by 1%? {Example}
> A Vasicek model has a speed of mean reversion of 0.20 and gives $\ln A = -0.090457$ and $B = 3.16060$ for five years.
>
> > [!answer]-
> > - The line has intercept $0.090457/5 = 1.81\%$ and slope $3.16060/5 = 0.632$.
> > - At a short rate of 3% the yield is $1.81\% + 0.632(3\%) = 3.71\%$.
> > - A rise of 1% in the short rate raises the yield by 0.63%, whatever the starting rate.

## Affine coefficients

A model has affine coefficients when its drift and its squared volatility are both straight lines in the short rate:

> $$dr = m(t,r)\,dt + s(t,r)\,dW$$
>
> $$m(t,r) = \lambda(t)\,r + \eta(t), \qquad s(t,r)^2 = \gamma(t)\,r + \delta(t)$$

- $\lambda$, $\eta$, $\gamma$ and $\delta$ are functions of time or constants.

A model with affine coefficients under the risk-neutral measure has an affine term structure. The converse holds when the coefficients don't change with time. The importance of the result is practical. It turns the pricing of bonds from a partial differential equation into two ordinary ones for $A$ and $B$, which can be solved exactly or quickly.

| Model | Drift | Squared volatility | Affine? |
| :--- | :--- | :--- | :--- |
| Vasicek | $a(b-r)$ | $\sigma^2$ | Yes |
| Cox-Ingersoll-Ross | $a(b-r)$ | $\sigma^2 r$ | Yes |
| [[Hull-White Model\|Hull-White]] | $\theta(t) - ar$ | $\sigma^2$ | Yes |
| [[Black-Karasinski Model\|Black-Karasinski]] | $r\left[\theta(t) + \tfrac12\sigma^2 - a\ln r\right]$ | $\sigma^2r^2$ | No |

## Time-homogeneous models

A model is **time-homogeneous** when its drift and volatility depend on the short rate but not on the date. Vasicek and Cox-Ingersoll-Ross are time-homogeneous. In such a model $A$ and $B$ depend only on the time left, $T-t$, so a five-year bond has the same price in ten years as today if the short rate is the same.

| | Time-homogeneous | Time-dependent |
| :--- | :--- | :--- |
| Today's yield curve | Fitted only roughly | Fitted exactly |
| Future shape of rates and volatilities | Like today's | Can drift away from anything seen before |
| Number of parameters | A few constants | A function of time as well |

The two properties are separate. Hull-White has an affine term structure but isn't time-homogeneous. A time-homogeneous model with lognormal rates isn't affine.

## The market price of risk

The short rate's drift in the real world and under the risk-neutral measure differ by the [[Market Price of Risk|market price of risk]] times the volatility. The bond formulas need the risk-neutral drift, so the model can lose its affine form if the market price of risk is given a form that makes that drift non-linear in $r$.

> [!trap] Confusing the two uses of "affine"
> Affine coefficients describe the short rate's own equation. An affine term structure describes the yields that come out of it.
