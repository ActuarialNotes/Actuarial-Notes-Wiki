---
id: "fm-cq-050"
exam: "Financial Mathematics"
topic: "Force of Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Force+of+Interest
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:d5b790e8855ae22126291af60d0634c3aa233a63f822dfc63deaf879622abbbc
  sources:
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.8, p.34; §1.4, p.14, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
    - "SOA Exam FM Sample Solutions, Q112, PDF p.32, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-050.md
---

Money earns compound interest at a constant effective rate. How does the force of interest behave as time passes?

- A) It is the same at every moment
- B) It falls as the balance grows
- C) It rises as the balance grows
- D) It is zero between interest dates

## Explanation

Under compound interest at an effective rate $i$, the force of interest is the same at every moment and is written $\delta$, with $\delta = \ln(1+i)$.

**Why not the others**

- **B** is what happens under simple interest, where $\delta_t = \frac{i}{1+it}$ falls as $t$ grows.
- **C** confuses the amount of interest with its rate. The interest earned each year rises with the balance, but the rate of growth per unit of the balance does not change.
- **D** treats interest as arriving only on set dates. The force of interest is a rate of growth at each moment.
