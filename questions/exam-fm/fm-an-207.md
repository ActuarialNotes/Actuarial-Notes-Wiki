---
id: "fm-an-207"
exam: "Financial Mathematics"
topic: "Payment Period"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Payment+Period
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:d7c4eb0207edba0758af521a56ae9a77e1ee9197c547bc2fc2c2974ac6d588d7
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-207.md
---

Payments are made at the end of every 5 years, and the effective annual rate is $i$. What is the effective rate for one payment period?

- A) $i \times 5$
- B) $(1+i)^5 - 1$
- C) $(1+i)^{1/5} - 1$
- D) $i / 5$

## Explanation

Each 5 years is one payment period, and the equivalent rate gives the same accumulation over that time. One unit grows to $(1+i)^5$ in 5 years, so the rate is $(1+i)^5 - 1$.

**Why not the others**

- **A** multiplies the rate by 5, which leaves out the interest earned on interest.
- **C** is the rate for one-fifth of a year.
- **D** divides the rate as though the period were shorter than a year and the rate were nominal.
