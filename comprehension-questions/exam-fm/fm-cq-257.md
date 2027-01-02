---
id: "fm-cq-257"
exam: "Financial Mathematics"
topic: "Duration Matching"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Duration+Matching
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:5844b4caae788936d94d612ab20deea24c09bf29d9e3dfd5e11d0d6e78e56d54
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 3, (3.3), PDF p.5, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 106, PDF p.30 (the same conclusion with either duration), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-257.md
---

Assets and liabilities are valued at the same rate $i$ and have equal Macaulay durations. What follows for their modified durations?

- A) They differ, by the factor $(1+i)$
- B) They differ, unless the rate is zero
- C) They are equal only if convexities match
- D) They are equal, as one rate divides both

## Explanation

Both durations are measured at the same rate, so equal Macaulay durations and equal modified durations are the same condition. Each side's Macaulay duration is divided by the same $(1+i)$.

**Why not the others**

- **A** compares one side's Macaulay duration with its own modified duration. The question compares assets with liabilities.
- **B** makes the same comparison. Between the two sides the factor is common at any rate.
- **C** brings in convexity, which plays no part in converting one duration to the other.
