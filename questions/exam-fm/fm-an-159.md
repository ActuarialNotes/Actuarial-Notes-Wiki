---
id: "fm-an-159"
exam: "Financial Mathematics"
topic: "Payment Amount"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Payment+Amount
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:c4ad81086fd0c7bfd6c6177ccc6366f718837f92017652e87427c03409ed3246
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-159.md
---

In a level-payment loan at 5% per period, one payment repays \$100 of principal. How much principal does the next payment repay?

- A) \$95
- B) \$100
- C) \$105
- D) \$110.25

## Explanation

The principal portions of successive level payments grow by the factor $(1+i)$ each period, so the next one is 100 × 1.05 = 105.

**Why not the others**

- **A** makes the principal portion shrink. The interest portion is the one that falls.
- **B** holds the principal portion level. The whole payment is level, but its split changes.
- **D** applies the growth twice, which gives the payment after the next.
