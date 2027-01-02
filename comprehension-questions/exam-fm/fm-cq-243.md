---
id: "fm-cq-243"
exam: "Financial Mathematics"
topic: "Macaulay Duration"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Macaulay+Duration
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e8a34991da912da6325343c23f1d6019a6670ea23733f32e1d75b038f88d83ec
  sources:
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, durations of common cash flows, p.20 (higher coupons mean lower duration), sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-243.md
---

Two bonds have the same term and the same yield, and one pays a higher coupon rate. How do their Macaulay durations compare?

- A) They are equal, since both bonds have the same term
- B) The bond with the higher coupon has the shorter one
- C) The bond with the higher coupon has the longer one
- D) They are equal, since both bonds have the same yield

## Explanation

For bonds with the same term and yield, a higher coupon rate puts more weight on the payments before the redemption, so it lowers the average time.

**Why not the others**

- **A** takes the measure to be the term. The two are equal for a zero-coupon bond, which has no earlier payments.
- **C** reverses the effect. Larger coupons move weight to earlier times.
- **D** supposes the yield settles the answer. The yield is the same, but the cash flows differ.
