---
id: "fm-an-190"
exam: "Financial Mathematics"
topic: "Outstanding Balance"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Outstanding+Balance
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:872c45e2a755b16ca694dc8e7eca55c0c48f38feff9c60e235ed7b60e291addf
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-190.md
---

A loan of $L$ is repaid by level payments $K$ at rate $i$. What does $L - K\,a_{\overline{t}|i}$ give?

- A) The time-0 value of what is still owed at time $t$
- B) The amount owed at time $t$, by the retrospective method
- C) The amount owed at time $t$, by the prospective method
- D) The principal repaid by the first $t$ payments

## Explanation

$K\,a_{\overline{t}|i}$ is the present value at time 0 of the first $t$ payments, so $L - K\,a_{\overline{t}|i}$ is what is still owed, valued at time 0. It must be accumulated for $t$ periods to give the balance at time $t$.

**Why not the others**

- **B** is $L(1+i)^t - K\,s_{\overline{t}|i}$, in which the loan and the payments are both accumulated to time $t$.
- **C** is $K\,a_{\overline{n-t}|i}$, the present value at time $t$ of the payments that remain.
- **D** reads the expression as a split of the loan. $K\,a_{\overline{t}|i}$ is the present value of whole payments, interest included.
