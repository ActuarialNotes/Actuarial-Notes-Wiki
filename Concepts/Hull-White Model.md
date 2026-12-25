---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:7332fe16cd27a005a9f1333bce689c4a80728d5f67c7bb7bd42db165a5f638f5
  sources:
    - "Bingham, interest rate lecture notes 3a, sha256:2461986911df571991ec17743d25f8e03fb97a3ffba892cec350d0604ce37694 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Hull-White Model.md
---

The **Hull-White Model** is the [[Interest Rate Model#Vasicek model|Vasicek model]] with a drift that changes with time, chosen so that the model gives today's [[Yield Curve|yield curve]] exactly. It is also called the extended Vasicek model. The short rate under the risk-neutral measure follows

> $$dr = [\theta(t) - a\,r]\,dt + \sigma\,dW$$

- $a$ is the speed of mean reversion.
- $\sigma$ is the volatility of the short rate.
- $\theta(t)$ is the function of time that fits the curve.

The rate is pulled towards $\theta(t)/a$, a level that moves with time. In the Vasicek model that level is a constant.

## Why the extension is needed

The Vasicek model has three constants, and no choice of them matches every bond price in the market. A model that misprices the bonds also misprices the options written on them, and a small error in a bond's price is a large share of an option's value. Replacing the constant level with a function of time gives one free value for each date, which is enough to match the curve.

## Fitting the curve

The function that reproduces today's instantaneous [[Forward Rate|forward rates]] $f(0,t)$ is

> $$\theta(t) = \frac{\partial f(0,t)}{\partial t} + a\,f(0,t) + \frac{\sigma^2}{2a}\left(1 - e^{-2at}\right)$$

The last term is small, so the short rate is expected to follow roughly the slope of today's forward curve.

> [!example]- What drift does the short rate have at five years if it is then 4%? {Example}
> Today's forward curve is $f(0,t) = 3\% + 0.1\%\,t$, with $a = 0.10$ and $\sigma = 0.01$.
>
> > [!answer]-
> > - The slope of the curve is 0.0010, and $f(0,5) = 0.035$.
> > - $\theta(5) = 0.0010 + 0.10(0.035) + \dfrac{0.0001}{0.20}(1 - e^{-1}) = 0.004816$.
> > - The drift is $0.004816 - 0.10(0.04) = 0.000816$, or 0.08% a year.
> > - The rate is pulled up, because $\theta(5)/a = 4.82\%$ is above 4%.

## Bond prices

The model has an [[Affine Term Structure Model|affine term structure]]. The price at a later time $t$ of a zero-coupon bond maturing at $T$ is

> $$P(t,T) = A(t,T)\,e^{-B(t,T)\,r_t}, \qquad B(t,T) = \frac{1 - e^{-a(T-t)}}{a}$$
>
> $$\ln A(t,T) = \ln\frac{P(0,T)}{P(0,t)} + B(t,T)\,f(0,t) - \frac{\sigma^2}{4a}\left(1 - e^{-2at}\right)B(t,T)^2$$

- $P(0,T)$ and $P(0,t)$ are today's prices, taken from the market.

> [!example]- What is a four-year bond worth in one year if the short rate is then 4%? {Example}
> The forward curve is the one above, which gives $P(0,1) = 0.969960$ and $P(0,5) = 0.850016$, with $a = 0.10$ and $\sigma = 0.01$.
>
> > [!answer]-
> > - $B(1,5) = (1 - e^{-0.4})/0.10 = 3.29680$, and $f(0,1) = 0.031$.
> > - $\ln A = \ln(0.850016/0.969960) + 3.29680(0.031) - 0.00025(1 - e^{-0.2})(3.29680)^2 = -0.030292$.
> > - $P(1,5) = e^{-0.030292 - 3.29680(0.04)} = 0.8503$.
> > - The forward price today is $0.850016/0.969960 = 0.8763$. The bond is worth less because the rate has ended above its forward of 3.1%.

[[Interest Rate Model#Options on bonds|Options on zero-coupon bonds]] have the same formula as in the Vasicek model, with today's market prices in it.

## Distribution of the short rate

The short rate at time $t$ is normal, with mean and variance

> $$E(r_t) = f(0,t) + \frac{\sigma^2}{2a^2}\left(1 - e^{-at}\right)^2$$
>
> $$\text{Var}(r_t) = \frac{\sigma^2}{2a}\left(1 - e^{-2at}\right)$$

Negative rates are therefore possible. That was called a weakness when rates were high, and is useful when market rates are themselves negative.

## Strengths and weaknesses

- It fits today's curve, has exact formulas for bonds, caps and options on bonds, and is easy to simulate or put on a tree.
- One random source moves every yield, so all yields are perfectly correlated. The [[Two-Factor Gaussian Model|two-factor version]] removes that limit.
- $a$ and $\sigma$ are fitted to the prices of caps and swaptions. If they are allowed to vary with time as well, the fit improves today but the volatilities the model implies for later dates can become unrealistic.

> [!trap] Treating θ(t) as a forecast
> The function comes from today's bond prices under the risk-neutral measure. It includes a risk premium, so it isn't a prediction of rates.
