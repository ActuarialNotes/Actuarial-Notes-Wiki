---
aliases:
  - Short-Rate Model
  - Term Structure Model
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:e322e084c0af84e94ca3f33873eab3c51b849601c5387152779f49b04cae556a
  sources:
    - "Short Rates and Bond Pricing (Chapter 17) - Introduction to Stochastic Finance with Market Examples, sections 17.1 and 17.4, Proposition 17.2, sha256:3ff44894bcc442a707b359681391a7bccbec41a3a56236e49d1f248bae550cf4 — https://personal.ntu.edu.sg/nprivault/MA5182/short-rates-bond-pricing.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Interest Rate Model.md
---
An **interest rate model** is a description of how interest rates move at random through time, used to price bonds and [[Interest Rate Derivative|interest rate derivatives]] and to generate scenarios. The simplest kind follows one quantity, the **short rate** $r_t$, which is the rate for borrowing over the next instant. A one-factor short-rate model is

> $$dr = m(t, r)\,dt + s(t, r)\,dW$$

- $m$ is the drift of the short rate and $s$ its volatility, both under the risk-neutral measure when the model is used for pricing.

The price at time 0 of a zero-coupon bond maturing at $T$ is then

> $$P(0,T) = E\!\left[\exp\!\left(-\int_0^T r_t\,dt\right)\right]$$

One model for the short rate therefore gives the whole [[Yield Curve|yield curve]], and every bond on it moves with the same random source.

## Vasicek model

The Vasicek model pulls the short rate back towards a fixed level. It is

> $$dr = a(b - r)\,dt + \sigma\,dW$$

- $a$ is the speed of mean reversion.
- $b$ is the long-run level.

The rate at any future date is normally distributed, so it can become negative. The bond price has a closed form, in which $B$ measures how sensitive the log price is to the short rate:

> $$P(0,T) = A\,e^{-B\,r_0}$$
>
> $$B = \frac{1 - e^{-aT}}{a}$$
>
> $$\ln A = (B - T)\left(b - \frac{\sigma^2}{2a^2}\right) - \frac{\sigma^2B^2}{4a}$$

> [!example]- What five-year yield does a Vasicek model give? {Example}
> Under the risk-neutral measure $a = 0.20$, $b = 5\%$ and $\sigma = 0.012$. The short rate is 3%.
>
> > [!answer]-
> > - $B = (1 - e^{-1})/0.20 = 3.16060$.
> > - $b - \sigma^2/(2a^2) = 0.05 - 0.0018 = 0.0482$, and $B - 5 = -1.83940$.
> > - $\ln A = -1.83940(0.0482) - 0.000144(3.16060)^2/0.80 = -0.090457$.
> > - $\ln P = -0.090457 - 3.16060(0.03) = -0.185275$, so $P = 0.8309$ and the yield is $0.185275/5 = 3.71\%$.
> > - The yield lies between the short rate and the long-run level, because the short rate is expected to rise only gradually.

## Cox-Ingersoll-Ross model

The Cox-Ingersoll-Ross (CIR) model keeps the same drift and makes the volatility shrink as the rate falls. It is

> $$dr = a(b - r)\,dt + \sigma\sqrt{r}\,dW$$

The rate cannot become negative, and it never reaches zero when $2ab \ge \sigma^2$, which is called the Feller condition. Bond prices again have the form $A\,e^{-Br_0}$. With $\gamma = \sqrt{a^2 + 2\sigma^2}$ the two functions are

> $$B = \frac{2(e^{\gamma T} - 1)}{(\gamma + a)(e^{\gamma T} - 1) + 2\gamma}$$
>
> $$A = \left(\frac{2\gamma\,e^{(a+\gamma)T/2}}{(\gamma + a)(e^{\gamma T} - 1) + 2\gamma}\right)^{2ab/\sigma^2}$$

