---
id: "fm-cq-049"
exam: "Financial Mathematics"
topic: "Force of Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Force+of+Interest
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:8a45468140d65123010321831d8548284630e1a0d53b14597fcde68420286dfc
  sources:
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.8, p.31, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-049.md
---

An account's force of interest at time 3 is 4%. What does that figure describe?

- A) The interest earned in year 3, as a share of the opening balance
- B) The balance's rate of growth at time 3, per unit of the balance
- C) The interest paid at the start of year 3 on the closing balance
- D) The interest earned each year, as a share of the first deposit

## Explanation

The force of interest is a rate at a moment. It is the rate at which the amount is growing at time $t$, per unit of the amount at $t$, so $\delta_t = \frac{A'(t)}{A(t)}$.

**Why not the others**

- **A** measures the growth over a whole year. The force of interest is the rate at a single moment.
- **C** is a rate of discount, which is interest paid at the start of a period.
- **D** is a simple interest rate, which is earned on the principal only.
