---
id: "fm-an-101"
exam: "Financial Mathematics"
topic: "Number of Periods"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Number+of+Periods
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:39a4e7d057766b3c01342734ac7c13e854bc93f1a97929768aa2d052e7d95785
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-101.md
---

An amount is to grow from a known present value to a known future value at a known rate of interest. What is left to find?

- A) The interest earned over the term
- B) The length of time the growth takes
- C) The size of each level deposit made
- D) The value at the comparison date

## Explanation

With the rate, the present value and the future value given, the unknown is how long the amount is accumulated, $n = \frac{\ln(\text{FV}/\text{PV})}{\ln(1+i)}$ under compound interest.

**Why not the others**

- **A** is already known. It is the future value less the present value.
- **C** belongs to a fund built up by regular deposits. Here a single amount grows.
- **D** is already given, since both the present value and the future value are known.