> [!example]- What five-year yield does the CIR model give for the same rates? {Example}
> Keep $a = 0.20$, $b = 5\%$ and a short rate of 3%, with $\sigma = 0.06$.
>
> > [!answer]-
> > - The Feller condition holds, since $2ab = 0.0200$ and $\sigma^2 = 0.0036$.
> > - $\gamma = \sqrt{0.04 + 0.0072} = 0.217256$.
> > - The formulas give $B = 3.13194$ and $A = 0.91253$.
> > - $P = 0.91253\,e^{-3.13194(0.03)} = 0.8307$, a yield of $3.71\%$, close to the Vasicek result.

## Equilibrium and no-arbitrage models

| | Equilibrium model | No-arbitrage model |
| --- | --- | --- |
| Examples | Vasicek, CIR | Ho-Lee, Hull-White, [[Heath-Jarrow-Morton Model\|Heath-Jarrow-Morton]] |
| Drift | Constant parameters | Contains a function of time chosen to fit today's curve |
| Today's yield curve | An output, matched only roughly | An input, matched exactly |
| Suits | Long projections and studying how rates behave | Pricing and hedging derivatives |
| Weakness | Misprices the bonds that underlie the derivative | Parameters have to be refitted as the curve changes |

[Privault's lecture notes](https://personal.ntu.edu.sg/nprivault/MA5182/short-rates-bond-pricing.pdf) (chapter 17) derive the bond prices of the short-rate models and give the time-dependent versions. [[Model Calibration]] shows how the time-dependent drift is found. A model with one random factor makes all yields move together, so a second factor is needed for a product whose value depends on the slope of the curve.

## Mean reversion and long-term yields

In the Vasicek model a change in $r_0$ moves the yield for maturity $T$ by $B/T$ times as much, so the volatility of that yield is

> $$\sigma_{y(T)} = \sigma\,\frac{1 - e^{-aT}}{aT}$$

Long yields move less than short ones, and the effect is stronger the faster the mean reversion. With $a = 0.20$ the 10-year yield has 43% of the short rate's volatility. With $a = 0.05$ it has 79%. An insurer with long guarantees should therefore treat $a$ as an important assumption, since a high value makes long rates look calm and lowers the value of long options.

## Options on bonds

In the Vasicek and Hull-White models bond prices are lognormal, so an option on a zero-coupon bond has a formula of the [[Black-Scholes Model|Black-Scholes]] type. A European call that expires at $T$, with strike $K$, on a bond that pays 1 at $U$ is worth

> $$C = P(0,U)\,N(h) - K\,P(0,T)\,N(h - \sigma_P)$$
>
> $$h = \frac{1}{\sigma_P}\ln\frac{P(0,U)}{K\,P(0,T)} + \frac{\sigma_P}{2}$$
>
> $$\sigma_P = \sigma\,\frac{1 - e^{-a(U-T)}}{a}\sqrt{\frac{1 - e^{-2aT}}{2a}}$$

- $\sigma_P$ is the standard deviation of the log of the bond's price at $T$.

> [!example]- What is a one-year call on a five-year zero worth? {Example}
> Use the Vasicek example above, with $P(0,5) = 0.830876$. The same formulas give $P(0,1) = 0.968650$. The call expires in one year with a strike of 0.85.
>
> > [!answer]-
> > - At expiry the bond has four years left, and $(1 - e^{-0.8})/0.20 = 2.753355$.
> > - $\sigma_P = 0.012 \times 2.753355 \times \sqrt{(1 - e^{-0.4})/0.40} = 0.029996$.
> > - $h = \ln[0.830876/(0.85 \times 0.968650)]/0.029996 + 0.014998 = 0.31825$.
> > - $C = 0.830876(0.62485) - 0.85(0.968650)(0.61342) = 0.0141$ per 1 of face value.

> [!trap] Using real-world parameters to price
> A drift estimated from past rates leaves out the [[Market Price of Risk|market price of risk]]. Pricing needs the risk-neutral drift, which is read from bond prices, while a projection of likely future rates needs the real-world one.
