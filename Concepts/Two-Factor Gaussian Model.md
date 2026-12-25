---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:314aff773a2df797439a16b5c38fdaf894f5d6dd4b80a503c8015e7bd976e1cc
  sources:
    - "Bingham, interest rate lecture notes 3b, sha256:d1fc8ed0273286a1395086bb8dac560850c79f1ac64f97c02568ae7051165d61 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3b.pdf"
    - "The Gauss2++ Model, sha256:ff9b2c04ea51f4ee4c4334e4d1ba99602ee001b5b13bddb5c8fd956b6760ec7b — https://arxiv.org/pdf/2006.08004"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Two-Factor Gaussian Model.md
---

The **Two-Factor Gaussian Model**, written G2++, is a short-rate model that adds two correlated, normally distributed factors and a shift that fits today's [[Yield Curve|yield curve]]. The short rate is

> $$r_t = x_t + y_t + \varphi(t)$$
>
> $$dx = -a\,x\,dt + \sigma\,dW_1, \qquad dy = -b\,y\,dt + \eta\,dW_2$$

- $a$ and $b$ are the speeds at which the two factors return to zero.
- $\sigma$ and $\eta$ are their volatilities.
- $\rho$ is the correlation between $dW_1$ and $dW_2$.
- $\varphi(t)$ is the [[Deterministic-Shift Extension|deterministic shift]].

Both factors start at zero.

## Why use more than one factor

In a one-factor model a single shock moves every yield, so all yields are perfectly correlated. Real yields aren't. Studies of past yield curves find that two components explain most of the changes and that three explain nearly all of them. They are usually read as the level, the slope and the curvature of the curve.

The second factor matters for a product whose value depends on more than one rate, such as an option on the difference between the 10-year and 2-year rates, and for a swaption. It matters little for a product that depends on one rate, or on rates that are close together. Each further factor makes the calculations slower, which is why two are a common choice.

> [!example]- How closely do yields move together in a two-factor model? {Example}
> The parameters are $a = 0.5$, $b = 0.05$, $\sigma = 1.2\%$, $\eta = 1.0\%$ and $\rho = -0.7$.
>
> | Pair of yields | Correlation of their changes |
> | :--- | ---: |
> | 1-year and 10-year | 0.65 |
> | 2-year and 10-year | 0.80 |
> | 9-year and 10-year | 1.00 |
>
> > [!answer]-
> > - Yields at nearby maturities still move almost as one, and distant ones don't.
> > - A one-factor model gives 1 for every pair.
> > - The model would therefore give an option on the slope of the curve a value that a one-factor model misses.

## Pricing bonds

The two factors are normal, so bond prices have an exact formula. At time $t$ the price of a zero-coupon bond maturing at $T$ is

> $$P(t,T) = \frac{P^M(0,T)}{P^M(0,t)}\,e^{\,\mathcal{A}(t,T) - B_a\,x_t - B_b\,y_t}$$
>
> $$B_z = \frac{1 - e^{-z(T-t)}}{z}$$

- $P^M$ is a bond price in today's market.
- $\mathcal{A}(t,T) = \tfrac12\left[V(t,T) - V(0,T) + V(0,t)\right]$, where $V(t,T)$ is the variance of $\int_t^T (x_u + y_u)\,du$ given the information at $t$.

> [!example]- What is a four-year bond worth in one year if the factors are 0.4% and −0.2%? {Example}
> The parameters are those above. Today's prices are $P^M(0,1) = 0.970$ and $P^M(0,5) = 0.850$, and the formula for $V$ gives $\mathcal{A}(1,5) = -0.000429$.
>
> > [!answer]-
> > - $B_a = (1 - e^{-2})/0.5 = 1.72933$ and $B_b = (1 - e^{-0.2})/0.05 = 3.62538$.
> > - The exponent is $-0.000429 - 1.72933(0.004) + 3.62538(0.002) = -0.000095$.
> > - The price is $(0.850/0.970)\,e^{-0.000095} = 0.8762$.
> > - The two factors nearly cancel at this maturity, although they add 0.2% to the short rate.

## Pricing options

An option on a zero-coupon bond has a formula of the [[Black-Scholes Model|Black-Scholes]] type. A call that expires at $T$ with strike $K$, on a bond paying 1 at $S$, is worth

> $$C = P(0,S)\,N(h) - K\,P(0,T)\,N(h - \Sigma)$$
>
> $$h = \frac{1}{\Sigma}\ln\frac{P(0,S)}{K\,P(0,T)} + \frac{\Sigma}{2}$$

- $\Sigma^2$ is the variance of the log of the bond's price at $T$, which has one term for each factor and one for their correlation.

A [[Caplet Volatility|caplet]] is a put on a zero-coupon bond, so caps are priced by adding up such puts. A European [[Swaption|swaption]] needs a one-dimensional numerical integral.

## Calibration

The shift takes care of the yield curve. The five constants $a$, $b$, $\sigma$, $\eta$ and $\rho$ are then fitted by making the sum of squared differences between the model's prices and the market's as small as possible, for caps, swaptions or both.

- Caps depend little on the correlation between rates, so a fit to caps alone tends to push $\rho$ to near −1. The model then behaves almost like a one-factor model.
- Swaptions depend on how rates move together, so they pin $\rho$ down better.
- With $\rho$ negative, the volatility of forward rates can have a hump in maturity, as the market's often does. The volatility of the instantaneous forward rate $\tau$ years ahead is

> $$\sigma_f(\tau) = \sqrt{\sigma^2e^{-2a\tau} + \eta^2e^{-2b\tau} + 2\rho\,\sigma\eta\,e^{-(a+b)\tau}}$$

> [!example]- Do the parameters above give a hump? {Example}
> - $\sigma_f$ is 0.67% two years ahead, 0.71% at five years and 0.60% at ten years.
> - It rises and then falls, so there is a hump near five years.
> - With $\rho = 0$ the figures are 1.01%, 0.79% and 0.61%, which only fall.

## The two-factor Hull-White model

The two-factor Hull-White model lets the level that the short rate returns to move at random:

> $$dr = [\theta(t) + u - a\,r]\,dt + \sigma_1\,dZ_1, \qquad du = -b\,u\,dt + \sigma_2\,dZ_2$$

- $u$ is the random part of the drift, starting at zero.
- $\bar\rho$ is the correlation between $dZ_1$ and $dZ_2$.

It is the same model as G2++ with the variables changed. When $a > b$ the parameters are linked by

> $$\eta = \frac{\sigma_2}{a - b}, \qquad \sigma^2 = \sigma_1^2 + \eta^2 - 2\bar\rho\,\sigma_1\eta, \qquad \rho = \frac{\bar\rho\,\sigma_1 - \eta}{\sigma}$$

The two give the same prices. G2++ has simpler formulas, and Hull-White is easier to explain, as a short rate chasing a target that itself moves.

## Negative rates and other limits

The short rate is normal, so it can be negative. Before rates fell that was a flaw, and a two-factor CIR++ model avoids it when its shift is positive. That model has exact formulas only if its factors are uncorrelated, which rules out the hump. G2++ also gives every strike its own fixed pattern of volatility, so it can't be fitted to a [[Volatility Smile|smile]].

> [!trap] Adding a factor to fix the yield curve
> One factor with a shift already fits today's curve. The second factor changes how the curve moves.
