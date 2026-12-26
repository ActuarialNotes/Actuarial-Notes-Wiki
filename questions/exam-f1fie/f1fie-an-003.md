---
id: "f1fie-an-003"
exam: "Exam F1FIE"
topic: "Heath-Jarrow-Morton Model"
learning_objective: "Introduction to option pricing theory"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Heath-Jarrow-Morton+Model
  - Concepts/Martingale
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:4c58033cf2aa51179b1e7c46846baa696112bf3dd33e218d7302b187bb2a5ba0
  sources:
    - "Forward Rates (Chapter 18) - Introduction to Stochastic Finance with Market Examples, Definition 18.13 and Proposition 18.14, pp.673-674, sha256:f376ffd3e35cc2c8ca55f94cdf3258f198c10b416bae04ced3e9968aa79b37d5 — https://personal.ntu.edu.sg/nprivault/MA5182/forward_rates.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-003.md
---

An actuary simulates risk-neutral interest rates for a block of long-term annuities. Today's forward curve is flat at 4%, continuously compounded. The actuary writes:

> "Forward rates are the market's forecast of future rates, so each one should be a martingale. I have simulated $f(t,T) = 0.04 + 0.009\,W_t$ for every maturity $T$."

You may use the fact that $\int_0^T W_t\,dt$ is normal with a mean of zero and a variance of $T^3/3$.

## Part a (2 points)

Give the short rate in this simulation, and show that the average simulated price of a $T$-year zero-coupon bond paying 1 is $e^{-0.04T}\,e^{0.009^2T^3/6}$.

### Explanation

The short rate is $r_t = f(t,t) = 0.04 + 0.009\,W_t$, so

$$\int_0^T r_t\,dt = 0.04T + 0.009\int_0^T W_t\,dt$$

This is normal with a mean of ${}0.04T$ and a variance of ${}0.009^2T^3/3$. For a normal variable $Y$, $E[e^{-Y}] = e^{-E[Y] + \operatorname{Var}(Y)/2}$, which gives

$$e^{-0.04T}\,e^{0.009^2T^3/6}$$

## Part b (3 points)

Calculate the percentage by which the simulation misprices zero-coupon bonds of 5, 10 and 30 years, and state what that means for the annuity block.

### Explanation

Today's price is $e^{-0.04T}$, so the error is $e^{0.009^2T^3/6} - 1$.

| Term | Today's price | Simulated price | Error |
| ---: | ---: | ---: | ---: |
| 5 | 0.8187 | 0.8201 | 0.2% |
| 10 | 0.6703 | 0.6794 | 1.4% |
| 30 | 0.3012 | 0.4337 | 44.0% |

The simulation overstates the value of long payments. The error is negligible for short terms, and it is very large at the terms that matter for annuities, so the block's liability would be much too high.

## Part c (4 points)

Assess the actuary's reasoning, give the correction, and recommend one test that would have caught the error.

### Explanation

**Reasoning.** It is discounted bond prices that must be martingales under the risk-neutral measure. A bond price is a curved function of rates, so forward rates themselves need a drift for bond prices to come out right. A forward rate is a rate that can be locked in today, and it isn't a forecast.

**Correction.** The no-arbitrage condition gives

$$\alpha(t,T) = 0.009\int_t^T 0.009\,ds = 0.009^2(T-t)$$

Adding it makes the short rate $r_t = 0.04 + 0.009^2t^2/2 + 0.009\,W_t$. The extra term integrates to ${}0.009^2T^3/6$, which cancels the error exactly.

**Test.** Discount 1 paid at each term along every path, average the results, and compare them with today's bond prices. Any difference beyond sampling error shows that the scenarios don't fit the curve. This martingale test should be run before the scenarios are used on any liability.

Source: Privault, *Forward Rates* ([lecture notes](https://personal.ntu.edu.sg/nprivault/MA5182/forward_rates.pdf)), Definition 18.13 and Proposition 18.14. The figures are illustrative.
