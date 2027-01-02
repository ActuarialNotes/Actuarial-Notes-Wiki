---
id: "fm-cq-104"
exam: "Financial Mathematics"
topic: "Geometric Increasing Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Geometric+Increasing+Annuity
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:fca8d6175f68a6ff2850bd7a9000cda8c2fae97772155d5cfbad213ccd1be3b7
  sources:
    - "Hartman, Stat 274 Lecture 3 (Brigham Young University), geometrically increasing annuity with i = g is nP/(1+i), PDF p.23, sha256:362b1c441f5c6511f09d0079cedcd0a5bc330e457b31342c97f7f1008db249bd — https://hartman.byu.edu/docs/Sync/Lecture%20Notes/Stat274_Lecture3_Annotated.pdf"
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.10, g = i gives n/(1+i), PDF p.98, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-104.md
---

Payments start at $P$ at the end of period 1 and grow each period at a rate $g$ equal to the interest rate $i$. What is the present value of $n$ payments?

- A) $\frac{P}{i - g}$
- B) $nP\,(1+i)^{n-1}$
- C) $\frac{nP}{1+i}$
- D) $nP$

## Explanation

When $g = i$, each period's growth cancels that period's discounting, so every payment discounts to $Pv = \frac{P}{1+i}$. There are $n$ of them.

**Why not the others**

- **A** is the formula for a perpetuity with $g < i$. Here its denominator is zero.
- **B** is the accumulated value at time $n$.
- **D** forgets that the first payment, made at the end of period 1, is still discounted for one period.
