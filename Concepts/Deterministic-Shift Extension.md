---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:de25e52ba3e5db12fa8613f5f72e71632c5c5507f218d9c344488910d809296b
  sources:
    - "Bingham, interest rate lecture notes 3a, sha256:2461986911df571991ec17743d25f8e03fb97a3ffba892cec350d0604ce37694 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Deterministic-Shift Extension.md
---

A **Deterministic-Shift Extension** is a way of making a short-rate model fit today's [[Yield Curve|yield curve]] by adding a known function of time to its short rate. The short rate becomes

> $$r_t = x_t + \varphi(t)$$

- $x_t$ is a random process that follows a simple model with constant parameters, such as Vasicek or Cox-Ingersoll-Ross.
- $\varphi(t)$ is the shift, which is fixed today and isn't random.

## Finding the shift

The shift leaves the expectation, so the price of a zero-coupon bond is the simple model's price times a known factor. For the prices to equal the market's, the shift must satisfy

> $$e^{-\int_0^T \varphi(u)\,du} = \frac{P^M(0,T)}{P^x(0,T)}$$

- $P^M(0,T)$ is the market price of the bond that pays 1 at $T$.
- $P^x(0,T)$ is the price given by the simple model for $x$.

In terms of instantaneous [[Forward Rate|forward rates]] the shift is the difference between the market's curve and the model's:

> $$\varphi(T) = f^M(0,T) - f^x(0,T)$$

Any curve can be fitted this way whatever the parameters of $x$ are. Those parameters are then free to be fitted to the prices of options.

> [!example]- What shift fits these two bond prices? {Example}
> The model for $x$ prices bonds paying 1 in one and two years at 0.968645 and 0.935272. The market prices are 0.965000 and 0.930000.
>
> > [!answer]-
> > - Over the first year the average shift is $\ln(0.968645/0.965000) = 0.377\%$.
> > - Over both years the shift adds up to $\ln(0.935272/0.930000) = 0.565\%$.
> > - The average shift in the second year is $0.565\% - 0.377\% = 0.188\%$.
> > - The market's rates are higher than the model's in both years, so the shift is positive.

## What the shift keeps

- If the model for $x$ has formulas for bonds and options, so does the extended model. A bond price at a later date is the old formula times a ratio of known prices.
- The random part and its volatility are unchanged, so rates move just as much as before.
- The method isn't limited to one factor. The [[Two-Factor Gaussian Model|two-factor Gaussian model]] uses the same shift.

The shift extension of the Vasicek model is the [[Hull-White Model|Hull-White model]] in another form.

## The CIR++ model

CIR++ applies the shift to the [[Interest Rate Model#Cox-Ingersoll-Ross model|Cox-Ingersoll-Ross model]]:

> $$r_t = x_t + \varphi(t), \qquad dx = a(b - x)\,dt + \sigma\sqrt{x}\,dW$$

- $a$, $b$ and $\sigma$ are positive constants, with $2ab > \sigma^2$ so that $x$ stays above zero.

It has exact formulas for bonds and for options on them, based on the non-central chi-squared distribution. The price at time $t$ of a bond maturing at $T$ is

> $$P(t,T) = \frac{P^M(0,T)\,P^x(0,t)}{P^M(0,t)\,P^x(0,T)}\;P^x(t,T)$$

- $P^x(t,T)$ is the Cox-Ingersoll-Ross price at time $t$, given $x_t = r_t - \varphi(t)$.

> [!example]- Can the short rate become negative in this CIR++ model? {Example}
> - $x_t$ is always positive, so $r_t > \varphi(t)$.
> - Where the shift is 0.377%, the rate can't fall below 0.377%.
> - If the market's forward curve is below the model's at some date, $\varphi(t)$ is negative there and the rate can fall below zero.
> - Keeping rates positive needs parameters for $x$ that make $\varphi(t)$ positive at every date, which limits how well the model can fit option prices.

> [!trap] Thinking a perfect fit proves the model
> The shift fits every curve, including a wrong one. How rates move from today comes from the model for $x$, so test the model on option prices.
