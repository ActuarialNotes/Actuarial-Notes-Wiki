---
id: "f2fie-an-216"
exam: "Exam F2FIE"
topic: "Caplet Volatility"
learning_objective: "Advanced option pricing"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Caplet+Volatility
answer: "A"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:1ca75e54a0dbf76acd45a07514d2434fb441c20f720697ce64e9c517956d8582
  sources:
    - "Haugh, Market Models, sha256:659cf486dc8fcd226c99d8f660388362cee0baa0e7f89728ebfe08a55d856a54 — http://www.columbia.edu/~mh2078/market_models.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-216.md
---

A forward rate for a period that starts in three years is assumed to have a volatility that depends only on calendar time. Options on it imply an average volatility of 24% over the next two years and 22% over the next three years. What volatility must a model give the rate during the third year?

- A) 17.3%
- B) 18.0%
- C) 20.0%
- D) 22.0%
- E) No real value, because the average volatility falls with time

## Explanation

Variance adds over time. The total over three years is ${}0.22^2 \times 3 = 0.1452$, and the first two years use ${}0.24^2 \times 2 = 0.1152$. The third year has ${}0.0300$, a volatility of $\sqrt{0.0300} = 17.3\%$.

**Why not the others**

- **B** — Averages the volatilities instead of the variances, ${}3(22) - 2(24) = 18$.
- **C** — Takes two points off the average, as if the decline continued by the same amount.
- **D** — Uses the three-year average for the third year alone.
- **E** — A falling average is possible as long as total variance rises. The limit here is ${}0.24\sqrt{2/3} = 19.6\%$ for the three-year volatility.

Source: Haugh, [*Market Models*](http://www.columbia.edu/~mh2078/market_models.pdf), on forward rate volatilities. The figures are the solution's own.
