---
id: "fm-an-114"
exam: "Financial Mathematics"
topic: "Effective Discount Rate"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Effective+Discount+Rate
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:913ac1100f96d13ebb9aaac7a3ef23ed4f443be19227073261e1cfc79939f0d4
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-114.md
---

Interest is positive. How does the effective discount rate $d$ for a period compare with the equivalent effective rate of interest $i$?

- A) $d$ is larger, because it is paid a period sooner
- B) $d$ is equal, because both measure the same interest
- C) $d$ is smaller, because it is a share of the end amount
- D) $d$ is smaller, because it is a share of the start amount

## Explanation

Both rates measure the same interest for the period. The rate of interest is a share of the amount at the start, and the discount rate is a share of the larger amount at the end, so $d < i$ whenever $i > 0$.

**Why not the others**

- **A** reasons from the timing of the payment. The comparison follows from what each rate is a share of, and $d = \frac{i}{1+i}$ is below $i$.
- **B** is right that the interest is the same. The two rates divide it by different amounts.
- **D** has the right direction and the wrong reason. The rate that is a share of the start amount is $i$.
