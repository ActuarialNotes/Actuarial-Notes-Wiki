---
id: "fm-an-048"
exam: "Financial Mathematics"
topic: "Present Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Present+Value
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:68f2489c7b3ff1baa6c0077d3efb89e4707d601c88258a70c97858d3b6876f57
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-048.md
---

Payments of \$1,000 are due at times 1, 2 and 4. With discount factor $v$, how is the present value of the set found?

- A) Total the payments and multiply by $v^4$, for the last of the times
- B) Total the payments and multiply by $v^7$, for the sum of the times
- C) Multiply every payment by the same $v$ and total the three results
- D) Multiply each payment by $v^t$ for its own time and total

## Explanation

The present value of a set of cash flows is the sum of the present values of its payments, $\text{PV} = \sum_t C_t\,v^t$. Each payment is multiplied by $v^t$ for its own time $t$.

**Why not the others**

- **A** discounts all three payments from time 4, so the two earlier payments are discounted for too long.
- **B** adds the times together. Each time belongs to one payment and sets the power of $v$ for that payment alone.
- **C** discounts every payment for one period, which is right only for the payment at time 1.
