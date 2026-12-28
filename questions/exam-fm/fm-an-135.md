---
id: "fm-an-135"
exam: "Financial Mathematics"
topic: "Payable m-thly"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Payable+m-thly
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:fb7b8c2d4dd8bec664e926d521b7577960d97e6fc4a0a7bb251a7a8ac16a1cf7
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-135.md
---

How does the formula for $a^{(m)}_{\overline{n}|}$ differ from $a_{\overline{n}|} = \frac{1 - v^n}{i}$?

- A) $i^{(m)}$ replaces $i$ in the denominator
- B) $d^{(m)}$ replaces $i$ in the denominator
- C) $v^{mn}$ replaces $v^n$ in the numerator
- D) $\frac{i}{m}$ replaces $i$ in the denominator

## Explanation

The present value is $a^{(m)}_{\overline{n}|} = \frac{1 - v^n}{i^{(m)}}$, where $i^{(m)}$ is the nominal rate convertible $m$-thly equal to $i$. The numerator keeps the annual $v$ and the term $n$ in years.

**Why not the others**

- **B** gives $\ddot{a}^{(m)}_{\overline{n}|}$, for payments at the start of each $m$th of a year.
- **C** changes the numerator. $v$ is the annual discount factor and $n$ is in years, so $v^n$ already covers the whole term.
- **D** divides the effective rate by $m$ as though it were a nominal rate. The denominator is the nominal rate itself.
