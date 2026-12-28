---
id: "fm-an-139"
exam: "Financial Mathematics"
topic: "Payable Continuously"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Payable+Continuously
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:8951b52fa17a1f90dd2d33840792227cbfaac675bcc77614a6c6801ffafa5328
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-139.md
---

At an effective annual rate $i$, with force of interest $\delta$ and rate of discount $d$, the present value of 1 per year paid continuously for $n$ years is $a_{\overline{n}|}$ multiplied by which factor?

- A) $\frac{\delta}{i}$
- B) $\frac{i}{d}$
- C) $\frac{i}{\delta}$
- D) $\frac{d}{\delta}$

## Explanation

The present value is $\bar{a}_{\overline{n}|} = \frac{1 - v^n}{\delta} = \frac{i}{\delta}\,a_{\overline{n}|}$. The force of interest takes the place of $i$ in the denominator of the annuity-immediate.

**Why not the others**

- **A** inverts the factor. It is below 1, which would make the continuous annuity worth less than the annuity-immediate.
- **B** is the factor for payments at the start of each year, which gives the annuity-due.
- **D** is the factor that turns the annuity-due $\ddot{a}_{\overline{n}|}$ into the continuous annuity. Applied to $a_{\overline{n}|}$ it gives too little.
