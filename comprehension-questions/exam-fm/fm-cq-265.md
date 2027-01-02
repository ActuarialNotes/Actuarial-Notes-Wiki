---
id: "fm-cq-265"
exam: "Financial Mathematics"
topic: "1st-Order Linear Approximation"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/1st-Order+Linear+Approximation
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:7069946c84fd967ef186efbccd440fb3b87b9737c6546efc02c9bccd7b68e56c
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 4, (4.1), PDF p.6 (first-order Taylor approximation), sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 6, (6.1), PDF p.8, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-265.md
---

On a graph of present value against the interest rate, what is the estimate made from the present value and modified duration at the current rate?

- A) The curve itself, read off at the new rate
- B) The straight line joining two points of the curve
- C) The tangent line to the curve at the current rate
- D) The parabola fitted to the curve at the current rate

## Explanation

The estimate $P(i) \approx P(i_0)\,[1 - (i - i_0)\,D_{\text{mod}}(i_0)]$ is the tangent line to $P(i)$ at $i_0$, the first-order Taylor approximation.

**Why not the others**

- **A** is the exact present value. The estimate uses only what is known at the current rate.
- **B** needs the present value at two rates. The estimate uses the value and the slope at one.
- **D** is the second-order estimate, which adds a convexity term for the curvature.
