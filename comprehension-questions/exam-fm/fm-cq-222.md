---
id: "fm-cq-222"
exam: "Financial Mathematics"
topic: "Reinvestment of Coupons"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Reinvestment+of+Coupons
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:f01d205b6c09a745068173c482548e0f1a9350ab89b2bb8d1b9b339fb56e504c
  sources:
    - "Silber, NYU Stern, Calculating the Annual Return (Realized Compound Yield) on a Coupon Bond, step 6, p.2 (reinvesting below the yield gives an annual return below it), sha256:7d8b76de52e329180a5289a4a9e64f6d0aba3498a43d15b0b49a6a0b30ba5410 — https://pages.stern.nyu.edu/~wsilber/couponbonds.pdf"
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 427, PDF p.111 (coupons accumulated at 5.70%, plus the 7,500 redemption value), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-222.md
---

A bond is bought to yield 7% per period, and its coupons can be reinvested at only 4% per period. Held to redemption, how does the yield over the term, allowing for reinvestment, compare with 7%?

- A) It is below 7%
- B) It is equal to 7%
- C) It is above 7%
- D) It cannot be told without the term

## Explanation

With $j < i$, the coupons and redemption value accumulate to less than $P\,(1+i)^n$, so the rate $k$ at which the price grows to that value is below the yield rate. A yield rate of 7% assumes the coupons earn 7% too.

**Why not the others**

- **B** ignores what the coupons earn after they are paid.
- **C** reverses the effect. The yield over the term is above the yield rate when $j > i$.
- **D** asks for the term, which sets the size of the gap and leaves its direction the same.
