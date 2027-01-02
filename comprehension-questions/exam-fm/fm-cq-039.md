---
id: "fm-cq-039"
exam: "Financial Mathematics"
topic: "Nominal Interest Rate"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Nominal+Interest+Rate
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:cc3d0318cee0a0a64df266ffafdd22a815c928c0dd286d7ae44f49998e02b784
  sources:
    - "SOA Exam FM Sample Solutions, Q114, PDF p.32, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.7, p.26, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-039.md
---

The annual effective rate is $i$. What is the equivalent effective rate per month?

- A) $i / 12$
- B) $(1+i)^{12} - 1$
- C) $\left(1 + i/12\right)^{12} - 1$
- D) $(1+i)^{1/12} - 1$

## Explanation

The effective rate per $\frac{1}{m}$ of a year equivalent to an annual effective rate $i$ is $(1+i)^{1/m} - 1$. With $m = 12$ that is $(1+i)^{1/12} - 1$.

**Why not the others**

- **A** divides by 12, which turns a nominal rate convertible monthly into a monthly rate. $i$ is an effective rate.
- **B** compounds $i$ twelve times, which gives the rate for 12 years.
- **C** treats $i$ as a nominal rate and returns an annual effective rate.
