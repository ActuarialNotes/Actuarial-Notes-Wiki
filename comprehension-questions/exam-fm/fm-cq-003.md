---
id: "fm-cq-003"
exam: "Financial Mathematics"
topic: "Discount Factor"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Discount+Factor
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:5fec32e1c83b1dffe485375d93555cb301c87ab13bea6979e3acc7f3f5bc529b
  sources:
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.5, pp.17-18, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
    - "SOA Exam FM Sample Solutions, Q77, PDF p.22, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-003.md
---

The discount factor for one month is $v_m$. Which expression is the discount factor for one year?

- A) $v_m \times 12$
- B) $v_m / 12$
- C) $(v_m)^{1/12}$
- D) $(v_m)^{12}$

## Explanation

A discount factor for one period gives the factor for a period $n$ times as long by raising it to the power $n$. A year is 12 months, so the annual discount factor is $(v_m)^{12}$.

**Why not the others**

- **A** adds the months up. Twelve factors each just under 1 would sum to more than 1, and a discount factor is below 1 when interest is positive.
- **B** divides as though the factor were a nominal rate being converted.
- **C** goes the wrong way: the 12th root turns an annual factor into a monthly one.
