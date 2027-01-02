---
id: "fm-cq-215"
exam: "Financial Mathematics"
topic: "Call Price"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Call+Price
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:86c93957e0e4a084b30db67d3ef884685166b82716523e081df1bed6c23168ff
  sources:
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), pricing a callable bond, PDF p.35, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
    - "SOA Exam FM Sample Solutions, Q139, PDF p.38, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-215.md
---

When a bond is priced to a call date instead of to maturity, the amount paid on the call takes the place of which item in the price?

- A) The coupon paid each period
- B) The face value of the bond
- C) The redemption value
- D) The yield rate per period

## Explanation

Priced to a call after $m$ coupon periods, $P = Fr\,a_{\overline{m}|i} + C_m\,v^m$. The call price $C_m$ stands where the redemption value stands in the price to maturity.

**Why not the others**

- **A** is still $Fr$, valued over the $m$ periods to the call.
- **B** still sets the coupon and is not replaced.
- **D** is the rate the price is worked out at, the same in both cases.
