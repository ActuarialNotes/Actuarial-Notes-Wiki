---
id: "fm-an-147"
exam: "Financial Mathematics"
topic: "Geometric Increasing Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Geometric+Increasing+Annuity
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:48fd96336d61f778c2dde83e5b1e9cf470377b73db2a7780422f8bd56bbaa439
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-147.md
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
