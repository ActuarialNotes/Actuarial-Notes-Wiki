---
id: "fm-cq-242"
exam: "Financial Mathematics"
topic: "Macaulay Duration"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Macaulay+Duration
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:4510f9ed1199a407b274369d3f5f1d19f7b3b40404c52ebab2db6a2b2b01296d
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 3, (3.1), PDF p.5, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "SOA, Notation and terminology used for Exam FM, definitions of Macaulay and modified duration, PDF p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-242.md
---

Every cash flow in a set is doubled and the rate stays the same. What happens to the Macaulay duration?

- A) It is unchanged, because each weight is the same
- B) It doubles, because each payment is twice as large
- C) It halves, because the present value has doubled
- D) It rises, because later payments gain the most weight

## Explanation

Each cash flow's weight is its present value as a share of the total. Doubling every cash flow doubles the numerator and the denominator of $D_{\text{mac}} = \frac{\sum_t t\,R_t\,(1+i)^{-t}}{\sum_t R_t\,(1+i)^{-t}}$, so the shares and the result stay the same.

**Why not the others**

- **B** doubles the numerator only. The present value in the denominator doubles too.
- **C** doubles the denominator only.
- **D** supposes the weights shift towards later payments. Every present value doubles, so every share is as it was.
