---
id: "fm-an-310"
exam: "Financial Mathematics"
topic: "1st-Order Linear Approximation"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/1st-Order+Linear+Approximation
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:becc20ef57e7e670527c3f344b4e2f06b3de186b5764f397b3b27d1bdeda485f
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-310.md
---

A bond's Macaulay duration is known at the current rate $i_0$, and its price at a new rate $i$ is to be estimated with the first-order linear approximation. What is done with the Macaulay duration first?

- A) Use it unchanged, since the two durations agree
- B) Divide it by $(1+i_0)$, using the current rate
- C) Multiply it by $(1+i_0)$, using the current rate
- D) Divide it by $(1+i)$, using the new rate

## Explanation

The formula needs the modified duration at the current rate. A Macaulay duration is first converted with $D_{\text{mod}} = D_{\text{mac}} / (1 + i_0)$.

**Why not the others**

- **A** puts the Macaulay duration into the formula, which overstates the change in price.
- **C** converts in the wrong direction.
- **D** converts at the wrong rate. Every input to the estimate is measured at $i_0$.
