---
aliases:
  - HJM Model
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:423e0d75ba4407e05417be39aeb367a63015232479fa98d930f0eefaf4a75d5a
  sources:
    - "Forward Rates (Chapter 18) - Introduction to Stochastic Finance with Market Examples, Definition 18.13 and Proposition 18.14, pp.673-674, sha256:f376ffd3e35cc2c8ca55f94cdf3258f198c10b416bae04ced3e9968aa79b37d5 — https://personal.ntu.edu.sg/nprivault/MA5182/forward_rates.pdf"
    - "Pirjol and Zhu, Explosion in the quasi-Gaussian HJM model (2019), abstract and introduction, sha256:a9cde59de5444d4d96509d4bed5f96ea88e7caf3a12793c0e557b7fa73d0eb4f — https://arxiv.org/pdf/1908.07102"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Heath-Jarrow-Morton Model.md
---
The **Heath-Jarrow-Morton (HJM) model** is a framework for interest rates that describes the random movement of the whole curve of instantaneous [[Forward Rate|forward rates]] instead of the short rate alone. It starts from today's curve, so every bond is priced correctly from the outset. For each maturity $T$ the forward rate follows

> $$df(t,T) = \alpha(t,T)\,dt + \sigma(t,T)\,dW_t$$

- $f(t,T)$ is the rate agreed at time $t$ for borrowing over an instant at $T$.
- $\sigma(t,T)$ is the volatility of that forward rate, which is the modeller's choice.
- $\alpha(t,T)$ is its drift.

Bond prices follow from the forward curve, and the short rate is its left-hand end, $r_t = f(t,t)$:

> $$P(t,T) = \exp\!\left(-\int_t^T f(t,s)\,ds\right)$$

## The no-arbitrage condition

The drift cannot be chosen freely. Discounted bond prices are [[Martingale|martingales]] under the risk-neutral measure only when

> $$\alpha(t,T) = \sigma(t,T)\int_t^T \sigma(t,s)\,ds$$

This is the HJM condition, proved in [Privault's lecture notes](https://personal.ntu.edu.sg/nprivault/MA5182/forward_rates.pdf) (Proposition 18.14). Once the volatilities are chosen, the risk-neutral drifts are fixed. The inputs to the model are therefore today's forward curve and a volatility structure, and nothing else. With several independent factors, the drift is the sum of this expression over the factors.

> [!example]- What drift does each forward rate need when all forward volatilities are equal? {Example}
> Let $\sigma(t,T) = 0.01$ for every maturity. Find the risk-neutral drift of the forward rate five years ahead, and the model for the short rate that results.
>
> > [!answer]-
> > - The integral is $\int_t^T 0.01\,ds = 0.01(T - t)$.
> > - The drift is $\alpha = 0.01^2(T - t)$, which at five years is $0.0005$, or 5 basis points a year.
> > - Integrating to time $t$ gives $r_t = f(0,t) + 0.01^2t^2/2 + 0.01W_t$.
> > - This is the Ho-Lee model, with a drift fitted to today's curve and no mean reversion.

## Volatility that declines with maturity

Short forward rates usually move more than long ones. A choice that shows this is

> $$\sigma(t,T) = \sigma e^{-a(T-t)}$$

The no-arbitrage condition then gives the drift

> $$\alpha(t,T) = \frac{\sigma^2}{a}\,e^{-a(T-t)}\left(1 - e^{-a(T-t)}\right)$$

This is the Hull-White model, where $a$ is the speed of mean reversion of the short rate. Short-rate models with a fitted drift are special cases of HJM.

> [!example]- How do the volatility and drift vary with maturity? {Example}
> Take $\sigma = 0.012$ and $a = 0.20$. Find both for forward rates one, five and ten years ahead.
>
> > [!answer]-
> > - One year ahead the volatility is $0.012e^{-0.2} = 0.98\%$, and the drift is $0.00072\,e^{-0.2}(1 - e^{-0.2}) = 1.07$ basis points a year.
> > - Five years ahead they are $0.44\%$ and $1.67$ basis points.
> > - Ten years ahead they are $0.16\%$ and $0.84$ basis points.
> > - The volatility always falls with maturity. The drift rises and then falls, because it is the product of a volatility that shrinks and an integral that grows.

## Strengths and difficulties

- It fits today's curve without [[Model Calibration|calibrating]] a drift, and it takes any number of factors, so short and long rates need not move together.
- The short rate may depend on the whole path that rates have taken, not only on its present level. A recombining tree or a partial differential equation then cannot be used, and pricing is by simulation.
- Instantaneous forward rates cannot be observed. Market models, which describe forward rates over periods such as three months, were developed so that a model could be fitted directly to cap or [[Swaption|swaption]] prices.
- If the volatility is proportional to the forward rate, [rates can grow without limit in a finite time](https://arxiv.org/pdf/1908.07102), so that choice cannot be used for instantaneous rates.

> [!trap] Leaving the drift at zero
> The forward rate is not a martingale under the risk-neutral measure. With no drift, simulated bond prices do not reproduce today's curve, and the error grows with maturity because the drift contains an integral over it.
