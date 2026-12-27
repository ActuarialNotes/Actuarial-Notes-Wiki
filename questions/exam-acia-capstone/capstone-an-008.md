---
id: "capstone-an-008"
exam: "Exam ACIA-CAPSTONE"
topic: "Joint Probability Density Function"
learning_objective: "A1. Probability"
difficulty: medium
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Joint+Probability+Density+Function
  - Concepts/Cumulative+Distribution+Function+(CDF)
answer: "E"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:ee7cafdf52000a6f3b5ed3584cb0dd6548c6d4661c2031a6b2c55b5eb9da630c
  sources:
    - "Siegrist (randomservices.org), Joint Distributions, sha256:2192ffa7b60a3d5e969c74398a7c539483ce8d4e484febd66b251b19897f1f98 — https://www.randomservices.org/random/dist/Joint.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-008.md
---

For a liability claim, let $X$ be the time in years from the accident to the report, and $Y$ the time in years from the accident to the settlement. Their joint density is

$$
f(x,y) = \frac{1}{4}e^{-y/2}, \quad 0 < x < y
$$

and 0 elsewhere. Which expression is the probability that a claim is settled within 3 years of the accident?

- A) $\displaystyle\int_0^{3}\!\int_0^{3} \tfrac{1}{4}e^{-y/2}\,dx\,dy$
- B) $\displaystyle\int_0^{3}\!\int_{y}^{3} \tfrac{1}{4}e^{-y/2}\,dx\,dy$
- C) $\displaystyle\int_0^{3}\!\int_0^{x} \tfrac{1}{4}e^{-y/2}\,dy\,dx$
- D) $\displaystyle\int_0^{3}\!\int_0^{\infty} \tfrac{1}{4}e^{-y/2}\,dy\,dx$
- E) $\displaystyle\int_0^{3}\!\int_0^{y} \tfrac{1}{4}e^{-y/2}\,dx\,dy$

## Explanation

The event is $Y \le 3$, with nothing said about $X$. The density is positive only where the report comes before the settlement, so for each $y$ from 0 to 3 the report time $x$ runs from 0 to $y$. The answer is **E**. Its value is

$$
\begin{align*}
\int_0^{3}\int_0^{y} \frac{1}{4}e^{-y/2}\,dx\,dy &= \int_0^{3} \frac{y}{4}e^{-y/2}\,dy \\
&= 1 - 2.5e^{-1.5} \\
&= 0.4422
\end{align*}
$$

**Why not the others**

- **A** integrates over the whole square, including reports that come after the settlement, where the density is 0.
- **B** covers only the part of the square where $x > y$. The density is 0 on all of it.
- **C** has the same region as **B** with the order of integration changed: $y$ runs from 0 to $x$, below the line $y = x$.
- **D** restricts $x$ to 3 years, not $y$, and lets $y$ take values below $x$.
