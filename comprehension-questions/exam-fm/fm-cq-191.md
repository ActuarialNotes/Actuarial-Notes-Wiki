---
id: "fm-cq-191"
exam: "Financial Mathematics"
topic: "Redemption Value"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Redemption+Value
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:b38e990df2d14516f094e9094f773b452e06e03c1bce995cee7705938b595fba
  sources:
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), price formula and its definition, PDF p.5, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-191.md
---

At a fixed yield rate, the coupon on a bond is raised and nothing else changes. What happens to the present value of the amount paid at redemption?

- A) It rises in the same proportion as the coupon does
- B) It stays the same, as the coupon is not part of it
- C) It falls, so that the price of the bond is unchanged
- D) It rises by the present value of the extra coupons

## Explanation

The price is $Fr\,a_{\overline{n}|i} + C\,v^n$. At a fixed yield rate, changing the coupon changes the price only through the first term, and $C\,v^n$ is unchanged.

**Why not the others**

- **A** scales the whole price with the coupon. Only the coupons' present value moves with it.
- **C** assumes the price is held fixed. The price rises when the coupon does.
- **D** describes the change in the price, which comes through $Fr\,a_{\overline{n}|i}$.
