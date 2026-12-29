---
id: "fm-cq-104"
exam: "Financial Mathematics"
topic: "Geometric Increasing Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Geometric+Increasing+Annuity
answer: "C"
points: 1
---

Payments start at $P$ at the end of period 1 and grow each period at a rate $g$ equal to the interest rate $i$. What is the present value of $n$ payments?

- A) $\frac{P}{i - g}$
- B) $nP\,(1+i)^{n-1}$
- C) $\frac{nP}{1+i}$
- D) $nP$

## Explanation

When $g = i$, each period's growth cancels that period's discounting, so every payment discounts to $Pv = \frac{P}{1+i}$. There are $n$ of them.

**Why not the others**

- **A** is the formula for a perpetuity with $g < i$. Here its denominator is zero.
- **B** is the accumulated value at time $n$.
- **D** forgets that the first payment, made at the end of period 1, is still discounted for one period.
