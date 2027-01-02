---
id: "fm-cq-204"
exam: "Financial Mathematics"
topic: "Coupon Rate"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Coupon+Rate
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:9ee88d34d36be1739c58e7605457c4c74dc8513b21d4af3c8955eb09e778e73b
  sources:
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), premium and discount formula, g against j, PDF p.8, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
    - "SOA Exam FM Sample Solutions, Q135, PDF p.37: the modified coupon rate is compared with the yield rate, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-204.md
---

A bond with face amount 1,000 pays coupons of 60 and is redeemed at 1,050. Which rate is compared with the yield rate to tell whether it sells at a premium or a discount?

- A) The coupon divided by the redemption value
- B) The coupon divided by the face amount
- C) The coupon divided by the average of its face amount and redemption value
- D) The redemption value divided by the face amount

## Explanation

When $C \ne F$, the comparison uses the modified coupon rate $g = \frac{Fr}{C}$, the coupon per unit of redemption value. The bond sells at a premium when $g > i$ and at a discount when $g < i$.

**Why not the others**

- **B** is $r$, which decides premium or discount only when $C = F$.
- **C** averages two amounts. Premium or discount is judged against the redemption value alone.
- **D** compares $C$ with $F$ and leaves the coupon out.
