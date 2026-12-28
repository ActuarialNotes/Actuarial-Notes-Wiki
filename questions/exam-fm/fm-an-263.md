---
id: "fm-an-263"
exam: "Financial Mathematics"
topic: "Reinvestment of Coupons"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Reinvestment+of+Coupons
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:910ef18880326ca46852fd8d7c5c4eaa8a51cac958abf62d279a942e34fbbf58
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-263.md
---

An investor holds a bond to redemption and invests each coupon, as it is paid, at a rate $j$. What does the investor have at redemption?

- A) The coupons with interest at the bond's yield rate, plus the price
- B) The coupons with interest at $j$, plus the redemption value
- C) The coupons with interest at $j$, plus the price of the bond
- D) The coupons without any interest, plus the redemption value

## Explanation

The accumulated value is $\text{AV} = Fr\,s_{\overline{n}|j} + C$, the coupons accumulated at the reinvestment rate plus the redemption value paid with the last coupon.

**Why not the others**

- **A** has the coupons earn the bond's yield rate, which holds only when $j = i$, and adds the price, which the investor paid.
- **C** adds the price. The investor paid the price at the start and receives $C$ at the end.
- **D** leaves out the interest the coupons earn once invested.
