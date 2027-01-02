---
id: "fm-cq-011"
exam: "Financial Mathematics"
topic: "Accumulated Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Accumulated+Value
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:96394d578e56df30d2c4ba1ee8029ddc2e812ea7d90d9badf43482b5d42c40a8
  sources:
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.5, p.18; equations of value, p.56, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-011.md
---

All the cash flows in a set are paid by time $n$, and their present value at time 0 is $P$. At an effective rate $i$ per period, what is their accumulated value at time $n$?

- A) $P\,v^n$
- B) $P\,(1 + ni)$
- C) $P\,(1+i)^n$
- D) $P\left[(1+i)^n - 1\right]$

## Explanation

The accumulated value at time $n$ equals the present value at time 0 multiplied by $(1+i)^n$.

**Why not the others**

- **A** discounts again. $v^n$ moves a value back $n$ periods, and $P$ is already at time 0.
- **B** grows $P$ at simple interest for $n$ periods.
- **D** is the interest earned on $P$ over $n$ periods, without $P$ itself.
