---
id: "fm-an-279"
exam: "Financial Mathematics"
topic: "Cash Flow Matching"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Cash+Flow+Matching
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:3e932a1c2c6d385b4daa29ea5553b31ab9e645bc72287df61b9cc028cb27aeec
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-279.md
---

Liabilities due at times 1 and 2 are matched with a 1-year zero-coupon bond and a 2-year bond that pays annual coupons. How much must the 1-year bond pay at maturity?

- A) The time-1 liability plus the 2-year bond's coupon
- B) The time-1 liability, with no adjustment made
- C) The time-1 liability less the 2-year bond's coupon
- D) The time-1 liability discounted for a year at its yield

## Explanation

A coupon bond bought for a later liability also pays coupons on the earlier dates. The match is built backwards from the last liability, and each earlier liability is reduced by the coupons of every longer bond.

**Why not the others**

- **A** adds the coupon. The coupon is money already arriving at time 1, so it reduces what the shorter bond must pay.
- **B** leaves the coupon out. The assets would then pay more at time 1 than the liability.
- **D** is the bond's price. The amounts to buy are found from the cash flows, and yields are needed only for the cost.
