---
id: "fm-cq-152"
exam: "Financial Mathematics"
topic: "Drop Payment"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Drop+Payment
answer: "B"
points: 1
---

A loan has $m$ full payments at the end of each period and then a drop payment $X$. In the equation of value at time 0, which factor multiplies $X$?

- A) $v^{m}$
- B) $v^{m+1}$
- C) $v^{m+2}$
- D) $(1+i)^{m+1}$

## Explanation

The $m$ full payments are made at times 1 to $m$, and the drop payment one period later, at time $m+1$. The equation of value is $L = K\,a_{\overline{m}|i} + X\,v^{m+1}$.

**Why not the others**

- **A** places $X$ with the last full payment, which is where a balloon payment is made.
- **C** places $X$ two periods after the last full payment.
- **D** has the right time but accumulates. A payment at time $m+1$ is discounted to time 0.
