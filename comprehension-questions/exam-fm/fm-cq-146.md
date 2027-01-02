---
id: "fm-cq-146"
exam: "Financial Mathematics"
topic: "Outstanding Balance"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Outstanding+Balance
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:3d09e9b189c356fc6b0254b79b7c4524263e5b07b0c2e2d2669884a65a3ca870
  sources:
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), outstanding balance, slide 14, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-146.md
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
