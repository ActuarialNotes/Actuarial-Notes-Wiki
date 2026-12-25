---
id: "f2fie-an-213"
exam: "Exam F2FIE"
topic: "Black-Karasinski Model"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Black-Karasinski+Model
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:0087f2b991deebefa9540903498cb1d6ee5ae8f18f5ef2bdf2fb2ae0c382c3c9
  sources:
    - "Bingham, interest rate lecture notes 3a, sha256:2461986911df571991ec17743d25f8e03fb97a3ffba892cec350d0604ce37694 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-213.md
---

An analyst uses a Black-Karasinski model for the short rate. The rate today is 3.0%, and $\theta(t)$ keeps its median at 3.0%. The speed of mean reversion of $\ln r$ is 0.15 and its volatility is 0.30.

## Part a (3 points)

Calculate the range that holds the short rate in two years with 95% probability, and the mean of the rate.

### Answer

1.46% to 6.17%, mean 3.21%

### Explanation

- The variance of $\ln r$ is ${}0.30^2 \times \dfrac{1 - e^{-0.6}}{0.30} = 0.13536$, a standard deviation of 0.36791.
- The range is ${}3.0\%\,e^{\pm1.96(0.36791)}$, from 1.46% to 6.17%.
- The mean of a lognormal variable is above its median: ${}3.0\%\,e^{0.13536/2} = 3.21\%$.

## Part b (2 points)

The analyst's colleague uses a Hull-White model centred on 3.0% with a standard deviation of 1.10% in two years. Calculate the probability of a negative rate in each model.

### Answer

Zero in Black-Karasinski, 0.33% in Hull-White

### Explanation

- The lognormal rate is always positive, so the probability is zero.
- The normal rate gives $N(-3.0/1.10) = N(-2.72) = 0.33\%$.

## Part c (2 points)

Describe how the analyst would price a five-year bond at a date two years from now, and compare the work with that in the Hull-White model.

### Explanation

**Sample answer**

There is no formula for the bond price, because the model isn't affine. The analyst builds a trinomial tree for $\ln r$ out to year seven, with $\theta(t)$ found step by step so that the tree gives today's bond prices. The bond's payoff is then discounted back through the tree from year seven to each node at year two.

In the Hull-White model the same price is a formula in the short rate at year two, $A e^{-Br}$. Pricing and fitting to option prices are therefore much faster.

**What earns credit:** no closed form and why, the tree working back from maturity, and the formula in Hull-White.

Source: Bingham, [interest rate notes, chapter III](https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf), on the Black-Karasinski and Hull-White models. The figures are the solution's own.
