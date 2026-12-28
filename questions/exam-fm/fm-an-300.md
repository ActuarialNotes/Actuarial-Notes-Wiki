---
id: "fm-an-300"
exam: "Financial Mathematics"
topic: "Duration Matching"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Duration+Matching
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:bd1e64601a5bfc3a75a1f6ea89eb2a4c1fddf35113bb45ff7c6f8f84c6b60d02
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-300.md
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
