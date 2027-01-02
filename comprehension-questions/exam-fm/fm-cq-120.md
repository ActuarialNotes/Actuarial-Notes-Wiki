---
id: "fm-cq-120"
exam: "Financial Mathematics"
topic: "Level Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Level+Annuity
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:3f066947596db610504d9839681b623ab9817adb2d0223c77a6f37ab1bc50c01
  sources:
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), perpetuities, slide 25, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-120.md
---

A fund of \$50,000 earns 4% a year and pays out \$2,000 at the end of each year. How many payments can it make?

- A) Exactly 25, because the fund is 25 payments' worth
- B) Fewer than 25, because each payment is discounted
- C) More than 25, but the fund runs out in the end
- D) Without end, because interest covers each one

## Explanation

The fund earns 0.04 × 50,000 = 2,000 of interest a year, the same as the payment. A finite number of payments needs $i\,\text{PV} < K$, and here $i\,\text{PV} = K$, so the payments never use up the fund.

**Why not the others**

- **A** ignores the interest the fund earns.
- **B** has the effect of interest backwards. Interest lets a fund make more payments than its size divided by the payment.
- **C** would hold for a payment a little above \$2,000, which draws the fund down slowly.
