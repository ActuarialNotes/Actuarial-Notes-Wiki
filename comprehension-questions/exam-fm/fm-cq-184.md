---
id: "fm-cq-184"
exam: "Financial Mathematics"
topic: "Amortization of Premium"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Amortization+of+Premium
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e0cf91ee14e699f334b6862a1dfabb931144be8906cffa8fdc8c1cad4918547d
  sources:
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), book value, BV0 = P and BVn = C, PDF p.14, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), bond amortization, PDF p.16, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-184.md
---

A bond is bought for more than its redemption value. What happens to its book value at each coupon?

- A) It is written up towards the redemption value
- B) It is written down towards the redemption value
- C) It stays at the price until the bond is redeemed
- D) It is written down to zero by the time of the last coupon

## Explanation

When a bond is bought at a premium, $P > C$, its book value is written down at each coupon, from the price to the redemption value. Part of each coupon is the amount that does this.

**Why not the others**

- **A** is what happens to a bond bought at a discount, whose book value rises to the redemption value.
- **C** leaves the whole premium to be lost at redemption. It is written off coupon by coupon.
- **D** treats the bond as a loan repaid by its coupons. The redemption value is still to be paid, so the book value ends at $C$.
