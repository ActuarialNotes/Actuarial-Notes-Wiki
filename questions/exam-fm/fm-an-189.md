---
id: "fm-an-189"
exam: "Financial Mathematics"
topic: "Outstanding Balance"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Outstanding+Balance
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:554653d3ebf5c90efd2740284a1b1f6cc563563bb0335118f168a0acfd605097
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-189.md
---

A loan is repaid by 10 level annual payments of $K$ at rate $i$. Which expression is the amount owed just after the 4th payment?

- A) $K\,a_{\overline{4}|i}$
- B) $K\,s_{\overline{4}|i}$
- C) $K\,s_{\overline{6}|i}$
- D) $K\,a_{\overline{6}|i}$

## Explanation

By the prospective method, the balance is the present value of the payments still to be made. After the 4th of 10 payments, 6 remain, so the balance is $K\,a_{\overline{6}|i}$.

**Why not the others**

- **A** values the 4 payments already made. The balance depends on the payments that remain.
- **B** is the accumulated value of the 4 payments made. The retrospective method subtracts this from the accumulated loan amount.
- **C** accumulates the 6 remaining payments to the end of the loan when they should be discounted to time 4.
