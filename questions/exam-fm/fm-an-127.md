---
id: "fm-an-127"
exam: "Financial Mathematics"
topic: "Annuity Immediate"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Annuity+Immediate
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e1bd5d4a1fc9cfaf1433e3c23f449ef2ea3d914f632f3dbaa99218aca07607a5
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-127.md
---

Monthly payments are valued as an annuity-immediate, and the rate given is an effective annual rate of 6%. Which rate per month is used?

- A) $(1.06)^{1/12} - 1$, about 0.487%
- B) 6% divided by 12, which is 0.5%
- C) 6%, the annual rate as it is given
- D) $(1.06)^{12} - 1$, about 101.2%

## Explanation

The rate in the annuity factor is the effective rate for the period between payments. The monthly rate equivalent to an effective annual 6% is $j = (1.06)^{1/12} - 1 = 0.486755\%$.

**Why not the others**

- **B** divides the rate by 12, which is right for a nominal rate convertible monthly. An effective annual rate is converted with the 12th root.
- **C** applies a yearly rate to monthly periods.
- **D** compounds the wrong way. Raising to the 12th power turns a monthly rate into an annual one.
