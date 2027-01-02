---
id: "fm-cq-087"
exam: "Financial Mathematics"
topic: "Annuity Due"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Annuity+Due
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:0beff1797a5841598608f6145b619b32c458a56e509ae93dd91b27ce6067d0a3
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.3, payments at times 0 to n-1, PDF p.16, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-087.md
---

An annuity-due of $n$ payments makes its first payment at time 0. At what time is its last payment?

- A) Time $n - 2$
- B) Time $n - 1$
- C) Time $n$
- D) Time $n + 1$

## Explanation

The $n$ payments fall at times $t = 0, 1, \ldots, n-1$, so the last is at time $n - 1$. Four payments starting at time 15 end at time 18.

**Why not the others**

- **A** counts one payment too few. Times 0 to $n - 2$ hold only $n - 1$ payments.
- **C** is the last payment of an annuity-immediate, which runs from time 1 to time $n$.
- **D** is two periods late. Time $n$ itself is already one period after the last payment.
