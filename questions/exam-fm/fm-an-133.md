---
id: "fm-an-133"
exam: "Financial Mathematics"
topic: "Perpetuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Perpetuity
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:390f66de6f3eec49a275040a24fc18f51616261a27b831855fd3d9f39592f7e3
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-133.md
---

Two perpetuities pay \$100 a year at the same rate of interest. The first starts today and the second in one year. How much more is the first worth today?

- A) Nothing, because both pay \$100 a year forever
- B) \$100, the payment that is made today
- C) Less than \$100, the payment discounted one year
- D) More than \$100, the payment with a year's interest

## Explanation

The first is a perpetuity-due, worth the first payment made at once plus a perpetuity-immediate: $\ddot{a}_{\overline{\infty}|} = 1 + \frac{1}{i}$. The second is that perpetuity-immediate, so the difference is the \$100 paid today.

**Why not the others**

- **A** values both at $\frac{100}{i}$, which leaves out the payment made today.
- **C** discounts a payment that is made on the valuation date. Its value today is the full \$100.
- **D** accumulates the payment for a year. The values are compared today, when it is worth \$100.
