---
id: "fm-cq-258"
exam: "Financial Mathematics"
topic: "Duration Matching"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Duration+Matching
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:b1da57e319213c9e9a2308e4fd4bd0eea2ebe192236ed933b9c39ee2bd719581
  sources:
    - "SOA Exam FM Sample Questions (rev. Dec 2026), Q 55, statements (A) and (B), PDF p.25, sha256:801a89ce4fa585441c6476f07a7edbbe67f2efaea049321ba1c636d51666065b — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 55, PDF p.16 (immunization requires frequent rebalancing), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-258.md
---

Assets were chosen a year ago with the same present value and duration as the liabilities, and nothing has been traded since. Rates have moved. What is true now?

- A) The match still holds, since both sides aged by one year
- B) The match still holds, since it never depends on the rate
- C) The match may have lapsed, since durations drift apart
- D) The match may have lapsed, but only if rates have risen

## Explanation

Equal durations protect the surplus only at the moment they are set. Durations change at different rates as time passes and rates move, so the assets are rebalanced to keep them equal.

**Why not the others**

- **A** supposes the two durations fall together. They change at different rates.
- **B** overlooks that both durations are measured at the current rate.
- **D** limits the drift to one direction. Time passing and a move either way can separate the durations.
