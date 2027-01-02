---
id: "fm-cq-023"
exam: "Financial Mathematics"
topic: "Accumulation Function"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Accumulation+Function
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:73d156a04b2485cdf3100a1e33597f41c775c5d6e374a361be7b82aa3ed10983
  sources:
    - "SOA Exam FM Sample Solutions, Q10, PDF p.5, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-023.md
---

An amount is invested at time 2 in a fund with accumulation function $a(t)$. What is it multiplied by to give its value at time 5?

- A) $a(5)$
- B) $a(5) / a(2)$
- C) $a(5) - a(2)$
- D) $a(3)$

## Explanation

The accumulation factor from time $s$ to a later time $t$ is $a(t)/a(s)$, the value at time $t$ of 1 invested at time $s$. From time 2 to time 5 it is $a(5)/a(2)$.

**Why not the others**

- **A** is the growth from time 0 to time 5, which includes two years before the amount was invested.
- **C** subtracts where the factor divides. $a(5) - a(2)$ is the interest earned between the two times on 1 invested at time 0.
- **D** measures 3 years from time 0. The growth from time 2 to time 5 need not be the same.
