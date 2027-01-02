---
id: "fm-cq-018"
exam: "Financial Mathematics"
topic: "Simple Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Simple+Interest
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:c241da7f430a2b330c1de4f199b4b174984b5057da00f4c34729622d82de4555
  sources:
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.4, p.15; Example 2.1, p.45, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-018.md
---

At the same rate $i$, one fund earns simple interest and another earns compound interest on the same deposit. How do the two compare after half a year?

- A) The compound fund is larger, as it is at every time after 0
- B) The two funds are equal, as they are for the whole of year 1
- C) The compound fund is larger, as interest earns interest at once
- D) The compound fund is smaller, as it is until the end of year 1

## Explanation

For $t$ between 0 and 1, $(1 + it) > (1+i)^t$, so simple interest gives more for part of a year. The two are equal at $t = 0$ and $t = 1$, and compound interest gives more after one year.

**Why not the others**

- **A** holds only after one year.
- **B** stretches two points into a whole year. The two agree at $t = 0$ and at $t = 1$, and differ in between.
- **C** is the usual reason compound interest wins, but it puts compound interest ahead only once a full year has passed.
