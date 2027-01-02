---
id: "fm-cq-036"
exam: "Financial Mathematics"
topic: "Convertible m-thly"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Convertible+m-thly
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:1fc5e55f3626f3917f00a31d0f40ec7cfdb2cf4fbaba63486bccbf1a001fd9f7
  sources:
    - "SOA Exam FM Sample Solutions, Q15, PDF p.7, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.7, p.26, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-036.md
---

The rate per conversion period is 3% per half-year, and payments are monthly. Which equation gives the effective rate $j$ per month?

- A) $j = 0.03 / 6$
- B) $(1+j)^6 = 1.03$
- C) $(1+j)^{12} = 1.03$
- D) $(1+j)^2 = 1.03$

## Explanation

A rate $j$ per period gives $(1+j)^k - 1$ over $k$ periods. A half-year is 6 months, so the monthly rate satisfies $(1+j)^6 = 1.03$.

**Why not the others**

- **A** shares the 3% equally over the 6 months, which ignores the interest that each month's interest earns.
- **C** uses 12, the number of months in a year, for a rate that covers half a year.
- **D** uses 2, the number of half-years in a year.
