---
id: "fm-cq-176"
exam: "Financial Mathematics"
topic: "Bond Price"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Bond+Price
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:582d735f9e82bd42ccec0409abeae8066fc8615f89708690ab1e15c43c8049ab
  sources:
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), premium and discount formula, g against j, PDF p.8, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
    - "SOA Exam FM Sample Solutions, Q421, PDF p.110: purchased at a premium means P > C, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-176.md
---

A bond is redeemed at par, and its coupon rate per period is above the buyer's yield rate. How does its price compare with its redemption value?

- A) The price is lower, so the bond sells at a discount
- B) The price is higher, so the bond sells at a premium
- C) The two are equal, so the bond sells at par
- D) The price is higher, so the bond sells at a discount

## Explanation

The price is $P = C + (Fr - Ci)\,a_{\overline{n}|i}$. When the coupon rate is above the yield rate, each coupon $Fr$ is more than $Ci$, so $P > C$ and the bond sells at a premium.

**Why not the others**

- **A** has the direction wrong. A discount arises when the coupon rate is below the yield rate.
- **C** needs the coupon rate to equal the yield rate.
- **D** has the direction right and the name wrong. A price above the redemption value is a premium.
