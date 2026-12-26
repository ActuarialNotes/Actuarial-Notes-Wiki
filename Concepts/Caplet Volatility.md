---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:80e2232f40bc8bc93e7e273d1e0a19cbe6f4540fe99b5652225bcbd1bd718d3c
  sources:
    - "Haugh, Market Models, equations (3) and (26) and the smile section, sha256:659cf486dc8fcd226c99d8f660388362cee0baa0e7f89728ebfe08a55d856a54 — http://www.columbia.edu/~mh2078/market_models.pdf"
    - "Bingham, interest rate lecture notes 3a, sha256:2461986911df571991ec17743d25f8e03fb97a3ffba892cec350d0604ce37694 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Caplet Volatility.md
---

**Caplet Volatility** is the volatility that makes [[Interest Rate Cap#Pricing with Black's model|Black's formula]] give the market price of a caplet, an option on one future interest rate. Traders quote it in place of the price. With $F$ the forward rate for the caplet's period, it is the $\sigma$ that solves

> $$C_{\text{market}} = L\,\tau\,P(0,t+\tau)\left[F\,N(d_1) - K\,N(d_2)\right]$$

- $L$ is the notional, $\tau$ the length of the period and $K$ the strike.
- $P(0,t+\tau)$ is the price of a zero-coupon bond that pays 1 when the caplet pays.
- $d_1 = \dfrac{\ln(F/K) + \sigma^2t/2}{\sigma\sqrt{t}}$ and $d_2 = d_1 - \sigma\sqrt{t}$, where $t$ is the date the rate is set.

## Caps and caplets

A cap is quoted with one volatility for all its caplets, called the **flat volatility**. Each caplet's own volatility, the **spot volatility**, has to be found from caps of different lengths. The difference between the prices of a two-year and a three-year cap with the same strike is the price of the caplets in the third year, and Black's formula turns it into their volatility. Starting with the shortest cap and working out is called **stripping**.

The graph of caplet volatility against maturity often has a hump, rising over the first few years and then falling.

## Volatility inside a model

A caplet's volatility is an average over its life. If the forward rate's volatility at time $u$ is $\sigma(u)$, the caplet volatility $v_t$ for a rate set at $t$ satisfies

> $$v_t^2\,t = \int_0^t \sigma(u)^2\,du$$

A model works with $\sigma(u)$, the volatility at an instant, and the market quotes $v_t$, the average.

> [!example]- What does the volatility have to be in the second year? {Example}
> - The same forward rate has an average volatility of 20% over the first year and 22% over two years.
> - Over two years the total variance is $0.22^2 \times 2 = 0.0968$, and the first year uses $0.20^2 = 0.0400$.
> - The second year's volatility is $\sqrt{0.0568} = 23.8\%$.
> - An average over two years below $0.20/\sqrt2 = 14.1\%$ would need a negative variance, so no model could fit it.

## What a short-rate model implies

A short-rate model has its own volatility parameter, which isn't a caplet volatility. To compare them, price the caplet with the model and solve Black's formula for the volatility that gives the same price. That is the **model-implied caplet volatility**.

> [!example]- What caplet volatility does a Hull-White model with a volatility of 1% imply? {Example}
> The caplet is on the one-year rate set in one year, struck at the forward rate of 3.2001%. The model has $a = 0.10$ and $\sigma = 0.01$, and $P(0,2) = 0.939883$.
>
> > [!answer]-
> > - A caplet is a put on a zero-coupon bond, which the [[Hull-White Model|Hull-White model]] prices exactly. The price is 0.003506 for each 1 of notional.
> > - Black's formula gives the same price when the volatility is 29.3%.
> > - The model's 1% is a move in percentage points, and Black's 29.3% is a proportion of a rate of 3.2%. Dividing 0.94% by 3.2% gives almost the same figure, where 0.94% is the volatility of the one-year rate.
> > - If the market quotes 25%, the model prices this caplet too high and $\sigma$ has to come down.

## Fitting a model to quoted volatilities

The parameters are chosen to bring the model's prices close to the market's, usually by minimizing

> $$\sum_i \left(C_i^{\text{model}} - C_i^{\text{market}}\right)^2$$

- $C_i$ is the price of cap or caplet $i$.

Working with prices gives most weight to the caplets that cost most. Working with volatilities, or with percentage errors in price, spreads the weight more evenly. A model with two constants can't match a humped curve of volatilities at every maturity. Letting a parameter vary with time gives an exact fit, but the volatilities the model then implies for later dates may be unlike any seen in the market.

> [!trap] Comparing a model's σ with a quoted volatility
> A normal model's volatility is in percentage points and Black's is a proportion of the rate. Compare the two through the price of the same caplet.
