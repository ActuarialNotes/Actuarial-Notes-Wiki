---
id: "fm-cq-010"
exam: "Financial Mathematics"
topic: "Accumulated Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Accumulated+Value
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:31bedd2fc1c070f08ff5a593bdc8db23958813890a270206dce1eef6aefd8643
  sources:
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.5, p.18; Example 9, p.65, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-010.md
---

A payment of \$800 is made at time 2. What is its accumulated value at time 4?

- A) What the \$800 has grown to with 2 periods of interest
- B) What the \$800 has grown to with 4 periods of interest
- C) What must be paid at time 0 to be worth \$800 at time 2
- D) The interest that the \$800 earns between time 2 and time 4

## Explanation

The accumulated value at time $n$ of a payment $C$ made at time $t$ is $C\,(1+i)^{n-t}$. From time 2 to time 4 is 2 periods, so the \$800 carries 2 periods of interest.

**Why not the others**

- **B** counts from time 0. Interest runs from the date the payment is made.
- **C** describes a present value, which moves an amount back in time.
- **D** is the interest alone. The accumulated value includes the \$800 itself.
