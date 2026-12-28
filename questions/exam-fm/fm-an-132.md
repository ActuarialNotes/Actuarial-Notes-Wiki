---
id: "fm-an-132"
exam: "Financial Mathematics"
topic: "Perpetuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Perpetuity
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:0ed85b9e803ea268b9ddfd3d586172ac39e56c219972bbe3d7b08ea025e99e8f
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-132.md
---

At 5%, \$100 is paid at the end of each year forever. What is the stream worth today?

- A) \$5
- B) \$100
- C) \$2,000
- D) An infinite amount

## Explanation

A perpetuity-immediate of 1 per period has present value $a_{\overline{\infty}|} = \frac{1}{i}$. For \$100 a year at 5% it is $\frac{100}{0.05} = 2{,}000$.

**Why not the others**

- **A** multiplies the payment by the rate, where the formula divides by it.
- **B** counts a single payment.
- **D** assumes that endless payments have endless value. Each later payment is discounted more heavily, $v^n$ tends to 0, and the sum is finite.
