---
id: "fm-an-274"
exam: "Financial Mathematics"
topic: "Duration"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Duration
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:df21c10b356d53af58127e7c9d6b9aefe4ee73eafb652303d60175a0c540ce1b
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-274.md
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
