---
id: "fm-cq-122"
exam: "Financial Mathematics"
topic: "Level Perpetuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Level+Perpetuity
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:974214b0cd0af2b0908c2fff9c304bc61725f1ffe119cec14545f14ab4cc92eb
  sources:
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), perpetuities, slide 25, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
    - "Cudina, Perpetuities (University of Texas at Austin), perpetuity-due less perpetuity-immediate, p.2, sha256:b0a0fd8e5f1852c2ffe1c1c91dbe639f99757db1e07f1d5485e8338b9bf8bc9b — https://web.ma.utexas.edu/users/mcudina/Lecture3_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-122.md
---

A level perpetuity pays $K$ at the start of each period. At its first payment, how does its value compare with $\frac{K}{i}$, the value of the same payments made at the end of each period?

- A) It is $K$ more
- B) It is $K$ less
- C) It is the same
- D) It is twice as much

## Explanation

The value at the first payment is $\frac{K}{d} = K + \frac{K}{i}$: the payment made at once, plus a perpetuity-immediate of the payments that follow.

**Why not the others**

- **B** has the direction reversed. Payments made earlier are worth more.
- **C** ignores the timing. Each payment arrives one period sooner.
- **D** would need $\frac{K}{i}$ to equal $K$, which is not so at an ordinary rate of interest.
