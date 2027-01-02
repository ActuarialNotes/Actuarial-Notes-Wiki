---
id: "fm-cq-123"
exam: "Financial Mathematics"
topic: "Level Perpetuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Level+Perpetuity
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:2aed3295dd23ba814aacfd750b40c2a0e2d5f733a99b3378d71defa849f376d5
  sources:
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), perpetuities, slide 25, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-123.md
---

At 5% a year, \$1,000 is paid at the end of each year forever, with the first payment at the end of year 6. At which time is the stream worth $\frac{K}{i}$, which is \$20,000?

- A) Time 0
- B) Time 5
- C) Time 6
- D) Time 7

## Explanation

The value $\frac{K}{i}$ sits one period before the first payment, which is time 5. The present value at time 0 discounts \$20,000 for 5 years.

**Why not the others**

- **A** ignores the deferral. The stream is worth \$20,000 at time 0 only when the first payment is at time 1.
- **C** places the value at the first payment, which leads to discounting one period too far.
- **D** places the value one period after the first payment.
