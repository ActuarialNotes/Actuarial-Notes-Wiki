---
id: "fm-cq-012"
exam: "Financial Mathematics"
topic: "Accumulated Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Accumulated+Value
answer: "B"
points: 1
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:4716952052de385cb147ab313107ac625585c3240870fdc13813afb7866c3565
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, Current Value, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.5, p.18, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-012.md
---

Payments of \$100 are made at times 1, 2 and 6. Which of them are part of the accumulated value at time 4?

- A) Only the payment at time 1
- B) Only those at times 1 and 2
- C) Only the payment at time 6
- D) All three, with the last discounted

## Explanation

The accumulated value at time 4 is the sum of the accumulated values of the payments made on or before time 4. The payment at time 6 comes later and is left out.

**Why not the others**

- **A** drops the payment at time 2, which is made before time 4 and counts.
- **C** keeps only the payment that has not yet been made.
- **D** describes the current value at time 4, where a later payment is discounted back to the date.
