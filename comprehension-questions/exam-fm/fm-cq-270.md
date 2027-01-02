---
id: "fm-cq-270"
exam: "Financial Mathematics"
topic: "1st-Order Macaulay Approximation"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/1st-Order+Macaulay+Approximation
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:dbb237aea71029bcb7a8bd39b4d74524f27286e2d9604ef1412edecb5aee6039
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), Appendix C, statement of Theorem C.5 and Theorem C.1, PDF p.14, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-270.md
---

For positive cash flows, both first-order estimates of the present value at a new rate are made. Which order, from lowest to highest, holds whether the rate rises or falls?

- A) Macaulay estimate, linear estimate, exact value
- B) Exact value, linear estimate, Macaulay estimate
- C) Linear estimate, Macaulay estimate, exact value
- D) Linear estimate, exact value, Macaulay estimate

## Explanation

For cash flows whose amounts are all positive, the linear estimate is never above the Macaulay estimate, and the Macaulay estimate is never above the exact present value. The Macaulay estimate is therefore always at least as close.

**Why not the others**

- **A** swaps the two estimates. The linear one is the lower.
- **B** puts both estimates above the exact value. Neither is ever above it.
- **D** puts the Macaulay estimate above the exact value.
