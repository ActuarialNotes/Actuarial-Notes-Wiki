---
id: "f2fie-an-212"
exam: "Exam F2FIE"
topic: "Affine Term Structure Model"
learning_objective: "Advanced option pricing"
difficulty: medium
type: matching
bloom: analyze
wiki_link:
  - Concepts/Affine+Term+Structure+Model
  - Concepts/Black-Karasinski+Model
answer: "1D 2B 3C 4A"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:d13031469ac8570872d7cbc3a14c75e6931c81cfdd673d3368a65398c820a747
  sources:
    - "Bingham, interest rate lecture notes 3a, sha256:2461986911df571991ec17743d25f8e03fb97a3ffba892cec350d0604ce37694 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf"
    - "Itkin, Lipton and Muravey, From the Black-Karasinski to the Verhulst model, sha256:de9434766a1fabf6a7a1775d69cc39454715357a1144a4ff3626a4b0a6053f72 — https://arxiv.org/pdf/2006.11976"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-212.md
---

Match each short-rate model with its description. In each equation $a$, $b$ and $\sigma$ are constants and $\theta(t)$ is a function of time. Use each letter once.

## Items

1. $dr = a(b - r)\,dt + \sigma\sqrt{r}\,dW$
2. $dr = [\theta(t) - a\,r]\,dt + \sigma\,dW$
3. $d\ln r = [\theta(t) - a\ln r]\,dt + \sigma\,dW$
4. $dr = a(b - r)\,dt + \sigma\,dW$

## Matches

- A) Time-homogeneous, affine, and allows negative rates
- B) Fits today's yield curve and is affine
- C) Fits today's yield curve, isn't affine, and keeps the rate positive
- D) Time-homogeneous and affine, with a volatility that shrinks as the rate falls

## Explanation

- **Item 1 is D.** This is the Cox-Ingersoll-Ross model. Its squared volatility $\sigma^2r$ is a straight line in $r$, so it is affine.
- **Item 2 is B.** This is the Hull-White model. $\theta(t)$ fits the curve, and the drift and squared volatility are straight lines in $r$.
- **Item 3 is C.** This is the Black-Karasinski model. The short rate is lognormal, so it can't be negative, and there is no affine bond price.
- **Item 4 is A.** This is the Vasicek model, with constant coefficients and a normal rate.

A time-dependent term lets a model fit the curve and ends its time homogeneity.

Source: Bingham, [interest rate notes, chapter III](https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf), on the features of short-rate models.
