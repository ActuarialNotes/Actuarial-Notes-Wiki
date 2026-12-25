---
id: "f2fie-an-214"
exam: "Exam F2FIE"
topic: "Black-Karasinski Model"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Black-Karasinski+Model
  - Concepts/Hull-White+Model
  - Concepts/Deterministic-Shift+Extension
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:ec35822b152eadb70281d885915aa12fc46798bab42d941441b446204c7aaa5d
  sources:
    - "Bingham, interest rate lecture notes 3a, sha256:2461986911df571991ec17743d25f8e03fb97a3ffba892cec350d0604ce37694 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-214.md
---

A life insurer needs an interest rate model for the guarantees in its euro annuity block. Rates in the currency were below zero for several years and are now 0.4%. The model has to match today's yield curve and price several thousand caps and bond options every night.

Three candidates are on the table: Black-Karasinski, Hull-White and CIR++.

## Part a (3 points)

Assess the Black-Karasinski model against the insurer's needs.

### Explanation

**Sample answer**

- **Curve.** It fits today's curve through $\theta(t)$, so it passes this test.
- **Negative rates.** It works with $\ln r$, so it can't start from or reach a rate at or below zero. That rules out states the insurer has lived through.
- **Low rates.** Moves are in proportion to the rate. At 0.4% a volatility of 30% means moves of about 0.12 of a point a year, which understates how fast rates could rise.
- **Speed.** Bonds and options need a tree at every step, which is slow for thousands of prices a night.

**What earns credit:** the curve, negative or very low rates, and speed, each with a reason.

## Part b (2 points)

Explain how CIR++ could produce a negative rate, and why that may not solve the insurer's problem.

### Explanation

**Sample answer**

In CIR++ the short rate is $x_t + \varphi(t)$, with $x_t$ above zero. The rate can be negative only on dates when the shift $\varphi(t)$ is negative, and never lower than $\varphi(t)$. The shift is set by today's curve and the parameters of $x$. The lowest rate allowed is therefore a by-product of the fit, not a view of how far rates could fall.

**What earns credit:** the lower bound at $\varphi(t)$, and that the fit decides it.

## Part c (2 points)

Recommend a model, and state one weakness that the insurer should watch.

### Explanation

**Sample answer**

I recommend Hull-White. It fits the curve, allows negative rates and has exact formulas for bonds, caps and bond options.

The weakness is that one random source moves every yield, so all yields are perfectly correlated. If the guarantees depend on the slope of the curve, the insurer should compare the result with a two-factor model. It should also check that the chance of deeply negative rates is believable.

**What earns credit:** a choice tied to the three needs, and a real weakness of that choice.

Source: Bingham, [interest rate notes, chapter III](https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf), on the features of these models. The insurer and its figures are the solution's own.
