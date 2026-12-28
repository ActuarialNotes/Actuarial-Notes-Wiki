---
id: "fm-an-167"
exam: "Financial Mathematics"
topic: "Non-level Annuities"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Non-level+Annuities
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:0ca26858ecf3fa16730980eeb4b8d7bb2ca3df14c8d13cc1ce11ad41ab5237f2
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-167.md
---

Payments of \$500, \$200 and \$800 fall at the ends of years 1, 2 and 3 and follow no pattern. How can their present value be found?

- A) Discount the \$1,500 total from the end of year 3
- B) Value a level annuity of the \$500 average
- C) It cannot be found without a pattern
- D) Discount each payment by itself, then add

## Explanation

Any stream of payments can be valued by discounting each payment individually, $\text{PV} = \sum_t C_t\,v^t$.

**Why not the others**

- **A** treats every payment as made at the end of year 3. The earlier payments are discounted for less time.
- **B** moves money between years. The value depends on when each amount is paid.
- **C** mistakes the shortcut for the method. A pattern only supplies a formula in place of the sum.
