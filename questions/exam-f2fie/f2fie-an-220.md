---
id: "f2fie-an-220"
exam: "Exam F2FIE"
topic: "Two-Factor Gaussian Model"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Two-Factor+Gaussian+Model
  - Concepts/Hull-White+Model
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:e10f8dd440fe47269d05a46d0733627a6c6190711025a78a69be9903eb53900d
  sources:
    - "Bingham, interest rate lecture notes 3b, sha256:d1fc8ed0273286a1395086bb8dac560850c79f1ac64f97c02568ae7051165d61 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3b.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-220.md
---

An insurer prices options that depend on the slope of the yield curve. It is moving from a one-factor Hull-White model to a two-factor one:

$$dr = [\theta(t) + u - a\,r]\,dt + \sigma_1\,dz_1, \quad du = -b\,u\,dt + \sigma_2\,dz_2$$

with $a = 0.40$, $b = 0.06$, $\sigma_1 = 1.10\%$, $\sigma_2 = 0.51\%$ and a correlation of 0.20 between $dz_1$ and $dz_2$.

The same model can be written as G2++, $r = x + y + \varphi(t)$, where $x$ reverts at speed $a$ with volatility $\sigma$, $y$ reverts at speed $b$ with volatility $\eta$, and $\rho$ is their correlation:

$$\eta = \frac{\sigma_2}{a - b}, \quad \sigma = \sqrt{\sigma_1^2 + \eta^2 - 2\bar\rho\,\sigma_1\eta}, \quad \rho = \frac{\bar\rho\,\sigma_1 - \eta}{\sigma}$$

Here $\bar\rho$ is the correlation of 0.20.

## Part a (3 points)

Calculate $\eta$, $\sigma$ and $\rho$.

### Answer

η = 1.50%, σ = 1.67%, ρ = -0.765

### Explanation

- $\eta = 0.0051/0.34 = 0.0150$
- $\sigma = \sqrt{0.000121 + 0.000225 - 2(0.20)(0.011)(0.015)} = \sqrt{0.000280} = 0.01673$
- $\rho = (0.0022 - 0.0150)/0.01673 = -0.765$

## Part b (3 points)

In G2++ the volatility of the forward rate for time $T$ ahead is

$$\sqrt{\sigma^2e^{-2aT} + \eta^2e^{-2bT} + 2\rho\sigma\eta\,e^{-(a+b)T}}$$

Calculate it for $T$ of 0, 2 and 5 years, and state what the results show that a one-factor Hull-White model couldn't.

### Answer

1.10%, 0.90% and 0.95%

### Explanation

- $T = 0$: 1.10%, which equals $\sigma_1$, the volatility of the short rate
- $T = 2$: 0.90%
- $T = 5$: 0.95%

The volatility falls and then rises again. In the one-factor model it is $\sigma e^{-aT}$ and can only fall. The strongly negative $\rho$ makes the change of direction possible.

## Part c (2 points)

Explain why the one-factor model is a poor choice for the insurer's options, even if it is fitted to today's yield curve.

### Explanation

**Sample answer**

With one source of randomness all yields move together, with a correlation of one. The curve can only move in one pattern, so the model gives almost no value to a change in slope. An option that pays on the difference between a ten-year and a two-year rate would be underpriced. Fitting today's curve sets the starting point and doesn't change how rates move.

With two factors the short and long ends can move apart, and the correlation between them can be fitted to the market.

**What earns credit:** perfect correlation in the one-factor model, and the effect on the price of an option on the slope.

Source: Bingham, [interest rate notes, chapter III, second part](https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3b.pdf), on the G2++ model and its link to the two-factor Hull-White model. The figures are the solution's own.
