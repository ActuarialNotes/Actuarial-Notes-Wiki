---
id: "f2fie-an-218"
exam: "Exam F2FIE"
topic: "Deterministic-Shift Extension"
learning_objective: "Advanced option pricing"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Deterministic-Shift+Extension
  - Concepts/Yield+Curve
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:47ad251ac63c2e34fa0caf97216730eff7587cfd36c2031c159111fdcd96a342
  sources:
    - "Bingham, interest rate lecture notes 3a, sha256:2461986911df571991ec17743d25f8e03fb97a3ffba892cec350d0604ce37694 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-218.md
---

A Cox-Ingersoll-Ross process $x_t$ is used in a short-rate model $r_t = x_t + \varphi(t)$. The table gives today's prices of zero-coupon bonds that pay 1:

| Maturity | Price from the model for $x$ | Market price |
| :--- | ---: | ---: |
| 1 year | 0.9690 | 0.9660 |
| 2 years | 0.9400 | 0.9340 |
| 3 years | 0.9110 | 0.9015 |

## Part a (3 points)

Calculate the average value of the shift in each of the three years.

### Answer

0.31%, 0.33%, 0.41%

### Explanation

The shift added up to year $T$ is the logarithm of the model's price over the market price:

- 1 year: $\ln(0.9690/0.9660) = 0.310\%$
- 2 years: $\ln(0.9400/0.9340) = 0.640\%$
- 3 years: $\ln(0.9110/0.9015) = 1.048\%$

The averages are the differences: 0.310%, 0.330% and 0.408%.

## Part b (2 points)

In one year $x$ has a value at which its own model prices a two-year bond at 0.9350. Calculate the price of that bond in the shifted model.

### Answer

0.9281

### Explanation

The shift in years two and three is known today. It multiplies the price by

$$\frac{0.9015/0.9660}{0.9110/0.9690} = \frac{0.933230}{0.940144} = 0.992645$$

The price is ${}0.9350 \times 0.992645 = 0.9281$.

## Part c (2 points)

After the shift the model matches the market's bond prices exactly. The analyst concludes that the parameters of $x$ must be right. Explain why this doesn't follow, and how to test them.

### Explanation

**Sample answer**

A shift can be found for any parameters of $x$, so the fit to the curve holds even with poor ones. The parameters decide how the short rate moves from today. That shows up in prices that depend on volatility.

The analyst should price caps or swaptions with the model and compare them with the market. It can also compare the size of the model's rate changes with past data.

**What earns credit:** any parameters give the fit, and a test on option prices or on past changes in rates.

Source: Bingham, [interest rate notes, chapter III](https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf), on deterministic-shift extensions and CIR++. The figures are the solution's own.
