---
id: "fm-an-312"
exam: "Financial Mathematics"
topic: "1st-Order Macaulay Approximation"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/1st-Order+Macaulay+Approximation
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b02554dc0ba284d63dd63ab3b143599ff1fb1cef100e9376a74a561de2a1784c
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-312.md
---

For which of these does the first-order Macaulay estimate give exactly the true present value at the new rate?

- A) A 10-year bond bought at par
- B) A 10-year zero-coupon bond
- C) A 10-year level annuity
- D) A level perpetuity-immediate

## Explanation

A single payment due at time $t$ has $D_{\text{mac}} = t$, so for a single payment the estimate is exact. A zero-coupon bond is a single payment.

**Why not the others**

- **A** pays coupons as well as its redemption value, so it is more than one payment.
- **C** is a series of payments. The estimate is close for it and not exact.
- **D** is a series of payments without end.
