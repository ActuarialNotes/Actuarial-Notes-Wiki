---
id: "fm-cq-053"
exam: "Financial Mathematics"
topic: "Equation of Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Equation+of+Value
answer: "B"
points: 1
---

An equation of value uses time 3 as its comparison date. How is a payment due at time 5 brought into it?

- A) Accumulated for 2 periods
- B) Discounted for 2 periods
- C) Discounted for 5 periods
- D) Accumulated for 3 periods

## Explanation

A payment after the comparison date $T$ is discounted to it, and its factor is $(1+i)^{T-t}$. With $T = 3$ and $t = 5$ the factor is $(1+i)^{-2}$, a discount of 2 periods.

**Why not the others**

- **A** has the right number of periods and the wrong direction. A payment is accumulated only when it falls before the comparison date.
- **C** discounts the payment to time 0, which is a different comparison date.
- **D** accumulates from time 0 to time 3, as though the payment were made at time 0.
