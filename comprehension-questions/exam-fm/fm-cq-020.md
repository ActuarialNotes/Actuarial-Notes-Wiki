---
id: "fm-cq-020"
exam: "Financial Mathematics"
topic: "Compound Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Compound+Interest
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e0415650c42d60ffe08005dc295abd706a9c847d3986e64440d8de3d49335d5a
  sources:
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.4, pp.12 and 15, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
    - "SOA Exam FM Sample Solutions, Q207, PDF p.54, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-020.md
---

A deposit earns compound interest at effective rate $i$ per period and nothing is withdrawn. How does the interest credited change from one period to the next?

- A) It stays level, as the rate is $i$ in every period
- B) It falls, as the rate applies to a shrinking balance
- C) It rises by the same amount in every period
- D) It rises by the factor $(1+i)$ every period

## Explanation

The interest credited in period $n$ is $P\,i\,(1+i)^{n-1}$. Each period's interest is $(1+i)$ times the interest of the period before.

**Why not the others**

- **A** takes a level rate for a level amount. The rate $i$ applies to a balance that grows.
- **B** has the balance shrinking. With interest added each period, the balance grows.
- **C** describes a constant step. The step itself grows, because each period's interest is a fixed multiple of the last.
