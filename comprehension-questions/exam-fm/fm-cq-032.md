---
id: "fm-cq-032"
exam: "Financial Mathematics"
topic: "Discount Rate"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Discount+Rate
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:3b88b8f1d14ad3454ad85a8cbc16a07218282fb71885de3c593e760b6ea0698e
  sources:
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.6, p.23, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1, effective rate of discount, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-032.md
---

The effective discount rate is 5% a year. What is the discount factor for one year?

- A) 0.05
- B) 0.95
- C) 0.9524
- D) 1.05

## Explanation

The discount factor is 1 less the effective discount rate, $v = 1 - d$. With $d = 5\%$, $v = 0.95$.

**Why not the others**

- **A** is the rate $d$ itself.
- **C** is $v = 1/(1+i)$ with the 5% used as a rate of interest.
- **D** is 1 plus the rate, which accumulates at 5% interest.
