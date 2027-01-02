---
id: "fm-cq-053"
exam: "Financial Mathematics"
topic: "Equation of Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Equation+of+Value
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:652b74bcb4a81312352f139fcccea73eb9fda250cb4b4be4ec144f967c035fbc
  sources:
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), Equations of Value, Example 4, pp.55-56, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1, Current Value, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-053.md
---

An equation of value uses time 3 as its comparison date. How is a payment due at time 5 brought into it?

- A) Accumulated for 2 periods
- B) Discounted for 2 periods
- C) Discounted for 5 periods
- D) Accumulated for 3 periods

## Explanation

A payment after the comparison date $T$ is discounted to it, and its factor is $(1+i)^{T-t}$. With $T = 3$ and $t = 5$ the factor is $(1+i)^{-2}$, a discount of 2 periods.

**Why not the others**

- **A** has the right number of periods and the wrong direction. A payment is accumulated only when it falls before the comparison date.
- **C** discounts the payment to time 0, which is a different comparison date.
- **D** accumulates from time 0 to time 3, as though the payment were made at time 0.
