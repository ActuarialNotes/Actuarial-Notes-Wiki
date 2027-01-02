---
id: "fm-cq-024"
exam: "Financial Mathematics"
topic: "Accumulation Function"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Accumulation+Function
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:366fc9fb7389a0bf4fa7cf596e9fdee1135d87f2a23b83093eebbafaf182f006
  sources:
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.2, Amount function, p.5, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-024.md
---

An investment of 200 is made at time 0 in a fund with $a(3) = 1.5$. What is the amount function $A(3)$?

- A) 1.5
- B) 201.5
- C) 300
- D) 600

## Explanation

The amount function is $A(t) = A(0)\,a(t)$. With 200 invested, $A(3) = 200 \times 1.5 = 300$.

**Why not the others**

- **A** gives $a(3)$, the value of 1 invested, in place of the value of 200.
- **B** adds $a(3)$ to the investment. The two are multiplied.
- **D** multiplies the 200 by the time, 3, and ignores $a(3)$.
