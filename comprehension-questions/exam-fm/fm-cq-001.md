---
id: "fm-cq-001"
exam: "Financial Mathematics"
topic: "Discount Factor"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Discount+Factor
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:0f2f452f61bcf9a45290b6974998d38df3ea76a3b0ca5f78dedf5e2c7152c468
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, discount factor, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.5, p.17; §1.6, p.23, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-001.md
---

At an effective rate of interest $i$ per period, what does $v = \frac{1}{1+i}$ measure?

- A) The interest earned on 1 over one period
- B) The value in one period of 1 invested now
- C) The value now of 1 payable in one period
- D) The interest paid at the start of a period on 1

## Explanation

$v$ is the present value of 1 payable one period from now. It carries a value at the end of a period back to the start, so $(1+i)\,v = 1$.

**Why not the others**

- **A** is the rate of interest $i$ itself.
- **B** is the accumulation factor $(1+i)$, which moves a value forward in time. $v$ moves it back.
- **D** is the rate of discount $d$, and $v = 1 - d$.
