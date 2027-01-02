---
id: "fm-cq-233"
exam: "Financial Mathematics"
topic: "Convexity"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Convexity
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:a5e3ec0f4bbd165857a4a387455f5c10baed4082c4353e63c3e26bb6c48b46ed
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 5, (5.2), PDF p.7, and (5.4), PDF p.8, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "SOA, Notation and terminology used for Exam FM, Macaulay convexity formula, PDF p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-233.md
---

A single payment is due at time 3. What is its Macaulay convexity?

- A) 3
- B) 9
- C) 12
- D) 27

## Explanation

Macaulay convexity is the average of the squared times of the cash flows, each weighted by its present value. With one payment the average is that payment's squared time, $t^2 = 9$.

**Why not the others**

- **A** is the time itself. The convexity uses the squared time.
- **C** is $t(t+1)$, the numerator of the modified convexity of a single payment, $\frac{t(t+1)}{(1+i)^2}$.
- **D** cubes the time. The time is squared.
