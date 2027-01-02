---
id: "fm-cq-175"
exam: "Financial Mathematics"
topic: "Bond Price"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Bond+Price
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:f8ac1794d516de1e90f586f58c9ea510ad5af71e59ca2bb0431bbb1ed8b92873
  sources:
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), price formula and its definition, PDF p.5, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-175.md
---

A bond will pay coupons and then a redemption value. What is its price at a given yield rate?

- A) The present value of all of those payments
- B) The undiscounted total of all of those payments
- C) The present value of the redemption value alone
- D) The face amount less the coupons still to be paid

## Explanation

The price is the present value of the future coupons and the redemption value at the investor's yield rate, $P = Fr\,a_{\overline{n}|i} + C\,v^n$.

**Why not the others**

- **B** adds the payments up without discounting, so the yield rate plays no part.
- **C** leaves out the coupons. It is the price of a zero-coupon bond only.
- **D** subtracts the coupons, which are payments the buyer receives.
