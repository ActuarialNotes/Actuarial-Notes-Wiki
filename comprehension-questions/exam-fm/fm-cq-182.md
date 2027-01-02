---
id: "fm-cq-182"
exam: "Financial Mathematics"
topic: "Market Value"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Market+Value
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e82eda59fe610d977f4da88ca3c123ab6a9a2c9debef44f1d5cc02f1b7777ad9
  sources:
    - "SOA Exam FM Sample Solutions, Q137, PDF p.37: a zero-coupon bond sold at C discounted for the years left at the buyer's yield, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), definitions of bond terms, PDF p.3, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-182.md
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
