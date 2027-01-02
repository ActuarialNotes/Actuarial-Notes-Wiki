---
id: "fm-cq-266"
exam: "Financial Mathematics"
topic: "1st-Order Linear Approximation"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/1st-Order+Linear+Approximation
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:a69533a0313da18691bd66987a99bad0eea1d46d5b92950f06850912777d0f96
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 4, (4.1), PDF p.6, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-266.md
---

At a rate of 4%, a set of cash flows has a present value of \$1,000 and a modified duration of 5. What is the first-order linear estimate of its present value at 5%?

- A) \$950
- B) \$990
- C) \$995
- D) \$1,050

## Explanation

The estimate is $P(i) \approx P(i_0)\,[1 - (i - i_0)\,D_{\text{mod}}(i_0)]$. The change in the rate is 0.01, so the bracket is 1 less 0.05, and the estimate is \$950.

**Why not the others**

- **B** takes off 1%, the change in the rate, and leaves out the duration.
- **C** subtracts the duration as an amount of money.
- **D** has the sign wrong. A rise in the rate lowers the present value.
