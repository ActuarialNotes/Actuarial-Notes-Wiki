---
id: "fm-an-228"
exam: "Financial Mathematics"
topic: "Amortization of Premium"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Amortization+of+Premium
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:98d3298318fdc104db1111add9dd974c6d352cb88768c63812209c953e314199
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-228.md
---

A bond is bought at a premium. How does the amount of premium written off change from one coupon to the next?

- A) It stays level, because the coupon itself is level
- B) It shrinks by a factor of $v$ each coupon
- C) It grows by the same amount each coupon
- D) It grows by a factor of $(1+i)$ each coupon

## Explanation

The amount in the $t$th coupon is $(Fr - Ci)\,v^{n-t+1}$. One coupon later the power of $v$ is one lower, so each amount is the one before it times $(1+i)$.

**Why not the others**

- **A** assumes a level coupon is split the same way every time. The interest earned falls as the book value falls, so more of each coupon is left over.
- **B** runs the progression backwards. The amounts are smallest at the first coupon.
- **C** describes an arithmetic progression. The amounts grow by a common ratio, so the progression is geometric.
