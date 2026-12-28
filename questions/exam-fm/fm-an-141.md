---
id: "fm-an-141"
exam: "Financial Mathematics"
topic: "Level Payment Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Level+Payment+Annuity
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:41caaadf0d4d9136c4c7c3d920bd33f1b022200eeba506c0a0f189b8b63ca495
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-141.md
---

A saver makes $n$ equal deposits at the end of each period at rate $i$ and wants a fund of $\text{AV}$ just after the last one. Which expression gives each deposit?

- A) $\frac{\text{AV}}{s_{\overline{n}|i}}$
- B) $\frac{\text{AV}}{a_{\overline{n}|i}}$
- C) $\text{AV} \times s_{\overline{n}|i}$
- D) $\frac{\text{AV}}{n}$

## Explanation

Deposits of $K$ accumulate to $K\,s_{\overline{n}|i}$ at the time of the last deposit. Setting this equal to $\text{AV}$ and dividing by the factor gives $K = \frac{\text{AV}}{s_{\overline{n}|i}}$.

**Why not the others**

- **B** divides by the present value factor. That gives the payment that repays a loan of this amount, valued one period before the first payment.
- **C** multiplies by the factor. That is the fund built by deposits of $\text{AV}$ each.
- **D** ignores interest. The deposits earn interest, so each can be smaller than an equal share of the target.
