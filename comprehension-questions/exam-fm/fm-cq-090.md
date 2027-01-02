---
id: "fm-cq-090"
exam: "Financial Mathematics"
topic: "Perpetuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Perpetuity
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:7275cb3bd52ab0ad8ed2603d0c11a049e56418bb82eb1944b8a4fe1517d6d334
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.4, perpetuity-immediate 1/i and perpetuity-due (1+i)/i, PDF p.36, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-090.md
---

Two perpetuities pay \$100 a year at the same rate of interest. The first starts today and the second in one year. How much more is the first worth today?

- A) Nothing, because both pay \$100 a year forever
- B) \$100, the payment that is made today
- C) Less than \$100, the payment discounted one year
- D) More than \$100, the payment with a year's interest

## Explanation

The first is a perpetuity-due, worth the first payment made at once plus a perpetuity-immediate: $\ddot{a}_{\overline{\infty}|} = 1 + \frac{1}{i}$. The second is that perpetuity-immediate, so the difference is the \$100 paid today.

**Why not the others**

- **A** values both at $\frac{100}{i}$, which leaves out the payment made today.
- **C** discounts a payment that is made on the valuation date. Its value today is the full \$100.
- **D** accumulates the payment for a year. The values are compared today, when it is worth \$100.
