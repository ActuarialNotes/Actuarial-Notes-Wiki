---
id: "fm-cq-220"
exam: "Financial Mathematics"
topic: "Reinvestment of Coupons"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Reinvestment+of+Coupons
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:198c6a298e13ee80117f44b035464d3c8da3f8900b1487f332cb43a4513b4f0b
  sources:
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 427, PDF p.111 (coupons accumulated at 5.70%, plus the 7,500 redemption value), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-220.md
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
