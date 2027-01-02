---
id: "fm-cq-267"
exam: "Financial Mathematics"
topic: "1st-Order Linear Approximation"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/1st-Order+Linear+Approximation
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:2328c0db80b3d6444e76d91a516c9a4637b9b28245ade479637cdd86e5c5e099
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 3, (3.3), PDF p.5; section 4, (4.1), PDF p.6, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-267.md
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
