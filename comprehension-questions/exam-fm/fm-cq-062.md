---
id: "fm-cq-062"
exam: "Financial Mathematics"
topic: "Time Value of Money Equations"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Time+Value+of+Money+Equations
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e16cefd5ee0d4edd2daed998bebffe04186ef84b0ac20026dd00f61267c1cf89
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 1: Basic Interest Theory (King Saud University lecture slides), §1.1, value at time s of k due at time t is k a(s)/a(t), PDF p.21, sha256:c1ff75e7d6084925b8e82d79355521156f38159da0cae503e0af10c4a7381a99 — https://faculty.ksu.edu.sa/sites/default/files/ACTU371_CH1_MN2.pdf"
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 1: Basic Interest Theory (King Saud University lecture slides), §1.4, t-year discount factor v^t, PDF p.37, sha256:c1ff75e7d6084925b8e82d79355521156f38159da0cae503e0af10c4a7381a99 — https://faculty.ksu.edu.sa/sites/default/files/ACTU371_CH1_MN2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-062.md
---

A value at time 7 is needed at time 4, at an effective rate $i$ per period. What is it multiplied by?

- A) $(1+i)^3$
- B) $v^3$
- C) $v^4$
- D) $v^7$

## Explanation

A value is moved $k$ periods earlier by multiplying it by $v^k$, where $v = \frac{1}{1+i}$. From time 7 to time 4 is 3 periods earlier, so the factor is $v^3$.

**Why not the others**

- **A** moves the value 3 periods later, to time 10.
- **C** uses the target time as the number of periods. The number of periods is the gap between the two times.
- **D** moves the value all the way back to time 0.
