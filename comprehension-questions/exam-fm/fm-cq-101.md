---
id: "fm-cq-101"
exam: "Financial Mathematics"
topic: "Arithmetic Increasing Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Arithmetic+Increasing+Annuity
answer: "D"
points: 1
---

The payments 1, 2, ..., $n$ are moved from the end of each period to the start of each period. By what factor does their present value change?

- A) $v$
- B) $(1+i)^n$
- C) $d$
- D) $(1+i)$

## Explanation

Each payment is made one period earlier, so each present value is multiplied by $(1+i)$ and $(I\ddot{a})_{\overline{n}|} = (1+i)\,(Ia)_{\overline{n}|}$.

**Why not the others**

- **A** is the factor for moving every payment one period later.
- **B** carries the present value to time $n$, which gives the accumulated value $(Is)_{\overline{n}|}$.
- **C** is what replaces $i$ in the denominator of the formula. Dividing by $d$ in place of $i$ multiplies the value by $(1+i)$.
