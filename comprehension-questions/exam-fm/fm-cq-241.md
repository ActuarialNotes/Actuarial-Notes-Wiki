---
id: "fm-cq-241"
exam: "Financial Mathematics"
topic: "Macaulay Duration"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Macaulay+Duration
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:f5cdfafb2f3f6832f7bd95a11ce7c5f7c98534dee106c535b6cfe2d1b84f5759
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 3, (3.1), PDF p.5, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "SOA, Notation and terminology used for Exam FM, definitions of Macaulay and modified duration, PDF p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-241.md
---

Two payments have equal present values. One is due at time 2 and the other at time 6. What is their Macaulay duration?

- A) 2
- B) 3
- C) 4
- D) 8

## Explanation

The measure is the average time at which the cash flows are paid, each time weighted by the present value of its cash flow. Equal present values give equal weights, so it is the plain average of 2 and 6, which is 4.

**Why not the others**

- **A** is the time of the first payment alone.
- **B** halves the later time. The average takes both times.
- **D** adds the two times and does not divide by the total weight.
