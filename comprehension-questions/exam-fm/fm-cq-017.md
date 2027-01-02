---
id: "fm-cq-017"
exam: "Financial Mathematics"
topic: "Simple Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Simple+Interest
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:5e3c345a819b90db8ed813e38ef914c90c91947be9c4a5793d38ebcf9df38098
  sources:
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.4, p.9, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-017.md
---

A fund earns 5% simple interest. How does its effective rate of interest change from one year to the next?

- A) It falls, as level interest is divided by a growing amount
- B) It rises, as interest is earned on a larger amount every year
- C) It stays at 5%, as the fund is credited at 5% in every year
- D) It falls, as a smaller amount of interest is earned every year

## Explanation

The effective rate in year $n$ is $i_n = \frac{i}{1 + i(n-1)}$. The interest earned each year stays the same, but the amount at the start of the year grows, so the rate falls.

**Why not the others**

- **B** has the interest growing. Under simple interest it is the same amount in every year.
- **C** takes a level amount of interest for a level rate. The rate is 5% in year 1 only.
- **D** has the interest shrinking. The interest is level, and the fall comes from the larger amount it is divided by.
