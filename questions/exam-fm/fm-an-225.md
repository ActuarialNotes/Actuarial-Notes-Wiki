---
id: "fm-an-225"
exam: "Financial Mathematics"
topic: "Market Value"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Market+Value
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b89e39c5b27266054eec7b3d2e4f9656159d940f195315bc92b86ca9f41d360a
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-225.md
---

A zero-coupon bond will pay its redemption value $C$ in 10 years, and a buyer requires an effective annual yield $j$. Which expression is its market value?

- A) $C\,(1+j)^{10}$
- B) $C\,a_{\overline{10}|j}$
- C) $C\,(1+j)^{-1}$
- D) $C\,(1+j)^{-10}$

## Explanation

A zero-coupon bond pays only its redemption value, so its market value is that one payment discounted at the buyer's yield for the years left: $C\,(1+j)^{-10}$.

**Why not the others**

- **A** accumulates the payment for 10 years when it should be discounted.
- **B** values a payment of $C$ every year for 10 years. The bond makes one payment.
- **C** discounts for one year, not for the 10 years left.
