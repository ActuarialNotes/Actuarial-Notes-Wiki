---
id: "fm-cq-240"
exam: "Financial Mathematics"
topic: "Immunization"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Immunization
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:7570e3f5017ca8f8e289a80553e2cb1941ea80faece554b3b86cd5aa5c264fc2
  sources:
    - "SOA Exam FM Sample Questions (rev. Dec 2026), Q 147, statements (C) and (D), PDF p.63, sha256:801a89ce4fa585441c6476f07a7edbbe67f2efaea049321ba1c636d51666065b — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 147, PDF p.40 (only (B) is true), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), flat yield curve assumption, PDF p.3, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-240.md
---

A position meets the conditions of full immunization. Short-term rates then rise while long-term rates fall. What protection does the strategy give?

- A) None is guaranteed, because the shift is not parallel
- B) Full protection, because it covers a change of any size
- C) Protection as long as each rate moved only a little
- D) Full protection, because the present values were equal

## Explanation

Redington and full immunization are developed under a flat yield curve, where one rate discounts every cash flow and a change moves that one rate. Neither gives any guarantee when the yield curve shifts in a non-parallel way.

**Why not the others**

- **B** is true of a change in the one rate of a flat curve. Here the rates at different terms moved in different directions.
- **C** is Redington's limit on the size of a parallel change. The size is not the difficulty here.
- **D** relies on a condition that held at the old rate. Equal present values before the change say nothing about the values after it.
