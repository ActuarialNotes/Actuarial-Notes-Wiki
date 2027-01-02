---
id: "fm-cq-105"
exam: "Financial Mathematics"
topic: "Geometric Increasing Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Geometric+Increasing+Annuity
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:3683788f0cbc6668f8e1bc56a1a81b6e822595e9fa015ec2a116cc1081c681a7
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.10, if g >= i the present value is infinite, PDF p.99, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
    - "Hartman, Stat 274 Lecture 3 (Brigham Young University), geometrically increasing perpetuities, PDF p.28, sha256:362b1c441f5c6511f09d0079cedcd0a5bc330e457b31342c97f7f1008db249bd — https://hartman.byu.edu/docs/Sync/Lecture%20Notes/Stat274_Lecture3_Annotated.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-105.md
---

A perpetuity's payments grow by 6% each period and are valued at an interest rate of 5% per period. What is its present value?

- A) The first payment divided by 0.01
- B) The first payment divided by 0.11
- C) The first payment divided by 1.05
- D) It has no finite value

## Explanation

The perpetuity formula $\frac{P}{i - g}$ needs $g < i$. When $g \ge i$ the payments' present values do not shrink, so their sum has no finite value.

**Why not the others**

- **A** divides by the gap between the two rates with its sign dropped.
- **B** adds the rates. The denominator $(i + r)$ is for payments that fall by $r$ each period.
- **C** is the present value of the first payment alone.
