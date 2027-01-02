---
id: "fm-cq-185"
exam: "Financial Mathematics"
topic: "Amortization of Premium"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Amortization+of+Premium
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:f5bad104af5e3a9fcaec02f00361f557f210124973418727000b742e5035e798
  sources:
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), bond amortization, PDF p.16, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-185.md
---

A bond is bought at a premium. How does the amount of premium written off change from one coupon to the next?

- A) It stays level, because the coupon itself is level
- B) It shrinks by a factor of $v$ each coupon
- C) It grows by the same amount each coupon
- D) It grows by a factor of $(1+i)$ each coupon

## Explanation

The amount in the $t$th coupon is $(Fr - Ci)\,v^{n-t+1}$. One coupon later the power of $v$ is one lower, so each amount is the one before it times $(1+i)$.

**Why not the others**

- **A** assumes a level coupon is split the same way every time. The interest earned falls as the book value falls, so more of each coupon is left over.
- **B** runs the progression backwards. The amounts are smallest at the first coupon.
- **C** describes an arithmetic progression. The amounts grow by a common ratio, so the progression is geometric.
