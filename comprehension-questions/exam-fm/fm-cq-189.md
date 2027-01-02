---
id: "fm-cq-189"
exam: "Financial Mathematics"
topic: "Accumulation of Discount"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Accumulation+of+Discount
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:ff37262894b06ecb56caf520ac69deca6f80b8ec749ef25c860f7a16fde1f5a4
  sources:
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), premium and discount formula, g against j, PDF p.8, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), book value, BV0 = P and BVn = C, PDF p.14, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-189.md
---

A bond redeemed at 1,000 pays a coupon of 50 each period. At which yield rate per period is its book value written up at each coupon?

- A) 3%
- B) 4%
- C) 5%
- D) 6%

## Explanation

The amount written up is positive when $Fr < Ci$. At 6%, $Ci = 60$, which is above the coupon of 50, so the bond is bought at a discount and its book value rises.

**Why not the others**

- **A** gives $Ci = 30$, below the coupon. The bond is at a premium and its book value is written down.
- **B** gives $Ci = 40$, still below the coupon, so the book value is again written down.
- **C** gives $Ci = 50$, equal to the coupon. The price is the redemption value and the book value does not move.
