---
id: "f1fie-an-001"
exam: "Exam F1FIE"
topic: "Heath-Jarrow-Morton Model"
learning_objective: "Introduction to option pricing theory"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Heath-Jarrow-Morton+Model
  - Concepts/No-Arbitrage+Condition
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:676e3a532179221ce9fb4cc4d9424d20cb2443ef21e567f31e56b7fa30cc46e2
  sources:
    - "Forward Rates (Chapter 18) - Introduction to Stochastic Finance with Market Examples, Definition 18.13 and Proposition 18.14, pp.673-674, sha256:f376ffd3e35cc2c8ca55f94cdf3258f198c10b416bae04ced3e9968aa79b37d5 — https://personal.ntu.edu.sg/nprivault/MA5182/forward_rates.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-001.md
---

A one-factor Heath-Jarrow-Morton model gives the instantaneous forward rate for date $T$, seen at time $t$, the volatility

$$\sigma(t,T) = 0.010\,e^{-0.15(T-t)}$$

Rates are continuously compounded, and drifts are under the risk-neutral measure.

## Part a (3 points)

State the no-arbitrage condition on the drift $\alpha(t,T)$, and use it to derive the drift for this volatility.

### Explanation

The condition is

$$\alpha(t,T) = \sigma(t,T)\int_t^T \sigma(t,s)\,ds$$

Let $x = T - t$. The integral is

$$\int_t^T 0.010\,e^{-0.15(s-t)}\,ds = \frac{0.010}{0.15}\left(1 - e^{-0.15x}\right)$$

so

$$\alpha = \frac{0.010^2}{0.15}\,e^{-0.15x}\left(1 - e^{-0.15x}\right)$$

## Part b (2 points)

Calculate the drift of the forward rate 8 years ahead, in basis points a year, to two decimal places.

### Answer

1.40

### Explanation

With $x = 8$, $e^{-0.15(8)} = 0.30119$, and

$$\alpha = 0.00066667 \times 0.30119 \times 0.69881 = 0.00014032$$

which is **1.40 basis points** a year.

**Common wrong entries**

- **2.01** leaves out the factor $\left(1 - e^{-0.15x}\right)$.
- **0.09** is $\sigma^2$ for that maturity, with no integral.

## Part c (3 points)

Find the maturity at which the drift is largest. Explain why the drift is small for both very short and very long maturities, although the volatility only ever falls with maturity.

### Explanation

Write $u = e^{-0.15x}$. The drift is proportional to $u(1-u)$, which is largest at $u = 1/2$. Then $x = \ln 2/0.15 = \mathbf{4.6}$ **years**, and the drift there is ${}0.00066667/4 = 1.67$ basis points.

The drift is the product of two quantities:

- the forward rate's own volatility, which is largest at short maturities and tends to zero at long ones
- the integral of the volatilities up to that maturity, which starts at zero and grows.

At short maturities the integral is small, and at long maturities the volatility is small.

Source: Privault, *Forward Rates* ([lecture notes](https://personal.ntu.edu.sg/nprivault/MA5182/forward_rates.pdf)), Definition 18.13 and Proposition 18.14. The figures are illustrative.
