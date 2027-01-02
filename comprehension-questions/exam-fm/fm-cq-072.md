---
id: "fm-cq-072"
exam: "Financial Mathematics"
topic: "Effective Discount Rate"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Effective+Discount+Rate
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:1fb065c65854de1eaab8cdcf160726cc4d4ad2fa6c4594b883b7008b123dd161
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 1: Basic Interest Theory (King Saud University lecture slides), §1.4, present value k(1-d)^t under compound interest and k(1-dt) under simple, PDF p.52, sha256:c1ff75e7d6084925b8e82d79355521156f38159da0cae503e0af10c4a7381a99 — https://faculty.ksu.edu.sa/sites/default/files/ACTU371_CH1_MN2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-072.md
---

At an effective discount rate $d$ a year, which is the present value of 1 due in 3 years?

- A) $(1 - 3d)$
- B) $(1+d)^{-3}$
- C) $(1-d)^{-3}$
- D) $(1-d)^3$

## Explanation

Under compound discount, the present value of 1 due in $t$ periods is $v^t = (1-d)^t$. For 3 years it is $(1-d)^3$.

**Why not the others**

- **A** takes off three years of discount at once, without compounding.
- **B** discounts with $d$ as though it were a rate of interest. The discount factor is $v = 1 - d$.
- **C** is the accumulation factor over 3 years, the reciprocal of the present value.
