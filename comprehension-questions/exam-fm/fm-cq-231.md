---
id: "fm-cq-231"
exam: "Financial Mathematics"
topic: "Duration"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Duration
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:206016fc10dd73e8fc7f245c1474ef993028cb9d0cb176e14ed4fe5d11fb309e
  sources:
    - "SOA, Notation and terminology used for Exam FM, \"duration\" means Macaulay duration unless stated, PDF p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-231.md
---

An Exam FM question gives the "duration" of a bond and says nothing more about which kind. Which measure is meant?

- A) The average time of the payments, weighted by their present values
- B) The rate at which the present value falls as the rate rises, as a fraction of it
- C) The time from now until the last of the payments is made
- D) The curvature of the present value as a function of the rate

## Explanation

On Exam FM, "duration" alone means Macaulay duration, which is the average time of the cash flows, each weighted by its present value.

**Why not the others**

- **B** is modified duration, $-P'(i)/P(i)$. It is the other measure, and it is named when it is meant.
- **C** is the term of the bond. The average also counts the earlier payments, each by its present value.
- **D** is convexity, which measures what the duration estimates leave out.
