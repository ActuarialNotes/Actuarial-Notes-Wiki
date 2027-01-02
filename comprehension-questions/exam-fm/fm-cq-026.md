---
id: "fm-cq-026"
exam: "Financial Mathematics"
topic: "Future Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Future+Value
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:8fda68faba11c4c54d81e11c3e4fd4a63afde3721391b62fe6dfb0baa0c0be6a
  sources:
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.9, p.37 and Example 10, p.38, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-026.md
---

An amount $C$ earns $i_1$ a year for 3 years and then $i_2$ a year for 2 years. What is its future value after 5 years?

- A) $C(1+i_1+i_2)^5$
- B) $C(1+i_1)^3 + C(1+i_2)^2$
- C) $C(1+i_1)^3(1+i_2)^2$
- D) $C(1+i_2)^5$

## Explanation

The amount is accumulated at the first rate to the date of the change, and that value is accumulated at the new rate from there. This gives $C(1+i_1)^3(1+i_2)^2$.

**Why not the others**

- **A** adds the two rates and applies the total for all 5 years.
- **B** accumulates $C$ twice and adds, as though it had been invested in two places.
- **D** applies the second rate for the whole term.
