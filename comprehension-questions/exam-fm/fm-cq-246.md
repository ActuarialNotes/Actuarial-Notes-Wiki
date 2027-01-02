---
id: "fm-cq-246"
exam: "Financial Mathematics"
topic: "Modified Duration"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Modified+Duration
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:102a7951b29f55add65184a0eb83cb7758c2a0e2cc1df53a31f3a4f12ed86426
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 3, (3.3), PDF p.5, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 145, PDF p.40 (at a positive rate Macaulay duration exceeds modified duration), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-246.md
---

At a positive effective rate $i$, a set of cash flows has a Macaulay duration of 9 years. What can be said of its modified duration?

- A) It is 9 years, because both are measured in years
- B) It is below 9 years, because 9 is divided by $(1+i)$
- C) It is above 9 years, because 9 is multiplied by $(1+i)$
- D) It is 8 years, because one period is always taken off

## Explanation

The link is $D_{\text{mod}} = \frac{D_{\text{mac}}}{1+i}$. When $i > 0$ the divisor is above 1, so the result is less than the Macaulay duration.

**Why not the others**

- **A** treats the two measures as one. At a positive rate the modified measure is the smaller.
- **C** applies the factor the wrong way. Multiplying by $(1+i)$ goes from the modified measure to the Macaulay one.
- **D** subtracts where the link divides.
