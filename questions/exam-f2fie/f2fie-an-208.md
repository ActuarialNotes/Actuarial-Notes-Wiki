---
id: "f2fie-an-208"
exam: "Exam F2FIE"
topic: "Alpha and Beta Separation"
learning_objective: "Equities"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Alpha+and+Beta+Separation
answer: "D"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:9302060f7e8fb3c5e8a7ba020f14323f0407e2852c7136ce2ffdf19b6bb695dd
  sources:
    - "Petajisto, Active Share and Mutual Fund Performance (2013), sha256:4bd3c9956daf785480d14b63fd15457fd4df38f3706556b89a7b8936c9671864 — https://www.petajisto.net/papers/petajisto%202013%20faj%20-%20active%20share.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-208.md
---

A plan pays 0.70% a year to a manager whose fund is 80% the same as its index. An index fund charges 0.05%. The plan's consultant suggests replacing the manager with an index fund for the market exposure and a separate market-neutral fund for active return.

What does the present fee work out to for each dollar that is managed actively?

- A) 0.14%
- B) 0.65%
- C) 0.875%
- D) 3.30%
- E) 3.50%

## Explanation

The index part would cost ${}0.80(0.05\%) = 0.04\%$ if bought on its own. The other 0.66% pays for the 20% of the fund that differs from the index, a rate of ${}0.66/0.20 = 3.30\%$. Separating alpha from beta makes this price visible.

**Why not the others**

- **A** — Multiplies the fee by the active share, ${}0.20(0.70\%)$, instead of dividing.
- **B** — Subtracts the index fee and ignores how little of the fund is active.
- **C** — Divides the fee by the 80% that is the same as the index.
- **E** — Divides the whole fee by 20%, so it charges the index part nothing.

Source: Petajisto, [*Active Share and Mutual Fund Performance*](https://www.petajisto.net/papers/petajisto%202013%20faj%20-%20active%20share.pdf) (2013), on funds that hold most of their index. The figures are the solution's own.
