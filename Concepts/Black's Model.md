---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:43cf3f8c3a4b4097dfe206effe18926c94cc79a6d336f29d695b72cdebb505ba
  sources:
    - "Haugh, Market Models, equations (3), (5) and (8), sha256:659cf486dc8fcd226c99d8f660388362cee0baa0e7f89728ebfe08a55d856a54 — http://www.columbia.edu/~mh2078/market_models.pdf"
    - "A guide to the Bachelier model, sha256:25ce7efaf7af655f1cebed8d76d7966db84911efcc8646c9edbeadc74ed7d448 — https://arxiv.org/pdf/2104.08686"
  open_findings: 0
  open_critical: 0
  log: ".verify/Concepts/Black's Model.md"
---

**Black's Model** is a formula for a European option that treats the forward price or rate behind it as lognormal. It is the market's usual way to price [[Interest Rate Cap|caps]] and [[Swaption|swaptions]]. A call on a forward rate $F$ that is set at time $T$ and pays at a date with discount factor $P$ is worth

> $$C = P\left[F\,N(d_1) - K\,N(d_2)\right]$$
>
> $$d_1 = \frac{\ln(F/K) + \tfrac12\sigma^2T}{\sigma\sqrt{T}}, \qquad d_2 = d_1 - \sigma\sqrt{T}$$

- $K$ is the strike.
- $\sigma$ is the volatility of the forward rate, as a proportion of the rate.
- $N$ is the standard normal distribution function.

For a caplet, multiply by the notional and by the length of the period.

## Negative interest rates

Policy rates fell below zero in the euro area, Japan, Switzerland and elsewhere in the 2010s. Black's model fails there for two reasons:

- $\ln(F/K)$ doesn't exist when $F$ or $K$ is negative. It has no value for a floor struck at 0% either.
- Close to zero, a small move in percentage points is a huge move as a proportion. Quoted volatilities rise without limit as the rate falls.

A lognormal rate gives no chance of a negative rate, so the model would price a floor struck at zero as worthless even while the market pays for it. The two changes in common use are a shift and a normal distribution.

## Shifted lognormal model

The shifted lognormal model, or shifted Black, treats the rate plus a constant $s$ as lognormal. Replace $F$ by $F+s$ and $K$ by $K+s$:

> $$C = P\left[(F+s)\,N(d_1) - (K+s)\,N(d_2)\right]$$
>
> $$d_1 = \frac{\ln\dfrac{F+s}{K+s} + \tfrac12\sigma_s^2T}{\sigma_s\sqrt{T}}, \qquad d_2 = d_1 - \sigma_s\sqrt{T}$$

- $s$ is the shift, chosen so that $-s$ is below any rate thought possible.
- $\sigma_s$ is the volatility that goes with that shift.

> [!example]- What is a caplet worth when the forward rate is negative? {Example}
> The forward rate is −0.20% and the strike is 0%. The rate is set in one year and covers one year, the notional is $\$10$ million and $P = 1.003$. The shift is 3% and $\sigma_s = 20\%$.
>
> > [!answer]-
> > - The shifted rate is 2.80% and the shifted strike 3.00%.
> > - $d_1 = [\ln(2.80/3.00) + 0.02]/0.20 = -0.2450$ and $d_2 = -0.4450$.
> > - The value for each 1 of notional before discounting is $0.0280(0.4032) - 0.0300(0.3282) = 0.0014456$.
> > - The caplet is worth $10^7 \times 1.003 \times 0.0014456 = \$14{,}499$.
> > - The discount factor is above 1, because one-year and two-year rates are negative.

The model keeps Black's formula, and a floor on rates at $-s$. The weakness is the shift itself. It is a judgment, it has to be raised if rates fall further, and a volatility means nothing without the shift that goes with it.

## Normal model

The normal model, or Bachelier model, treats the change in the rate as normal, with a volatility $\sigma_N$ in percentage points:

> $$C = P\left[(F-K)\,N(d) + \sigma_N\sqrt{T}\,n(d)\right], \qquad d = \frac{F-K}{\sigma_N\sqrt{T}}$$

- $n$ is the standard normal density.

> [!example]- What is the same caplet worth with a normal volatility of 0.60%? {Example}
> - $d = -0.20/0.60 = -0.3333$, with $N(d) = 0.3694$ and $n(d) = 0.3774$.
> - The value for each 1 is $-0.0020(0.3694) + 0.0060(0.3774) = 0.0015254$.
> - The caplet is worth $10^7 \times 1.003 \times 0.0015254 = \$15{,}300$.
> - No shift is needed, and any negative rate is possible.

| | Black | Shifted Black | Normal |
| :--- | :--- | :--- | :--- |
| Lowest rate | 0 | $-s$ | None |
| Volatility quoted as | A proportion of the rate | A proportion of the shifted rate | Percentage points |
| Size of moves | In proportion to the rate | In proportion to the rate plus $s$ | The same at any rate |

Short-rate models with normal rates, such as [[Hull-White Model|Hull-White]] and the [[Two-Factor Gaussian Model|two-factor Gaussian model]], also allow negative rates.

> [!trap] Mixing volatilities from different models
> A quote of 20% may be Black or shifted Black with some shift, and the same option can be quoted at 0.60% in the normal model. Turn quotes into prices before comparing them.
