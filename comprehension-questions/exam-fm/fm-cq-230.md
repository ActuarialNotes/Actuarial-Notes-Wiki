---
id: "fm-cq-230"
exam: "Financial Mathematics"
topic: "Duration"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Duration
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:39ea597c87e06fe6f86477058ba3cc8d85451b46240ad5373afd44f06cbc534d
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 3, (3.3), PDF p.5, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "SOA, Notation and terminology used for Exam FM, definitions of Macaulay and modified duration, PDF p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-230.md
---

At an effective rate of 5%, a set of cash flows has a Macaulay duration of 12.6. What is its modified duration?

- A) 0.63
- B) 11.97
- C) 12.00
- D) 13.23

## Explanation

The two measures are linked by $D_{\text{mod}} = \frac{D_{\text{mac}}}{1+i}$. Dividing 12.6 by 1.05 gives 12.

**Why not the others**

- **A** multiplies by the rate, 5%, where the link divides by $(1+i)$.
- **B** multiplies by $(1-i)$, taking 5% off. The link divides by $(1+i)$.
- **D** multiplies by $(1+i)$, which turns a modified duration into a Macaulay duration.
