---
id: "fm-an-130"
exam: "Financial Mathematics"
topic: "Annuity Due"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Annuity+Due
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:0097896c09b072e34bbf86938097d4fe20247c2cfd30ab0933788331aa414057
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-130.md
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
