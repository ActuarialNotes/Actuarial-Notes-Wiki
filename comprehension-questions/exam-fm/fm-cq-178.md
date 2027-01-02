---
id: "fm-cq-178"
exam: "Financial Mathematics"
topic: "Book Value"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Book+Value
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:605d07fdb631a64e430058fae1bb273128a88a58f11bdb6bd055e9d44845527f
  sources:
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), book value, BV0 = P and BVn = C, PDF p.14, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
    - "SOA Exam FM Sample Solutions, Q454, PDF p.119: the redemption value is the book value just after the last coupon, before the redemption payment, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-178.md
---

A bond is bought for \$950 and has a redemption value of \$1,000. What is its book value just after its last coupon?

- A) \$0
- B) \$50
- C) \$950
- D) \$1,000

## Explanation

The book value starts at the price and reaches the redemption value just after the last coupon, $\text{BV}_n = C$. This bond was bought at a discount, so it is written up from 950 to 1,000.

**Why not the others**

- **A** supposes nothing is left once the coupons are paid. The redemption value is still to be received.
- **B** is the discount, the total amount by which the bond is written up.
- **C** is the price, which is where the bond starts, $\text{BV}_0 = P$.
